import { PageSchema } from "@/components/site/schema";
import { getPortfolio } from "@/lib/portfolio-content";
import Link from "next/link";

import { availability } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";
import { Showcase, Platforms } from "./showcase";
import "./offers.css";
export const metadata = pageMetadata(
  "Web Design & UI/UX Development Services | WithShivam",
  "Compare web design, app development, UI/UX, online store and website support services. See what each can include and choose a starting point.",
  "/services",
);
const phases = [
  [
    "Discover",
    "Which visitor task matters most?"
  ],
  [
    "Design",
    "Which screens and states need a review?"
  ],
  [
    "Build",
    "Which tools need to exchange information?"
  ],
  [
    "Launch",
    "What will your team update after handover?"
  ]
];
const faqs = [
  [
    "Can you take over a site built by someone else?",
    "Send me the public URL, the platform if you know it and the changes you need. I’ll review the setup before suggesting ongoing support."
  ],
  [
    "Which updates can a care plan cover?",
    "A plan can cover content changes, small fixes and performance checks. We agree on recurring tasks first and scope larger features separately."
  ],
  [
    "How do we choose the technology?",
    "Start with who will edit the site and which tools it needs to connect to. We can compare the options once we know what your team needs to manage."
  ],
  [
    "What affects the launch date?",
    "The number of pages, how ready the content is, review time and any integrations all affect timing. I’ll suggest a schedule for the first release."
  ],
  [
    "What do you need to prepare a quote?",
    "Tell me the main goal, essential pages or features, and any timing or budget constraints. If something is undecided, leave it open and we can discuss it."
  ],
  [
    "Can I enquire before I know my budget?",
    "Yes. Choose “Let’s discuss” in the form. Tell me what the first version needs to do and which parts could wait."
  ],
  [
    "Will I be able to update the site myself?",
    "Tell me which pages you need to edit. We can discuss a content management system and agree on what the handover will cover."
  ]
];
export default async function ServicesPage() {
  const { site, panels, media } = await getPortfolio();
  const offers = panels.services;
  return (
    <div className="shell inner-page offer-page">
      <PageSchema path="/services" type="CollectionPage" name="Design and development services" />
      <header className="offer-intro">
        <small>SERVICES　/　SHIVAM</small>
        <h1>{panels.pageHeading}</h1>
        <div>
          <p>{panels.pageIntro}</p>
          <Link className="offer-action" href="/contact">
            Describe your project <b>↗</b>
          </Link>
          <p><a className="text-link" href={media.guide} download>Services &amp; pricing (PDF) ↓</a></p>
        </div>
      </header>
      <nav className="offer-index" aria-label="Browse services">
        {offers.map((o, i) => (
          <a key={o.id} href={"#" + o.id}>
            <small>0{i + 1}</small>
            <strong>{o.title}</strong>
            <span>{o.timing}</span>
            <b>↓</b>
          </a>
        ))}
      </nav>
      <Showcase offers={offers} />
      <Platforms />
      <section className="offer-block">
        <small>THE PROCESS</small>
        <h2>What we’ll decide together</h2>
        <div className="offer-tiles phases">
          {phases.map(([t, d], i) => (
            <article key={t}>
              <small>0{i + 1}</small>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="offer-end">
        <div>
          <small>START A CONVERSATION</small>
          <h2>Have a project in mind?</h2>
          <p>Send your priorities and any timing constraints. I’ll follow up by email.</p>
          <Link className="offer-action" href="/contact">
            Request a project quote <b>↗</b>
          </Link>{" "}
          <a href={"mailto:" + site.email}>{site.email}</a>
        </div>
        <div className="offer-faq-list">
          {faqs.map(([q, a], i) => (
            <details key={q} name="service-faq" open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <small>{availability().label}</small>
        </div>
      </section>
    </div>
  );
}
