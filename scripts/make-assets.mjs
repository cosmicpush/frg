// Generates the site's branding raster assets into public/ from inline SVG, via sharp.
// Run after a brand tweak: `node scripts/make-assets.mjs`.
// Design system: ink #141312, paper #faf7f2, rose accent #8a1f3d / #c76a82.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const PUB = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const INK = '#141312';
const PAPER = '#faf7f2';
const ACCENT = '#8a1f3d';
const ACCENT_2 = '#c76a82';

// Serif "F" monogram drawn as paths (font-independent, crisp at any size), on a
// rounded ink tile with an inset accent hairline frame. Scaled to a 512 canvas.
const monogramClean = (size, opts = {}) => {
  const bg = opts.bg ?? INK;
  const frame = opts.frame ?? true;
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="${bg}"/>
  ${frame ? `<rect x="44" y="44" width="424" height="424" rx="80" fill="none" stroke="${ACCENT}" stroke-width="8" opacity="0.6"/>` : ''}
  <g transform="translate(96 84) scale(4.55)">
    <g fill="${PAPER}">
      <rect x="19" y="15" width="26" height="6.4"/>
      <rect x="27.6" y="15" width="8.4" height="34"/>
      <rect x="27.6" y="29.5" width="15.5" height="5.6"/>
      <rect x="21.5" y="46.6" width="20.6" height="3.4"/>
    </g>
    <rect x="43.1" y="29.5" width="4.4" height="5.6" fill="${ACCENT_2}"/>
  </g>
</svg>`;
};

// Open Graph card 1200x630 — editorial "cover" with an inset ink frame.
const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect x="34" y="34" width="1132" height="562" fill="none" stroke="${INK}" stroke-width="2"/>
  <rect x="34" y="34" width="1132" height="10" fill="${ACCENT}"/>

  <text x="600" y="150" text-anchor="middle" font-family="'Helvetica Neue', Arial, sans-serif"
        font-size="26" font-weight="600" letter-spacing="9" fill="${ACCENT}">FASHION MAGAZINE</text>

  <line x1="470" y1="182" x2="730" y2="182" stroke="${INK}" stroke-width="1" opacity="0.35"/>

  <text x="600" y="330" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif"
        font-size="150" font-weight="700" letter-spacing="-3" fill="${INK}">FRG</text>
  <text x="600" y="410" text-anchor="middle" font-family="Georgia, serif"
        font-size="46" font-style="italic" letter-spacing="2" fill="${INK}">Fashion Viewers</text>

  <text x="600" y="486" text-anchor="middle" font-family="Georgia, serif"
        font-size="30" fill="#4a4741">फ़ैशन, कूचर और रनवे की दुनिया — क़रीब से</text>

  <text x="600" y="556" text-anchor="middle" font-family="'Helvetica Neue', Arial, sans-serif"
        font-size="20" letter-spacing="4" fill="#6f6a62">FREERANDOMGENERATORS.COM</text>
</svg>`;

const jobs = [
  ['icon-192.png', monogramClean(192), 192],
  ['icon-512.png', monogramClean(512), 512],
  ['logo.png', monogramClean(512), 512],
  ['apple-touch-icon.png', monogramClean(180, { frame: false }), 180],
  ['og-default.png', og, null],
];

for (const [name, svg, size] of jobs) {
  let img = sharp(Buffer.from(svg));
  if (size) img = img.resize(size, size);
  await img.png().toFile(join(PUB, name));
  console.log('✓', name);
}
