import { PageSchema } from "@/components/site/schema";
import { getPortfolio } from "@/lib/portfolio-content";
import { pageMetadata, siteUrl } from "@/lib/metadata";
import { WorkBrowser } from "@/components/work/work-browser";
import "./works.css";
import "./archive.css";

export const metadata = pageMetadata(
  "Web Design & UI/UX Portfolio | Shivam",
  "Explore website and app concepts, including invoicing, booking and online shopping. See the problem, layout and proposed build behind each design.",
  "/works",
);
export default async function WorksPage() {
  const { projects, site } = await getPortfolio();
  const collection = {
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
      <PageSchema path="/works" name="Work" type="CollectionPage" entity={collection} />
      <WorkBrowser projects={projects} intro={site.workIntro} email={site.email} />
    </section>
  );
}
