import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getSortedArticles, metaDescription } from '../lib/articles';
import { SITE } from '../lib/site';

export async function GET(context: APIContext) {
  const articles = await getSortedArticles();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.url,
    customData: `<language>${SITE.lang}</language>`,
    items: articles.map((a) => ({
      title: a.data.title,
      description: metaDescription(a.data.standfirst),
      pubDate: a.data.date,
      link: `/${a.id}`,
      author: a.data.author,
      categories: a.data.tags.map((t) => t.label),
    })),
  });
}
