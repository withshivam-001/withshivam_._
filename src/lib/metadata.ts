import type { Metadata } from "next";


export const siteUrl = new URL(process.env.SITE_URL || "https://www.withshivam.online");

export function pageMetadata(title: string, description: string, path: string, image = "/opengraph-image"): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
