# FRG Fashion Viewers — freerandomgenerators.com

An editorial fashion magazine (Hindi) built with **Astro** (static), **Tailwind CSS v4**,
and `astro:assets` image optimization. Deploys to **Cloudflare Pages**.

## Content pipeline

Source of truth (committed, never edited by the build):

- `frg-fashion-viewers-data.json` — the 25 articles.
- `frg-assets/images/` — the 462 source images.
- `scripts/slugs.js`, `scripts/authors.js`, `scripts/tags.js` — slug map, author directory, tag canonicalization.

`scripts/prepare-data.mjs` (runs automatically on `predev` / `prebuild`) transforms these into
`src/data/articles.json` and copies images into `src/assets/fashion/` (both git-ignored — regenerated on build).

**To add an article:** append it to `frg-fashion-viewers-data.json`, add its images to
`frg-assets/images/`, add a slug in `scripts/slugs.js` (and any new tag in `scripts/tags.js`), then rebuild.

## Commands

```bash
npm install
npm run dev        # regenerates data, starts dev server
npm run build      # regenerates data, static build -> dist/
npm run preview    # serve the built site
node scripts/make-assets.mjs   # regenerate favicon/OG/logo PNGs (only after a brand tweak)
```

## Deploy — Cloudflare Pages

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 20+ (set `NODE_VERSION` if needed)
- Add the domain `freerandomgenerators.com`; `public/_redirects` already forces `www` → apex.
- `public/robots.txt` references `/sitemap-index.xml` (auto-generated).

## SEO / structured data

Per page: unique title + meta description, canonical, Open Graph + Twitter tags. JSON-LD:
`Organization` + `WebSite` (sitewide), `BlogPosting` + `BreadcrumbList` (articles), `Person` (authors).
Sitemap via `@astrojs/sitemap`, RSS at `/rss.xml`.
