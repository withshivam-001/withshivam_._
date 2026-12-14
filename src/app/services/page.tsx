import { getPortfolio } from "@/lib/portfolio-content";
import Link from "next/link";

import { availability } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";
import { Showcase, Platforms } from "./showcase";
import "./offers.css";
export const metadata = pageMetadata(
  "Services",
  "Website design, development and ongoing care with Shivam.",
  "/services",
);
const phases = [
  ["Discover", "Agree on goals, content and scope."],
  ["Design", "Explore layouts and review a working prototype."],
  ["Build", "Bring the design into the browser and test it."],
  ["Launch", "Publish, hand over and plan ongoing care."],
];
const faqs = [
  [
    "Can you look after an existing site?",
    "Yes. Send its address and the changes you have in mind. I’ll review the setup before proposing a care plan.",
  ],
  [
    "What does ongoing care include?",
    "We agree on a list of routine updates, checks and fixes. Larger additions can be scoped separately.",
  ],
  [
    "Which platform should I choose?",
    "That depends on your content, integrations and who will maintain the site. We can compare options during discovery.",
  ],
  [
    "How long will my project take?",
    "I’ll suggest a schedule once we’ve reviewed the pages, features and content.",
  ],
  [
    "How do I get a quote?",
    "Use the enquiry form to share your goals, preferred timing and budget. I’ll reply by email.",
  ],
];
export default async function ServicesPage() {
  const { site, panels } = await getPortfolio();
  const offers = panels.services;
  return (
    <div className="shell inner-page offer-page">
      <header className="offer-intro">
        <small>SERVICES　/　SHIVAM</small>
        <h1>{panels.pageHeading}</h1>
        <div>
          <p>{panels.pageIntro}</p>
          <Link className="offer-action" href="/contact">
            Start a project <b>↗</b>
          </Link>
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
        <h2>From first call to launch</h2>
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
          <h2>What does your site need next?</h2>
          <Link className="offer-action" href="/contact">
            Request a quote <b>↗</b>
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
