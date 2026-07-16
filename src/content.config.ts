import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const tag = z.object({
  label: z.string(),
  slug: z.string(),
});

const articles = defineCollection({
  loader: file('src/data/articles.json'),
  schema: z.object({
    index: z.number(),
    title: z.string(),
    standfirst: z.string(),
    body: z.array(z.string()),
    author: z.string(),
    authorSlug: z.string(),
    date: z.coerce.date(),
    dateLabel: z.string(),
    tags: z.array(tag),
    images: z.array(z.string()),
  }),
});

export const collections = { articles };
