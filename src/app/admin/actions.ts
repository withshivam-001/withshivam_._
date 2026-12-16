"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { authenticate, endSession, isOwner } from "@/lib/owner";
import { markEnquiry } from "@/lib/inbox";
import { defaultServices } from "@/data/editorial";
import { stat } from "node:fs/promises";
import { join } from "node:path";
import {
  hasMedia,
  getJournal,
  getPortfolio,
  saveEntry,
} from "@/lib/portfolio-content";

export async function login(form: FormData) {
  if (!(await authenticate(String(form.get("key") || "").trim()))) {
    redirect("/admin?error=login");
  }
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}

class FieldError extends Error {}

function field(form: FormData, name: string, max: number, required = true) {
  const value = String(form.get(name) || "").trim();
  if (required && !value)
    throw new FieldError("Complete the " + name + " field.");
  if (value.length > max)
    throw new FieldError("Shorten " + name + " to " + max + " characters.");
  return value;
}

function webUrl(value: string) {
  if (!value) return "";
  if (!/^https:\/\//i.test(value) || !URL.canParse(value)) {
    throw new FieldError("Use a complete HTTPS address for website links.");
  }
  return new URL(value).href;
}

async function asset(value: string, pdf = false) {
  const media = value.match(/^\/portfolio-media\/([a-f0-9]{64})\.(webp|pdf)$/);
  if (
    media &&
    (media[2] === "pdf") === pdf &&
    (await hasMedia((pdf ? "guide-" : "") + media[1]))
  )
    return value;
  const pattern = pdf
    ? /^\/documents\/[\w/! -]+\.pdf$/i
    : /^\/images\/[\w/! -]+\.(png|jpe?g|webp|avif)$/i;
  if (
    pattern.test(value) &&
    (
      await stat(join(process.cwd(), "public", value)).catch(() => null)
    )?.isFile()
  )
    return value;
  throw new FieldError(
    pdf
      ? "Upload your guide as a PDF or check its /documents/ path."
      : "Upload an image or check the local /images/ path. The file must exist.",
  );
}

function email(form: FormData, name: string) {
  const value = field(form, name, 254);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    throw new FieldError("Enter a valid email address.");
  return value;
}

function saveError(error: unknown) {
  return error instanceof FieldError
    ? error.message
    : "Publish failed. Check your content storage and try again.";
}

export async function publishProject(form: FormData) {
  if (!(await isOwner())) redirect("/admin?error=expired");
  const editing = String(form.get("editing") || "");
  let slug = "";
  try {
    slug = field(form, "slug", 100);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
      throw new FieldError(
        "Use lowercase letters, numbers and hyphens for the project URL.",
      );
    const { projects } = await getPortfolio("live");
    const existing = projects.find((p) => p.slug === slug);
    if (editing ? editing !== slug || !existing : existing) {
      throw new FieldError(
        "That project URL is already in use. Choose another one.",
      );
    }
    const list = (name: string) => [
      ...new Set(
        field(form, name, 1500)
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean),
      ),
    ];
    const gallery = await Promise.all(
      field(form, "gallery", 10000, false)
        .split(/\r?\n/)
        .filter((s) => s.trim())
        .map(async (line) => {
          const [src, ...parts] = line.split("|");
          const alt = parts.join("|").trim();
          if (!alt)
            throw new FieldError(
              "Each gallery image needs a caption after the | symbol.",
            );
          return { src: await asset(src.trim()), alt };
        }),
    );
    await saveEntry(
      "project-" + slug,
      {
        ...existing,
        kind: form.get("kind") === "concept" ? "concept" : "documented",
        collection: field(form, "collection", 80, false) || undefined,
        captions: existing?.screenshots?.every((img,i) => img.src === gallery[i]?.src && img.alt === gallery[i]?.alt) ? existing?.captions : undefined,
        headline: field(form, "headline", 180, false) || undefined,
        seoTitle: field(form, "seoTitle", 180, false) || undefined,
        seoDescription: field(form, "seoDescription", 320, false) || undefined,
        edited: true,
        slug,
        title: field(form, "title", 100),
        category: field(form, "category", 100),
        description: field(form, "description", 400),
        problem: field(form, "problem", 4000),
        approach: field(form, "approach", 4000),
        objective: field(form, "objective", 2000),
        result: field(form, "result", 2000, false),
        technologies: list("technologies"),
        features: list("features"),
        cover: await asset(field(form, "cover", 800)),
        coverAlt: field(form, "coverAlt", 240),
        live: webUrl(field(form, "live", 500, false)) || undefined,
        screenshots: gallery,
      },
      !editing,
    );
  } catch (error) {
    return saveError(error);
  }
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  redirect("/admin?edit=" + slug + "&saved=1");
}

export async function publishSettings(form: FormData) {
  if (!(await isOwner())) redirect("/admin?error=expired");
  try {
    await saveEntry("settings", {
      hero: field(form, "hero", 220),
      role: field(form, "role", 100),
      strengths: field(form, "strengths", 240),
      summary: field(form, "summary", 320),
      intro: field(form, "intro", 1500),
      about: (await getPortfolio("live")).site.about,
      workIntro: field(form, "workIntro", 500),
      email: email(form, "email"),
      recipient: form.get("recipient") ? email(form, "recipient") : "",
      footerEmail: email(form, "footerEmail"),
      github: webUrl(field(form, "github", 500, false)),
      linkedin: webUrl(field(form, "linkedin", 500, false)),
      whatsapp: webUrl(field(form, "whatsapp", 500, false)),
    });
  } catch (error) {
    return saveError(error);
  }
  revalidatePath("/", "layout");
  redirect("/admin?saved=1");
}

export async function changeReadStatus(form: FormData) {
  if (!(await isOwner())) redirect("/admin?error=expired");
  await markEnquiry(field(form, "id", 36), form.get("read") === "yes");
  revalidatePath("/admin");
}

export async function publishPanel(form: FormData) {
  if (!(await isOwner())) redirect("/admin?error=expired");
  const panel = String(form.get("panel"));
  const f = (name: string, max = 180) => field(form, name, max);
  const image = (name: string) => asset(f(name, 800));
  try {
    if (panel === "media") {
      await saveEntry("media", {
        heroImage: await image("heroImage"),
        guide: await asset(f("guide", 800), true),
        discoverImage: await image("discoverImage"),
        launchImage: await image("launchImage"),
      });
    } else if (panel === "services") {
      const services = await Promise.all(
        defaultServices.services.map(async (o) => {
          const pre = o.id + "-";
          return {
            ...o,
            title: f(pre + "title", 60),
            description: f(pre + "description", 260),
            image: await image(pre + "image"),
            alt: f(pre + "alt", 220),
            lead: f(pre + "lead", 900),
            headline: f(pre + "headline", 140),
            opening: f(pre + "opening", 800),
            detailTitle: f(pre + "detailTitle", 140),
            detail: f(pre + "detail", 1500),
            question: f(pre + "question", 220),
            answer: f(pre + "answer", 900),
            action: f(pre + "action", 90),
            help: f(pre + "help", 100),
            seoTitle: f(pre + "seoTitle", 180),
            seoDescription: f(pre + "seoDescription", 320),
            timing: f(pre + "timing", 90),
            stack: f(pre + "stack", 240),
            items: f(pre + "items", 1800)
              .split(/\r?\n/)
              .map((x) => x.trim())
              .filter(Boolean),
          };
        }),
      );
      await saveEntry("services", {
        heading: f("heading", 100),
        intro: f("intro", 400),
        pageHeading: f("pageHeading", 120),
        pageIntro: f("pageIntro", 500),
        services,
      });
    } else if (panel === "about") {
      const { aboutPage: a } = await getPortfolio("live");
      const layout = f("layout");
      if (!["grid", "feature", "stacked"].includes(layout))
        throw new FieldError("Choose a gallery layout.");
      const gallery = await Promise.all(
        a.gallery.map(async (_, i) => ({
          image: await image("gallery" + i),
          alt: f("alt" + i, 240),
          caption: f("caption" + i, 120),
          description: f("description" + i, 420),
        })),
      );
      const principles = a.principles.map((_, i) => ({
        label: f("label" + i, 70),
        title: f("title" + i),
        detail: f("detail" + i, 600),
      }));
      await saveEntry("about", {
        bio: f("bio", 1500),
        homeTitle: f("homeTitle", 80),
        homeSubtitle: f("homeSubtitle", 180),
        homeImage: await image("homeImage"),
        heading: f("heading"),
        intro: f("intro", 900),
        portrait: await image("portrait"),
        storyTitle: f("storyTitle"),
        story: f("story", 3000),
        principlesTitle: f("principlesTitle"),
        principlesIntro: f("principlesIntro", 400),
        principles,
        galleryTitle: f("galleryTitle"),
        layout,
        gallery,
        contactTitle: f("contactTitle"),
        contactImage: await image("contactImage"),
      });
    } else throw new FieldError("Choose a page to edit.");
  } catch (error) {
    return saveError(error);
  }
  revalidatePath("/", "layout");
  redirect("/admin?tab=" + panel + "&saved=1");
}

export async function publishArticle(form: FormData) {
  if (!(await isOwner())) redirect("/admin?error=expired");
  let slug = "";
  try {
    slug = field(form, "slug", 160);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
      throw new FieldError(
        "Use lowercase letters, numbers and hyphens for your URL.",
      );
    const editing = field(form, "editing", 160, false);
    const { articles } = await getJournal("live");
    const existing = articles.find((a) => a.slug === slug);
    if (editing ? editing !== slug || !existing : existing)
      throw new FieldError(
        "Choose a different article URL. This one is already in use.",
      );
    const date = field(form, "date", 10);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date
    )
      throw new FieldError("Choose a valid article date.");
    const indexes = form.getAll("section").map(String);
    if (
      !indexes.length ||
      indexes.length > 30 ||
      new Set(indexes).size !== indexes.length ||
      indexes.some((i) => !/^\d{1,4}$/.test(i))
    )
      throw new FieldError("Use 1 to 30 article sections.");
    const content = await Promise.all(
      indexes.map(async (index, i) => {
        const old = existing?.content[Number(index)];
        const optional = (name: string, max: number) =>
          field(form, index + "-" + name, max, false);
        const image = optional("image", 800);
        const section = {
          ...old,
          heading: optional("heading", 250),
          subheading: optional("subheading", 320),
          text: optional("text", 30000),
          description: optional("description", 6000),
          bulletPoints: optional("bullets", 9000)
            .split(/\r?\n/)
            .map((s) => s.trim())
            .filter(Boolean),
          image: image ? await asset(image) : undefined,
          imageAlt: image ? optional("imageAlt", 240) : undefined,
        };
        if (
          !section.heading &&
          !section.subheading &&
          !section.text &&
          !section.description &&
          !section.bulletPoints.length &&
          !image &&
          !old?.code &&
          !old?.tips &&
          !old?.remarks &&
          !old?.tools
        )
          throw new FieldError(
            "Section " + (i + 1) + " is empty. Add content or remove it.",
          );
        return section;
      }),
    );
    const words = content
      .map((s) =>
        [
          s.heading,
          s.subheading,
          s.text,
          s.description,
          ...s.bulletPoints,
        ].join(" "),
      )
      .join(" ")
      .trim()
      .split(/\s+/).length;
    await saveEntry(
      "article-" + slug,
      {
        slug,
        date,
        updatedAt: new Date().toISOString(),
        content,
        related: existing?.related,
        seoTitle: field(form, "seoTitle", 180, false) || undefined,
        seoDescription: field(form, "seoDescription", 320, false) || undefined,
        title: field(form, "title", 200),
        category: field(form, "category", 60),
        shortDesc: field(form, "shortDesc", 600),
        image: await asset(field(form, "image", 800)),
        imageAlt: field(form, "imageAlt", 240, false),
        author: "Shivam",
        authorSlug: "shivam-vishwakarma",
        readTime:
          field(form, "readTime", 40, false) ||
          Math.max(1, Math.ceil(words / 210)) + " min read",
      },
      !existing,
    );
  } catch (error) {
    return saveError(error);
  }
  revalidatePath("/blog", "layout");
  revalidatePath("/blog");
  revalidatePath("/blog/" + slug);
  revalidatePath("/author/shivam-vishwakarma");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin");
  redirect("/admin?tab=journal&post=" + slug + "&saved=1");
}
