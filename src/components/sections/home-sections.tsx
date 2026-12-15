import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Faq } from "@/components/motion/faq";
import { HomeServices } from "@/components/sections/home-services";
import { ResumeDownload } from "@/components/sections/portfolio";
import { availability, profile } from "@/data/profile";
import { getPortfolio } from "@/lib/portfolio-content";

import { skills } from "@/data/services";
import "./home-sections.css";

const stages = [
  {
    "title": "Agree on the brief",
    "time": "Week 1",
    "description": "We choose the audience, the key action and the pages needed for launch.",
    "photo": true,
    "tone": "photo"
  },
  {
    "title": "Review the design",
    "time": "Weeks 2–3",
    "description": "You walk through the main pages and point out gaps before I build.",
    "photo": false,
    "tone": "dark"
  },
  {
    "title": "Build and test",
    "time": "Weeks 3–5",
    "description": "I connect the pages and forms, then check them on different screens and with a keyboard.",
    "photo": false,
    "tone": "light"
  },
  {
    "title": "Launch and hand over",
    "time": "Week 6",
    "description": "We check the live site and agree on any fixes or ongoing support.",
    "photo": true,
    "tone": "photo"
  }
];

export async function HomeSections({ status }: { status: ReturnType<typeof availability> }) {
  const tools = skills.flatMap(({ items }) => items).filter((item) => ["Figma", "TypeScript", "React", "Next.js", "Node.js", "GitHub"].includes(item));

  const {projects,site,panels,aboutPage,media}=await getPortfolio();
  return (
    <div className="home-editorial">
      <HomeServices panels={panels} />

      <section aria-labelledby="home-process-heading">
        <div className="home-section-heading" data-reveal>
          <h2 id="home-process-heading">What a six-week website project could look like</h2>
          <p>An example for a small website. The agreed scope, content and review time shape the schedule.</p>
        </div>
        <ol className="home-process-grid">
          {stages.map(({ title, time, description, photo, tone }, index) => (
            <li className="home-process-card" data-tone={tone} key={title} data-reveal data-reveal-delay={index % 2 * 0.08}>
              {photo && <div className="home-process-photo"><Image unoptimized src={index===0?media.discoverImage:media.launchImage} alt="" fill sizes="(max-width: 620px) 93vw, (max-width: 1350px) 56vw, 760px" /></div>}
              <div className="home-process-meta"><span aria-hidden="true">0{index + 1}</span><span>{time}</span></div>
              <div className="home-process-copy"><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="home-about" id="about" aria-labelledby="about-home-heading">
        <figure className="about-photo" data-reveal>
          <Image unoptimized src={aboutPage.homeImage} alt="Portrait of Shivam" fill sizes="(max-width: 760px) 80vw, (max-width: 1350px) 38vw, 500px" />
        </figure>
        <div data-reveal>
          <h2 className="home-editorial-title" id="about-home-heading">{aboutPage.homeTitle} <em>{aboutPage.homeSubtitle}</em></h2>
          <p>{site.about}</p>
          <Link className="text-link" href="/about">See how I work <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section id="resume" aria-labelledby="home-resume-heading">
        <div className="home-section-heading" data-reveal>
          <h2 id="home-resume-heading">Skills and résumé</h2>
          <p>For a closer look at my design and development work, view my skills and selected concepts in one place.</p>
        </div>
        <div className="home-resume-layout">
          <div className="home-resume-card" data-reveal>
            <p>{profile.displayName}</p>
            <h3>{site.role}</h3>
            <div className="actions"><ResumeDownload className="button home-primary-button" /><Link className="home-text-link" href="/resume">View résumé online <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
          </div>
          <dl className="home-resume-list" data-reveal>
            <div><dt>Focus</dt><dd><strong>Design and full-stack development</strong><p>{site.summary}</p></dd></div>
            {projects.slice(0,2).map(({ slug, title, description, category }) => (
              <div key={slug}><dt>{category}</dt><dd><Link href={`/works/${slug}`}>{title} <ArrowUpRight size={14} aria-hidden="true" /></Link><p>{description}</p></dd></div>
            ))}
            <div><dt>Tools</dt><dd><ul className="tag-list">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></dd></div>
          </dl>
        </div>
      </section>

      <section className="home-faq" aria-labelledby="faq-heading">
        <div data-reveal>
          <h2 className="home-editorial-title" id="faq-heading">Before we start</h2>
          <div className="home-faq-note">
            <Image unoptimized src={media.heroImage} alt="" width={56} height={56} />
            <div><p>Still deciding what you need?</p><Link href="/contact">Ask a project question <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
          </div>
        </div>
        <div data-reveal><Faq /></div>
      </section>

      <section className="home-contact" id="contact" aria-labelledby="home-contact-heading">
        <div className="home-contact-card" data-reveal>
          <h2 id="home-contact-heading">What should your next website <em>help people do?</em></h2>
          <p>Send a brief, a link or one problem you want to solve.</p>
          <div className="home-contact-actions">
            <Link href="/contact" className="button home-primary-button" data-magnetic>Start a project <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <div><span className="status" data-status={status.status}>{status.label}</span><a href={`mailto:${site.email}`}>{site.email}</a></div>
          </div>
        </div>
        <figure className="home-contact-portrait" data-reveal>
          <Image unoptimized src={media.heroImage} alt="Portrait of Shivam" fill sizes="(max-width: 760px) 93vw, (max-width: 1350px) 44vw, 600px" />
        </figure>
      </section>
    </div>
  );
}
