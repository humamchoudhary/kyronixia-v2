"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { ArticleItem } from "@/types";
import ArticleListItem from "./ArticleListItem";

export default function ArticleSearch({ articles }: { articles: ArticleItem[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string | null>(null);

  // Topics come from the articles themselves, so the filter can never offer a
  // category that has nothing behind it.
  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const a of articles) {
      for (const c of a.categories ?? []) counts.set(c, (counts.get(c) ?? 0) + 1);
    }
    return [...counts.entries()].sort(
      (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
    );
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (topic && !a.categories?.includes(topic)) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt?.toLowerCase().includes(q) ||
        a.categories?.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [articles, query, topic]);
  const firstImageId = filtered.find((article) => article.coverImage)?.id;

  return (
    <div>
      <label htmlFor="article-search" className="legend block text-[9px]">
        Search the blog
      </label>
      <div className="relative mt-3">
        <Search
          size={17}
          aria-hidden
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ivory-faint"
        />
        <input
          id="article-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try “automation”, “cloud”, “SEO”…"
          className="slot w-full py-3.5 pl-11 pr-4 text-[0.95rem]"
        />
      </div>

      {topics.length > 1 ? (
        <div className="mt-5">
          <p className="legend text-[9px]">Filter by topic</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            <li>
              <button
                type="button"
                onClick={() => setTopic(null)}
                aria-pressed={topic === null}
                className={`min-h-[32px] border px-3 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.12em] transition-colors duration-200 ${
                  topic === null
                    ? "border-lamp text-lamp"
                    : "border-panel-seam text-ivory-dim hover:border-panel-edge hover:text-ivory"
                }`}
              >
                All {articles.length}
              </button>
            </li>
            {topics.map(([name, count]) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => setTopic(topic === name ? null : name)}
                  aria-pressed={topic === name}
                  className={`min-h-[32px] border px-3 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.12em] transition-colors duration-200 ${
                    topic === name
                      ? "border-lamp text-lamp"
                      : "border-panel-seam text-ivory-dim hover:border-panel-edge hover:text-ivory"
                  }`}
                >
                  {name} {count}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <p aria-live="polite" className="legend mt-5 text-[9px]">
        {filtered.length} {filtered.length === 1 ? "article" : "articles"}
        {topic ? ` in ${topic}` : ""}
        {query.trim() ? ` matching “${query.trim()}”` : ""}
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-6">
          {filtered.map((article) => (
            <ArticleListItem
              key={article.id}
              article={article}
              priority={article.id === firstImageId}
            />
          ))}
        </ul>
      ) : (
        <div className="subpanel mt-6 px-6 py-14 text-center">
          <p className="font-display text-[1.1rem] font-bold text-ivory">No line matches that.</p>
          <p className="mx-auto mt-2 max-w-[28rem] text-[0.94rem] text-ivory-dim">
            Nothing{topic ? ` in ${topic}` : ""}
            {query.trim() ? ` contains “${query.trim()}”` : ""}. Try a shorter term, or clear the
            filters to see everything.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTopic(null);
            }}
            className="key-dark mt-6 px-6 py-3 text-[11px]"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
