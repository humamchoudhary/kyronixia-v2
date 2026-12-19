import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import "./articles.css";
import { getAllArticles, getArticleData, getRelatedArticles } from "@/lib/articles";
import ArticleSidebar from "@/components/ArticleSidebar";
import ArticleCoverImage from "@/components/ArticleCoverImage";

export async function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleData(slug).catch(() => null);
  if (!article) return { title: "Not found" };
  return {
    title: article.title,
    description: article.excerpt,
    keywords: [...article.categories, article.title],
    openGraph: { title: article.title, description: article.excerpt, type: "article" },
  };
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // A hidden file, a folder or an unknown slug is not a post — 404, never a 500.
  const article = await getArticleData(slug).catch(() => null);
  if (!article) notFound();
  const related = getRelatedArticles(slug, article.categories, article.title);

  return (
    <article className="pt-28 lg:pt-32">
      <div className="shell">
        <div className="flex items-center justify-between gap-4 border-b border-panel-seam pb-5">
          <Link
            href="/articles"
            className="inline-flex min-h-[26px] items-center gap-2 py-[3px] text-[0.9rem] text-ivory-dim transition-colors hover:text-lamp"
          >
            <ArrowLeft size={16} aria-hidden />
            Back to blog
          </Link>
          <span className="legend text-[9px]">
            {article.date} · {article.readingTime} min read
          </span>
        </div>

        <header className="mx-auto mt-10 max-w-[52rem]">
          {article.categories.length > 0 ? (
            <p className="legend text-[9px]">{article.categories.join(" · ")}</p>
          ) : null}
          <h1 className="mt-4 font-display text-[clamp(2rem,1.2rem+3.4vw,3.4rem)] font-black leading-[1.02]">
            {article.title}
          </h1>
          {article.excerpt ? (
            <p className="mt-5 text-[1.05rem] leading-relaxed text-ivory-dim">{article.excerpt}</p>
          ) : null}
        </header>

        <div className="mx-auto mt-10 max-w-[52rem]">
          <ArticleCoverImage
            src={article.coverImage}
            alt={article.title}
            slug={article.id}
            no={article.no}
            variant="banner"
            className="aspect-[13/6]"
          />
        </div>

        <div className="mt-14 flex flex-col gap-12 pb-20 lg:flex-row lg:items-start lg:gap-14">
          {article.headings.length > 1 ? (
            <aside className="lg:sticky lg:top-24 lg:w-[232px] lg:shrink-0">
              <ArticleSidebar headings={article.headings} />
            </aside>
          ) : null}

          <div
            className="article min-w-0 flex-1"
            dangerouslySetInnerHTML={{ __html: article.contentHtml }}
          />
        </div>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="related" className="recess border-t border-panel-edge py-16 sm:py-20">
          <div className="shell">
            <h2 id="related" className="legend text-[9px]">
              Patched to this
            </h2>
            <ul className="mt-7 grid gap-5 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.id}>
                  <Link href={`/articles/${r.id}`} className="group subpanel flex h-full flex-col p-5">
                    <h3 className="font-display text-[1.05rem] font-bold leading-snug text-ivory transition-colors duration-200 group-hover:text-lamp">
                      {r.title}
                    </h3>
                    {r.excerpt ? (
                      <p className="mt-2.5 line-clamp-3 text-[0.9rem] leading-relaxed text-ivory-dim">
                        {r.excerpt}
                      </p>
                    ) : null}
                    <span className="legend mt-auto pt-5 text-[9px]">{r.date}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="subpanel mt-10 flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <p className="max-w-[34rem] font-display text-[1.15rem] font-bold leading-snug text-ivory">
                Running more tools than you can keep track of?
              </p>
              <Link href="/#contact" className="key shrink-0 px-6 py-3.5 text-[12px]">
                Book a consultation
              </Link>
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
