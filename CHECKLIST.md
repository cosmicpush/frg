# freerandomgenerators.com — Project Checklist

> **Status:** Built & verified locally (build passes, 61 pages, 892 images optimized).
> Remaining unchecked items are **deployment/verification tasks** to do once live on Cloudflare Pages.

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Astro (static output) ✅ |
| Styling | Tailwind CSS v4 (via `@tailwindcss/vite`) ✅ |
| Hosting | Cloudflare Pages (config in `public/_redirects`, `public/_headers`) ✅ |
| Content | JSON → Content Collections (`file()` loader, type-checked zod schema) ✅ |
| Deploy | HTTPS, CDN, auto builds on push (once repo connected) |

### Integrations
- [x] `@astrojs/sitemap` — auto `sitemap-index.xml`
- [x] `@astrojs/rss` — RSS feed at `/rss.xml`
- [x] Tailwind v4 — styling (Vite plugin; supersedes deprecated `@astrojs/tailwind`)
- [x] Content Collections schema — validates frontmatter at build time

---

## Structured Data (JSON-LD)
- [x] `Organization` — sitewide
- [x] `WebSite` — sitewide (with SearchAction)
- [x] `BreadcrumbList` — navigation trails
- [x] `Article` / `BlogPosting` — per article page (+ `Person` on author pages)
- [ ] `FAQPage` — n/a (no FAQ content in the dataset)

---

## Technical SEO
- [x] Unique `<title>` per page
- [x] Unique meta description per page (≤160 chars, derived from standfirst)
- [x] Canonical URLs on every page
- [x] Open Graph + Twitter Card meta tags
- [x] Semantic HTML (single H1, ordered H2/H3)
- [x] Descriptive `alt` text on all images
- [x] Clean, keyword-based URL slugs (English transliteration, lowercase, hyphenated)
- [x] Internal linking structure (tags, authors, prev/next, related)
- [x] `robots.txt`
- [ ] `sitemap.xml` submitted to Search Console *(post-deploy)*
- [x] XML sitemap referenced in `robots.txt`

---

## Performance (Core Web Vitals)
- [x] Zero unused JavaScript (Astro default; only a tiny nav-toggle script)
- [x] Images optimized (AVIF/WebP, responsive `srcset`, lazy load; lead image eager/high-priority)
- [x] Fonts self-hosted, `font-display: swap` (no external requests)
- [x] CSS minified/inlined (Astro default)
- [ ] LCP < 2.5s — *verify with field/lab data post-deploy*
- [ ] CLS < 0.1 — *verify post-deploy (images have intrinsic dimensions → good)*
- [ ] INP < 200ms — *verify post-deploy (near-zero JS → good)*
- [ ] Lighthouse 95+ (mobile) — *run against the deployed URL*

---

## Core Pages
- [x] Home
- [x] Category / listing pages (`/tags`, `/tags/[tag]`, `/authors/[author]`)
- [x] About
- [x] Contact
- [x] Privacy Policy
- [x] Terms of Service
- [x] Disclaimer
- [x] Custom 404

---

## UX & Accessibility
- [x] Fully responsive (mobile-first)
- [x] Working navigation, no broken links
- [x] Favicon + web app manifest
- [x] Accessible color contrast (WCAG AA — ink/accent on warm paper)
- [x] Keyboard-navigable (skip link, visible focus rings, mobile menu with aria)

---

## Pre-Launch *(post-deploy tasks)*
- [ ] Verify domain in Google Search Console
- [ ] Submit sitemap
- [ ] Confirm all pages indexable (no stray `noindex` — only 404 is noindex)
- [ ] Test on mobile + desktop
- [ ] Run Lighthouse audit
- [ ] Validate structured data (Rich Results Test)
- [ ] Check HTTPS + redirects (www ↔ non-www — `_redirects` handles www → apex)
