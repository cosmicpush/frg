import { SITE, absUrl } from './site';

/** Sitewide Organization node. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': absUrl('/#organization'),
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    email: SITE.email,
    logo: {
      '@type': 'ImageObject',
      url: absUrl('/logo.png'),
    },
  };
}

/** Sitewide WebSite node with a SearchAction. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absUrl('/#website'),
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: SITE.lang,
    publisher: { '@id': absUrl('/#organization') },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: absUrl('/tags/{search_term_string}'),
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

interface ArticleSchemaInput {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  authorSlug: string;
  images: string[]; // absolute URLs
  section?: string;
}

/** Per-article BlogPosting node. */
export function articleSchema(a: ArticleSchemaInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': absUrl(a.path) + '#article',
    headline: a.title,
    description: a.description,
    image: a.images,
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    inLanguage: SITE.lang,
    mainEntityOfPage: { '@type': 'WebPage', '@id': absUrl(a.path) },
    author: {
      '@type': 'Person',
      name: a.authorName,
      url: absUrl(`/authors/${a.authorSlug}`),
    },
    publisher: { '@id': absUrl('/#organization') },
    ...(a.section ? { articleSection: a.section } : {}),
  };
}

/** BreadcrumbList from an ordered list of { name, path } crumbs. */
export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absUrl(c.path),
    })),
  };
}
