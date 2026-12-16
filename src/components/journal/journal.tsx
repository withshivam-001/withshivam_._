"use client";

import { ArrowUpRight, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ArticleSummary } from "@/data/articles";

export function Journal({ articles }: { articles: ArticleSummary[] }) {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(9);
  const categories = [...new Set(articles.map((item) => item.category))].sort();
  const query = search.trim().toLowerCase();
  const filtered = articles.filter((item) => (!category || item.category === category) && (item.title + " " + item.shortDesc + " " + item.category).toLowerCase().includes(query));

  return (
    <>
      <div className="journal-tools" role="search" aria-label="Journal articles">
        <div className="journal-query"><Search size={19} aria-hidden/><input aria-label="Search articles" type="search" value={search} onChange={e=>{setSearch(e.target.value);setLimit(9)}} placeholder="Search articles by task or topic" /></div>
        <label className="journal-topic"><SlidersHorizontal size={16} aria-hidden/><select aria-label="Filter by topic" value={category} onChange={e=>{setCategory(e.target.value);setLimit(9)}}><option value="">All topics</option>{categories.map(item=><option key={item}>{item}</option>)}</select><ChevronDown size={15} aria-hidden/></label>
      </div>
      <div className="journal-summary"><p className="eyebrow" role="status">{filtered.length} {filtered.length === 1 ? "article" : "articles"}</p>{(search||category)&&<button type="button" onClick={()=>{setSearch("");setCategory("");setLimit(9)}}><X size={14} aria-hidden/>Reset filters</button>}</div>
      {filtered.length ? <div key={category} className="journal-grid journal-results">{filtered.slice(0, limit).map((item) => <JournalCard key={item.slug} article={item} />)}</div> : <p className="empty-state">No articles match that search. Try a shorter phrase or clear the filters.</p>}
      {filtered.length > limit && <div className="actions"><button type="button" className="button button-outline" onClick={() => setLimit(limit + 9)}>Show more articles</button>
        <details className="journal-directory">
          <summary>Browse remaining titles</summary>
          <ul>{filtered.slice(limit).map(item => <li key={item.slug}>
            <Link prefetch={false} href={"/blog/" + item.slug}>{item.title}</Link>
          </li>)}</ul>
        </details>
      </div>}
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
