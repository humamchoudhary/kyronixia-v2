"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { ArticleItem } from "@/types";
import ArticleListItem from "./ArticleListItem";

export default function ArticleSearch({ articles }: { articles: ArticleItem[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt?.toLowerCase().includes(q) ||
        a.categories?.some((c) => c.toLowerCase().includes(q)),
    );
  }, [articles, query]);

  return (
    <div>
      <label htmlFor="article-search" className="legend block text-[9px]">
        Search the writing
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

      <p aria-live="polite" className="legend mt-4 text-[9px]">
        {filtered.length} {filtered.length === 1 ? "article" : "articles"}
        {query.trim() ? ` matching “${query.trim()}”` : ""}
      </p>

      {filtered.length > 0 ? (
        <ul className="mt-6">
          {filtered.map((article) => (
            <ArticleListItem key={article.id} article={article} />
          ))}
        </ul>
      ) : (
        <div className="subpanel mt-6 px-6 py-14 text-center">
          <p className="font-display text-[1.1rem] font-bold text-ivory">No line matches that.</p>
          <p className="mx-auto mt-2 max-w-[28rem] text-[0.94rem] text-ivory-dim">
            Nothing here contains “{query.trim()}”. Try a shorter term, or clear the search to see
            everything.
          </p>
          <button type="button" onClick={() => setQuery("")} className="key-dark mt-6 px-6 py-3 text-[11px]">
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
