import type { MetadataRoute } from "next";
import { getPortfolio, getJournal } from "@/lib/portfolio-content";
import { navigation } from "@/data/profile";
import { siteUrl } from "@/lib/metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects, panels } = await getPortfolio();
  const { articles } = await getJournal();
  const urls = [
    ...navigation.map(({ href }) => href),
    "/privacy-policy",
    "/terms",
    "/author/shivam-vishwakarma",
    ...projects.map(({ slug }) => "/works/" + slug),
    ...panels.services.map(({ slug }) => "/services/" + slug),
  ];
  return [
    ...Array.from(new Set(urls)).map((path) => ({ url: new URL(path, siteUrl).href })),
    ...articles.map(({ slug, date, updatedAt }) => ({
      url: new URL("/blog/" + slug, siteUrl).href,
      lastModified: new Date(updatedAt || date),
    })),
  ];
}
