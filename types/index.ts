export type ArticleItem = {
  id: string;
  /** Catalogue number, assigned in publication order and stable for life. */
  no: string;
  title: string;
  /** Human-readable, e.g. "7 November 2025". Empty when unparseable. */
  date: string;
  /** ISO-8601 date for metadata and structured data. Empty when unparseable. */
  datePublished: string;
  /** ISO-8601 date of the last substantive edit, when frontmatter declares one. */
  dateModified: string;
  categories: string[];
  /** Byline. Falls back to the house byline when frontmatter omits one. */
  author: string;
  coverImage?: string;
  /** Editorial standfirst, shown on cards and under the article headline. */
  excerpt?: string;
  /**
   * Search-result title, when the editorial headline is too long to display.
   * Used verbatim, without the site-name suffix.
   */
  metaTitle?: string;
  /** Search-result description, kept inside the ~165-character display limit. */
  metaDescription?: string;
};

export type ArticleData = ArticleItem & {
  contentHtml: string;
  readingTime: number;
  wordCount: number;
  headings: { text: string; slug: string }[];
};
