import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { projects as seeds, type Project } from "@/data/projects";
import {
  articles as originals,
  type Article,
  summarize,
} from "@/data/articles";
import { defaultAbout, defaultMedia, defaultServices } from "@/data/editorial";
import previous from "./previous-defaults.json";
import { profile } from "@/data/profile";

export const siteDefaults = {
  hero: "I design and build **websites, online stores and web apps**, from the first Figma layout to the working code.",
  strengths: "Website design in Figma\nWeb apps in React and Next.js\nUpdates and support after launch",
  role: profile.role,
  summary: profile.summary,
  github: profile.social[0].href,
  linkedin: profile.social[1].href,
  whatsapp: profile.social[2].href,
  intro: "A booking form needs more than an available time. What happens if the slot fills while someone is choosing it? I work through those details in the design and the code, so people know what to do next.",
  about: profile.about,
  workIntro: "Explore website and app concepts by the job each interface helps someone finish. Start with a product, a booking or a dashboard.",
  email: profile.email,
  recipient: "",
  footerEmail: profile.email,
};
export type SiteSettings = typeof siteDefaults;
export function socialLinks(site: SiteSettings) {
  return [
    { label: "GitHub", href: site.github },
    { label: "LinkedIn", href: site.linkedin },
    { label: "WhatsApp Channel", href: site.whatsapp },
  ].filter((link) => link.href);
}
type Entry =
  | Project
  | SiteSettings
  | typeof defaultMedia
  | typeof defaultServices
  | typeof defaultAbout
  | Article;
const directory =
  process.env.PORTFOLIO_CONTENT_DIR ||
  join(process.cwd(), ".portfolio-content");
const key = "withshivam:portfolio:content:v1";

export class StorageUnavailable extends Error {
  constructor(readonly reason: string) {
    super("Portfolio storage is temporarily unavailable");
  }
}

async function requestRedis(command: string[]) {
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL!, {
    method: "POST",
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(command[0] === "HGETALL" ? 2500 : 6000),
    headers: {
      Authorization: "Bearer " + process.env.UPSTASH_REDIS_REST_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  });
  if (!response.ok) throw new StorageUnavailable("HTTP " + response.status);
  const reply = await response.json();
  if (!reply || reply.error || !("result" in reply))
    throw new StorageUnavailable("invalid response");
  return reply.result;
}

export async function redis(command: string[]) {
  // A write may have succeeded even when its response was lost.
  const retryable = command[0] === "HGETALL" || command[0] === "GET";
  for (let attempt = 0; ; attempt++) {
    try {
      return await requestRedis(command);
    } catch (error) {
      const failure = error instanceof StorageUnavailable ? error
        : new StorageUnavailable(error instanceof Error ? error.name : "network");
      if (!retryable || attempt > 0 || !/^(TypeError|TimeoutError|HTTP 5)/.test(failure.reason))
        throw failure;
      await new Promise(resolve => setTimeout(resolve, 150));
    }
  }
}

export function usesRedis() {
  if (
    Boolean(process.env.UPSTASH_REDIS_REST_URL) !==
    Boolean(process.env.UPSTASH_REDIS_REST_TOKEN)
  )
    throw new StorageUnavailable("incomplete configuration");
  return Boolean(process.env.UPSTASH_REDIS_REST_URL);
}
export async function database() {
  if (!storageReady()) throw new Error("Storage required");
  await mkdir(directory, { recursive: true });
  const { DatabaseSync } = await import("node:sqlite");
  const db = new DatabaseSync(join(directory, "portfolio.sqlite"));
  db.exec(
    "PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS content (field TEXT PRIMARY KEY, value TEXT NOT NULL); CREATE TABLE IF NOT EXISTS images (id TEXT PRIMARY KEY, bytes BLOB NOT NULL); CREATE TABLE IF NOT EXISTS posts (field TEXT PRIMARY KEY, value TEXT NOT NULL)",
  );
  return db;
}
export function storageReady() {
  if (process.env.UPSTASH_REDIS_REST_URL || process.env.UPSTASH_REDIS_REST_TOKEN)
    return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
  return !process.env.VERCEL;
}

// Keep binary uploads separate so regular page reads only load text and URLs.
export async function saveMedia(bytes: Buffer, ext: "webp" | "pdf" = "webp") {
  const id =
    (ext === "pdf" ? "guide-" : "") +
    createHash("sha256").update(bytes).digest("hex");
  if (usesRedis()) {
    await redis(["SET", key + ":image:" + id, bytes.toString("base64")]);
  } else {
    if (!storageReady()) throw new Error("Shared storage required");
    await mkdir(directory, { recursive: true });
    const db = await database();
    try {
      db.prepare("INSERT OR IGNORE INTO images VALUES (?, ?)").run(id, bytes);
    } finally {
      db.close();
    }
  }
  return "/portfolio-media/" + id.replace(/^guide-/, "") + "." + ext;
}

export async function hasMedia(id: string) {
  if (usesRedis()) return Boolean(await redis(["EXISTS", key + ":image:" + id]));
  if (!existsSync(join(directory, "portfolio.sqlite"))) return false;
  const db = await database();
  try {
    return Boolean(db.prepare("SELECT 1 FROM images WHERE id = ?").get(id));
  } finally {
    db.close();
  }
}

export async function getMedia(id: string) {
  if (usesRedis()) {
    const value = await redis(["GET", key + ":image:" + id]);
    return value ? Buffer.from(value, "base64") : null;
  }
  if (!existsSync(join(directory, "portfolio.sqlite"))) return null;
  const db = await database();
  try {
    const row = db.prepare("SELECT bytes FROM images WHERE id = ?").get(id);
    return row?.bytes instanceof Uint8Array ? row.bytes : null;
  } finally {
    db.close();
  }
}
type Table = "content" | "posts";
type RecordsByKey = Record<string, Entry>;
type ReadMode = "public" | "live";

// Only public content and posts are eligible. Never cache inbox or auth reads.
const snapshots = new Map<Table, { records: RecordsByKey; expires: number }>();

async function readEntries(
  table: Table,
): Promise<RecordsByKey> {
  if (usesRedis()) {
    const values: string[] = await redis([
      "HGETALL",
      table === "content" ? key : key + ":posts",
    ]);
    if (!Array.isArray(values) || values.length % 2 !== 0)
      throw new StorageUnavailable("invalid hash");
    try {
      const records: RecordsByKey = Object.fromEntries(
        values.flatMap((field, i) =>
          i % 2 ? [] : [[field, JSON.parse(values[i + 1])]],
        ),
      );
      snapshots.set(table, { records, expires: Date.now() + 15 * 60_000 });
      return records;
    } catch {
      throw new StorageUnavailable("invalid content");
    }
  }
  if (!existsSync(join(directory, "portfolio.sqlite"))) return {};
  const db = await database();
  try {
    const rows = db
      .prepare("SELECT field, value FROM " + table + " ORDER BY rowid")
      .all();
    return Object.fromEntries(
      rows.map((row) => [String(row.field), JSON.parse(String(row.value))]),
    );
  } finally {
    db.close();
  }
}
const entries = cache(async (table: Table, mode: ReadMode): Promise<RecordsByKey> => {
  try {
    return await readEntries(table);
  } catch (error) {
    if (!(error instanceof StorageUnavailable) || mode === "live") throw error;
    const snapshot = snapshots.get(table);
    const recent = snapshot && snapshot.expires > Date.now();
    console.warn("Portfolio read failed", table, error.reason, recent ? "using snapshot" : "using bundled content");
    return recent ? snapshot.records : {};
  }
});

export async function saveEntry(
  field: string,
  value: Entry,
  createOnly = false,
) {
  if (!/^[a-z0-9-]+$/.test(field)) throw new Error("Invalid content key");
  const body = JSON.stringify(value);
  const table = "content" in value ? "posts" : "content";
  if (usesRedis()) {
    const saved = await redis([
      createOnly ? "HSETNX" : "HSET",
      table === "content" ? key : key + ":posts",
      field,
      body,
    ]);
    if (saved || !createOnly) snapshots.delete(table);
    if (createOnly && !saved) throw new Error("This project already exists");
    return;
  }
  if (process.env.VERCEL)
    throw new Error("Configure shared storage before saving on Vercel");
  await mkdir(directory, { recursive: true });
  const db = await database();
  try {
    const sql = createOnly
      ? "INSERT INTO " + table + " VALUES (?,?)"
      : "INSERT INTO " +
        table +
        " VALUES (?,?) ON CONFLICT(field) DO UPDATE SET value=excluded.value";
    db.prepare(sql).run(field, body);
  } finally {
    db.close();
  }
}
// Older admin forms saved whole records, including untouched default text.
// Upgrade matching fields at read time without rewriting the owner’s storage.
function upgrade<T extends object>(defaults: T, saved: Partial<T>, before: Partial<T>) {
  const result = { ...defaults, ...saved };
  for (const key of Object.keys(before) as (keyof T)[]) {
    if (saved[key] === before[key]) result[key] = defaults[key];
  }
  return result;
}

const screenFiles = new Set<string>(JSON.parse(process.env.PROJECT_SCREEN_FILES || "[]"));
const screenPath = "/images/projects/screens/";

function availableImages(project: Project): Project {
  return {
    ...project,
    screenshots: project.screenshots?.filter(({ src }) =>
      !src.startsWith(screenPath) || screenFiles.has(src.slice(screenPath.length))
    ),
  };
}

export const getPortfolio = cache(async (mode: ReadMode = "public") => {
  // Read the current owner edits once per request, including on self-hosted SQLite.
  await connection();
  const records = await entries("content", mode);
  const collection = new Map(seeds.map((p) => [p.slug, p]));
  for (const [field, value] of Object.entries(records)) {
    if (field.startsWith("project-") && "slug" in value) {
      const saved = value as Project;
      const seed = collection.get(saved.slug);
      const before = previous.projects[saved.slug as keyof typeof previous.projects];
      const project = seed && before && !saved.edited && saved.kind === "concept"
        ? upgrade<Project>(seed, saved, before)
        : saved;
      if (seed && !saved.edited && (project.title !== seed.title || project.category !== seed.category)) {
        project.headline = project.seoTitle = project.seoDescription = undefined;
      }
      collection.set(saved.slug, project);
    }
  }
  const site = upgrade<SiteSettings>(siteDefaults, (records.settings as SiteSettings) || {}, previous.site);
  const storedPanels = records.services as Partial<typeof defaultServices> | undefined;
  const services = defaultServices.services.map((base) => {
    const saved = storedPanels?.services?.find((item) => item.id === base.id);
    if (!saved) return base;
    const before = previous.services.find(item => item.id === base.id);
    const panel = upgrade(base, saved, before || {});
    // Preserve uploaded artwork. The first version referred to a missing file.
    if (panel.image === "/images/projects/WebDesign.webp") panel.image = base.image;
    return { ...panel, slug: base.slug };
  });
  const aboutPage = {
    ...defaultAbout,
    bio: site.about,
    ...(records.about as Partial<typeof defaultAbout>),
  };
  return {
    projects: [...collection.values()].map(availableImages),
    media: { ...defaultMedia, ...(records.media as typeof defaultMedia) },
    aboutPage,
    panels: {
      ...upgrade(defaultServices, storedPanels || {}, previous.panels),
      services,
    },
    site: { ...site, about: aboutPage.bio },
  };
});

export const getJournal = cache(async (mode: ReadMode = "public") => {
  await connection();
  const posts = new Map(originals.map((article) => [article.slug, article]));
  for (const item of Object.values(await entries("posts", mode))) {
    if ("content" in item) {
      const seed = posts.get(item.slug);
      // Upgrade a saved copy of a bundled cover without replacing owner artwork.
      posts.set(item.slug, seed && item.image === "/images/journal/" + item.slug + ".png"
        ? { ...item, image: seed.image, imageAlt: seed.imageAlt }
        : item);
    }
  }
  const articles = [...posts.values()]
    .reverse()
    .sort((a, b) => b.date.localeCompare(a.date));
  return { articles, summaries: summarize(articles) };
});
