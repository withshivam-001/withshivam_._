import { ContentBlocks } from "@/components/journal/content-blocks";
import "../../blog/article.css";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { PageSchema } from "@/components/site/schema";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPortfolio } from "@/lib/portfolio-content";
import { pageMetadata, siteUrl } from "@/lib/metadata";
import "../works.css";
// Design review prompts for the portfolio concepts. These describe proposed checks.
const reviews: Record<string, [string, string]> = {
  fieldnotes: ["Use the title for the answer and quieter type for its revision date. Pair a coloured status with the word Current or Archived.", "Keep the status beside the title when the sidebar collapses. Try a long article title and two similar search results."],
  "folio-ledger": ["Align amounts with tabular numerals. Give overdue invoices a written label alongside their accent colour.", "Collapse the table into invoice summaries. Keep the customer, amount and due date together before showing row actions."],
  canopy: ["Use consistent product headings and pair light-level colours with text. Let the same plant card work in recommendations and search.", "Keep active filters visible after closing the filter panel. Check that changing the room preserves the shopper’s other choices."],
  wayfind: ["Use distinct day headings and a repeated time label. Give unscheduled stops an explicit label alongside their colour.", "Switch from a map and itinerary to a single list. Offer move buttons for people who cannot drag a stop."],
  "tempo-room": ["Give times and prices equal space on each slot. Use both a shape and a label to distinguish selected and unavailable times.", "Show one date at a time. Keep the chosen room and duration in view when the musician changes dates."],
  patchwork: ["Use a consistent event title, date and availability line. Reserve the accent for the next action on each card.", "Put the venue and time before the event description. Check a sold-out listing with a long venue name."],
  "common-table": ["Separate menu sections with clear headings and align prices. Pair dietary markers with text descriptions.", "Let dish names wrap independently of prices. Check a long menu on a narrow phone with enlarged text."],
  relay: ["Use a written status and icon alongside each colour. Reuse the same labels in the service list and incident log.", "Show the latest update first and preserve its timestamp when the timeline stacks."],
  "archive-radio": ["Separate episode titles from playback time. Use a consistent play control with a visible focus ring and a descriptive label.", "Keep the player reachable while browsing. Check that the last episode can scroll above the controls."],
  "frame-lab": ["Keep the proofing surface neutral and reserve the accent for selection. Pair each image with a readable frame identifier.", "Replace the contact sheet with larger previews on small screens. Preserve the shortlist when returning to the grid."],
};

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
  const review = !p.edited && concept && reviews[p.slug];
  const gallery = (p.screenshots || []).filter((img, i, all) =>
    img.src !== p.cover && all.findIndex(other => other.src === img.src) === i
  );
  const schema = {
    "@type": "CreativeWork",
    name: p.title,
    description: p.description,
    url: new URL("/works/" + p.slug, siteUrl).href,
    image: new URL(p.cover, siteUrl).href,
    creator: { "@id": siteUrl.href + "#person" },
  };
  return (
    <article className="shell inner-page project-story">
      <PageSchema path={"/works/" + slug} name={p.title} entity={schema} />
      <header>
        <Breadcrumbs parent="Work" href="/works" title={p.title} />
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
      {review && (
        <div className="story-columns">
          <section><h2>Design system notes</h2><p>{review[0]}</p></section>
          <section><h2>What to check on mobile</h2><p>{review[1]}</p></section>
        </div>
      )}
      {gallery.length > 0 && (
        <section className="story-gallery" data-reveal>
          <h2>Explore the screens</h2>
          <div>
            {gallery.map((img) => {
              const screen = "/images/projects/screens/" + p.slug;
              const caption = img.src === screen + "-overview.webp" ? p.captions?.[0]
                : img.src === screen + "-detail.webp" ? p.captions?.[1] : undefined;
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
      {!!p.blocks?.length && (
        <div className="article-body project-blocks">
          <ContentBlocks sections={p.blocks} />
        </div>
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
