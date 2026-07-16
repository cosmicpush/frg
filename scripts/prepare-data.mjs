// Transforms the source data (frg-fashion-viewers-data.json) into the shape the Astro
// content collection consumes (src/data/articles.json), and copies the image assets into
// src/assets/fashion/ so astro:assets can optimize them. Idempotent and re-runnable —
// writers can add articles to the source JSON (+ a slug in scripts/slugs.js) and re-run.
import { readFile, writeFile, mkdir, copyFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, basename } from 'node:path';
import { SLUGS } from './slugs.js';
import { AUTHORS } from './authors.js';
import { TAG_MAP } from './tags.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const SRC_JSON = join(ROOT, 'frg-fashion-viewers-data.json');
const SRC_IMAGES = join(ROOT, 'frg-assets', 'images');
const OUT_JSON = join(ROOT, 'src', 'data', 'articles.json');
const OUT_IMAGES = join(ROOT, 'src', 'assets', 'fashion');

// Hindi month names -> 1-based month number.
const HINDI_MONTHS = {
  'जनवरी': 1, 'फ़रवरी': 2, 'फरवरी': 2, 'मार्च': 3, 'अप्रैल': 4, 'मई': 5, 'जून': 6,
  'जुलाई': 7, 'अगस्त': 8, 'सितंबर': 9, 'अक्टूबर': 10, 'नवंबर': 11, 'दिसंबर': 12,
};

/** Parse "1 जुलाई 2026" -> "2026-07-01" (ISO date, no time). */
function parseHindiDate(str, index) {
  const parts = String(str).trim().split(/\s+/);
  if (parts.length !== 3) throw new Error(`Article ${index}: unexpected date "${str}"`);
  const [dayRaw, monthRaw, yearRaw] = parts;
  const day = parseInt(dayRaw, 10);
  const month = HINDI_MONTHS[monthRaw];
  const year = parseInt(yearRaw, 10);
  if (!day || !month || !year) throw new Error(`Article ${index}: cannot parse date "${str}"`);
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** Normalize + de-duplicate an article's raw tags into canonical { label, slug }. */
function normalizeTags(rawTags, index) {
  const seen = new Map();
  for (const raw of rawTags) {
    const mapped = TAG_MAP[raw];
    if (!mapped) {
      throw new Error(`Article ${index}: unmapped tag "${raw}" — add it to scripts/tags.js`);
    }
    if (!seen.has(mapped.slug)) seen.set(mapped.slug, mapped);
  }
  return [...seen.values()];
}

async function main() {
  const raw = JSON.parse(await readFile(SRC_JSON, 'utf8'));
  const usedSlugs = new Set();

  const articles = raw.map((a) => {
    const slug = SLUGS[a.index];
    if (!slug) throw new Error(`Article ${a.index}: no slug in scripts/slugs.js`);
    if (usedSlugs.has(slug)) throw new Error(`Duplicate slug "${slug}" (article ${a.index})`);
    usedSlugs.add(slug);

    const author = AUTHORS[a.author];
    if (!author) throw new Error(`Article ${a.index}: unknown author "${a.author}"`);

    return {
      id: slug,
      index: a.index,
      title: a.title,
      standfirst: a.standfirst,
      body: a.body,
      author: a.author,
      authorSlug: author.slug,
      date: parseHindiDate(a.written_by_author, a.index),
      dateLabel: a.written_by_author,
      tags: normalizeTags(a.tags, a.index),
      // Keep only the file basename; the runtime resolves it via import.meta.glob.
      images: a.images.map((p) => basename(p)),
    };
  });

  await mkdir(dirname(OUT_JSON), { recursive: true });
  await writeFile(OUT_JSON, JSON.stringify(articles, null, 2) + '\n', 'utf8');
  console.log(`✓ wrote ${articles.length} articles -> ${OUT_JSON}`);

  // Copy images (skip ones already present so re-runs are fast).
  await mkdir(OUT_IMAGES, { recursive: true });
  const existing = existsSync(OUT_IMAGES) ? new Set(await readdir(OUT_IMAGES)) : new Set();
  const files = (await readdir(SRC_IMAGES)).filter((f) => !f.startsWith('.'));
  let copied = 0;
  for (const f of files) {
    if (existing.has(f)) continue;
    await copyFile(join(SRC_IMAGES, f), join(OUT_IMAGES, f));
    copied++;
  }
  console.log(`✓ images: ${files.length} total, ${copied} newly copied -> ${OUT_IMAGES}`);

  // Sanity: every referenced image must exist on disk.
  const onDisk = new Set(files);
  const missing = [];
  for (const a of articles) for (const img of a.images) if (!onDisk.has(img)) missing.push(img);
  if (missing.length) throw new Error(`Missing image files: ${missing.slice(0, 10).join(', ')}…`);
  console.log('✓ all image references resolve');
}

main().catch((err) => {
  console.error('✗ prepare-data failed:', err.message);
  process.exit(1);
});
