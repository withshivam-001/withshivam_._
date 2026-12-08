import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/motion/title";
import { ProjectCover, Tags } from "@/components/work/project-showcase";
import { allProjects } from "@/data/demo-projects";
import { pageMetadata } from "@/lib/metadata";

type Context = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return allProjects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Context): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.title, project.description, "/works/" + slug, project.cover);
}

export default async function ProjectPage({ params }: Context) {
  const { slug } = await params;
  const index = allProjects.findIndex((item) => item.slug === slug);
  const project = allProjects[index];
  if (!project) notFound();
  const next = allProjects[(index + 1) % allProjects.length];
  const isDemo = project.kind === "demo";

  return (
    <article className="shell inner-page work-detail">
      <Link href={isDemo ? "/works#demo-projects" : "/works"} className="back-link">← {isDemo ? "All demos" : "All projects"}</Link>
      <PageHeading label={isDemo ? "Demo project · " + project.category : project.category} title={project.title}><p>{project.description}</p></PageHeading>
      <figure className="detail-cover">
        <ProjectCover project={project} priority />
        <figcaption>{isDemo ? "Illustrated interface concept" : "Illustrated project cover"}</figcaption>
      </figure>
      <div className="detail-layout">
        <aside className="detail-meta" aria-label="Project details">
          <h2 className="eyebrow">{isDemo ? "Proposed technologies" : "Technologies"}</h2>
          <Tags items={project.technologies} />
          {(project.repository || project.live) && <div className="actions">
            {project.repository && <a className="button button-dark" href={project.repository} target="_blank" rel="noreferrer">GitHub repository <ArrowUpRight size={17} aria-hidden="true" /></a>}
            {project.live && <a className="button button-outline" href={project.live} target="_blank" rel="noreferrer">Live preview <ArrowUpRight size={17} aria-hidden="true" /></a>}
          </div>}
        </aside>
        <div className="detail-prose">
          <section data-reveal><h2>The problem</h2><p>{project.problem}</p></section>
          <section data-reveal><h2>The objective</h2><p>{project.objective}</p></section>
          <section data-reveal><h2>Features</h2><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>
          <section data-reveal><h2>Development approach</h2><p>{project.approach}</p></section>
          {project.screenshots?.length ? <section><h2>Application screenshots</h2>{project.screenshots.map(({ src, alt }) => <figure className="article-image" key={src}><Image src={src} alt={alt} fill sizes="(max-width: 760px) 94vw, 55vw" /></figure>)}</section> : null}
        </div>
      </div>
      <Link className="next-link" href={"/works/" + next.slug}><div><span className="eyebrow">Next project</span><span>{next.title}</span></div><ArrowUpRight size={32} aria-hidden="true" /></Link>
    </article>
  );
}
