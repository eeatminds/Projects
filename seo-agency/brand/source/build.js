// Builds the Rankyaan logo set as self-contained SVGs (text converted to paths).
const fs = require('fs');
const path = require('path');
const opentype = require('opentype.js');

const OUT = process.argv[2] || path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });

const fontDir = path.join(__dirname, 'node_modules/@fontsource/sora/files');
const sora800 = opentype.loadSync(path.join(fontDir, 'sora-latin-800-normal.woff'));
const sora600 = opentype.loadSync(path.join(fontDir, 'sora-latin-600-normal.woff'));

// ---- Palette ---------------------------------------------------------------
const C = {
  navy: '#0B1F4B',   // Deep Orbit: primary, trust
  blue: '#1E4FD8',   // Signal Blue: secondary
  orange: '#FF5A1F', // Launch Orange: brand accent
  amber: '#FFB020',  // Ignition: flame highlight
  slate: '#475569',  // body text
  white: '#FFFFFF',
};

// ---- Mark (120 x 120 grid) -------------------------------------------------
// Two rising bars = the ranking chart / launchpad. The third, tallest "bar"
// is a rocket lifting off: position #1.
function mark({ bars, barsLight, rocket, flame1, flame2, one, id }) {
  return `
  <defs>
    <linearGradient id="${id}-rk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${rocket[0]}"/>
      <stop offset="1" stop-color="${rocket[1]}"/>
    </linearGradient>
    <linearGradient id="${id}-fl" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${flame1}"/>
      <stop offset="1" stop-color="${flame2}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <!-- bars 1 and 2: the ranking chart, the launchpad -->
  <rect x="6"  y="72" width="24" height="36" rx="6" fill="${barsLight}"/>
  <rect x="36" y="50" width="24" height="58" rx="6" fill="${bars}"/>
  <!-- exhaust -->
  <path d="M77 92 Q80 106 85 118 Q90 106 93 92 Z" fill="url(#${id}-fl)"/>
  <path d="M81 92 Q83 101 85 107 Q87 101 89 92 Z" fill="${flame1}"/>
  <!-- swept fins -->
  <path d="M71 64 C66 70 63 78 63 92 L71 86 Z" fill="${bars}"/>
  <path d="M99 64 C104 70 107 78 107 92 L99 86 Z" fill="${bars}"/>
  <!-- rocket: the tallest bar, position #1 -->
  <path d="M85 2 C97 12 100 28 100 46 L100 88 Q100 92 96 92 L74 92 Q70 92 70 88 L70 46 C70 28 73 12 85 2 Z" fill="url(#${id}-rk)"/>
  <!-- the "1" -->
  <path d="M79 47 L87 41 L87 76" stroke="${one}" stroke-width="6.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}

const LIGHT = { id: 'l', bars: C.navy, barsLight: '#2B4A8F', rocket: ['#FF6A2B', '#E8400C'],
  flame1: C.amber, flame2: C.orange, one: C.white };
const DARK  = { id: 'd', bars: C.white, barsLight: '#9FB3E6', rocket: ['#FF6A2B', '#E8400C'],
  flame1: C.amber, flame2: C.orange, one: C.white };
const MONO_W = { id: 'w', bars: C.white, barsLight: C.white, rocket: [C.white, C.white],
  flame1: C.white, flame2: C.white, one: C.orange };

// ---- Text to path helper ---------------------------------------------------
function textPath(font, str, x, baseline, size, fill, tracking = 0) {
  let cursor = x, d = '';
  const glyphs = font.stringToGlyphs(str);
  glyphs.forEach((g, i) => {
    d += g.getPath(cursor, baseline, size).toPathData(2);
    let adv = g.advanceWidth * size / font.unitsPerEm;
    if (i < glyphs.length - 1) adv += font.getKerningValue(g, glyphs[i + 1]) * size / font.unitsPerEm;
    cursor += adv + tracking;
  });
  return { svg: `<path d="${d}" fill="${fill}"/>`, width: cursor - x - tracking };
}
function textWidth(font, str, size, tracking = 0) {
  return textPath(font, str, 0, 0, size, '#000', tracking).width;
}

// ---- Lockups ---------------------------------------------------------------
function horizontal({ theme, tagline, rankFill, yaanFill, tagFill, bg }) {
  const H = 120, size = 74, gap = 22, markW = 120;
  const tx = markW + gap;
  const rankW = textWidth(sora800, 'Rank', size, -1.5);
  const base = tagline ? 68 : 88;
  const rank = textPath(sora800, 'Rank', tx, base, size, rankFill, -1.5);
  const yaan = textPath(sora800, 'yaan', tx + rankW - 1.5, base, size, yaanFill, -1.5);
  const wordW = rankW + textWidth(sora800, 'yaan', size, -1.5);
  let tag = '';
  if (tagline) {
    // tagline spans the wordmark width; size chosen so tracking stays moderate
    const T = 'YOUR LAUNCHPAD TO #1', tTrack = 2.4;
    const tSize = 17 * (wordW - 2) / textWidth(sora600, T, 17, tTrack * 1.0) ;
    const t2 = Math.min(tSize, 19.5);
    const extra = (wordW - 2 - textWidth(sora600, T, t2, tTrack)) / (T.length - 1);
    tag = textPath(sora600, T, tx + 2, 112, t2, tagFill, tTrack + extra).svg;
  }
  const W = Math.ceil(tx + wordW + 8);
  const bgRect = bg ? `<rect width="${W}" height="${H}" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * 2}" height="${H * 2}" role="img" aria-label="Rankyaan${tagline ? ': Your launchpad to #1' : ''}">
  <title>Rankyaan${tagline ? ': Your launchpad to #1' : ''}</title>${bgRect}
  ${mark(theme)}
  ${rank.svg}${yaan.svg}${tag}
</svg>`;
}

function stacked({ theme, rankFill, yaanFill, tagFill }) {
  const size = 60, wordW = textWidth(sora800, 'Rankyaan', size, -1.2);
  const W = Math.ceil(Math.max(wordW, 260) + 20), markX = (W - 120) / 2;
  const tx = (W - wordW) / 2;
  const rankW = textWidth(sora800, 'Rank', size, -1.2);
  const rank = textPath(sora800, 'Rank', tx, 190, size, rankFill, -1.2);
  const yaan = textPath(sora800, 'yaan', tx + rankW - 1.2, 190, size, yaanFill, -1.2);
  const tSize = 15.5, tw0 = textWidth(sora600, 'YOUR LAUNCHPAD TO #1', tSize, 2);
  const extra = (wordW - 2 - tw0) / 19;
  const tag = textPath(sora600, 'YOUR LAUNCHPAD TO #1', tx + 1, 222, tSize, tagFill, 2 + extra);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 236" width="${W * 2}" height="472" role="img" aria-label="Rankyaan: Your launchpad to #1">
  <title>Rankyaan: Your launchpad to #1</title>
  <g transform="translate(${markX} 0)">${mark(theme)}</g>
  ${rank.svg}${yaan.svg}${tag.svg}
</svg>`;
}

function icon(theme, bg, name) {
  // app icon / favicon: mark on a rounded square
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="512" height="512" role="img" aria-label="Rankyaan">
  <title>Rankyaan</title>
  <rect width="160" height="160" rx="36" fill="${bg}"/>
  <g transform="translate(22 18)">${mark(theme)}</g>
</svg>`;
}

const files = {
  'rankyaan-logo.svg': horizontal({ theme: LIGHT, tagline: false, rankFill: C.navy, yaanFill: C.orange }),
  'rankyaan-logo-tagline.svg': horizontal({ theme: LIGHT, tagline: true, rankFill: C.navy, yaanFill: C.orange, tagFill: C.slate }),
  'rankyaan-logo-dark.svg': horizontal({ theme: DARK, tagline: false, rankFill: C.white, yaanFill: C.orange, bg: C.navy }),
  'rankyaan-logo-tagline-dark.svg': horizontal({ theme: DARK, tagline: true, rankFill: C.white, yaanFill: C.orange, tagFill: '#B8C4E0', bg: C.navy }),
  'rankyaan-logo-stacked.svg': stacked({ theme: LIGHT, rankFill: C.navy, yaanFill: C.orange, tagFill: C.slate }),
  'rankyaan-mark.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="480" height="480" role="img" aria-label="Rankyaan"><title>Rankyaan</title>${mark(LIGHT)}</svg>`,
  'rankyaan-icon.svg': icon(DARK, C.navy),
  'rankyaan-icon-white.svg': icon(MONO_W, C.orange),
};
for (const [n, s] of Object.entries(files)) fs.writeFileSync(path.join(OUT, n), s);
console.log('wrote', Object.keys(files).length, 'files to', OUT);
