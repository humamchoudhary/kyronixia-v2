// lib/articles.ts
import fs from "fs";
import matter from "gray-matter";
import path from "path";
import moment from "moment";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";

import { DEFAULT_AUTHOR } from "./site";
import type { ArticleItem, ArticleData } from "@/types";

const articlesDirectory = path.join(process.cwd(), "articles");
const publicDirectory = path.join(process.cwd(), "public");

/**
 * Frontmatter dates are inconsistent across the archive, so accept the formats
 * actually in use and fall back to ISO rather than silently producing an
 * invalid date (which previously collapsed the sort order entirely).
 */
const DATE_FORMATS = ["YYYY-MM-DD", "DD-MM-YYYY", "DD/MM/YYYY", "MMMM D, YYYY"];

const parseDate = (value: unknown) => {
  if (value instanceof Date) return moment(value);
  const raw = String(value ?? "").trim();
  if (!raw) return moment.invalid();
  const parsed = moment(raw, DATE_FORMATS, true);
  return parsed.isValid() ? parsed : moment(raw);
};

const formatDate = (value: unknown) => {
  const d = parseDate(value);
  return d.isValid() ? d.format("D MMMM YYYY") : "";
};

/** ISO-8601 for <meta> and JSON-LD, which must not receive a prose date. */
const isoDate = (value: unknown) => {
  const d = parseDate(value);
  return d.isValid() ? d.format("YYYY-MM-DD") : "";
};

const countWords = (content: string): number =>
  content.trim() ? content.trim().split(/\s+/).length : 0;

/** Frontmatter may say `categories: [...]` or a single `category:`. */
const readCategories = (data: Record<string, unknown>): string[] => {
  if (Array.isArray(data.categories)) return data.categories.map(String);
  if (data.category) return [String(data.category)];
  return [];
};

const readAuthor = (data: Record<string, unknown>): string =>
  String(data.author ?? "").trim() || DEFAULT_AUTHOR;

const optionalString = (value: unknown): string | undefined => {
  const raw = String(value ?? "").trim();
  return raw || undefined;
};

/**
 * Search results cut descriptions at roughly 165 characters. An article that
 * declares no `metaDescription` falls back to its excerpt, trimmed at a word
 * boundary rather than mid-word, so a long standfirst can never ship as a
 * truncated-looking meta description.
 */
const META_DESCRIPTION_LIMIT = 165;

const toMetaDescription = (
  metaDescription: unknown,
  excerpt: unknown,
): string | undefined => {
  const explicit = optionalString(metaDescription);
  if (explicit) return explicit;
  const text = optionalString(excerpt);
  if (!text || text.length <= META_DESCRIPTION_LIMIT) return text;
  const cut = text.slice(0, META_DESCRIPTION_LIMIT - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\u2014-]+$/, "")}\u2026`;
};

/**
 * A cover path in frontmatter is a promise, not a guarantee: most of them point
 * at files that were never added. Resolve it on the server so the client is
 * never handed a path that 404s.
 */
const resolveCover = (value: unknown): string | undefined => {
  const raw = String(value ?? "").trim();
  if (!raw) return undefined;
  if (/^https?:\/\//.test(raw)) return raw;
  const rel = raw.startsWith("/") ? raw.slice(1) : raw;
  const onDisk = path.join(publicDirectory, rel);
  if (!onDisk.startsWith(publicDirectory)) return undefined;
  return fs.existsSync(onDisk) ? raw : undefined;
};

// Calculate reading time based on word count
const calculateReadingTime = (content: string): number => {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
};

// Generate slug from heading text
const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
};

// Extract h2 headings from markdown content
export const extractHeadings = (content: string) => {
  const headingRegex = /^##\s+(.+)$/gm;
  const headings: { text: string; slug: string }[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const text = match[1];
    const slug = generateSlug(text);
    headings.push({ text, slug });
  }

  return headings;
};

/**
 * A three-column table is wider than a 360px screen. Wrap each one so it
 * scrolls inside its own box instead of forcing the whole article to scroll
 * sideways.
 */
const wrapTables = (htmlContent: string): string =>
  htmlContent.replace(
    /<table>([\s\S]*?)<\/table>/g,
    '<div class="table-scroll"><table>$1</table></div>',
  );

// Add IDs to h2 tags in HTML content
const addIdsToHeadings = (htmlContent: string): string => {
  return htmlContent.replace(/<h2>(.*?)<\/h2>/g, (match, text) => {
    const slug = generateSlug(text);
    return `<h2 id="${slug}">${text}</h2>`;
  });
};

/**
 * Only real, visible markdown files are posts. Directories, dotfiles
 * (.DS_Store, .gitkeep, editor swap files) and anything that isn't .md are
 * skipped rather than parsed into a broken entry or thrown on by readFileSync.
 */
const isPost = (name: string) => !name.startsWith(".") && name.endsWith(".md");

const listPostFiles = (): string[] =>
  fs
    .readdirSync(articlesDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && isPost(entry.name))
    .map((entry) => entry.name);

const getSortedArticles = (): ArticleItem[] => {
  const fileNames = listPostFiles();

  const allArticlesData = fileNames.map((fileName) => {
    const id = fileName.replace(/\.md$/, "");

    const fullPath = path.join(articlesDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf-8");

    const matterResult = matter(fileContents);

    const coverImage =
      resolveCover(matterResult.data.coverImage || matterResult.data.coverimage) ??
      `/articles/${id}/opengraph-image`;

    return {
      id,
      title: matterResult.data.title,
      date: matterResult.data.date,
      datePublished: isoDate(matterResult.data.date),
      dateModified: isoDate(matterResult.data.updated ?? matterResult.data.date),
      categories: readCategories(matterResult.data),
      author: readAuthor(matterResult.data),
      // Every article gets a generated house-style cover when it has no authored
      // asset. The route returns the same minimal Ink/Ember diagram used for OG.
      coverImage,
      excerpt: matterResult.data.excerpt,
      metaTitle: optionalString(matterResult.data.metaTitle),
      metaDescription: toMetaDescription(
        matterResult.data.metaDescription,
        matterResult.data.excerpt,
      ),
      timestamp: parseDate(matterResult.data.date).valueOf() || 0,
    };
  });

  // Number oldest-first so a published article keeps its number forever,
  // then present newest-first.
  const byAge = [...allArticlesData].sort((a, b) => a.timestamp - b.timestamp);
  const numbers = new Map(byAge.map((a, i) => [a.id, String(i + 1).padStart(2, "0")]));

  return allArticlesData
    .sort((a, b) => b.timestamp - a.timestamp)
    .map(({ id, title, date, datePublished, dateModified, categories, author, coverImage, excerpt, metaTitle, metaDescription }) => ({
      id,
      no: numbers.get(id) ?? "00",
      title,
      categories,
      author,
      coverImage,
      excerpt,
      metaTitle,
      metaDescription,
      date: formatDate(date),
      datePublished,
      dateModified,
    }));
};

export const getCategorisedArticles = (): Record<string, ArticleItem[]> => {
  const sortedArticles = getSortedArticles();
  const categorisedArticles: Record<string, ArticleItem[]> = {};

  sortedArticles.forEach((article) => {
    article.categories.forEach((category) => {
      if (!categorisedArticles[category]) {
        categorisedArticles[category] = [];
      }
      if (!categorisedArticles[category].find((a) => a.id === article.id)) {
        categorisedArticles[category].push(article);
      }
    });
  });

  return categorisedArticles;
};

export const getAllArticles = (): ArticleItem[] => {
  return getSortedArticles();
};

export const getArticleData = async (id: string): Promise<ArticleData> => {
  const fileName = `${id}.md`;
  // Same rule as the listing: a hidden or traversing slug is not a post.
  if (!isPost(fileName) || fileName.includes("/") || fileName.includes("\\")) {
    throw new Error(`Not an article: ${id}`);
  }
  const fullPath = path.join(articlesDirectory, fileName);
  const fileContents = fs.readFileSync(fullPath, "utf-8");
  const matterResult = matter(fileContents);

  // Extract h2 headings from markdown content
  const headings = extractHeadings(matterResult.content);

  // GFM, because the article stylesheet already styles `table`/`th`/`td` but the
  // pipeline had no plugin that could produce them: every table in an article
  // was being emitted as literal pipe characters.
  const processedContent = await remark()
    .use(gfm)
    .use(html)
    .process(matterResult.content);

  let contentHtml = processedContent.toString();

  // Add IDs to h2 tags in the HTML
  contentHtml = addIdsToHeadings(contentHtml);
  contentHtml = wrapTables(contentHtml);

  const readingTime = calculateReadingTime(matterResult.content);

  return {
    id,
    no: getSortedArticles().find((a) => a.id === id)?.no ?? "00",
    contentHtml,
    title: matterResult.data.title,
    categories: readCategories(matterResult.data),
    author: readAuthor(matterResult.data),
    date: formatDate(matterResult.data.date),
    datePublished: isoDate(matterResult.data.date),
    dateModified: isoDate(matterResult.data.updated ?? matterResult.data.date),
    coverImage: resolveCover(
      matterResult.data.coverImage || matterResult.data.coverimage,
    ),
    excerpt: matterResult.data.excerpt,
    metaTitle: optionalString(matterResult.data.metaTitle),
    metaDescription: toMetaDescription(
      matterResult.data.metaDescription,
      matterResult.data.excerpt,
    ),
    readingTime,
    wordCount: countWords(matterResult.content),
    headings, // Include the extracted headings with slugs
  };
};

/**
 * Title words that carry no topical meaning. Without this filter every post
 * scored as "related" to every other one, because almost every headline here
 * contains "your", "the" or "business".
 */
const TITLE_STOPWORDS = new Set([
  "a", "an", "and", "are", "actually", "about", "but", "by", "can", "do",
  "does", "for", "from", "guide", "how", "in", "is", "it", "its", "my", "not",
  "of", "on", "or", "s", "should", "that", "the", "to", "what", "when", "why",
  "will", "with", "without", "you", "your", "business", "really", "need",
  "make", "into", "like", "more", "most", "out", "than", "them", "they",
  "this", "was", "way", "ways", "who", "all", "any", "at", "be", "been",
]);

const significantTerms = (text: string): Set<string> =>
  new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !TITLE_STOPWORDS.has(w)),
  );

// Get related articles based on matching categories and title similarity
export const getRelatedArticles = (
  currentId: string,
  categories: string[],
  title: string,
  limit: number = 3,
): ArticleItem[] => {
  const allArticles = getSortedArticles().filter(
    (article) => article.id !== currentId,
  );

  const currentTerms = significantTerms(title);

  // Score articles based on relevance. Shared categories are the stronger
  // signal: two posts in "Security" are related even when their titles share
  // no wording, whereas two titles both containing "your business" are not.
  const scoredArticles = allArticles.map((article) => {
    let score = 0;

    const matchingCategories = categories.filter((cat) =>
      article.categories.includes(cat),
    );
    score += matchingCategories.length * 4;

    const articleTerms = significantTerms(article.title);
    const matchingWords = [...currentTerms].filter((word) =>
      articleTerms.has(word),
    );
    score += matchingWords.length * 2;

    return { article, score };
  });

  // Sort by score and return top results
  return scoredArticles
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.article);
};

export const getAllCategories = (): string[] => {
  const articles = getSortedArticles();
  const categories = new Set<string>();

  articles.forEach((article) => {
    article.categories.forEach((cat) => categories.add(cat));
  });

  return Array.from(categories).sort();
};
