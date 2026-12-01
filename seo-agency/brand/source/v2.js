// Rankyaan logo v2: the chosen chart-rocket, refined. Builds the SVG + PNG set.
const fs = require('fs'), path = require('path');
const opentype = require('opentype.js');

const OUT = process.argv[2] || path.join(__dirname, 'v2');
fs.mkdirSync(OUT, { recursive: true });
const fp = p => path.join(__dirname, 'node_modules/@fontsource/sora/files', p);
const W800 = opentype.loadSync(fp('sora-latin-800-normal.woff'));
const W600 = opentype.loadSync(fp('sora-latin-600-normal.woff'));

const C = {
  night: '#070C1C', navy: '#0B1F4B', navy2: '#2B4A8F', sky: '#A9BCEB',
  orange: '#FF5A1F', orangeHi: '#FF7A3D', orangeLo: '#E8400C', amber: '#FFB020', slate: '#475569',
};

// Mark on a 120 grid. Bars sit on y=108; the rocket is the tallest bar.
function mark(id, t) {
  return `<defs>
  <linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.r1}"/><stop offset="1" stop-color="${t.r2}"/></linearGradient>
  <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.f1}"/><stop offset=".55" stop-color="${t.f2}" stop-opacity=".85"/><stop offset="1" stop-color="${t.f2}" stop-opacity="0"/></linearGradient>
  <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="${t.shine}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
</defs>
<rect x="6" y="72" width="24" height="36" rx="6" fill="${t.bar1}"/>
<rect x="36" y="50" width="24" height="58" rx="6" fill="${t.bar2}"/>
<path d="M76 92 Q79.5 108 85 120 Q90.5 108 94 92 Z" fill="url(#${id}f)"/>
<path d="M80.5 92 Q82.5 101 85 108 Q87.5 101 89.5 92 Z" fill="${t.core}"/>
<path d="M70.5 60 C65 67 63 76 63 90 Q63 93 66 92 L70.5 88 Z M99.5 60 C105 67 107 76 107 90 Q107 93 104 92 L99.5 88 Z" fill="${t.fin}"/>
<path d="M85 2 C97 12 100 28 100 46 L100 88 Q100 92 96 92 L74 92 Q70 92 70 88 L70 46 C70 28 73 12 85 2 Z" fill="url(#${id}r)"/>
<path d="M85 2 C79 8 75.5 16 74 26 L74 84 Q74 88 77 88 L79 88 L79 40 C79 24 81 11 85 2 Z" fill="url(#${id}s)"/>
<path d="M79 47 L87 41 L87 76" stroke="${t.one}" stroke-width="6.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const T = {
  light: { bar1: C.navy2, bar2: C.navy, fin: C.navy, r1: C.orangeHi, r2: C.orangeLo, f1: C.amber, f2: C.orange, core: '#FFE08A', one: '#FFFFFF', shine: .18 },
  dark: { bar1: C.sky, bar2: '#FFFFFF', fin: '#FFFFFF', r1: C.orangeHi, r2: C.orangeLo, f1: C.amber, f2: C.orange, core: '#FFE08A', one: '#FFFFFF', shine: .18 },
  monoNavy: { bar1: C.navy, bar2: C.navy, fin: C.navy, r1: C.navy, r2: C.navy, f1: C.navy, f2: C.navy, core: C.navy, one: '#FFFFFF', shine: 0 },
  monoWhite: { bar1: '#fff', bar2: '#fff', fin: '#fff', r1: '#fff', r2: '#fff', f1: '#fff', f2: '#fff', core: '#fff', one: C.night, shine: 0 },
};

function text(font, str, x, base, size, fill, track) {
  let cur = x, d = '';
  const gl = font.stringToGlyphs(str);
  gl.forEach((g, i) => {
    d += g.getPath(cur, base, size).toPathData(2);
    let adv = g.advanceWidth * size / font.unitsPerEm;
    if (i < gl.length - 1) adv += font.getKerningValue(g, gl[i + 1]) * size / font.unitsPerEm;
    cur += adv + track;
  });
  return { svg: `<path d="${d}" fill="${fill}"/>`, w: cur - x - track };
}

// Horizontal lockup. Bars and wordmark share one baseline; the rocket rises above the cap height.
function lockup(id, theme, { tagline = false, rank, yaan, tag } = {}) {
  const S = 1, BASE = 106, size = 76, track = -1.6;
  const mx = 0, my = BASE - 108 * S;               // bars bottom lands on the baseline
  const tx = 120 * S + 18;
  const r = text(W800, 'Rank', tx, BASE, size, rank, track);
  const y = text(W800, 'yaan', tx + r.w + track, BASE, size, yaan, track);
  const wordW = r.w + track + y.w;
  let tg = '', H = 120;
  if (tagline) {
    const s = 18.5, Tg = 'YOUR LAUNCHPAD TO #1', nat = text(W600, Tg, 0, 0, s, '#000', 0).w;
    tg = text(W600, Tg, tx + 1, BASE + 38, s, tag, (wordW - 2 - nat) / (Tg.length - 1)).svg;
    H = 152;
  }
  const W = Math.ceil(tx + wordW + 4);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * 2}" height="${H * 2}" role="img" aria-label="Rankyaan${tagline ? ': Your launchpad to #1' : ''}">
<title>Rankyaan${tagline ? ': Your launchpad to #1' : ''}</title>
<g transform="translate(${mx} ${my.toFixed(2)}) scale(${S})">${mark(id, theme)}</g>
${r.svg}${y.svg}${tg}
</svg>`;
}

const icon = (id, bg, theme, rx = 36) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="512" height="512" role="img" aria-label="Rankyaan"><title>Rankyaan</title><rect width="160" height="160" rx="${rx}" fill="${bg}"/><g transform="translate(20 16)">${mark(id, theme)}</g></svg>`;

const files = {
  'rankyaan-logo.svg': lockup('a', T.light, { rank: C.navy, yaan: C.orange }),
  'rankyaan-logo-tagline.svg': lockup('b', T.light, { tagline: true, rank: C.navy, yaan: C.orange, tag: C.slate }),
  'rankyaan-logo-dark.svg': lockup('c', T.dark, { rank: '#FFFFFF', yaan: C.orange }),
  'rankyaan-logo-tagline-dark.svg': lockup('d', T.dark, { tagline: true, rank: '#FFFFFF', yaan: C.orange, tag: 'rgba(255,255,255,.72)' }),
  'rankyaan-logo-mono-navy.svg': lockup('e', T.monoNavy, { rank: C.navy, yaan: C.navy }),
  'rankyaan-logo-mono-white.svg': lockup('f', T.monoWhite, { rank: '#FFFFFF', yaan: '#FFFFFF' }),
  'rankyaan-mark.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="480" height="480" role="img" aria-label="Rankyaan"><title>Rankyaan</title>${mark('g', T.light)}</svg>`,
  'rankyaan-mark-dark.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="480" height="480" role="img" aria-label="Rankyaan"><title>Rankyaan</title>${mark('h', T.dark)}</svg>`,
  'rankyaan-icon.svg': icon('i', C.night, T.dark),
  'rankyaan-icon-navy.svg': icon('j', C.navy, T.dark),
  'favicon.svg': icon('k', C.night, T.dark, 32),
};
for (const [n, s] of Object.entries(files)) fs.writeFileSync(path.join(OUT, n), s);
module.exports = { files, C };
if (require.main === module) console.log('wrote', Object.keys(files).length);
