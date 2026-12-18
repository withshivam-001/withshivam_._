"use server";

import { contactPath, contactManifest } from "@/lib/contact-video";
import { layouts, animations, type Layout, type Animation } from "@/data/block-layouts";
import type { ArticleSection } from "@/data/articles";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { authenticate, endSession, isOwner } from "@/lib/owner";
import { markEnquiry } from "@/lib/inbox";
import { defaultServices } from "@/data/editorial";
import { stat } from "node:fs/promises";
import { join } from "node:path";
import {
  hasMedia,
  mediaId,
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

function itemIds(form: FormData, prefix: string, limit = 24) {
  const ids = form.getAll(prefix + "item").map(String);
  if (ids.length > limit) throw new FieldError(`Use up to ${limit} items per group.`);
  if (ids.some(id => !/^\d{1,5}$/.test(id)) || new Set(ids).size !== ids.length)
    throw new FieldError("Invalid item order. Refresh the editor and try again.");
  return ids.map(id => prefix + id + "-");
}

// Keep the stored structure and link targets. Only editable text may change.
function editText(form: FormData, path: string, source: unknown): unknown {
  if (Array.isArray(source)) return source.map((v,i)=>editText(form,path+"-"+i,v));
  if (source && typeof source === "object") {
    return Object.fromEntries(Object.entries(source).map(([key,v])=>[
      key, ["type","variant","href","state"].includes(key) ? v : editText(form,path+"-"+key,v)
    ]));
  }
  return typeof source === "string" && form.has(path) ? field(form,path,6000,false) : source;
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

async function readBlocks(form: FormData, previous?: ArticleSection[], optionalBlocks = false) {
  const indexes = form.getAll("section").map(String);
  if (
    (!optionalBlocks && !indexes.length) ||
    indexes.length > 30 ||
    new Set(indexes).size !== indexes.length ||
    indexes.some((i) => !/^\d{1,4}$/.test(i))
  )
    throw new FieldError("Check the block list. The maximum is 30 blocks.");
  return Promise.all(
    indexes.map(async (index, i) => {
      const old = previous?.[Number(index)];
      const optional = (name: string, max: number) =>
        field(form, index + "-" + name, max, false);
      const image = optional("image", 800);
      const layout = (optional("layout", 30) || "standard") as Layout;
      const animation = (optional("animation", 20) || "none") as Animation;
      if (!Object.hasOwn(layouts,layout) || !Object.hasOwn(animations,animation))
        throw new FieldError("Choose a valid layout and animation.");
      const items = layout === "cards" || layout === "gallery"
        ? await Promise.all(itemIds(form,index+"-").map(async pre => {
          const src = field(form,pre+"image",800,layout==="gallery");
          const tone = field(form,pre+"tone",10,false);
          return {
            image:src ? await asset(src) : undefined,
            alt:field(form,pre+"alt",240,false),
            title:field(form,pre+"title",120,layout==="cards"),
            body:field(form,pre+"body",420,false),
            label:field(form,pre+"label",50,false),
            tone:tone === "light" ? "light" as const : "dark" as const,
          };
        })) : undefined;
      if (items && !items.length) throw new FieldError("Add an item to block " + (i+1) + " or remove the block.");
      const removed = form.getAll(index+"-removeElement");
      const elements = old?.elements?.flatMap((element,n) => removed.includes(String(n)) ? [] :
        [editText(form,index+"-element-"+n,element) as typeof element]);
      const section = {
        ...old, layout, animation, items, elements,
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
        !items?.length && !elements?.length &&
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
    if (!form.has("screensEditor")) throw new FieldError("Refresh the project editor and try again.");
    const gallery = await Promise.all(
      itemIds(form, "screen-", Infinity).map(async pre => ({
        src: await asset(field(form, pre + "image", 800)),
        alt: field(form, pre + "alt", 1000),
      })),
    );
    if (gallery.reduce((sum, img) => sum + img.src.length + img.alt.length + 2, 0) > 10000)
      throw new FieldError("Shorten the gallery descriptions or remove some images.");
    await saveEntry(
      "project-" + slug,
      {
        ...existing,
        kind: form.get("kind") === "concept" ? "concept" : "documented",
        collection: field(form, "collection", 80, false) || undefined,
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
        blocks: form.has("blockEditor") ? await readBlocks(form, existing?.blocks, true) : existing?.blocks,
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

async function readVideoChoice(form: FormData, prefix: "next" | "contact") {
  const mode = field(form, prefix + "Mode", 10);
  if (mode !== "image" && mode !== "video") throw new FieldError("Select image or video.");
  const video = field(form, prefix + "Video", 800, false);
  if (mode === "video" && !video) throw new FieldError("Upload a video or choose Image.");
  const contactFile = contactPath.exec(video);
  if (contactFile) {
    if (prefix !== "next" || !await contactManifest(contactFile[1]))
      throw new FieldError("This video is available only for the Contact page.");
  } else if (video) {
    const uploaded = /^\/portfolio-media\/([a-f0-9]{64})\.(mp4|webm)$/.exec(video);
    const valid = uploaded
      ? await hasMedia(mediaId(uploaded[1], uploaded[2] as "mp4" | "webm"))
      : /^\/videos\/[\w/ -]+\.(mp4|webm)$/i.test(video) &&
        (await stat(join(process.cwd(), "public", video)).catch(() => null))?.isFile();
    if (!valid) throw new FieldError("Upload an MP4 or WebM, or check the /videos/ file path.");
  }
  return { mode, video };
}

function panelLink(form: FormData, name: string) {
  const value = field(form, name + "Url", 800, false);
  if (!value && !field(form, name + "Label", 180, false)) return "";
  if (/^\/(?![\/\\])/.test(value) && !/[\r\n\t\\]/.test(value)) return value;
  if (/^https:\/\//i.test(value) && URL.canParse(value)) return value;
  throw new FieldError("Use a /page path or an HTTPS address for the " + name + " link.");
}

export async function publishPanel(form: FormData) {
  if (!(await isOwner())) redirect("/admin?error=expired");
  const panel = String(form.get("panel"));
  const f = (name: string, max = 180) => field(form, name, max);
  const image = (name: string) => asset(f(name, 800));
  try {
    if (panel === "contact") {
      const { mode:nextMode, video:nextVideo } = await readVideoChoice(form,"next");
      const opt = (name:string,max=180) => field(form,name,max,false);
      const nextImage = opt("nextImage",800);
      const steps = itemIds(form,"step-").map(pre=>({
        when:f(pre+"when",100), title:f(pre+"title"), copy:f(pre+"copy",900),
      }));
      if (!steps.length) throw new FieldError("Add at least one timeline step.");
      await saveEntry("contact", {
        label:f("label",80), availability:opt("availability",100),
        heading:f("heading"), intro:f("intro",1500), start:f("start",80),
        email:opt("email",254) ? email(form,"email") : "",
        question:f("question"), answer:f("answer",900),
        guideLabel:opt("guideLabel"), briefLabel:opt("briefLabel"), briefUrl:panelLink(form,"brief"),
        privacyLabel:opt("privacyLabel"), privacyUrl:panelLink(form,"privacy"),
        formHeadings:Array.from({length:4},(_,i)=>f("formHeading"+i)),
        buttons:Array.from({length:4},(_,i)=>f("button"+i,80)),
        serviceHint:f("serviceHint",600), scopeHint:f("scopeHint",600), reviewHint:f("reviewHint",600),
        nextHeading:f("nextHeading"), nextMode, nextVideo,
        nextImage:nextImage ? await asset(nextImage) : "", nextAlt:opt("nextAlt",240),
        steps, seoTitle:f("seoTitle"), seoDescription:f("seoDescription",320),
      });
    } else if (panel === "media") {
      const { media } = await getPortfolio("live");
      await saveEntry("media", {
        ...media,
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
        itemIds(form, "about-").map(async pre => ({
          image: await image(pre+"image"),
          alt: f(pre+"alt", 240),
          caption: f(pre+"title", 120),
          description: f(pre+"body", 420),
        })),
      );
      const opt = (name: string, max = 180) => field(form, name, max, false);
      const link = (name:string) => panelLink(form,name);
      const status = f("status", 20);
      if (!["default","available","limited","unavailable","inquiries","hidden"].includes(status))
        throw new FieldError("Choose an availability status.");
      const guide = opt("guideOverride", 800);
      const principles = itemIds(form, "principle-").map(pre => ({
        label: f(pre+"label", 70),
        title: f(pre+"title"),
        detail: f(pre+"detail", 600),
      }));
      const skills = itemIds(form, "skill-").map(pre => ({
        title: f(pre+"title",100),
        items: f(pre+"items",1000).split(/\r?\n/).map(item=>item.trim()).filter(Boolean),
      }));
      const closing = await readVideoChoice(form, "contact");
      await saveEntry("about", {
        contactMode: closing.mode,
        contactVideo: closing.video,
        seoTitle:f("seoTitle"), seoDescription:f("seoDescription",320),
        introLabel:opt("introLabel"), introUrl:link("intro"),
        displayName:f("displayName",100), roleOverride:opt("roleOverride"),
        portraitAlt:opt("portraitAlt",240),
        worksLabel:opt("worksLabel"), worksUrl:link("works"),
        bioOverride:opt("bioOverride",1500),
        serviceLabel:opt("serviceLabel"), serviceUrl:link("service"),
        projectLabel:opt("projectLabel"), projectUrl:link("project"),
        guideLabel:opt("guideLabel"), guideOverride:guide ? await asset(guide,true) : "",
        toolkitTitle:f("toolkitTitle"), skills,
        spotlightTitle:opt("spotlightTitle"), spotlightText:opt("spotlightText",3000),
        spotlightLabel:opt("spotlightLabel"), spotlightUrl:link("spotlight"),
        galleryLabel:opt("galleryLabel"), galleryUrl:link("gallery"),
        blocks:await readBlocks(form, a.blocks, true),
        contactLabel:opt("contactLabel"), contactUrl:link("contact"),
        contactAlt:opt("contactAlt",240), statusLabel:opt("statusLabel",100), status,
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
    const content = await readBlocks(form, existing?.content);
    const words = content
      .map((s) =>
        [
          s.heading,
          s.subheading,
          s.text,
          s.description,
          ...s.bulletPoints,
          ...(s.items || []).flatMap(item => [item.title,item.body]),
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
