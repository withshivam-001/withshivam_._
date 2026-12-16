import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { PageSchema } from "@/components/site/schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { PageHeading } from "@/components/motion/title";
import { getJournal } from "@/lib/portfolio-content";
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

function codeLabel(key: string) {
  return key.replace(/([a-z])([A-Z])/g, "$1 $2");
}

export default async function ArticlePage({ params }: Context) {
  const { slug } = await params;
  const { articles } = await getJournal();
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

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
    <article className="shell inner-page journal-article">
      <PageSchema path={"/blog/" + slug} name={article.title} entity={schema} />
      <Breadcrumbs parent="Journal" href="/blog" title={article.title} />
      <PageHeading label={article.category} title={article.title}>
        <p>{article.shortDesc}</p>
      </PageHeading>
      <p className="byline">
        <Link href={"/author/" + article.authorSlug}>Written by {article.author}</Link>
        <span aria-hidden="true">·</span>
        <time dateTime={article.date}>{articleDate(article.date)}</time>
        <span aria-hidden="true">·</span>
        {article.readTime}
        {article.updatedAt && <time dateTime={article.updatedAt}>Updated {articleDate(article.updatedAt)}</time>}
      </p>
      <figure className="article-image">
        <Image
          unoptimized={!article.image.endsWith("-v2.webp")}
          src={article.image}
          alt={article.imageAlt || ""}
          fill
          preload
          sizes="(max-width: 1100px) 94vw, 1050px"
        />
      </figure>
      {article.content.filter(section => section.heading).length >= 3 && (
        <nav className="article-contents" aria-label="On this page">
          <strong>On this page</strong>
          <ol>{article.content.map((section, index) => section.heading && (
            <li key={index}><a href={"#section-" + index}>{section.heading}</a></li>
          ))}</ol>
        </nav>
      )}
      <div className="article-body">
        {article.content.map((section, index) => (
          <section key={index} id={"section-" + index}>
            {section.heading && <h2>{section.heading}</h2>}
            {section.subheading && <h3>{section.subheading}</h3>}
            {section.image && (
              <figure className="article-image">
                <Image
                  unoptimized
                  src={section.image}
                  alt={
                    section.imageAlt ||
                    section.heading ||
                    "Article illustration"
                  }
                  fill
                  sizes="(max-width: 760px) 94vw, 740px"
                />
              </figure>
            )}
            {section.text && (
              <ReactMarkdown
                disallowedElements={["img"]}
                remarkPlugins={[remarkGfm]}
              >
                {section.text}
              </ReactMarkdown>
            )}
            {section.description && <p>{section.description}</p>}
            {section.bulletPoints?.length ? (
              <ul>
                {section.bulletPoints.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.tips?.length ? (
              <>
                <h3>Tips</h3>
                <ul>
                  {section.tips.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {section.tools?.length ? (
              <>
                <h3>Tools</h3>
                <ul>
                  {section.tools.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {section.remarks?.length ? (
              <ul>
                {section.remarks.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.code &&
              Object.entries(section.code).map(([label, value]) => (
                <div key={label}>
                  <h3>{codeLabel(label)}</h3>
                  <pre>
                    <code>{value}</code>
                  </pre>
                </div>
              ))}
          </section>
        ))}
      </div>
      <section className="related-articles">
        <h2>Continue exploring</h2>
        <ul>
          {article.related?.length ? article.related.map(({ href, label }) => (
            <li key={href}><Link href={href}>{label} ↗</Link></li>
          )) : more.map((item) => (
            <li key={item.slug}>
              <Link href={"/blog/" + item.slug}>{item.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
