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
      <section className="shell hero" aria-labelledby="home-heading">
        <div className="hero-inner">
          <div className="hero-visual">
            <h1 id="home-heading" className="hero-name">
              <span>{profile.displayName}</span>
            </h1>
          </div>
          <Avatar src={media.heroImage} key={media.heroImage} />
          <div className="hero-actions">
            <p className="eyebrow hero-role"><span className="eyebrow-line" />{site.role}</p>
            <div className="actions">
              <a href="#selected-work" className="button hero-work-button" data-magnetic>
                View my work <span className="hero-button-icon"><ArrowUpRight size={20} aria-hidden="true" /></span>
              </a>
              <Link href="/contact" className="hero-contact" prefetch={false}>Get in touch</Link>
            </div>
          </div>
          <aside className="hero-panel" aria-label="Introduction and résumé">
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
                <p className="eyebrow">Résumé</p>
                <div className="hero-cv-card">
                  <div className="hero-cv-profile">
                    <div><strong>{profile.displayName}</strong><p>{site.role}</p></div>
                  </div>
                  <a className="hero-resume-download" href={media.cv} download>Download CV <span><ArrowRight size={18} aria-hidden /></span></a>
                </div>
                <a href={media.cv} className="hero-resume">View PDF</a>
              </div>
              <div className="hero-panel-meta">
                <span className="status hero-status" data-status={status.status}>{status.label}</span>
                <Link href="/contact">Freelance enquiries</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="shell section-block intro-section" id="intro" aria-labelledby="intro-heading">
        <p className="eyebrow"><span className="eyebrow-line" />Introduction</p>
        <div>
          <h2 className="statement-heading" id="intro-heading" data-reveal>Thoughtful interfaces.<br /><em>Solid engineering.</em></h2>
          <p className="section-lead" data-reveal>{site.intro}</p>
        </div>
      </section>

      <section className="shell section-block" id="selected-work" aria-labelledby="works-heading">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow"><span className="eyebrow-line" />Portfolio</p><h2 className="work-heading" id="works-heading">Selected work.</h2></div>
          <Link className="text-link" href="/works">All projects <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <ProjectShowcase items={projects.slice(0,4)} stacked />
      </section>

      <HomeSections status={status} />
    </>
  );
}
