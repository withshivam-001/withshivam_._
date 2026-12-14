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
    p.title + " — " + p.category,
    p.description,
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
  const { projects } = await getPortfolio();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index],
    next = projects[(index + 1) % projects.length];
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
        <h1>{p.title}</h1>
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
          <dt>Platform</dt>
          <dd>{p.technologies[0]}</dd>
        </div>
        <div>
          <dt>Tools</dt>
          <dd>{p.technologies.join(" · ")}</dd>
        </div>
      </dl>
      <div className="story-columns">
        <section data-reveal>
          <h2>The brief</h2>
          <p>{p.problem}</p>
          <p>{p.objective}</p>
        </section>
        <section data-reveal>
          <h2>My approach</h2>
          <p>{p.approach}</p>
        </section>
      </div>
      <section className="story-preview" data-reveal>
        <h2>{p.live ? "The live site" : "Interface preview"}</h2>
        {p.live && (
          <a
            className="text-link"
            href={p.live}
            target="_blank"
            rel="noreferrer"
          >
            Visit website ↗
          </a>
        )}
        <div className="story-window">
          <div aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <Picture
            src={p.screenshots?.[0]?.src || p.cover}
            alt={p.screenshots?.[0]?.alt || p.coverAlt}
          />
        </div>
      </section>
      <section className="story-result" data-reveal>
        <h2>The result</h2>
        <div>
          <p>{p.result || p.description}</p>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>
      {!!p.screenshots?.length && (
        <section className="story-gallery" data-reveal>
          <h2>More of the site</h2>
          <div>
            {p.screenshots.map((img, i) => (
              <figure key={i}>
                <Picture {...img} />
                <figcaption>{img.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      <Link className="story-next" href={"/works/" + next.slug}>
        <span>Next project</span>
        <strong>{next.title} ↗</strong>
        <Picture src={next.cover} alt={next.coverAlt} />
      </Link>
    </article>
  );
}
