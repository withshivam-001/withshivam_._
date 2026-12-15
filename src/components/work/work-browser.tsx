"use client";

import { useState } from "react";
import { ArrowUpRight, Code2, LayoutGrid, List } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

const platformOf = (project: Project) => project.technologies[0] || "Custom code";

export function WorkBrowser({ projects, intro, email }: {
  projects: Project[];
  intro: string;
  email: string;
}) {
  const [platform, setPlatform] = useState("All");
  const [view, setView] = useState("Grid");
  const platforms = ["All", ...new Set(projects.map(platformOf))];
  const filtered = (name: string) => name === "All" ? projects : projects.filter(p => platformOf(p) === name);
  const visible = filtered(platform);
  const grid = view === "Grid";

  return (
    <>
      <header className="archive-intro">
        <h1>Work<sup role="status"><span className="sr-only">Showing </span>({visible.length})<span className="sr-only"> projects</span></sup></h1>
        <div>
          <p>{intro}</p>
          <Link href="/contact">Talk about your project</Link>
        </div>
      </header>
      <div className="archive-tools">
        <div className="archive-filters" role="group" aria-label="Filter by platform">
          <span>Platform</span>
          {platforms.map(name => (
            <button key={name} aria-pressed={platform === name} onClick={() => setPlatform(name)}>
              {name !== "All" && <Code2 size={14} aria-hidden />}
              {name}<small>{filtered(name).length}</small>
            </button>
          ))}
        </div>
        <div className="archive-switch" role="group" aria-label="Project layout">
          {["Grid", "Index"].map(name => (
            <button key={name} onClick={() => setView(name)} aria-pressed={view === name}>
              {name === "Index" ? <List size={15} aria-hidden /> : <LayoutGrid size={14} aria-hidden />}
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="archive-results" data-view={view} key={platform + view}>
        {!grid && (
          <div className="archive-columns" aria-hidden>
            <span>Project</span><span>Sector</span><span>Summary</span><span>Platform</span><span>Images</span>
          </div>
        )}
        {visible.map((p, i) => {
          const images = new Set([p.cover, ...(p.screenshots ?? []).map(image => image.src)]).size;
          return (
            <Link className="archive-piece" key={p.slug} href={"/works/" + p.slug}
              data-cursor-area={grid ? "View case" : undefined}
              style={{ animationDelay: Math.min(i, 4) * 65 + "ms" }}>
              <div className="archive-cover">
                <Image src={p.cover} alt={p.coverAlt} fill
                  onLoad={({ currentTarget }) => {
                    const frame = currentTarget.parentElement;
                    frame?.style.setProperty("--artwork", "url(" + JSON.stringify(currentTarget.currentSrc) + ")");
                  }}
                  sizes={grid ? "(max-width:640px) 94vw, (max-width:900px) 50vw, 58vw" : "(max-width:640px) 72px, 320px"}
                  loading={i < 2 ? "eager" : "lazy"} unoptimized={p.cover.startsWith("https://")} />
              </div>
              <h2>{p.title}</h2>
              {!grid && <><span className="archive-sector">{p.category}</span><p className="archive-summary">{p.description}</p></>}
              <span className="archive-platform">{platformOf(p)}</span>
              {grid ? (
                <p className="archive-detail">
                  <b>{images}</b> {images === 1 ? "image" : "images"} · {p.category}
                </p>
              ) : <span className="archive-count">{images}</span>}
              {!grid && <ArrowUpRight className="archive-open" aria-hidden />}
            </Link>
          );
        })}
      </div>
      <section className="archive-contact">
        <h2>Tell me what your website needs</h2>
        <a href={"mailto:" + email}>{email} <ArrowUpRight aria-hidden /></a>
      </section>
    </>
  );
}
