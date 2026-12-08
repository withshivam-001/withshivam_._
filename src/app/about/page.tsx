
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedWords } from "@/components/motion/title";
import { ResumeDownload } from "@/components/sections/portfolio";
import { availability, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import "./about.css";

const PROFILE_IMAGE = "/images/profile/profilepic.webp";

export const metadata = pageMetadata(
  "About",
  profile.about,
  "/about",
  PROFILE_IMAGE,
);

const principles = [
  {
    label: "Clarity",
    title: "Give every screen a clear next step.",
    detail:
      "I start with the task someone came to do, then shape the content and navigation around it.",
  },
  {
    label: "Accessibility",
    title: "Make room for different ways of using the web.",
    detail:
      "I check keyboard paths, focus states, contrast, and touch targets as the interface takes shape.",
  },
  {
    label: "Craft",
    title: "Work through the states between the screens.",
    detail:
      "Loading, empty results, and errors deserve the same attention as the first impression.",
  },
  {
    label: "Performance",
    title: "Keep the experience quick on everyday devices.",
    detail:
      "I check image sizes, page weight, and responsiveness before handing over a build.",
  },
];

const gallery = [
  {
    image: "/images/process/discover.webp",
    alt: "Two people reviewing interface sketches at a table",
    caption: "Sketch the flow",
    description: "Start with the decisions a visitor needs to make.",
  },
  {
    image: "/images/projects/fieldnotes.webp",
    alt: "The Fieldnotes interface on a desktop monitor",
    caption: "Prototype the interface",
    description:
      "Explore how the content, layout, and interactions fit together.",
  },
  {
    image: "/images/process/launch.webp",
    alt: "A website displayed on a laptop and a phone",
    caption: "Check the real experience",
    description:
      "Walk through the same task on a phone and a larger screen.",
  },
];

export default function AboutPage() {
  const status = availability();

  return (
    <article className="shell about-page">

      {/* About Introduction */}
      <header className="about-intro">
        <h1>
          <AnimatedWords text="I design interfaces and build the apps behind them." />
        </h1>

        <div>
          <p>
            I’m {profile.displayName}, a full-stack developer and UI/UX
            designer. I work from the first Figma prototype through the details
            of a working release.
          </p>

          <Link href="/contact" className="button button-dark">
            Start a project
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Profile Image */}
      <figure className="about-stage">
        <figcaption>
          <strong>{profile.displayName}</strong>

          <span>{profile.role}</span>

          <Link className="text-link" href="/works">
            {projects.length} selected projects
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </figcaption>

        <div className="about-frame">
          <Image
            src={PROFILE_IMAGE}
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
          From prototype to production
        </h2>

        <div data-reveal>
          <p>{profile.about}</p>

          <p>
            I like being involved on both sides of a project. A design decision
            about a form, a filter, or a loading state often changes how the
            data and code need to work.
          </p>

          <div className="actions">
            <Link className="text-link" href="/resume">
              View résumé
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>

            <ResumeDownload />
          </div>
        </div>
      </section>

      {/* Skills and Toolkit */}
      <div className="about-tools" aria-label="My toolkit">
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
          <h2 id="about-principles-title">What guides my work</h2>
          <p>Four checks I return to before a project goes live.</p>
        </div>

        <ol>
          {principles.map(({ label, title, detail }, index) => (
            <li key={label} data-about-principle>
              <p className="about-principle-label">
                <span aria-hidden="true">
                  0{index + 1} / 04
                </span>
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

      {/* Project Gallery */}
      <section aria-labelledby="about-gallery-title">
        <div className="about-section-heading" data-reveal>
          <h2 id="about-gallery-title">Inside the process</h2>

          <Link className="text-link" href="/works">
            Explore my work
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="about-gallery">
          {gallery.map(
            ({ image, alt, caption, description }, i) => (
              <figure
                key={image}
                data-reveal
                data-reveal-delay={i * 0.07}
              >
                <div>
                  <Image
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
            ),
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section
        className="about-contact"
        aria-labelledby="about-contact-title"
      >
        <div data-reveal>
          <h2 id="about-contact-title">
            What would you like to <em>build?</em>
          </h2>

          <Link className="button button-light" href="/contact">
            Start a project
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>

          <span className="status" data-status={status.status}>
            {status.label}
          </span>
        </div>

        <figure data-image-reveal>
          <Image
            src="/images/process/launch.webp"
            alt="Reviewing a responsive website before launch"
            fill
            sizes="(max-width: 760px) 93vw, 43vw"
          />
        </figure>
      </section>

    </article>
  );
}
