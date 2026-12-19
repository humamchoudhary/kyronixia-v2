// lib/articles.ts
import fs from "fs";
import matter from "gray-matter";
import path from "path";
import moment from "moment";
import { remark } from "remark";
import html from "remark-html";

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

    // Handle both single category (string) and multiple categories (array)
    let categories: string[] = [];
    if (Array.isArray(matterResult.data.categories)) {
      categories = matterResult.data.categories;
    } else if (matterResult.data.category) {
      categories = [matterResult.data.category];
    }

    return {
      id,
      title: matterResult.data.title,
      date: matterResult.data.date,
      categories,
      coverImage: resolveCover(
        matterResult.data.coverImage || matterResult.data.coverimage,
      ),
      excerpt: matterResult.data.excerpt,
      timestamp: parseDate(matterResult.data.date).valueOf() || 0,
    };
  });

  // Number oldest-first so a published article keeps its number forever,
  // then present newest-first.
  const byAge = [...allArticlesData].sort((a, b) => a.timestamp - b.timestamp);
  const numbers = new Map(byAge.map((a, i) => [a.id, String(i + 1).padStart(2, "0")]));

  return allArticlesData
    .sort((a, b) => b.timestamp - a.timestamp)
    .map(({ id, title, date, categories, coverImage, excerpt }) => ({
      id,
      no: numbers.get(id) ?? "00",
      title,
      categories,
      coverImage,
      excerpt,
      date: formatDate(date),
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

  const processedContent = await remark()
    .use(html)
    .process(matterResult.content);

  let contentHtml = processedContent.toString();

  // Add IDs to h2 tags in the HTML
  contentHtml = addIdsToHeadings(contentHtml);

  const readingTime = calculateReadingTime(matterResult.content);

  // Handle both single category and multiple categories
  let categories: string[] = [];
  if (Array.isArray(matterResult.data.categories)) {
    categories = matterResult.data.categories;
  } else if (matterResult.data.category) {
    categories = [matterResult.data.category];
  }

  return {
    id,
    no: getSortedArticles().find((a) => a.id === id)?.no ?? "00",
    contentHtml,
    title: matterResult.data.title,
    categories,
    date: formatDate(matterResult.data.date),
    coverImage: resolveCover(
      matterResult.data.coverImage || matterResult.data.coverimage,
    ),
    excerpt: matterResult.data.excerpt,
    readingTime,
    headings, // Include the extracted headings with slugs
  };
};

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

  // Score articles based on relevance
  const scoredArticles = allArticles.map((article) => {
    let score = 0;

    // Title similarity (simple word matching)
    const currentWords = title.toLowerCase().split(/\s+/);
    const articleWords = article.title.toLowerCase().split(/\s+/);
    const matchingWords = currentWords.filter((word) =>
      articleWords.includes(word),
    );
    score += matchingWords.length * 3;

    // Category matching
    const matchingCategories = categories.filter((cat) =>
      article.categories.includes(cat),
    );
    score += matchingCategories.length * 2;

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
