"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const services = [
  {
    title: "Web design",
    description:
      "Clear, responsive websites designed around your content and audience.",
    slug: "responsive-web-development",
    image: "wayfind",
    alt: "Wayfind tablet and mobile layouts",
    tone: "sand",
  },
  {
    title: "Development",
    description:
      "Fast web apps with the interface, APIs, and data built together.",
    slug: "full-stack-development",
    image: "folio-ledger",
    alt: "Folio Ledger invoicing dashboard",
    tone: "violet",
  },
  {
    title: "UI/UX",
    description:
      "User flows, prototypes, and accessible interfaces for the tasks that matter.",
    slug: "frontend-development",
    image: "fieldnotes",
    alt: "Fieldnotes knowledge library interface",
    tone: "green",
  },
  {
    title: "E-commerce",
    description:
      "Product browsing, checkout flows, and the integrations behind them.",
    slug: "api-database-integration",
    image: "common-table",
    alt: "Common Table mobile menu and reservations concept",
    tone: "plum",
  },
  {
    title: "Care & support",
    description:
      "Performance tuning, accessibility fixes, and updates after launch.",
    slug: "website-optimization",
    image: "relay",
    alt: "Relay status and monitoring dashboard",
    tone: "blue",
  },
];

export function HomeServices() {
  const [selected, setSelected] = useState(0);
  const service = services[selected];

  return (
    <section id="services" aria-labelledby="home-services-heading">
      <div className="home-section-heading" data-reveal>
        <h2 id="home-services-heading">Five things I do well</h2>
        <div>
          <p>
            I design, build, and support websites and web apps from the first
            conversation through launch.
          </p>
          <Link className="text-link" href="/services">
            All services <ArrowUpRight size={16} aria-hidden="true" />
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
          {services.map(({ title, image, alt, tone }, index) => (
            <div
              className="home-service-slide"
              key={title}
              data-tone={tone}
              data-active={selected === index ? "" : undefined}
              aria-hidden={selected !== index}
            >
              <Image
                src={`/images/projects/${image}.webp`}
                alt={alt}
                fill
                sizes="(max-width: 760px) 93vw, (max-width: 1350px) 30vw, 400px"
              />
            </div>
          ))}
          <figcaption className="home-service-caption">
            <span aria-hidden="true">0{selected + 1} / 05</span>
            <Link
              href={service.slug === "website-optimization" ? "/services#care" : `/services/${service.slug}`}
              aria-label={`Service details for ${service.title}`}
            >
              Service details <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

