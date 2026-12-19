import Link from "next/link";
import type { ArticleItem } from "@/types";
import ArticleCoverImage from "./ArticleCoverImage";

export default function FeaturedArticle({ article }: { article: ArticleItem }) {
  return (
    <Link
      href={`/articles/${article.id}`}
      className="group subpanel grid gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-10"
    >
      <div className="lg:col-span-5">
        <ArticleCoverImage
          src={article.coverImage}
          alt={article.title}
          slug={article.id}
          no={article.no}
          className="aspect-[13/8]"
        />
      </div>
      <div className="lg:col-span-7">
        <span className="legend text-[9px]">Latest</span>
        <h2 className="mt-3 font-display text-[clamp(1.5rem,1.1rem+1.5vw,2.25rem)] font-black leading-[1.05] text-ivory transition-colors duration-200 group-hover:text-lamp">
          {article.title}
        </h2>
        {article.excerpt ? (
          <p className="mt-4 measure text-[0.98rem] leading-relaxed text-ivory-dim">
            {article.excerpt}
          </p>
        ) : null}
        <span className="legend mt-5 block text-[9px]">{article.date}</span>
      </div>
    </Link>
  );
}
