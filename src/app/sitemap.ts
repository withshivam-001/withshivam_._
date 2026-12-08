import type { MetadataRoute } from "next";
import { allProjects } from "@/data/demo-projects";
import { services } from "@/data/services";
import { articles } from "@/data/articles";
import { navigation } from "@/data/profile";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = [
    ...navigation.map(({ href }) => href),
    "/privacy-policy", "/terms", "/author/shivam-vishwakarma",
    ...allProjects.map(({ slug }) => "/works/" + slug),
    ...services.map(({ slug }) => "/services/" + slug),
  ];
  return [
    ...urls.map((path) => ({ url: new URL(path, siteUrl).href })),
    ...articles.map(({ slug, date }) => ({ url: new URL("/blog/" + slug, siteUrl).href, lastModified: new Date(date) })),
  ];
}
