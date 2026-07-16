// Central site configuration — used across SEO, JSON-LD, header/footer and feeds.
export const SITE = {
  url: 'https://freerandomgenerators.com',
  name: 'FRG Fashion Viewers',
  shortName: 'FRG',
  // Hindi tagline + description (site language is hi).
  tagline: 'फ़ैशन, कूचर और रनवे की दुनिया — क़रीब से',
  description:
    'FRG Fashion Viewers — कूचर, रनवे, उभरते डिज़ाइनर और सौंदर्य पर गहराई से लिखी गई फ़ैशन पत्रिका। ' +
    'पेरिस ओत कूचर से लेकर नई आवाज़ों तक, हर कहानी क़रीब से।',
  locale: 'hi_IN',
  lang: 'hi',
  email: 'contact@freerandomgenerators.com',
  publisher: 'FRG Fashion Viewers',
} as const;

export const NAV = [
  { label: 'मुखपृष्ठ', href: '/' },
  { label: 'कूचर', href: '/tags/couture' },
  { label: 'रनवे', href: '/tags/runway' },
  { label: 'सौंदर्य', href: '/tags/beauty' },
  { label: 'लेखक', href: '/authors/anjali-kapadia' },
  { label: 'परिचय', href: '/about' },
] as const;

/** Build an absolute URL from a site-root-relative path. */
export function absUrl(path: string): string {
  return new URL(path, SITE.url).href;
}
