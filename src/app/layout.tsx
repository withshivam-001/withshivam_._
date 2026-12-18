import { JsonLd } from "@/components/site/schema";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import { Analytics } from "@/components/site/analytics";
import "@fontsource/barlow-condensed/latin-700.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./motion.css";
import { HomeIntro } from "@/components/motion/home-intro";
import { RouteMotion } from "@/components/motion/route-motion";
import { Footer } from "@/components/site/footer";
import { Navigation } from "@/components/site/navigation";
import { ScrollEffects } from "@/components/motion/scroll-effects";
import { availability, profile } from "@/data/profile";
import { pageMetadata, siteUrl } from "@/lib/metadata";
import { getPortfolio, socialLinks } from "@/lib/portfolio-content";

const homeTitle = "Shivam | Web Designer, UI/UX Designer & Next.js Developer";
export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getPortfolio();
  const home = pageMetadata(homeTitle, site.summary, "/");
  return {
    ...home,
    verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
    authors: [{ name: profile.displayName, url: siteUrl }],
    applicationName: "withshivam",
    metadataBase: siteUrl,
    title: { default: homeTitle, template: "%s | withshivam" },
    openGraph: { ...home.openGraph, title: homeTitle },
    twitter: { ...home.twitter, title: homeTitle },
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/icon.png?v=round4", sizes: "64x64", type: "image/png" },
        { url: "/icons/shivam.svg?v=round4", sizes: "any", type: "image/svg+xml" },
      ],
      apple: "/icons/shivam-180.png",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f7f3ed",
  colorScheme: "light",
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { site, panels, media } = await getPortfolio();
  const status = availability();
  const person = {
    "@id": siteUrl.href + "#person",
    knowsAbout: ["UI/UX design", "Figma", "React", "Next.js", "TypeScript"],
    "@type": "Person",
    name: profile.name,
    url: siteUrl.href,
    jobTitle: site.role,
    image: new URL(media.heroImage, siteUrl).href,
    sameAs: socialLinks(site).map((item) => item.href),
  };

  return (
    <html lang="en" id="top">
      <body>
        <HomeIntro />
        <RouteMotion />
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [
          person,
          { "@type": "WebSite", "@id": siteUrl.href + "#site", name: "WithShivam",
            url: siteUrl.href, publisher: { "@id": person["@id"] }, inLanguage: "en" },
        ] }} />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navigation
          email={site.email}
          offers={panels.services.map(({ id, title }) => ({ id, title }))}
          status={status.status}
          label={status.label}
        />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <ScrollEffects />
        {process.env.NEXT_PUBLIC_GA_ID && <Analytics />}
      </body>
    </html>
  );
}
