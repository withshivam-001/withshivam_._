"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";
export function WorkBrowser({
  projects,
  intro,
}: {
  projects: Project[];
  intro: string;
}) {
  const [platform, setPlatform] = useState("All"),
    [view, setView] = useState("Grid");
  const platforms = [
    "All",
    ...new Set(projects.map((p) => p.technologies[0]).filter(Boolean)),
  ];
  const visible = projects.filter(
    (p) => platform === "All" || p.technologies[0] === platform,
  );
  return (
    <>
      <header className="archive-intro">
        <div>
          <h1>Work</h1>
          <span role="status">
            Showing {visible.length}{" "}
            {visible.length === 1 ? "project" : "projects"}
          </span>
        </div>
        <div>
          <p>{intro}</p>
          <Link className="text-link" href="/contact">
            Talk about your project ↗
          </Link>
        </div>
      </header>
      <div className="archive-tools">
        <div role="group" aria-label="Filter by platform">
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
                  : projects.filter((p) => p.technologies[0] === name).length}
              </small>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Project layout">
          {["Grid", "Index"].map((x) => (
            <button
              key={x}
              onClick={() => setView(x)}
              aria-pressed={view === x}
            >
              {x}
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
          >
            <div className="archive-cover" data-cursor-area>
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
              <p>
                {p.category} · {p.technologies[0]}
              </p>
            </div>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </>
  );
}
