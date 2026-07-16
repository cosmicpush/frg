import type { ImageMetadata } from 'astro';

// Eagerly resolve every source image to its optimizable module once, at build time.
const IMAGES = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/fashion/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

/** Resolve an image filename (e.g. "art01-img01.jpg") to its ImageMetadata. */
export function resolveImage(filename: string): ImageMetadata {
  const entry = IMAGES[`/src/assets/fashion/${filename}`];
  if (!entry) throw new Error(`resolveImage: no asset found for "${filename}"`);
  return entry.default;
}
