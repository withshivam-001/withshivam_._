import type { Metadata } from "next";


export const siteUrl = new URL(process.env.SITE_URL || "https://www.withshivam.online");

export const absolute = (path: string) => new URL(path, siteUrl).href;

export function pageMetadata(title: string, description: string, path: string, image = "/opengraph-image"): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absolute(path) },
    openGraph: { title, description, siteName: "WithShivam", url: absolute(path), images: [absolute(image)] },
    twitter: { card: "summary_large_image", title, description, images: [absolute(image)] },
  };
}
