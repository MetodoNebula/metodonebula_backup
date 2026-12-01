/**
 * Blog content loader. Each entry is a Markdown file in `src/content/blog/`
 * with a small YAML-ish frontmatter block:
 *
 *   ---
 *   title: Título de la entrada
 *   date: 2026-07-09
 *   description: Resumen corto para la tarjeta y el SEO.
 *   tag: Método
 *   ---
 *
 *   Cuerpo en **Markdown**...
 *
 * Metadata is bundled with the blog UI. Each published Markdown body is emitted
 * as its own lazy chunk so an article does not download the rest of the archive.
 */

import { postLoaders, postMetadata } from "virtual:nebula-published-posts";

export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  date: string;
  updated: string;
  description: string;
  tag: string;
  category: string;
  image: string;
  language: "es" | "en";
  translation: string;
  relatedService: string;
  relatedPosts: string[];
  readingMinutes: number;
  body: string;
};

export const BLOG_PAGE_SIZE = 12;

function markdownBody(raw: string): string {
  const match = /^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?/.exec(raw);
  return match ? raw.slice(match[0].length).trim() : raw.trim();
}

const posts: Post[] = postMetadata
  .map((metadata) => ({ ...metadata, body: "" }))
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
const loadedPosts = new Map<string, Promise<Post | undefined>>();

export function getAllPosts(): Post[] {
  return posts;
}

export function getTotalPages(items: unknown[], pageSize = BLOG_PAGE_SIZE): number {
  return Math.max(1, Math.ceil(items.length / pageSize));
}

export function getPageItems<T>(items: T[], page: number, pageSize = BLOG_PAGE_SIZE): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function loadPost(slug: string): Promise<Post | undefined> {
  const existing = loadedPosts.get(slug);
  if (existing) return existing;

  const metadata = getPost(slug);
  const loader = postLoaders[slug];
  if (!metadata || !loader) return Promise.resolve(undefined);

  const request = loader()
    .then((raw) => ({ ...metadata, body: markdownBody(raw) }))
    .catch((error) => {
      loadedPosts.delete(slug);
      throw error;
    });
  loadedPosts.set(slug, request);
  return request;
}

export function getPostsByCategory(categoryName: string): Post[] {
  return posts.filter((post) => post.category === categoryName);
}

export function getRelatedPosts(post: Post, limit = 3): Post[] {
  const explicit = post.relatedPosts
    .map((slug) => getPost(slug))
    .filter((candidate): candidate is Post => Boolean(candidate));
  const sameLanguage = posts.filter((candidate) => candidate.language === post.language);
  const fallback = [...sameLanguage, ...posts].filter(
    (candidate) =>
      candidate.slug !== post.slug && !explicit.some((item) => item.slug === candidate.slug),
  );
  return [...explicit, ...fallback].slice(0, limit);
}

export function formatDate(date: string, language: "es" | "en" = "es"): string {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString(language === "en" ? "en-GB" : "es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
