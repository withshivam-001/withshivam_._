import { Journal } from "@/components/journal/journal";
import { PageHeading } from "@/components/motion/title";
import { getJournal, getPortfolio } from "@/lib/portfolio-content";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const { site, media } = await getPortfolio();
  return pageMetadata(
    "Articles by Shivam",
    site.about,
    "/author/shivam-vishwakarma",
    media.heroImage,
  );
}

export default async function AuthorPage() {
  const { summaries: articleSummaries } = await getJournal();
  const { site } = await getPortfolio();
  return (
    <section className="shell inner-page">
      <PageHeading label="Author" title={profile.displayName}>
        <p>{site.about}</p>
      </PageHeading>
      <Journal
        articles={articleSummaries.filter(
          (item) => item.authorSlug === "shivam-vishwakarma",
        )}
      />
    </section>
  );
}
