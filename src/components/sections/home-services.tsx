"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { Panels } from "@/data/editorial";
export function HomeServices({ panels }: { panels: Panels }) {
  const { services } = panels;
  const [selected, setSelected] = useState(0);
  const service = services[selected];

  return (
    <section id="services" aria-labelledby="home-services-heading">
      <div className="home-section-heading" data-reveal>
        <h2 id="home-services-heading">{panels.heading}</h2>
        <div>
          <p>{panels.intro}</p>
          <Link className="text-link" href="/services">
            Compare all services <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="home-services-layout" data-reveal>
        <ul
          className="home-service-list"
          aria-label="Choose a service to preview"
        >
          {services.map(({ title, description, slug }, index) => (
            <li key={slug}>
              <button
                className="home-service-button"
                type="button"
                aria-pressed={selected === index}
                aria-controls="home-service-preview"
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") setSelected(index);
                }}
                onFocus={() => setSelected(index)}
                onClick={() => setSelected(index)}
              >
                <span className="home-service-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="home-service-title">{title}</span>
                <span className="home-service-description">{description}</span>
              </button>
            </li>
          ))}
        </ul>
        <figure className="home-service-preview" id="home-service-preview">
          {services.map(({ image, alt, tone }, index) => (
            <div
              className="home-service-slide"
              key={index}
              data-tone={tone}
              data-active={selected === index ? "" : undefined}
              aria-hidden={selected !== index}
            >
              <Image
                unoptimized
                src={image}
                alt={alt}
                fill
                sizes="(max-width: 760px) 93vw, (max-width: 1350px) 30vw, 400px"
              />
            </div>
          ))}
          <figcaption className="home-service-caption">
            <span aria-hidden="true">0{selected + 1} / 05</span>
            <Link
              href={"/services/" + service.slug}
              aria-label={`Service details for ${service.title}`}
            >
              Explore {service.title.toLowerCase()} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
