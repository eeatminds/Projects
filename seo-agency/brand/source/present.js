// Builds logo lockups for the four concepts plus a website-hero presentation per concept.
const fs = require('fs'), path = require('path');
const opentype = require('opentype.js');
const { chromium } = require('playwright');
const { P, marks } = require('./concepts');

const F = p => opentype.loadSync(path.join(__dirname, 'node_modules/@fontsource', p));
const FONTS = {
  A: { word: F('plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff'), tag: F('plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff'), css: 'Plus Jakarta Sans', file: 'plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff', track: -2 },
  B: { word: F('sora/files/sora-latin-800-normal.woff'), tag: F('sora/files/sora-latin-600-normal.woff'), css: 'Sora', file: 'sora/files/sora-latin-800-normal.woff', track: -1.5 },
  C: { word: F('outfit/files/outfit-latin-800-normal.woff'), tag: F('outfit/files/outfit-latin-600-normal.woff'), css: 'Outfit', file: 'outfit/files/outfit-latin-800-normal.woff', track: -1 },
  D: { word: F('space-grotesk/files/space-grotesk-latin-700-normal.woff'), tag: F('space-grotesk/files/space-grotesk-latin-700-normal.woff'), css: 'Space Grotesk', file: 'space-grotesk/files/space-grotesk-latin-700-normal.woff', track: -2 },
};
const TITLES = { A: 'Launch R', B: 'Search Rocket', C: 'Orbit One', D: 'Chart Rocket Pro' };
const STORY = {
  A: 'The stem of the R is a rocket. Your brand initial, already in lift-off. Premium and tech-forward, like a funded SaaS brand.',
  B: 'A rocket bursting out of a search lens, with a "1" on its side. Search + launch + #1: the most literal SEO story of the four.',
  C: 'The rocket is the numeral 1, circled by an orbit. A nod to NASA, with a fresh, growth-green palette nobody in Indian agency marketing is using.',
  D: 'The original chart rocket, upgraded with a sunrise gradient on midnight. Ranking chart + rocket + #1, now with more energy.',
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

function lockup(k, { dark = false, tagline = false } = {}) {
  const t = P[k], f = FONTS[k], id = k + (dark ? 'd' : 'l') + (tagline ? 't' : '');
  const size = 74, tx = 142, base = tagline ? 70 : 86;
  const rank = text(f.word, 'Rank', tx, base, size, dark ? '#FFFFFF' : t.ink, f.track);
  const gid = id + 'wg';
  const yaan = text(f.word, 'yaan', tx + rank.w + f.track, base, size, `url(#${gid})`, f.track);
  const wordW = rank.w + f.track + yaan.w;
  let tag = '';
  if (tagline) {
    const T = 'YOUR LAUNCHPAD TO #1', s = 17;
    const nat = text(f.tag, T, 0, 0, s, '#000', 0).w;
    const tr = Math.min(4, (wordW - 4 - nat) / (T.length - 1));
    tag = text(f.tag, T, tx + 2, 108, s, dark ? 'rgba(255,255,255,.72)' : t.text, tr).svg;
  }
  const W = Math.ceil(tx + wordW + 6);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 120" width="${W * 2}" height="240" role="img" aria-label="Rankyaan">
  <title>Rankyaan${tagline ? ': Your launchpad to #1' : ''}</title>
  <defs><linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${tx + rank.w}" y1="0" x2="${tx + wordW}" y2="0"><stop offset="0" stop-color="${t.g2 === t.primary ? t.g1 : t.primary}"/><stop offset="1" stop-color="${k === 'C' ? t.g2 : t.g1 === '#FFC300' ? '#FF6A00' : t.g2}"/></linearGradient></defs>
  ${marks[k](t, id, dark)}${rank.svg}${yaan.svg}${tag}</svg>`;
}

function icon(k) {
  const t = P[k];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="512" height="512" role="img" aria-label="Rankyaan"><title>Rankyaan</title>
  <rect width="160" height="160" rx="38" fill="${t.dark}"/><g transform="translate(20 20)">${marks[k](t, k + 'ic', true)}</g></svg>`;
}

const OUT = path.join(__dirname, 'concepts');
fs.mkdirSync(OUT, { recursive: true });
const b64 = s => 'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');

function page(k) {
  const t = P[k], f = FONTS[k];
  const files = {
    [`${k}-logo.svg`]: lockup(k), [`${k}-logo-tagline.svg`]: lockup(k, { tagline: true }),
    [`${k}-logo-dark.svg`]: lockup(k, { dark: true }), [`${k}-logo-tagline-dark.svg`]: lockup(k, { dark: true, tagline: true }),
    [`${k}-icon.svg`]: icon(k),
  };
  for (const [n, s] of Object.entries(files)) fs.writeFileSync(path.join(OUT, n), s);
  const btnText = k === 'A' ? '#FFFFFF' : t.dark;
  const cta = k === 'A' ? t.primary : (k === 'B' || k === 'C') ? t.g1 : `linear-gradient(90deg, ${t.g1}, ${t.g2})`;
  const chip = (hex, n) => `<div style="flex:1"><div style="height:64px;border-radius:12px;background:${hex};border:1px solid rgba(0,0,0,.06)"></div><div style="font:600 12px/1.4 Inter;margin-top:6px;color:#222">${n}<br><span style="color:#777;font-weight:400">${hex}</span></div></div>`;
  return `<html><head><style>
  @font-face{font-family:'${f.css}';font-weight:800;src:url(file://${path.join(__dirname, 'node_modules/@fontsource', f.file)})}
  body{margin:0;font-family:Inter,sans-serif;width:1400px;background:#F4F5F8}
  .hero{position:relative;overflow:hidden;background:${t.dark};color:#fff;padding:28px 56px 64px;border-radius:0 0 28px 28px}
  .glow{position:absolute;width:760px;height:760px;right:-160px;top:-260px;border-radius:50%;background:radial-gradient(circle, ${t.g2}55 0%, ${t.g1}22 35%, transparent 68%)}
  .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:56px 56px;mask-image:linear-gradient(180deg,#000,transparent 85%)}
  nav{position:relative;display:flex;align-items:center;gap:36px;font-size:15px;color:rgba(255,255,255,.78)}
  nav .sp{flex:1}
  .navbtn{background:${cta};color:${btnText};padding:11px 20px;border-radius:12px;font-weight:600}
  h1{font:800 64px/1.04 '${f.css}';letter-spacing:-1.5px;margin:0 0 20px;max-width:760px}
  h1 em{font-style:normal;background:linear-gradient(90deg, ${t.g1}, ${t.g2});-webkit-background-clip:text;color:transparent}
  .lead{font-size:19px;line-height:1.55;color:rgba(255,255,255,.75);max-width:600px;margin:0 0 32px}
  .btn{display:inline-block;padding:16px 26px;border-radius:14px;font-weight:600;font-size:16px;margin-right:12px}
  .pill{display:inline-block;padding:7px 14px;border:1px solid rgba(255,255,255,.18);border-radius:99px;font-size:13px;color:rgba(255,255,255,.85);margin-bottom:22px;background:rgba(255,255,255,.04)}
  .card{position:absolute;right:56px;top:150px;width:380px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:24px;backdrop-filter:blur(8px)}
  .kw{display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.08);font-size:14px}
  .pos{font:800 15px '${f.css}';padding:4px 10px;border-radius:8px;background:${t.g1}22;color:${t.g1}}
  .below{display:flex;gap:24px;padding:28px 56px 40px}
  .box{background:#fff;border-radius:20px;padding:28px;box-shadow:0 1px 2px rgba(0,0,0,.05)}
  </style></head><body>
  <div class="hero"><div class="grid"></div><div class="glow"></div>
   <nav><img src="${b64(files[`${k}-logo-dark.svg`])}" style="height:44px"><div class="sp"></div><span>Services</span><span>Industries</span><span>Case studies</span><span>Pricing</span><span class="navbtn">Free SEO audit</span></nav>
   <div style="position:relative;margin-top:84px">
    <div class="pill">● Digital marketing agency · Bangalore, India</div>
    <h1>Launch your business to <em>#1 on Google</em></h1>
    <p class="lead">SEO, Google Ads and performance marketing for Indian businesses that want leads, not just traffic.</p>
    <span class="btn" style="background:${cta};color:${btnText}">Get a free audit →</span><span class="btn" style="border:1px solid rgba(255,255,255,.25);color:#fff">See case studies</span>
   </div>
   <div class="card"><div style="font-size:13px;color:rgba(255,255,255,.6);margin-bottom:6px">Client keyword rankings</div>
    <div class="kw"><span>seo company in bangalore</span><span class="pos">#1</span></div>
    <div class="kw"><span>real estate digital marketing</span><span class="pos">#2</span></div>
    <div class="kw"><span>google ads agency india</span><span class="pos">#3</span></div>
    <div style="margin-top:16px;font:800 34px '${f.css}'">+312% <span style="font:400 14px Inter;color:rgba(255,255,255,.6)">organic leads</span></div>
    <div style="font-size:11px;color:rgba(255,255,255,.4);margin-top:4px">Illustrative figures for this mock-up</div></div>
  </div>
  <div class="below">
   <div class="box" style="flex:1.5"><div style="font:600 12px Inter;letter-spacing:2px;color:#888;margin-bottom:10px">CONCEPT ${k} · ${TITLES[k].toUpperCase()} · ${t.name.toUpperCase()}</div>
     <img src="${b64(files[`${k}-logo-tagline.svg`])}" style="height:96px;display:block;margin:12px 0 18px"><div style="font-size:15px;line-height:1.55;color:#444">${STORY[k]}</div></div>
   <div class="box" style="display:flex;align-items:center;gap:18px"><img src="${b64(files[`${k}-icon.svg`])}" style="height:120px"><img src="${b64(files[`${k}-icon.svg`])}" style="height:48px"><img src="${b64(files[`${k}-icon.svg`])}" style="height:24px"></div>
   <div class="box" style="flex:1.3"><div style="display:flex;gap:10px">${chip(t.dark, 'Background')}${chip(t.ink, 'Ink')}${chip(t.g1, 'Gradient A')}${chip(t.g2, 'Gradient B')}${chip(t.soft, 'Soft')}</div></div>
  </div></body></html>`;
}

(async () => {
  const br = await chromium.launch();
  for (const k of 'ABCD') {
    const p = await br.newPage({ deviceScaleFactor: 1.5 });
    await p.setViewportSize({ width: 1400, height: 900 });
    fs.writeFileSync(path.join(OUT, `${k}.html`), page(k));
    await p.goto('file://' + path.join(OUT, `${k}.html`)); await p.waitForTimeout(250);
    await p.screenshot({ path: path.join(OUT, `concept-${k}.png`), fullPage: true }); await p.close();
  }
  await br.close(); console.log('done');
})();
