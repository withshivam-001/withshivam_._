import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HomeSections } from "@/components/sections/home-sections";
import { ResumeDownload } from "@/components/sections/portfolio";
import { Avatar } from "@/components/three/avatar";
import { ProjectShowcase } from "@/components/work/project-showcase";
import { featuredProjects } from "@/data/demo-projects";
import { availability, profile } from "@/data/profile";

export default function Home() {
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
          <Avatar />
          <div className="hero-actions">
            <p className="eyebrow hero-role"><span className="eyebrow-line" />{profile.role}</p>
            <div className="actions">
              <a href="#selected-work" className="button hero-work-button" data-magnetic>
                View my work <span className="hero-button-icon"><ArrowUpRight size={20} aria-hidden="true" /></span>
              </a>
              <Link href="/contact" className="hero-contact" prefetch={false}>Get in touch</Link>
            </div>
          </div>
          <aside className="hero-panel" aria-label="Introduction and résumé">
            <div className="hero-intro">
              <p className="hero-summary">Hi, I’m <strong>{profile.displayName}</strong>. I design <strong>clear interfaces</strong> and build the web apps behind them.</p>
              <ul className="hero-strengths">
                <li>Accessible interfaces</li>
                <li>Responsive layouts</li>
                <li>Full-stack development</li>
              </ul>
            </div>
            <div className="hero-panel-bottom">
              <div className="hero-cv">
                <p className="eyebrow"><span className="eyebrow-line" />Résumé</p>
                <div className="hero-cv-card">
                  <div className="hero-cv-profile">
                    <Image src={profile.portrait} alt="" width={48} height={48} />
                    <div><strong>{profile.displayName}</strong><p>{profile.shortRole}</p></div>
                  </div>
                  <ResumeDownload className="button button-dark hero-resume-download" />
                </div>
                <Link href="/resume" className="hero-resume" prefetch={false}>View résumé</Link>
              </div>
              <div className="hero-panel-meta">
                <span className="status hero-status" data-status={status.status}>{status.label}</span>
                <a href="#intro" className="scroll-link"><ArrowDown size={16} aria-hidden="true" /> Explore below</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="shell section-block intro-section" id="intro" aria-labelledby="intro-heading">
        <p className="eyebrow"><span className="eyebrow-line" />Introduction</p>
        <div>
          <h2 className="statement-heading" id="intro-heading" data-reveal>Thoughtful interfaces.<br /><em>Solid engineering.</em></h2>
          <p className="section-lead" data-reveal>I like solving problems where the design and the code inform each other. My focus is on clear user flows, useful interfaces, and software that’s easy to work on after it ships.</p>
        </div>
      </section>

      <section className="shell section-block" id="selected-work" aria-labelledby="works-heading">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow"><span className="eyebrow-line" />Portfolio</p><h2 className="work-heading" id="works-heading">Selected work.</h2></div>
          <Link className="text-link" href="/works">All projects <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <ProjectShowcase items={featuredProjects} stacked />
      </section>

      <HomeSections status={status} />
    </>
  );
}
