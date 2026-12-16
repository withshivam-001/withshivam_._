"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Panels } from "@/data/editorial";

export function Showcase({ offers }: { offers: Panels["services"] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    function measure() {
      frame = 0;
      let index = 0;
      offers.forEach((o, i) => {
        const el = document.getElementById(o.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45)
          index = i;
      });
      setActive(index);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [offers]);
  return (
    <div className="offer-spread">
      <figure className="offer-preview">
        {offers.map((o, i) => (
          <Image
            key={o.id}
            unoptimized={o.image.startsWith("https://")}
            src={o.image}
            fill
            sizes="min(36.6vw, 41rem)"
            alt={active === i ? o.alt : ""}
            data-active={i === active}
          />
        ))}
        <div className="offer-rail" aria-hidden>
          {offers.map((o, i) => (
            <i key={o.id} data-current={i <= active} />
          ))}
        </div>
        <figcaption>
          0{active + 1} / 05　·　{offers[active].title}
        </figcaption>
      </figure>
      <div>
        {offers.map((o, i) => (
          <section id={o.id} className="offer-panel" key={o.id}>
            <small>0{i + 1} / 05</small>
            <h2>{o.title}</h2>
            <p>{o.lead}</p>
            <Image
              className="offer-mobile"
              unoptimized={o.image.startsWith("https://")}
              src={o.image}
              sizes="94vw"
              width={800}
              height={560}
              alt={o.alt}
            />
            <dl className="offer-facts">
              <div>
                <dt>Best time to involve me</dt>
                <dd>{o.timing}</dd>
              </div>
              <div>
                <dt>Tools and methods</dt>
                <dd>{o.stack}</dd>
              </div>
            </dl>
            <ul>
              {o.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="service-options">
              <Link className="text-link" href={"/services/" + o.slug}>{o.headline} ↗</Link>
              <Link className="offer-action" href={"/contact?service=" + o.id}>{o.action} <b aria-hidden>↗</b></Link>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
const tools = [
  ["Figma", "Marketing sites", "Page layouts and interactive prototypes"],
  ["Next.js", "Marketing sites", "Responsive sites with searchable content"],
  ["React", "Stores", "Product browsing and shopping interfaces"],
  ["Node.js", "Stores", "Checkout and order integrations"],
  ["TypeScript", "Custom apps", "Maintainable application code"],
  ["PostgreSQL", "Custom apps", "Structured data for web applications"],
];
export function Platforms() {
  const [filter, set] = useState("All");
  return (
    <section className="offer-block">
      <small>TOOLKIT</small>
      <h2>What will your team need to manage?</h2>
      <div className="offer-filters">
        {["All", "Marketing sites", "Stores", "Custom apps"].map((x) => (
          <button key={x} aria-pressed={filter === x} onClick={() => set(x)}>
            {x}
          </button>
        ))}
      </div>
      <p className="tool-decision">{filter === "All" ? "Choose a project type to see the decisions behind the tools." : ({
        "Marketing sites": "Who will update the pages and how often? I can plan layouts in Figma and build responsive pages with Next.js.",
        "Stores": "Where do product, payment and order details need to go? React and Node.js can connect those steps.",
        "Custom apps": "Who can view or change each record? TypeScript and PostgreSQL are two tools I use to build those rules into an app.",
      } as Record<string,string>)[filter]}</p>
      <div className="offer-tiles">
        {tools
          .filter((x) => filter === "All" || x[1] === filter)
          .map(([name, group, detail]) => (
            <article key={name}>
              <small>{group}</small>
              <h3>{name}</h3>
              <p>{detail}</p>
            </article>
          ))}
      </div>
    </section>
  );
}
