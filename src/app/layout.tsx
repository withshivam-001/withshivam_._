import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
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

const homeTitle = "Shivam | Full-stack developer & UI/UX designer";
export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getPortfolio();
  const home = pageMetadata(homeTitle, site.summary, "/");
  return {
    ...home,
    authors: [{ name: profile.displayName, url: siteUrl }],
    applicationName: "withshivam",
    metadataBase: siteUrl,
    title: { default: homeTitle, template: "%s | withshivam" },
    openGraph: { ...home.openGraph, title: homeTitle },
    twitter: { ...home.twitter, title: homeTitle },
    manifest: "/manifest.webmanifest",
    icons: { icon: "/icon.png", apple: "/icons/portfolio-192.png" },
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
    "@context": "https://schema.org",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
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
      </body>
    </html>
  );
}
