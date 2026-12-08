import { Journal } from "@/components/journal/journal";
import { PageHeading } from "@/components/motion/title";
import { articleSummaries } from "@/data/articles";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Journal", "Articles on design, web development, and building digital products.", "/blog");

export default function JournalPage() {
  return (
    <section className="shell inner-page">
      <PageHeading label="Journal" title="Notes on design and code."><p>Guides and articles on design tools, development, and building for the web.</p></PageHeading>
      <Journal articles={articleSummaries} />
    </section>
  );
}
