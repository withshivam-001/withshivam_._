import { PageSchema } from "@/components/site/schema";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedWords } from "@/components/motion/title";
import { GuideDownload } from "@/components/sections/portfolio";
import { availability, profile } from "@/data/profile";
import { getPortfolio } from "@/lib/portfolio-content";

import { skills } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import "./about.css";

export async function generateMetadata() {
  const { aboutPage } = await getPortfolio();
  return pageMetadata("About Shivam | UI/UX designer & web developer", "See how I turn a Figma prototype into a working interface and check navigation, keyboard use, error states and performance before launch.", "/about", aboutPage.portrait);
}
export default async function AboutPage() {
  const { projects, site, aboutPage: a } = await getPortfolio();
  const { principles, gallery } = a;
  const status = availability();

  return (
    <article className="shell about-page">
      <PageSchema path="/about" type="AboutPage" name="About Shivam" />
      {/* About Introduction */}
      <header className="about-intro">
        <h1>
          <AnimatedWords text={a.heading} />
        </h1>

        <div>
          <p>{a.intro}</p>

          <Link href="/contact" className="button button-dark">
            Discuss your project
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Profile Image */}
      <figure className="about-stage">
        <figcaption>
          <strong>{profile.displayName}</strong>

          <span>{site.role}</span>

          <Link className="text-link" href="/works">
            Browse all {projects.length} projects
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </figcaption>

        <div className="about-frame">
          <Image
            unoptimized={!a.portrait.startsWith("/images/")}
            src={a.portrait}
            alt={`Portrait of ${profile.displayName}`}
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
          <p>{site.about}</p>

          <p>{a.story}</p>

          <div className="actions">
            <Link className="text-link" href="/services">
              Explore services
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>

            <Link className="text-link" href="/works/tempo-room">View the booking concept ↗</Link>
            <GuideDownload />
          </div>
        </div>
      </section>

      {/* Skills and Toolkit */}
      <h2 className="sr-only">My toolkit</h2>
      <div className="about-tools">
        {skills.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <p>{group.items.join(" · ")}</p>
          </div>
        ))}
      </div>

      {/* Work Principles */}
      <section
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
                <span aria-hidden="true">0{index + 1} / 04</span>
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
      </section>

      <section className="about-story" data-reveal>
        <h2>A design decision up close</h2>
        <div>
          <p>What happens when a saved place moves to a different day? In the Wayfind concept, a traveller can use move controls alongside dragging. I would test both paths with the same itinerary.</p>
          <Link className="text-link" href="/works/wayfind">Explore Wayfind ↗</Link>
        </div>
      </section>

      {/* Project Gallery */}
      <section aria-labelledby="about-gallery-title">
        <div className="about-section-heading" data-reveal>
          <h2 id="about-gallery-title">{a.galleryTitle}</h2>

          <Link className="text-link" href="/works/fieldnotes">
            Explore the Fieldnotes concept
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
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
      </section>

      {/* Contact Section */}
      <section className="about-contact" aria-labelledby="about-contact-title">
        <div data-reveal>
          <h2 id="about-contact-title">
            {a.contactTitle.split(" ").slice(0, -1).join(" ")}{" "}
            <em>{a.contactTitle.split(" ").at(-1)}</em>
          </h2>

          <Link className="button button-light" href="/contact">
            Send a project brief
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>

          <span className="status" data-status={status.status}>
            {status.label}
          </span>
        </div>

        <figure data-image-reveal>
          <Image
            unoptimized={!a.contactImage.startsWith("/images/")}
            src={a.contactImage}
            alt=""
            fill
            sizes="(max-width: 760px) 93vw, 43vw"
          />
        </figure>
      </section>
    </article>
  );
}
