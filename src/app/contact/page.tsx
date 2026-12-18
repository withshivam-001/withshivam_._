import { PageSchema } from "@/components/site/schema";
import { getPortfolio } from "@/lib/portfolio-content";
import Image from "next/image";
import { ContactVideo } from "./contact-video";
import Link from "next/link";
import { SocialLinks } from "@/components/site/footer";
import { ContactForm } from "@/features/contact/form";
import { contactMode } from "@/features/contact/delivery";

import { availability } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";
import "../services/offers.css";
export async function generateMetadata() {
  const {contactPage:c,media} = await getPortfolio();
  return pageMetadata(c.seoTitle,c.seoDescription,"/contact",c.nextImage || media.discoverImage);
}
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { site, panels, media, contactPage:c } = await getPortfolio();
  const email = c.email || site.email;
  const video = c.nextMode === "video" ? c.nextVideo : "";
  const nextHeading = <h2 id="next-heading" data-reveal>{c.nextHeading}</h2>;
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
      <PageSchema path="/contact" type="ContactPage" name={c.seoTitle} />
      <div className="brief-layout">
        <header className="brief-aside">
          <small>{c.label}　/　{c.availability || availability().label}</small>
          <h1>{c.heading}</h1>
          <p>{c.intro}</p>
          <a className="brief-mobile-start" href="#enquiry-form">{c.start} ↓</a>
          <a href={"mailto:" + email}>{email} ↗</a>
          <div id="socials">
            <SocialLinks />
          </div>
          <details className="brief-advice">
            <summary>{c.question}</summary>
            <p>{c.answer}</p>
          </details>
          {c.guideLabel && <a className="brief-guide" href={media.guide} download>{c.guideLabel} ↓</a>}
          {c.briefLabel && <Link className="brief-guide" href={c.briefUrl}>{c.briefLabel} ↗</Link>}
          {c.privacyLabel && <Link href={c.privacyUrl}>{c.privacyLabel}</Link>}
        </header>
        <ContactForm
          offers={offers}
          contactEmail={email}
          copy={{formHeadings:c.formHeadings,buttons:c.buttons,serviceHint:c.serviceHint,scopeHint:c.scopeHint,reviewHint:c.reviewHint}}
          key={initial}
          initialService={initial}
          mode={contactMode()}
        />
      </div>
      <section className="brief-next" data-video={!!video} aria-labelledby="next-heading">
        <div className="brief-next-visual">
          {video && nextHeading}
          <div className="brief-next-photo" data-image-reveal>
            <Image unoptimized src={c.nextImage || media.discoverImage} alt={c.nextAlt} fill
              sizes="(max-width: 800px) 94vw, 45vw" data-parallax={video ? undefined : true} />
            {video && <ContactVideo key={video} src={video} />}
          </div>
        </div>
        <div className="brief-next-copy">
          {!video && nextHeading}
          <div className="brief-next-steps" data-timeline>
            <span aria-hidden="true"><i data-timeline-fill /></span>
            <ol>
              {c.steps.map(({when, title, copy},index) => (
                <li key={index}>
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
