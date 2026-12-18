import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkle } from "lucide-react";
import { articleDate } from "@/data/article-date";
import type { ArticleSummary } from "@/data/articles";
import "./more-posts.css";

export function MorePosts({ posts }: { posts: ArticleSummary[] }) {
  if (!posts.length) return null;
  return (
    <section className="more-posts" aria-labelledby="more-heading">
      <h2 id="more-heading">More Posts</h2>
      <div className="more-grid">
        {posts.map(post => (
          <Link key={post.slug} href={"/blog/" + post.slug} prefetch={false}>
            <div className="more-cover">
              <Image fill src={post.image} alt={post.imageAlt || ""}
                unoptimized={!post.image.endsWith("-v2.webp")}
                sizes="(max-width: 760px) 92vw, (max-width: 1200px) 30vw, 356px" />
            </div>
            <div className="more-meta">
              <span>{post.category}</span>
              <time dateTime={post.date}>{articleDate(post.date)}</time>
            </div>
            <h3>{post.title}</h3>
            <p>{post.shortDesc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

const services = ["Website design", "UI/UX design", "Web development", "E-commerce", "Website care"];

export function JournalBanner() {
  return (
    <div className="journal-end">
      <section className="journal-invite" aria-labelledby="invite-heading">
        <span>Work with Shivam</span>
        <h2 id="invite-heading">What would you like your website to do?</h2>
        <p>Tell me what your customers need. I’ll help you plan, design and build a site around it.</p>
        <div>
          <Link href="/contact">Start a project <ArrowUpRight size={17} aria-hidden /></Link>
          <Link href="/works">View my work</Link>
        </div>
      </section>
      <div className="journal-ticker">
        {[0, 1].map(i => (
          <div key={i} aria-hidden={i === 1}>
            {services.map(service => <span key={service}>{service}<Sparkle aria-hidden fill="currentColor" /></span>)}
          </div>
        ))}
      </div>
    </div>
  );
}
