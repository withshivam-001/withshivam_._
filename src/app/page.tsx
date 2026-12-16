import { PageSchema } from "@/components/site/schema";
import type { CSSProperties } from "react";
import { getPortfolio } from "@/lib/portfolio-content";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { HomeSections } from "@/components/sections/home-sections";
import { Avatar } from "@/components/three/avatar";
import { ProjectShowcase } from "@/components/work/project-showcase";

import { availability, profile } from "@/data/profile";

export default async function Home() {
  const {projects,site,media}=await getPortfolio();
  const status = availability();

  return (
    <>
      <PageSchema path="/" name="Shivam | Web design and development" />
      <section className="shell hero" aria-labelledby="home-heading">
        <div className="hero-inner">
          <div className="hero-visual">
            <h1 id="home-heading" className="hero-name" aria-label={profile.displayName + " — Web designer and " + site.role}>
              {[...profile.displayName].map((letter, index) => (
                <span key={index} aria-hidden="true" style={{ "--offset": index * 50 + "ms" } as CSSProperties}>{letter}</span>
              ))}
            </h1>
          </div>
          <Avatar src={media.heroImage} key={media.heroImage} />
          <div className="hero-actions">
            <p className="eyebrow hero-role" aria-hidden="true"><span className="eyebrow-line" />{site.role}</p>
            <div className="actions">
              <Link href="/contact" className="button hero-work-button" data-magnetic>
                Start a project <span className="hero-button-icon"><ArrowUpRight size={20} aria-hidden="true" /></span>
              </Link>
              <a href="#selected-work" className="hero-contact">Explore my work</a>
            </div>
          </div>
          <aside className="hero-panel" aria-label="Introduction and services">
            <nav className="hero-panel-nav" aria-label="Explore the portfolio">
              <Link href="/works">Work</Link>
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
            </nav>
            <div className="hero-intro">
              <p className="hero-summary">Hi, I’m <strong>{profile.displayName}</strong>.{" "}
                {site.hero.split("**").map((text,index)=>index % 2 ? <strong key={index}>{text}</strong> : text)}
              </p>
              <ul className="hero-strengths">
                {site.strengths.split(/\r?\n/).filter(Boolean).map((line,index)=><li key={index}>{line}</li>)}
              </ul>
            </div>
            <div className="hero-panel-bottom">
              <div className="hero-cv">
                <p className="eyebrow">Business guide</p>
                <div className="hero-cv-card">
                  <div className="hero-cv-profile">
                    <div><strong>Services &amp; pricing</strong><p>What I build and how to budget</p></div>
                  </div>
                  <a className="hero-resume-download" href={media.guide} download>Download guide (PDF) <span><ArrowRight size={18} aria-hidden /></span></a>
                </div>
                <Link href="/services" className="hero-resume">Explore services</Link>
              </div>
              <div className="hero-panel-meta">
                <span className="status hero-status" data-status={status.status}>{status.label}</span>
                <Link href="/contact">Send a brief</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="shell section-block intro-section" id="intro" aria-labelledby="intro-heading">
        <p className="eyebrow"><span className="eyebrow-line" />Introduction</p>
        <div>
          <h2 className="statement-heading" id="intro-heading" data-reveal>From a rough idea to <em>a working screen</em></h2>
          <p className="section-lead" data-reveal>{site.intro}</p>
          <Link href="/works/tempo-room" className="text-link">See the Tempo Room booking concept <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
      </section>

      <section className="shell project-starts" aria-labelledby="starting-points" data-reveal>
        <h2 id="starting-points">Which starting point fits your project?</h2>
        <div>
          <Link href="/services/responsive-web-development">I need a page plan <span>Website design ↗</span></Link>
          <Link href="/services/full-stack-development">I have a prototype <span>Full-stack development ↗</span></Link>
          <Link href="/services/website-optimization">I need to fix a live site <span>Website care ↗</span></Link>
        </div>
      </section>
      <section className="shell section-block" id="selected-work" aria-labelledby="works-heading">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow"><span className="eyebrow-line" />Portfolio</p><h2 className="work-heading" id="works-heading">Selected website and app concepts</h2></div>
          <Link className="text-link" href="/works">Browse all projects <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <p className="selection-lead">Four examples of how I approach search, invoicing, product choice and planning.</p>
        <ProjectShowcase items={projects.slice(0,4)} stacked />
      </section>

      <HomeSections status={status} />
    </>
  );
}
