import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ARTICLES_DIR = path.join(process.cwd(), "content/articles");

/** Metadata for an article, parsed from MDX frontmatter. */
export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  /** ISO date string. */
  date: string;
  tags: string[];
  /** Formatted per language by the UI dictionary. */
  readingMinutes: number;
}

/** An article including its raw MDX body. */
export interface Article extends ArticleMeta {
  content: string;
}

function estimateReadingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function readArticle(slug: string): Article | null {
  const fullPath = path.join(ARTICLES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;

  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));

  // Drafts: set `published: false` in frontmatter to hide an article.
  if (data.published === false) return null;

  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    description: typeof data.description === "string" ? data.description : "",
    date: data.date ? new Date(data.date).toISOString() : new Date(0).toISOString(),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingMinutes: estimateReadingMinutes(content),
    content,
  };
}

/** All publishable article slugs (filenames without the .mdx extension). */
export function getArticleSlugs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
    .filter((slug) => readArticle(slug) !== null);
}

/** A single article by slug, or null if missing/unpublished. */
export function getArticle(slug: string): Article | null {
  return readArticle(slug);
}

/** Raw .mdx file contents (including frontmatter) for download, or null if missing. */
export function getArticleSource(slug: string): string | null {
  const fullPath = path.join(ARTICLES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;
  return fs.readFileSync(fullPath, "utf8");
}

/** All published articles' metadata, newest first. */
export function getAllArticles(): ArticleMeta[] {
  return getArticleSlugs()
    .map(readArticle)
    .filter((article): article is Article => article !== null)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .map(({ slug, title, description, date, tags, readingMinutes }) => ({
      slug,
      title,
      description,
      date,
      tags,
      readingMinutes,
    }));
}
