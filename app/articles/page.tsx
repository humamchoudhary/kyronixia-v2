import type { Metadata } from "next";
import ArticleSearch from "@/components/ArticleSearch";
import FeaturedArticle from "@/components/FeaturedArticle";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Plain-spoken notes on software, automation and growth for small and medium-sized businesses.",
};

export default function ArticlesPage() {
  const articles = getAllArticles();
  const [featured, ...rest] = articles;

  return (
    <div className="pt-28 lg:pt-32">
      <div className="shell pb-20 sm:pb-24">
        <header className="max-w-[46rem]">
          <h1 className="font-display text-[clamp(2.2rem,1.3rem+4vw,3.9rem)] font-black leading-[0.98]">
            Writing from
            <br />
            the exchange.
          </h1>
          <p className="mt-5 measure text-[1.02rem] leading-relaxed text-ivory-dim">
            Plain notes on software, automation and growth — written for the person running the
            business, not the person running the servers.
          </p>
        </header>

        {featured ? (
          <div className="mt-12 sm:mt-14">
            <FeaturedArticle article={featured} />
          </div>
        ) : null}

        <div className="mt-14 sm:mt-16">
          <ArticleSearch articles={rest} />
        </div>
      </div>
    </div>
  );
}
