import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeading } from "@/components/motion/title";
import { ResumeDownload, Skills } from "@/components/sections/portfolio";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Résumé", "Projects, skills, and contact information for Shivam Vishwakarma.", "/resume");

export default function ResumePage() {
  return (
    <article className="shell inner-page resume-page">
      <PageHeading label="Résumé" title={profile.name}><p>{profile.role}</p></PageHeading>
      <div className="resume-summary">
        <p>{profile.summary}</p>
        <div className="actions"><ResumeDownload className="button button-dark" /><a className="button button-outline" href={profile.resume} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={17} aria-hidden="true" /></a></div>
      </div>
      <section className="resume-block">
        <h2>Selected projects</h2>
        <ul className="resume-projects">{projects.map((item) => (
          <li key={item.slug}><h3><Link href={"/works/" + item.slug}>{item.title} <ArrowUpRight size={16} aria-hidden="true" /></Link></h3><p>{item.description}</p><p>{item.technologies.join(" · ")}</p></li>
        ))}</ul>
      </section>
      <section className="resume-block"><h2>Technical skills</h2><Skills /></section>
      <section className="resume-block"><h2>Contact</h2><a className="text-link" href={"mailto:" + profile.email}>{profile.email}</a></section>
    </article>
  );
}
