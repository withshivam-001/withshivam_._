import { getPortfolio } from "@/lib/portfolio-content";
import Link from "next/link";
import { SocialLinks } from "@/components/site/footer";
import { ContactForm } from "@/features/contact/form";
import { contactMode } from "@/features/contact/delivery";

import { availability } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";
import "../services/offers.css";
export const metadata = pageMetadata(
  "Contact Shivam about a web project | Design & development",
  "Share the site or app you need, your timing and any links you have. Send a four-step enquiry or email me directly if you prefer.",
  "/contact",
);
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { site, panels } = await getPortfolio();
  const offers = panels.services.map(({ id, title, slug, help }) => ({
    id,
    title,
    slug,
    help,
  }));
  const { service } = await searchParams;
  const selectedService = service === "frontend-development" ? "ui-ux" : service === "api-database-integration" ? "e-commerce" : service;
  const initial =
    offers.find((o) => o.id === selectedService || o.slug === selectedService)?.id || "";
  return (
    <section className="shell inner-page brief-page">
      <div className="brief-layout">
        <header className="brief-aside">
          <small>CONTACT　/　{availability().label}</small>
          <h1>Tell me about your website or app</h1>
          <p>
            Share what you want people to do on your site. The form has four short steps. You can leave the budget and launch date open. I’ll reply by email.
          </p>
          <a className="brief-mobile-start" href="#enquiry-form">
            Start an enquiry ↓
          </a>
          <a href={"mailto:" + site.email}>{site.email} ↗</a>
          <div id="socials">
            <SocialLinks />
          </div>
          <details className="brief-advice">
            <summary>What if I choose the wrong service?</summary>
            <p>Select more than one, or continue without choosing. Describe the problem in the notes and we can decide where to start.</p>
          </details>
          <Link className="brief-guide" href="/blog/website-project-brief">What should I include in my brief? ↗</Link>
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
        <h2>What happens after you send the brief?</h2>
        <div className="offer-tiles">
          {[
  [
    "I read your message",
    "I’ll email you if I need more detail."
  ],
  [
    "We agree on priorities",
    "We’ll discuss the pages or features needed for the first release."
  ],
  [
    "You review the scope",
    "If the project is a fit, we’ll agree on deliverables, timing and cost before work begins."
  ]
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
