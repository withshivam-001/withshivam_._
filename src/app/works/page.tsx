import { PageHeading } from "@/components/motion/title";
import { ProjectShowcase } from "@/components/work/project-showcase";
import { demoProjects } from "@/data/demo-projects";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Work", "Development projects and design demos by Shivam.", "/works");

export default function WorksPage() {
  return (
    <section className="shell inner-page works-page">
      <PageHeading label="Portfolio" title="All work.">
        <nav aria-label="Work categories" className="work-jump-links">
          <a className="text-link" href="#projects">Projects ({projects.length})</a>
          <a className="text-link" href="#demo-projects">Demo projects ({demoProjects.length})</a>
        </nav>
      </PageHeading>
      <section className="work-group" id="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="work-heading">Projects.</h2>
        <ProjectShowcase items={projects} />
      </section>
      <section className="work-group" id="demo-projects" aria-labelledby="demos-heading">
        <div className="work-group-heading">
          <h2 id="demos-heading" className="work-heading">Demo projects.</h2>
          <p className="section-lead">Ten fictional briefs explored through case studies and interface mockups.</p>
        </div>
        <ProjectShowcase items={demoProjects} />
      </section>
    </section>
  );
}
