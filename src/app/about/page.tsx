import { ContactVideo } from "../contact/contact-video";
import { PageSchema } from "@/components/site/schema";
import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedWords } from "@/components/motion/title";
import { ContentBlocks } from "@/components/journal/content-blocks";
import "../blog/article.css";
import { availability } from "@/data/profile";
import { getPortfolio } from "@/lib/portfolio-content";


import { pageMetadata } from "@/lib/metadata";
import "./about.css";

export async function generateMetadata() {
  const { aboutPage } = await getPortfolio();
  return pageMetadata(aboutPage.seoTitle, aboutPage.seoDescription, "/about", aboutPage.portrait);
}
export default async function AboutPage() {
  const { projects, site, media, aboutPage: a } = await getPortfolio();
  const { principles, gallery } = a;
  const status = availability(a.status === "default" ? undefined : a.status);

  return (
    <article className="shell about-page">
      <PageSchema path="/about" type="AboutPage" name={a.seoTitle} />
      {/* About Introduction */}
      <header className="about-intro">
        <h1>
          <AnimatedWords text={a.heading} />
        </h1>

        <div>
          <p>{a.intro}</p>

          {a.introLabel && <Link href={a.introUrl} className="button button-dark">
            {a.introLabel}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>}
        </div>
      </header>

      {/* Profile Image */}
      <figure className="about-stage">
        <figcaption>
          <strong>{a.displayName}</strong>

          <span>{a.roleOverride || site.role}</span>

          {a.worksLabel && <Link className="text-link" href={a.worksUrl}>
            {a.worksLabel.replaceAll("{count}",String(projects.length))}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>}
        </figcaption>

        <div className="about-frame">
          <Image
            unoptimized={!a.portrait.startsWith("/images/")}
            src={a.portrait}
            alt={a.portraitAlt || `Portrait of ${a.displayName}`}
            fill
            preload
            sizes="(max-width: 760px) 92vw, (max-width: 1500px) 72vw, 1040px"
          />
        </div>
      </figure>

      {/* About Story */}
      <section className="about-story" aria-labelledby="about-story-title">
        <h2 id="about-story-title" data-reveal>
          {a.storyTitle}
        </h2>

        <div data-reveal>
          <p>{a.bioOverride || site.about}</p>

          <p>{a.story}</p>

          <div className="actions">
            {a.serviceLabel && <Link className="text-link" href={a.serviceUrl}>
              {a.serviceLabel}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>}
            {a.projectLabel && <Link className="text-link" href={a.projectUrl}>{a.projectLabel} ↗</Link>}
            {a.guideLabel && <a className="button button-outline" href={a.guideOverride || media.guide} download>
              <Download size={17} aria-hidden /> {a.guideLabel}
            </a>}
          </div>
        </div>
      </section>

      {/* Skills and Toolkit */}
      {a.skills.length > 0 && <>
      <h2 className="sr-only">{a.toolkitTitle}</h2>
      <div className="about-tools">
        {a.skills.map((group,i) => (
          <div key={i}>
            <h3>{group.title}</h3>
            <p>{group.items.join(" · ")}</p>
          </div>
        ))}
      </div>

      </>}
      {/* Work Principles */}
      {principles.length > 0 && <section
        className="about-principles"
        aria-labelledby="about-principles-title"
      >
        <div className="about-section-heading" data-reveal>
          <h2 id="about-principles-title">{a.principlesTitle}</h2>
          <p>{a.principlesIntro}</p>
        </div>

        <ol>
          {principles.map(({ label, title, detail }, index) => (
            <li key={index} data-about-principle>
              <p className="about-principle-label">
                <span aria-hidden="true">{String(index+1).padStart(2,"0")} / {String(principles.length).padStart(2,"0")}</span>
                {label}
              </p>

              <h3>
                <span className="sr-only">{title}</span>

                <span aria-hidden="true">
                  {title.split(" ").map((word, i) => (
                    <span key={i} data-about-word>
                      {word}{" "}
                    </span>
                  ))}
                </span>
              </h3>

              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </section>}

      {a.spotlightTitle && <section className="about-story" data-reveal>
        <h2>{a.spotlightTitle}</h2>
        <div>
          {a.spotlightText && <p>{a.spotlightText}</p>}
          {a.spotlightLabel && <Link className="text-link" href={a.spotlightUrl}>{a.spotlightLabel} ↗</Link>}
        </div>
      </section>}

      {/* Project Gallery */}
      {gallery.length > 0 && <section aria-labelledby="about-gallery-title">
        <div className="about-section-heading" data-reveal>
          <h2 id="about-gallery-title">{a.galleryTitle}</h2>

          {a.galleryLabel && <Link className="text-link" href={a.galleryUrl}>
            {a.galleryLabel}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>}
        </div>

        <div className="about-gallery" data-layout={a.layout}>
          {gallery.map(({ image, alt, caption, description }, i) => (
            <figure key={i} data-reveal data-reveal-delay={i * 0.07}>
              <div>
                <Image
                  unoptimized={!image.startsWith("/images/")}
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 760px) 93vw, 31vw"
                />
              </div>

              <figcaption>
                <strong>{caption}</strong>
                <p>{description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>}

      {a.blocks.length > 0 && <div className="article-body about-blocks">
        <ContentBlocks sections={a.blocks} />
      </div>}

      {/* Contact Section */}
      <section className="about-contact" aria-labelledby="about-contact-title">
        <div data-reveal>
          <h2 id="about-contact-title">
            {a.contactTitle.split(" ").slice(0, -1).join(" ")}{" "}
            <em>{a.contactTitle.split(" ").at(-1)}</em>
          </h2>

          {a.contactLabel && <Link className="button button-light" href={a.contactUrl}>
            {a.contactLabel}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>}

          {a.status !== "hidden" && <span className="status" data-status={status.status}>
            {a.statusLabel || status.label}
          </span>}
        </div>

        <figure data-image-reveal>
          <Image
            unoptimized={!a.contactImage.startsWith("/images/")}
            src={a.contactImage}
            alt={a.contactAlt}
            fill
            sizes="(max-width: 760px) 93vw, 43vw"
          />
          {a.contactMode === "video" && a.contactVideo && (
            <ContactVideo key={a.contactVideo} src={a.contactVideo} />
          )}
        </figure>
      </section>
    </article>
  );
}
