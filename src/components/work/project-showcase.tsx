import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { WorkStack } from "./work-stack";
import "./selected-work.css";

const number = (n: number) => String(n).padStart(2, "0");

export function ProjectShowcase({ items }: { items: Project[] }) {
  return (
    <WorkStack>
      {items.map((project, index) => {
        const href = "/works/" + project.slug;
        const count = project.features.length;
        return (
          <article className="work-item" key={project.slug}>
            <Link className="work-visual" href={href} prefetch={false}
              data-cursor-area="View case" aria-label={"View " + project.title + " case study"}>
              <Image src={project.cover} alt={project.coverAlt} width={1280} height={853}
                unoptimized={project.cover.startsWith("https://")}
                sizes="(max-width: 900px) 94vw, (max-width: 1600px) 55vw, 880px" />
            </Link>
            <div className="work-info">
              <div className="work-index">
                <span>{number(index + 1)} / {number(items.length)}</span>
                <span>{project.kind === "concept" ? "Concept" : "Case study"}</span>
              </div>
              <div>
                <h3>{project.title}</h3>
                <p className="work-category">{project.category}</p>
                <p className="work-description">{project.description}</p>
                <ul className="work-tags">
                  {project.technologies.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
              <div className="work-actions">
                {count > 0 && <p><strong>{count}</strong>{count === 1 ? "Key feature" : "Key features"}</p>}
                <Link className="work-case-link" href={href} prefetch={false}
                  aria-label={"View case study for " + project.title}>
                  View case study <span><ArrowRight size={17} aria-hidden /></span>
                </Link>
                {(project.repository || project.live) && <div className="work-external">
                  {project.repository && <a href={project.repository} target="_blank" rel="noreferrer">GitHub ↗</a>}
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live preview ↗</a>}
                </div>}
              </div>
            </div>
          </article>
        );
      })}
    </WorkStack>
  );
}
