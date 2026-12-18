"use client";

import { useEffect, useRef, useState } from "react";

export function Contents({ headings }: { headings: string[] }) {
  const panel = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState("");
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1051px)");
    function resize() {
      if (panel.current) panel.current.open = desktop.matches;
    }
    resize();
    const sections = Array.from(document.querySelectorAll(".reading-page section[id]"));
    function track() {
      let id = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top > 150) break;
        id = section.id;
      }
      setActive(id);
    }
    track();
    desktop.addEventListener("change", resize);
    window.addEventListener("scroll", track, { passive:true });
    return () => {
      desktop.removeEventListener("change", resize);
      window.removeEventListener("scroll", track);
    };
  }, [headings]);

  useEffect(() => {
    const nav = panel.current?.parentElement;
    const link = panel.current?.querySelector<HTMLAnchorElement>("[aria-current]");
    if (nav && link && nav.scrollHeight > nav.clientHeight) {
      nav.scrollTo({ top: link.offsetTop - nav.clientHeight / 3 });
    }
  }, [active]);

  return <nav className="reading-nav" aria-label="Article contents">
    <details ref={panel}>
      <summary>Contents</summary>
      {headings.map((heading, i) => heading && (
        <a key={i} href={"#section-" + i} aria-current={active === "section-" + i ? "location" : undefined}>
          {heading}
        </a>
      ))}
    </details>
  </nav>;
}
