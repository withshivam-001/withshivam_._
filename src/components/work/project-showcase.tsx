import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tag-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ProjectCover({
  project,
  priority = false,
  sizes,
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className="project-cover" data-image-reveal>
      <div className="project-image" data-parallax>
        <Image
          src={project.cover}
          unoptimized={project.cover.startsWith("https://")}
          alt={project.coverAlt}
          fill
          sizes={
            sizes ??
            (priority
              ? "(max-width: 1380px) 93vw, 1280px"
              : "(max-width: 784px) 93vw, (max-width: 1630px) 46vw, 736px")
          }
          preload={priority}
        />
      </div>
    </div>
  );
}

export function ProjectShowcase({
  items,
  stacked = false,
}: {
  items: Project[];
  stacked?: boolean;
}) {
  return (
    <div className={stacked ? "work-list work-stack" : "work-list"}>
      {items.map((project, index) => {
        const href = "/works/" + project.slug;

        return (
          <article
            className="work-item"
            key={project.slug}
            style={
              stacked
                ? ({ "--stack-index": index } as CSSProperties)
                : undefined
            }
          >
            <Link
              className="work-visual"
              data-cursor-area="View case"
              href={href}
              prefetch={false}
              aria-label={"View " + project.title + " case study"}
            >
              <ProjectCover
                project={project}
                sizes={
                  stacked
                    ? "(max-width: 784px) 93vw, (max-width: 1630px) 57vw, 920px"
                    : undefined
                }
              />
              <span className="work-visual-icon" aria-hidden="true">
                <ArrowUpRight size={21} />
              </span>
            </Link>
            <div className="work-info">
              <p className="eyebrow work-index">{project.kind === "concept" ? "Concept · " : ""}{project.category}</p>
              <h3>{project.title}</h3>
              <p className="work-description">{project.description}</p>
              <Tags items={project.technologies} />
              <div className="work-links">
                <Link className="work-case-link" href={href} prefetch={false}>
                  {project.kind === "concept" ? "Explore " + project.title : "View case study"} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                {project.repository && (
                  <a href={project.repository} target="_blank" rel="noreferrer">
                    GitHub <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    Live preview <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
