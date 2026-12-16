import { PageSchema } from "@/components/site/schema";
import { Journal } from "@/components/journal/journal";
import { PageHeading } from "@/components/motion/title";
import { getJournal, getPortfolio } from "@/lib/portfolio-content";
import Link from "next/link";
import { absolute, pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const { media } = await getPortfolio();
  return pageMetadata(
    "Articles by Shivam | Design & development",
    "I write about interface decisions and the code behind them. Explore my guides on accessibility, prototyping and web development.",
    "/author/shivam-vishwakarma",
    media.heroImage,
  );
}

export default async function AuthorPage() {
  const { summaries: articleSummaries } = await getJournal();

  return (
    <section className="shell inner-page">
      <PageSchema path="/author/shivam-vishwakarma" name="Shivam" type="ProfilePage" entity={{ "@type": "Person", "@id": absolute("/#person"), name: "Shivam" }} />
      <PageHeading label="Author" title="Design and development articles by Shivam">
        <p>I’m Shivam. I design interfaces and build web apps. I write about the decisions behind them, from choosing a form label to connecting an interface to an API.</p>
      </PageHeading>
      <section className="reading-paths">
        <h2>Start with these guides</h2>
        <ul>
          <li><Link href="/blog/designing-for-accessibility-a-practical-guide-for-ui-ux-designer">How to check a form for accessibility ↗</Link></li>
          <li><Link href="/blog/figma-for-beginners-complete-guide">Design your first booking card in Figma ↗</Link></li>
          <li><Link href="/blog/building-your-first-mern-stack-project-step-by-step">Your first MERN project, from task list to database ↗</Link></li>
        </ul>
        <div className="actions"><Link href="/blog" className="text-link">Read the full Journal</Link><Link href="/works" className="text-link">See my work</Link></div>
      </section>
      <Journal
        articles={articleSummaries.filter(
          (item) => item.authorSlug === "shivam-vishwakarma",
        )}
      />
    </section>
  );
}
