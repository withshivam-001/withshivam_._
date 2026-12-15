"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { workFilters, type Project } from "@/data/projects";
export function WorkBrowser({
  projects,
  intro,
}: {
  projects: Project[];
  intro: string;
}) {
  const [platform, setPlatform] = useState("All"),
    [view, setView] = useState("Grid");
  const group = (p: Project) => p.collection || "Other projects";
  const platforms = [
    "All",
    ...[...workFilters, "Other projects"].filter(name => projects.some(p => group(p) === name)),
  ];
  const visible = projects.filter(
    (p) => platform === "All" || group(p) === platform,
  );
  return (
    <>
      <header className="archive-intro">
        <div>
          <h1>Website and web app projects</h1>
          <span role="status">
            Showing {visible.length}{" "}
            {visible.length === 1 ? "project" : "projects"}
          </span>
        </div>
        <div>
          <p>{intro}</p>
          <p className="archive-note">Design concepts show a proposed solution and what I would test next.</p>
          <Link className="text-link" href="/contact">
            Discuss a similar project ↗
          </Link>
        </div>
      </header>
      <div className="archive-tools">
        <div role="group" aria-label="Filter by project type">
          {platforms.map((name) => (
            <button
              key={name}
              aria-pressed={name === platform}
              onClick={() => setPlatform(name)}
            >
              {name}{" "}
              <small>
                {name === "All"
                  ? projects.length
                  : projects.filter((p) => group(p) === name).length}
              </small>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Project layout">
          {["Grid", "Index"].map((x) => (
            <button
              key={x === "Index" ? "List" : x}
              onClick={() => setView(x)}
              aria-pressed={view === x}
            >
              {x === "Index" ? "List" : x}
            </button>
          ))}
        </div>
      </div>
      <div className="archive-results" data-view={view} key={platform + view}>
        {visible.map((p, i) => (
          <Link
            key={p.slug}
            href={"/works/" + p.slug}
            className="archive-piece"
            data-cursor-area="View case"
          >
            <div className="archive-cover">
              <Image
                src={p.cover}
                alt={p.coverAlt}
                fill
                sizes={
                  view === "Index"
                    ? "100px"
                    : "(max-width:640px) 94vw, (max-width:980px) 45vw, 31vw"
                }
                loading={i < 3 ? "eager" : "lazy"}
                unoptimized={p.cover.startsWith("https://")}
              />
            </div>
            <div>
              <h2>{p.title}</h2>
              <p className="archive-question">{p.description}</p>
              <p>
                {p.kind === "concept" ? "Concept · " : ""}{p.category} · {p.technologies[0]}
              </p>
            </div>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </>
  );
}
