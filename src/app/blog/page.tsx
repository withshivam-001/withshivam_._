import { JournalBanner } from "@/components/journal/more-posts";
import { shuffled } from "@/lib/shuffle";
import { PageSchema } from "@/components/site/schema";
import { Journal } from "@/components/journal/journal";
import { PageHeading } from "@/components/motion/title";
import { getJournal } from "@/lib/portfolio-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Web design, UI/UX & development journal | Shivam",
  "Explore practical guides to interface design, development and launching a website. Search by topic or start with a project example.",
  "/blog",
);

export default async function JournalPage() {
  const { summaries: articleSummaries } = await getJournal();
  return (
    <section className="shell inner-page journal-index">
      <PageSchema path="/blog" name="Journal" type="CollectionPage" />
      <PageHeading label="Journal" title="Notes on designing and building for the web">
        <p>
          Choose a task, from sketching an interface to testing a site before launch. You’ll also find notes on freelance work and practical uses of AI.
        </p>
      </PageHeading>
      <Journal articles={shuffled(articleSummaries)} />
      <JournalBanner />
    </section>
  );
}
