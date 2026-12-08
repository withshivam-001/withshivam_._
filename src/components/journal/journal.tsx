"use client";

import { ArrowUpRight, Search } from "lucide-react";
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
  const filtered = articles.filter((item) => (!category || item.category === category) && (item.title + " " + item.shortDesc).toLowerCase().includes(query));

  return (
    <>
      <div className="journal-toolbar">
        <div className="field search-field"><label htmlFor="journal-search">Search posts</label><div><Search size={17} aria-hidden="true" /><input type="search" id="journal-search" value={search} onChange={(event) => { setSearch(event.target.value); setLimit(9); }} placeholder="Search posts" /></div></div>
        <div className="field"><label htmlFor="journal-category">Topic</label><select id="journal-category" value={category} onChange={(event) => { setCategory(event.target.value); setLimit(9); }}><option value="">All topics</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></div>
      </div>
      <p className="eyebrow journal-count" role="status">{filtered.length} {filtered.length === 1 ? "article" : "articles"}</p>
      {filtered.length ? <div className="journal-grid">{filtered.slice(0, limit).map((item) => <JournalCard key={item.slug} article={item} />)}</div> : <p className="empty-state">No articles match your filters.</p>}
      {filtered.length > limit && <div className="actions"><button type="button" className="button button-outline" onClick={() => setLimit(limit + 9)}>Load more articles</button></div>}
    </>
  );
}

function JournalCard({ article }: { article: ArticleSummary }) {
  return (
    <article className="journal-card">
      <Link href={"/blog/" + article.slug} prefetch={false}>
        <div className="journal-card-image"><Image src={article.image} alt="" fill sizes="(max-width: 650px) 94vw, (max-width: 1000px) 46vw, 31vw" /></div>
        <p className="eyebrow">{article.category} <span>·</span> {article.readTime}</p>
        <h2>{article.title} <ArrowUpRight size={18} aria-hidden="true" /></h2>
        <p>{article.shortDesc}</p>
      </Link>
    </article>
  );
}
