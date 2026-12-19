import Link from "next/link";
import type { ArticleItem } from "@/types";
import ArticleCoverImage from "./ArticleCoverImage";

export default function ArticleListItem({
  article,
  priority = false,
}: {
  article: ArticleItem;
  priority?: boolean;
}) {
  return (
    <li className="border-t border-panel-seam last:border-b">
      <Link
        href={`/articles/${article.id}`}
        className="group grid gap-5 py-6 sm:gap-7 lg:grid-cols-12 lg:items-center"
      >
        <div className="lg:col-span-3">
          <ArticleCoverImage
            src={article.coverImage}
            alt={article.title}
            slug={article.id}
            no={article.no}
            className="aspect-[13/8]"
            priority={priority}
          />
        </div>
        <div className="lg:col-span-7">
          <h3 className="font-display text-[1.15rem] font-bold leading-snug text-ivory transition-colors duration-200 group-hover:text-lamp sm:text-[1.3rem]">
            {article.title}
          </h3>
          {article.excerpt ? (
            <p className="mt-2 max-w-[44rem] text-[0.94rem] leading-relaxed text-ivory-dim">
              {article.excerpt}
            </p>
          ) : null}
        </div>
        <div className="lg:col-span-2 lg:text-right">
          <span className="legend text-[9px]">{article.date}</span>
          {article.categories?.length ? (
            <span className="legend mt-1 block text-[9px] text-ivory-faint">
              {article.categories[0]}
            </span>
          ) : null}
        </div>
      </Link>
    </li>
  );
}
