"use client";

import { TopicFilter } from "./topic-filter";
import { MorePosts } from "./more-posts";

import { ArrowDown, ArrowUpRight, ChevronDown, List, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRotation } from "./use-rotation";
import type { ArticleSummary } from "@/data/articles";

export function Journal({ articles }: { articles: ArticleSummary[] }) {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(9);
  const [browse, setBrowse] = useState(false);
  const rotating = !browse && !search && !category && limit === 9 && articles.length > 1;
  const { offset, interaction } = useRotation(rotating ? articles.length : 0, 20000, articles.length > 9 ? 9 : 1);
  const ordered = [...articles.slice(offset), ...articles.slice(0, offset)];
  const categories = [...new Set(articles.map((item) => item.category))].sort();
  const query = search.trim().toLowerCase();
  const filtered = ordered.filter((item) => (!category || item.category === category) && (item.title + " " + item.shortDesc + " " + item.category).toLowerCase().includes(query));

  const gridCount = Math.min(limit, Math.max(9, filtered.length - 3));
  const nextPosts = filtered.slice(gridCount, gridCount + 3);
  const remaining = filtered.slice(gridCount + nextPosts.length);

  return (
    <>
      <div className="journal-tools" role="search" aria-label="Journal articles">
        <div className="journal-query"><Search size={19} aria-hidden/><input aria-label="Search articles" type="search" value={search} onChange={e=>{setSearch(e.target.value);setLimit(9);setBrowse(false)}} placeholder="Search articles by task or topic" /></div>
        <TopicFilter topics={categories} value={category} onChange={topic => {
          setCategory(topic);
          setLimit(9);
          setBrowse(false);
        }} />
      </div>
      <div className="journal-summary"><p className="eyebrow" role="status">{filtered.length} {filtered.length === 1 ? "article" : "articles"}</p>
        {(search||category)&&<button type="button" onClick={()=>{setSearch("");setCategory("");setLimit(9);setBrowse(false)}}><X size={14} aria-hidden/>Reset filters</button>}</div>
      {filtered.length ? <div key={category + ":" + offset} className="journal-grid journal-results" {...interaction}>{filtered.slice(0, gridCount).map((item) => <JournalCard key={item.slug} article={item} />)}</div> : <p className="empty-state">No articles match that search. Try a shorter phrase or clear the filters.</p>}
      {nextPosts.length > 0 && <div {...interaction}><MorePosts posts={nextPosts} /></div>}
      {remaining.length > 0 && (
        <div className="journal-controls" {...interaction}>
          <button type="button" className="journal-load" onClick={() => {
            setBrowse(false);
            setLimit(limit + 9);
          }}>
            Show more articles <ArrowDown size={18} aria-hidden />
          </button>
          <button type="button" aria-expanded={browse} aria-controls="remaining-posts"
            onClick={() => setBrowse(!browse)}>
            <List size={18} aria-hidden /> Browse remaining titles <ChevronDown size={16} aria-hidden />
          </button>
          <ul id="remaining-posts" hidden={!browse}>
            {remaining.map(item => (
              <li key={item.slug}>
                <Link prefetch={false} href={"/blog/" + item.slug}>{item.title}
                  <ArrowUpRight size={16} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

function JournalCard({ article }: { article: ArticleSummary }) {
  return (
    <article className="journal-card">
      <Link href={"/blog/" + article.slug} prefetch={false}>
        <div className="journal-card-image"><Image unoptimized={!article.image.endsWith("-v2.webp")} src={article.image} alt={article.imageAlt||""} fill sizes="(max-width: 650px) 94vw, (max-width: 1000px) 46vw, 31vw" /></div>
        <p className="eyebrow">{article.category} <span>·</span> {article.readTime}</p>
        <h2>{article.title} <ArrowUpRight size={18} aria-hidden="true" /></h2>
        <p>{article.shortDesc}</p>
      </Link>
    </article>
  );
}
