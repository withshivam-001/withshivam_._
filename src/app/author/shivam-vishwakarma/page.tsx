import { Journal } from "@/components/journal/journal";
import { PageHeading } from "@/components/motion/title";
import { articleSummaries } from "@/data/articles";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(`Articles by ${profile.displayName}`, profile.about, "/author/shivam-vishwakarma", profile.portrait);

export default function AuthorPage() {
  return (
    <section className="shell inner-page">
      <PageHeading label="Author" title={profile.displayName}><p>{profile.about}</p></PageHeading>
      <Journal articles={articleSummaries.filter((item) => item.authorSlug === "shivam-vishwakarma")} />
    </section>
  );
}
