import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPortfolio } from "@/lib/portfolio-content";
import { pageMetadata, siteUrl } from "@/lib/metadata";
import "../works.css";
type Context = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Context) {
  const { slug } = await params;
  const { projects } = await getPortfolio();
  const p = projects.find((item) => item.slug === slug);
  if (!p) notFound();
  return pageMetadata(
    p.seoTitle || p.title + " — " + p.category + " | Shivam",
    p.seoDescription || p.description,
    "/works/" + slug,
    p.cover,
  );
}
function Picture({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={1000}
      sizes="(max-width: 800px) 94vw, 80vw"
      preload={priority}
      unoptimized={src.startsWith("https://")}
    />
  );
}
export default async function ProjectPage({ params }: Context) {
  const { slug } = await params;
  const { projects, panels } = await getPortfolio();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index],
    next = projects[(index + 1) % projects.length];
  const service = panels.services.find(item => item.id === p.serviceId);
  const concept = p.kind === "concept";
  const gallery = (p.screenshots || []).filter((img, i, all) =>
    img.src !== p.cover && all.findIndex(other => other.src === img.src) === i
  );
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.description,
    url: new URL("/works/" + p.slug, siteUrl).href,
    image: new URL(p.cover, siteUrl).href,
    creator: { "@type": "Person", name: "Shivam" },
  };
  return (
    <article className="shell inner-page project-story">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <header>
        <Link className="text-link" href="/works">
          ← All work
        </Link>
        <p className="eyebrow">{concept ? "Design concept" : "Project case study"}</p>
        <h1>{p.headline || p.title + " — " + p.category}</h1>
        <p>{p.description}</p>
      </header>
      <figure className="story-hero">
        <Picture src={p.cover} alt={p.coverAlt} priority />
      </figure>
      <dl className="story-facts">
        <div>
          <dt>Project type</dt>
          <dd>{p.category}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{concept ? "Design concept" : "Documented project"}</dd>
        </div>
        <div>
          <dt>{concept ? "Proposed stack" : "Tools"}</dt>
          <dd>{p.technologies.join(" · ")}</dd>
        </div>
      </dl>
      <div className="story-columns">
        <section data-reveal>
          <h2>The design question</h2>
          <p>{p.problem}</p>
          {p.description !== p.objective && <p>{p.objective}</p>}
        </section>
        <section data-reveal>
          <h2>How I approached it</h2>
          <p>{p.approach}</p>
        </section>
      </div>
      {gallery.length > 0 && (
        <section className="story-gallery" data-reveal>
          <h2>Explore the screens</h2>
          <div>
            {gallery.map((img) => {
              const caption = img.src.startsWith("/images/projects/screens/")
                ? p.captions?.[img.src.endsWith("-detail.webp") ? 1 : 0]
                : undefined;
              return (
                <figure key={img.src}>
                  <Picture {...img} />
                  <figcaption>{caption || img.alt}</figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}
      <section className="story-result" data-reveal>
        <div>
          <h2>{concept ? "Proposed features" : "Features"}</h2>
          <ul>{p.features.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          {p.result && <>
            <h2>{concept ? "What I would test next" : "The result"}</h2>
            <p>{p.result}</p>
          </>}
          <div className="actions">
            <Link className="button button-dark" href={p.serviceId ? "/contact?service=" + p.serviceId : "/contact"}>{p.cta || "Discuss a similar project"} ↗</Link>
            {service && <Link className="text-link" href={"/services/" + service.slug}>Explore {service.title.toLowerCase()} ↗</Link>}
            {p.live && <a className="text-link" href={p.live} target="_blank" rel="noreferrer">Visit website ↗</a>}
            {p.repository && <a className="text-link" href={p.repository}>View repository ↗</a>}
          </div>
        </div>
      </section>
      <Link className="story-next" data-cursor-area="Next case" href={"/works/" + next.slug}>
        <span>Next project</span>
        <strong>{next.title} ↗</strong>
        <Picture src={next.cover} alt={next.coverAlt} />
      </Link>
    </article>
  );
}
