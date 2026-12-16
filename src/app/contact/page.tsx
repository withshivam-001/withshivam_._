import { PageSchema } from "@/components/site/schema";
import { getPortfolio } from "@/lib/portfolio-content";
import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "@/components/site/footer";
import { ContactForm } from "@/features/contact/form";
import { contactMode } from "@/features/contact/delivery";

import { availability } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";
import "../services/offers.css";
export const metadata = pageMetadata(
  "Contact Shivam | Website Design & Development Enquiries",
  "Share the site or app you need, your timing and any links you have. Send a four-step enquiry or email me directly if you prefer.",
  "/contact",
);
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { site, panels, media } = await getPortfolio();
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
      <PageSchema path="/contact" type="ContactPage" name="Contact Shivam" />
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
          <a className="brief-guide" href={media.guide} download>Services &amp; pricing (PDF) ↓</a>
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
      <section className="brief-next" aria-labelledby="next-heading">
        <div className="brief-next-photo" data-image-reveal>
          <Image unoptimized src={media.discoverImage} alt="" fill sizes="(max-width: 800px) 94vw, 45vw" data-parallax />
        </div>
        <div>
          <h2 id="next-heading" data-reveal>What happens next</h2>
          <div className="brief-next-steps" data-timeline>
            <span aria-hidden="true"><i data-timeline-fill /></span>
            <ol>
              {[
                ["After your enquiry", "A personal reply", "I read your brief and email you with any questions about your business, audience and goals."],
                ["Once we have the basics", "A short call", "We walk through your current site, what customers need to do and which features matter most for launch."],
                ["After our call", "A written quote", "You get a breakdown of the pages, features, timeline and price. You can review the scope and ask for changes before we start."],
              ].map(([when, title, copy]) => (
                <li key={title}>
                  <span aria-hidden="true" data-timeline-dot />
                  <div data-reveal>
                    <small>{when}</small>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </section>
  );
}
