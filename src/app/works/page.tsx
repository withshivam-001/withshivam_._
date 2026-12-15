import { getPortfolio } from "@/lib/portfolio-content";
import { pageMetadata, siteUrl } from "@/lib/metadata";
import { WorkBrowser } from "@/components/work/work-browser";
import "./works.css";
import "./archive.css";

export const metadata = pageMetadata(
  "Website & web app design portfolio | Shivam",
  "Explore ten interface concepts, including invoicing, booking and online shopping. See the problem, layout and proposed build behind each design.",
  "/works",
);
export default async function WorksPage() {
  const { projects, site } = await getPortfolio();
  const collection = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Website and web app projects",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: new URL("/works/" + project.slug, siteUrl).href,
    })),
  };
  return (
    <section className="shell inner-page work-archive">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collection).replace(/</g, "\\u003c"),
        }}
      />
      <WorkBrowser projects={projects} intro={site.workIntro} email={site.email} />
    </section>
  );
}
