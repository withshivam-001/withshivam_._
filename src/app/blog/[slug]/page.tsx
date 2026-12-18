import { ContentBlocks } from "@/components/journal/content-blocks";
import { JournalBanner, MorePosts } from "@/components/journal/more-posts";
import { Contents } from "@/components/journal/contents";
import "../article.css";
import { PageSchema } from "@/components/site/schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getJournal, getPortfolio } from "@/lib/portfolio-content";
import { articleDate } from "@/data/articles";
import { pageMetadata, siteUrl } from "@/lib/metadata";

type Context = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Context): Promise<Metadata> {
  const { slug } = await params;
  const { articles } = await getJournal();
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const metadata = pageMetadata(
    article.seoTitle || article.title + " | Shivam",
    article.seoDescription || article.shortDesc,
    "/blog/" + slug,
    article.image,
  );
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: article.date,
      modifiedTime: article.updatedAt,
    },
  };
}

export default async function ArticlePage({ params }: Context) {
  const { slug } = await params;
  const { articles } = await getJournal();
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const { media, projects } = await getPortfolio();
  const schema = {
    "@type": "BlogPosting",
    mainEntityOfPage: new URL("/blog/" + slug, siteUrl).href,
    headline: article.title,
    description: article.shortDesc,
    author: { "@type": "Person", "@id": siteUrl.href + "#person", name: article.author, url: new URL("/author/" + article.authorSlug, siteUrl).href },
    datePublished: article.date,
    dateModified: article.updatedAt || article.date,
    image: { "@type": "ImageObject", contentUrl: new URL(article.image, siteUrl).href, caption: article.imageAlt },
  };
  const more = articles
    .filter((item) => item.slug !== slug)
    .sort(
      (first, second) =>
        Number(second.category === article.category) -
        Number(first.category === article.category),
    )
    .slice(0, 3);

  return (
    <>
    <article className="journal-article reading-page">
      <PageSchema path={"/blog/" + slug} name={article.title} entity={schema} />
      <header className="reading-head">
        <Link className="reading-topic" href="/blog">{article.category}</Link>
        <h1>{article.title}</h1>
        <p>{article.shortDesc}</p>
        <Link className="reading-author" href={"/author/" + article.authorSlug}>
          <Image src={media.heroImage} width={48} height={48} unoptimized alt="" />
          <span><strong>{article.author}</strong>
            <small><time dateTime={article.updatedAt || article.date}>
              {article.updatedAt && "Updated "}{articleDate(article.updatedAt || article.date)}
            </time> · {article.readTime}</small>
          </span>
        </Link>
      </header>
      <figure className="reading-cover">
        <Image src={article.image} alt={article.imageAlt || ""} fill preload
          unoptimized={!article.image.endsWith("-v2.webp")} sizes="(max-width: 1200px) 94vw, 1152px" />
      </figure>
      <div className="reading-layout">
        <Contents headings={article.content.map(section => section.heading || "")} />
        <div className="article-body">
          <ContentBlocks sections={article.content} />
      </div>
        <aside className="reading-promo">
          {projects[0] && <Image src={projects[0].cover} unoptimized width={320} height={220} alt="" />}
          <strong>Have a project in mind?</strong>
          <Link href="/contact">Get in touch ↗</Link>
        </aside>
      </div>
      {article.related?.length ? (
        <nav className="reading-links" aria-label="Related resources">
          {article.related.map(({ href, label }) => <Link key={href} href={href}>{label} ↗</Link>)}
        </nav>
      ) : null}
    </article>
    <div className="journal-after">
      <MorePosts posts={more} />
      <JournalBanner />
    </div>
    </>
  );
}
