export type ArticleCategory = "Automation" | "Agents" | "Document Intelligence" | "Custom AI";

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  tags: string[];
  /** ISO date (YYYY-MM-DD) */
  published: string;
  updated: string;
  /** Markdown subset: ## / ### headings, paragraphs, - and 1. lists, > quotes, | tables, **bold**, *italic*, `code`, [links](url). */
  body: string;
};
