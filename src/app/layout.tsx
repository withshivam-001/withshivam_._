import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource/barlow-condensed/latin-700.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Footer } from "@/components/site/footer";
import { Navigation } from "@/components/site/navigation";
import { ScrollEffects } from "@/components/motion/scroll-effects";
import { availability, profile } from "@/data/profile";
import { pageMetadata, siteUrl } from "@/lib/metadata";

const homeTitle = profile.displayName + " | Designer & Developer";
const home = pageMetadata(homeTitle, profile.summary, "/");

export const metadata: Metadata = {
  ...home,
  metadataBase: siteUrl,
  title: { default: homeTitle, template: "%s | withshivam" },
  openGraph: { ...home.openGraph, title: homeTitle },
  twitter: { ...home.twitter, title: homeTitle },
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.png", apple: "/icons/portfolio-192.png" },
};

export const viewport: Viewport = { themeColor: "#f7f3ed", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  const status = availability();
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl.href,
    jobTitle: profile.role,
    image: new URL(profile.portrait, siteUrl).href,
    sameAs: profile.social.slice(0, 2).map((item) => item.href),
  };

  return (
    <html lang="en" id="top">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navigation status={status.status} label={status.label} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <ScrollEffects />
      </body>
    </html>
  );
}
