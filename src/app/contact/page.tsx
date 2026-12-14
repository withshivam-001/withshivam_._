import { getPortfolio } from "@/lib/portfolio-content";
import Link from "next/link";
import { SocialLinks } from "@/components/site/footer";
import { ContactForm } from "@/features/contact/form";
import { contactMode } from "@/features/contact/delivery";

import { availability } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";
import "../services/offers.css";
export const metadata = pageMetadata(
  "Contact",
  "Send a project enquiry directly to Shivam.",
  "/contact",
);
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { site, panels } = await getPortfolio();
  const offers = panels.services.map(({ id, title, slug }) => ({
    id,
    title,
    slug,
  }));
  const { service } = await searchParams;
  const initial =
    offers.find((o) => o.id === service || o.slug === service)?.id || "";
  return (
    <section className="shell inner-page brief-page">
      <div className="brief-layout">
        <header className="brief-aside">
          <small>CONTACT　/　{availability().label}</small>
          <h1>Let’s talk.</h1>
          <p>
            Have a site in mind, or one that needs a little care? Share a few
            details and I’ll reply to you directly.
          </p>
          <a className="brief-mobile-start" href="#enquiry-form">
            Start an enquiry ↓
          </a>
          <a href={"mailto:" + site.email}>{site.email} ↗</a>
          <div id="socials">
            <SocialLinks />
          </div>
          <Link href="/privacy-policy">How I handle your enquiry</Link>
        </header>
        <ContactForm
          offers={offers}
          contactEmail={site.email}
          key={initial}
          initialService={initial}
          mode={contactMode()}
        />
      </div>
      <section className="offer-block">
        <small>AFTER YOUR ENQUIRY</small>
        <h2>What happens next?</h2>
        <div className="offer-tiles">
          {[
            [
              "A personal reply",
              "I’ll read your brief and email you with any questions.",
            ],
            [
              "A short conversation",
              "We can talk through the details, priorities and timing together.",
            ],
            [
              "A clear proposal",
              "You’ll know the scope, deliverables and cost before committing.",
            ],
          ].map(([t, d], i) => (
            <article key={t}>
              <small>0{i + 1}</small>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
