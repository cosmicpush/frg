import { getCollection, type CollectionEntry } from 'astro:content';
import { AUTHORS } from '../../scripts/authors.js';

export type Article = CollectionEntry<'articles'>;

/** All articles, newest first. */
export async function getSortedArticles(): Promise<Article[]> {
  const all = await getCollection('articles');
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Distinct canonical tags with their article counts, sorted by frequency then label. */
export async function getAllTags() {
  const articles = await getSortedArticles();
  const map = new Map<string, { label: string; slug: string; count: number }>();
  for (const a of articles) {
    for (const t of a.data.tags) {
      const cur = map.get(t.slug);
      if (cur) cur.count++;
      else map.set(t.slug, { label: t.label, slug: t.slug, count: 1 });
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

/** Articles carrying a given tag slug, newest first. */
export async function getArticlesByTag(slug: string): Promise<Article[]> {
  const articles = await getSortedArticles();
  return articles.filter((a) => a.data.tags.some((t) => t.slug === slug));
}

/** Articles by a given author slug, newest first. */
export async function getArticlesByAuthor(authorSlug: string): Promise<Article[]> {
  const articles = await getSortedArticles();
  return articles.filter((a) => a.data.authorSlug === authorSlug);
}

export type AuthorInfo = { name: string; slug: string; role: string; bio: string };

/** Look up an author's display info by slug. */
export function getAuthorBySlug(slug: string): AuthorInfo | undefined {
  for (const [name, info] of Object.entries(AUTHORS)) {
    if (info.slug === slug) return { name, ...info };
  }
  return undefined;
}

/** All authors that have at least one article. */
export async function getAuthorsWithArticles(): Promise<AuthorInfo[]> {
  const articles = await getSortedArticles();
  const slugs = new Set(articles.map((a) => a.data.authorSlug));
  return [...slugs].map((s) => getAuthorBySlug(s)!).filter(Boolean);
}

/** A concise meta description (<=160 chars) derived from the standfirst. */
export function metaDescription(standfirst: string): string {
  const clean = standfirst.replace(/\s+/g, ' ').trim();
  if (clean.length <= 160) return clean;
  return clean.slice(0, 157).replace(/\s+\S*$/, '') + '…';
}

/** Format an ISO date as a Hindi long date, e.g. "1 जुलाई 2026". */
export function formatHindiDate(date: Date): string {
  return new Intl.DateTimeFormat('hi-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
