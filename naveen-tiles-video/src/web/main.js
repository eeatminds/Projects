const root = document.getElementById('root'); root.style.width = W + 'px'; root.style.height = H + 'px';
const L = MODE === 'land';
const st = o => Object.entries(o).map(([k, v]) => k + ':' + (typeof v === 'number' ? v + 'px' : v)).join(';');
const fadeUp = (k, dy = 26) => `opacity:${E(k)};transform:translateY(${(1 - out(k)) * dy}px)`;
const logo = (x, y, w) => `<div class="logo" style="left:${x}px;top:${y}px;width:${w}px;height:${w * .5}px"><img src="logo.png" style="object-position:50% 62%"></div>`;

function progress(stepN, frac, a = 1) { // 12 segments
  const x0 = L ? 80 : 60, wAll = W - 2 * x0, y = L ? 985 : 1730, gap = 8, grp = 26, segW = (wAll - 8 * gap - 3 * grp) / 12; let s = '', x = x0;
  const groups = [[1, 2, 3], [4, 5, 6, 7], [8, 9, 10], [11, 12]];
  groups.forEach((g, gi) => { const gx = x; g.forEach(n => { const f = n < stepN ? 1 : n === stepN ? frac : 0; s += `<div class="seg" style="left:${x}px;top:${y}px;width:${segW}px;height:${L ? 12 : 14}px"><i style="width:${f * 100}%"></i></div>`; x += segW + gap; }); x += grp - gap;
    const act = stageOf(stepN) === gi; s += `<div class="stg" style="left:${gx}px;top:${y + (L ? 26 : 30)}px;font-size:${L ? 19 : 21}px;color:${act ? C.navy : '#A3A6AB'}">${STAGES[gi]}</div>`; });
  return `<div style="opacity:${a}">${s}</div>`;
}

function stepScene(sc, t) {
  const S = STEPS[sc.id], d = sc.dur, c = sc.cues, end = Math.max(sc.voiceEnd, c[2] + 2.2);
  const q = [ph(t, c[0], c[1]), ph(t, c[1], c[2]), ph(t, c[2], end)];
  const act = t < c[0] ? -1 : t < c[1] ? 0 : t < c[2] ? 1 : 2;
  const tx = L ? 90 : 64, ty = L ? 210 : 1040, tw = L ? 740 : 952;
  const card = L ? { left: 900, top: 178, width: 940, height: 731 } : { left: 50, top: 236, width: 980, height: 762 };
  const fs = L ? { eb: 27, h: 68, sub: 28, pt: 35, num: 58, chip: 26 } : { eb: 28, h: 60, sub: 0, pt: 37, num: 60, chip: 27 };
  let h = L ? logo(80, 44, 196) + `<div class="abs eyebrow" style="right:80px;top:84px;font-size:20px;color:${C.gray}">Tile laying process</div>` : logo(W / 2 - 110, 84, 220);
  const ci = out(ph(t, .1, .7));
  const PH = { s01: 3, s02: 4, s03: 3, s04: 5, s05: 6, s06: 7, s07: 8, s08: 9, s09: 10, s10: 11, s11: 12, s12: 13 }[sc.id];
  const kb = t / d, dir = S.n % 2 ? 1 : -1, z0 = sc.id === 's03' ? 1.5 : 1.03, zm = z0 + .09 * kb, ox = sc.id === 's03' ? 6 + 3 * kb : dir * (2.2 - 4.4 * kb), oy = sc.id === 's03' ? -9 : dir * (-1 + 2 * kb);
  const wipe = out(ph(t, .15, .95));
  h += `<div class="card" style="${st(card)};opacity:${E(ph(t, .05, .5))};transform:translateY(${(1 - ci) * 40}px) scale(${lerp(.96, 1, ci)})">
    <div class="abs" style="left:2.6%;top:3.3%;width:94.8%;height:79%;border-radius:18px;overflow:hidden;background:${C.sand};clip-path:inset(0 ${(1 - wipe) * 100}% 0 0 round 18px)"><img src="photo${PH}.jpg" style="width:100%;height:100%;object-fit:cover;display:block;transform:scale(${zm}) translate(${ox}%,${oy}%)">
    <div class="abs" style="left:0;right:0;bottom:0;height:34%;background:linear-gradient(transparent,rgba(18,31,61,.55))"></div>
    <div class="abs" style="left:26px;bottom:20px;color:#fff;font-weight:800;letter-spacing:.14em;font-size:${L ? 19 : 20}px;${fadeUp(ph(t, .8, 1.3), 12)}">NAVEEN TILES &nbsp;/&nbsp; SITE REFERENCE</div>
    <div class="abs" style="right:22px;top:20px;background:${C.orange};color:#fff;font-weight:800;border-radius:14px;padding:10px 18px;font-size:${L ? 26 : 28}px;letter-spacing:.04em;${fadeUp(ph(t, .6, 1.1), -14)}">${String(S.n).padStart(2, '0')}<span style="opacity:.7;font-size:.7em"> / 12</span></div></div>
    <svg viewBox="0 0 900 700" style="position:absolute;left:0;top:0">${pills(S.pills, q)}</svg></div>`;
  let pts = ''; S.pts.forEach((p, i) => { const k = ph(t, c[i] - .15, c[i] + .35), on = act === i, done = act > i || (i === 2 && q[2] >= 1);
    pts += `<div class="pt" style="margin-top:${L ? 26 : 30}px;${fadeUp(k, 0)};transform:translateX(${(1 - out(k)) * -36}px)"><div class="num" style="width:${fs.num}px;height:${fs.num}px;font-size:${fs.num * .46}px;background:${on ? C.orange : done ? C.navy : 'transparent'};border-color:${done && !on ? C.navy : C.orange};color:${on || done ? '#fff' : C.orange}">${i + 1}</div><div style="font-size:${fs.pt}px;line-height:1.22;font-weight:${on ? 700 : 600};color:${on ? C.navy : '#4A4F59'}">${p}</div></div>`; });
  const ck = ph(t, end - .5, end);
  h += `<div class="abs" style="left:${tx}px;top:${ty}px;width:${tw}px">
    <div class="eyebrow" style="font-size:${fs.eb}px;${fadeUp(ph(t, .15, .6))}">Step ${String(S.n).padStart(2, '0')} <span style="color:${C.gray}">/ ${STAGES[stageOf(S.n)]}</span></div>
    <div style="font-size:${fs.h}px;line-height:1.08;font-weight:800;letter-spacing:-.025em;margin-top:${L ? 18 : 14}px;${fadeUp(ph(t, .3, .85))}">${S.title}</div>
    ${fs.sub ? `<div style="font-size:${fs.sub}px;line-height:1.38;color:${C.gray};margin-top:20px;${fadeUp(ph(t, .5, 1.1))}">${S.sub}</div>` : ''}
    <div style="margin-top:${L ? 36 : 22}px">${pts}</div>
    <div class="chip" style="margin-top:${L ? 38 : 30}px;padding:${L ? '20px 26px' : '22px 28px'};font-size:${fs.chip}px;line-height:1.28;${fadeUp(ck)}"><b style="font-size:${fs.chip * .78}px">${S.chkLabel || 'CHECK'}</b><span>${S.chk}</span></div></div>`;
  h += progress(S.n, c01(t / d), E(ph(t, .1, .6)));
  return h;
}

function bgTiles(t, dark, seed = 1) { // animated tile field
  const n = L ? 12 : 7, sz = W / n, rows = Math.ceil(H / sz), r = rng(seed); let s = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const dl = (i + j) * .07 + r() * .25, k = out(ph(t, dl, dl + .7)), pulse = .5 + .5 * Math.sin(t * .9 + i * .8 + j * 1.3);
    s += `<rect x="${i * sz + 5}" y="${j * sz + 5}" width="${sz - 10}" height="${sz - 10}" rx="6" fill="${dark ? '#fff' : C.navy}" opacity="${k * (dark ? .035 + .04 * pulse : .03 + .03 * pulse)}" transform="translate(${i * sz + sz / 2} ${j * sz + sz / 2}) scale(${lerp(.6, 1, k)}) translate(${-(i * sz + sz / 2)} ${-(j * sz + sz / 2)})"/>`; }
  return `<svg class="abs" style="left:0;top:0" width="${W}" height="${H}">${s}</svg>`;
}

function intro(sc, t) {
  const c = sc.cues; let h = `<div class="abs" style="inset:0;background:${C.navy}"></div>` + bgTiles(t, true, 3);
  const lw = L ? 330 : 300, lk = back(ph(t, .2, .9)), X = L ? 120 : 0, TW = L ? 1000 : W, al = L ? 'left' : 'center';
  const pb = L ? { left: 1210, top: 100, width: 600, height: 880 } : { left: 270, top: 300, width: 540, height: 700 }, pk = out(ph(t, .3, 1.2));
  h += `<div class="abs" style="${st(pb)};border-radius:28px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45);opacity:${E(ph(t, .3, .9))};transform:translateY(${(1 - pk) * 60}px);border:6px solid rgba(255,255,255,.14)"><img src="photo1.jpg" style="width:100%;height:100%;object-fit:cover;display:block;transform:scale(${1.04 + .1 * t / sc.dur})"></div>`;
  h += `<div class="logo" style="left:${L ? X : W / 2 - lw / 2}px;top:${L ? 130 : 96}px;width:${lw}px;height:${lw * .5}px;transform:scale(${lk});transform-origin:${L ? 'left center' : 'center'};opacity:${c01(ph(t, .2, .5))};border-radius:22px"><img src="logo.png" style="object-position:50% 62%"></div>`;
  const words = ['The', 'tile', 'laying', 'process']; let ws = '';
  words.forEach((w, i) => { const k = ph(t, c[0] - .1 + i * .16, c[0] + .45 + i * .16); ws += `<span style="display:inline-block;margin-right:.26em;${fadeUp(k, 50)}">${w}</span>`; });
  const ty = L ? 370 : 1060;
  h += `<div class="abs eyebrow" style="left:${X}px;width:${TW}px;text-align:${al};top:${ty}px;font-size:${L ? 26 : 30}px;${fadeUp(ph(t, .9, 1.5))}">Installation field guide</div>`;
  h += `<div class="abs" style="left:${X}px;width:${TW}px;text-align:${al};top:${ty + (L ? 50 : 56)}px;font-size:${L ? 116 : 104}px;line-height:1.04;font-weight:800;letter-spacing:-.035em;color:#fff;padding:0 ${L ? 0 : 60}px">${ws}</div>`;
  const k = ph(t, c[1] - .1, c[1] + .5), cnt = Math.max(1, Math.round(12 * E(ph(t, c[1] - .1, c[1] + .9))));
  h += `<div class="abs" style="left:${X}px;width:${TW}px;top:${L ? 690 : 1400}px;display:flex;justify-content:${L ? 'flex-start' : 'center'};align-items:center;gap:30px;${fadeUp(k)}"><div style="font-size:${L ? 150 : 150}px;font-weight:800;color:${C.orange};letter-spacing:-.04em;line-height:1">${cnt}</div><div style="font-size:${L ? 44 : 44}px;font-weight:700;color:#fff;line-height:1.2;text-align:left">steps, from preparation<br>to final handover.</div></div>`;
  h += `<div class="abs" style="left:${X}px;width:${TW}px;text-align:${al};top:${L ? 900 : 1620}px;font-size:${L ? 24 : 27}px;font-weight:700;letter-spacing:.2em;color:rgba(255,255,255,.72);${fadeUp(ph(t, c[1] + .9, c[1] + 1.5))}">CERAMIC &nbsp;/&nbsp; PORCELAIN &nbsp;/&nbsp; VITRIFIED</div>`;
  return h;
}

function overview(sc, t) {
  const c = sc.cues; let h = bgTiles(t, false, 5) + (L ? logo(80, 44, 196) : logo(W / 2 - 110, 56, 220));
  const ty = L ? 210 : 250, al = L ? 'left' : 'center', px = L ? 90 : 60;
  h += `<div class="abs" style="left:${px}px;right:${px}px;top:${ty}px;text-align:${al}"><div class="eyebrow" style="font-size:${L ? 26 : 30}px;${fadeUp(ph(t, .1, .6))}">The sequence</div><div style="font-size:${L ? 82 : 78}px;font-weight:800;letter-spacing:-.03em;line-height:1.08;margin-top:14px;${fadeUp(ph(t, .25, .9))}">12 steps.${L ? ' ' : '<br>'}One reliable finish.</div></div>`;
  const n = 4, cw = L ? 410 : 960, chh = L ? 360 : 210, gap = L ? 30 : 26, x0 = L ? (W - n * cw - 3 * gap) / 2 : 60, y0 = L ? 470 : 560;
  OVERVIEW.forEach((o, i) => { const k = ph(t, c[i] - .15, c[i] + .45), x = L ? x0 + i * (cw + gap) : x0, y = L ? y0 : y0 + i * (chh + gap), on = t >= c[i] && (i === 3 ? t < c[4] : t < c[i + 1]);
    let dots = ''; o[3].forEach((nn, j) => { const kk = back(ph(t, c[i] + .2 + j * .12, c[i] + .6 + j * .12)); dots += `<span class="dot" style="width:${L ? 50 : 54}px;height:${L ? 50 : 54}px;font-size:${L ? 21 : 23}px;margin-right:10px;transform:scale(${kk});background:${on ? C.orange : C.navy}">${nn}</span>`; });
    h += `<div class="ocard" style="left:${x}px;top:${y}px;width:${cw}px;height:${chh}px;padding:${L ? '34px 34px' : '28px 36px'};${fadeUp(k, 50)};border-color:${on ? C.orange : '#ECE8E1'};${L ? '' : 'display:flex;align-items:center;gap:34px'}">
      <div style="${L ? '' : 'flex:none;width:330px'}"><div class="eyebrow" style="font-size:${L ? 24 : 26}px">${o[0]}</div><div style="font-size:${L ? 42 : 50}px;white-space:nowrap;font-weight:800;letter-spacing:-.02em;margin-top:${L ? 14 : 6}px;line-height:1.1">${o[1]}</div></div>
      <div><div style="font-size:${L ? 25 : 27}px;color:${C.gray};line-height:1.35;margin-top:${L ? 16 : 0}px;${L ? 'min-height:70px' : ''}">${o[2]}</div><div style="margin-top:${L ? 26 : 16}px">${dots}</div></div></div>`; });
  const fk = ph(t, c[4] - .1, c[4] + .5);
  h += `<div class="abs" style="left:${px}px;right:${px}px;top:${L ? 905 : 1540}px;text-align:center;font-size:${L ? 32 : 36}px;font-weight:600;line-height:1.35;color:${C.ink};${fadeUp(fk)}"><b style="color:${C.orange}">Follow the order.</b> Use the project specification and product instructions at every stage.</div>`;
  return h;
}

function qc(sc, t) {
  const c = sc.cues; let h = bgTiles(t, false, 9) + (L ? logo(80, 44, 196) : logo(W / 2 - 110, 56, 220));
  const px = L ? 90 : 60, al = L ? 'left' : 'center';
  h += `<div class="abs" style="left:${px}px;right:${px}px;top:${L ? 200 : 250}px;text-align:${al}"><div class="eyebrow" style="font-size:${L ? 26 : 30}px;${fadeUp(ph(t, .1, .6))}">Site quality control</div><div style="font-size:${L ? 76 : 74}px;font-weight:800;letter-spacing:-.03em;line-height:1.08;margin-top:14px;${fadeUp(ph(t, .25, .9))}">Small checks.${L ? ' ' : '<br>'}Better results.</div><div style="font-size:${L ? 30 : 33}px;color:${C.gray};margin-top:16px;line-height:1.35;${fadeUp(ph(t, .5, 1.1))}">Verify these points throughout the installation, not only at handover.</div></div>`;
  const cols = L ? 3 : 2, cw = L ? 560 : 466, chh = L ? 200 : 290, gap = L ? 30 : 28, x0 = (W - cols * cw - (cols - 1) * gap) / 2, y0 = L ? 460 : 630;
  QC.forEach((o, i) => { const k = ph(t, c[i] - .12, c[i] + .4), on = t >= c[i] && (i === 5 || t < c[i + 1]), x = x0 + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (chh + gap);
    h += `<div class="ocard" style="left:${x}px;top:${y}px;width:${cw}px;height:${chh}px;padding:${L ? '30px 34px' : '32px 32px'};${fadeUp(k, 44)};background:${on ? C.navy : '#fff'};border-color:${on ? C.navy : '#ECE8E1'}">
      <div style="display:flex;align-items:center;gap:18px"><span class="dot" style="width:52px;height:52px;font-size:22px;background:${C.orange}">${i + 1}</span><span style="font-size:${L ? 30 : 31}px;font-weight:800;letter-spacing:.1em;color:${on ? '#fff' : C.navy}">${o[0]}</span></div>
      <div style="font-size:${L ? 27 : 30}px;line-height:1.32;margin-top:${L ? 18 : 22}px;font-weight:500;color:${on ? 'rgba(255,255,255,.88)' : '#4A4F59'}">${o[1]}</div></div>`; });
  h += `<div class="abs" style="left:${px}px;right:${px}px;top:${L ? 950 : 1600}px;text-align:center;font-size:${L ? 25 : 28}px;line-height:1.4;color:${C.gray};${fadeUp(ph(t, c[5] + .6, c[5] + 1.2))}">Use the current project specification and product datasheets for all acceptance limits and timings.</div>`;
  return h;
}

function outro(sc, t) {
  const c = sc.cues; let h = `<div class="abs" style="inset:0;background:${C.navy}"></div>` + bgTiles(t, true, 13);
  const cy = L ? 250 : 560, k1 = ph(t, .3, .9), k2 = ph(t, c[0] - .1, c[0] + .5), lw = L ? 400 : 460, lk = ph(t, c[1] - .2, c[1] + .5);
  h += `<div class="abs" style="left:0;width:${W}px;text-align:center;top:${cy}px;font-size:${L ? 112 : 108}px;line-height:1.08;font-weight:800;letter-spacing:-.035em;color:#fff"><div style="${fadeUp(k1, 50)}">Small checks.</div><div style="color:${C.orange};${fadeUp(k2, 50)}">Better results.</div></div>`;
  h += `<div class="logo" style="left:${W / 2 - lw / 2}px;top:${cy + (L ? 330 : 400)}px;width:${lw}px;height:${lw * .5}px;border-radius:26px;opacity:${E(lk)};transform:scale(${back(lk)})"><img src="logo.png" style="object-position:50% 62%"></div>`;
  h += `<div class="abs" style="left:0;width:${W}px;text-align:center;top:${cy + (L ? 560 : 670)}px;font-size:${L ? 30 : 34}px;font-weight:700;letter-spacing:.22em;color:rgba(255,255,255,.8);${fadeUp(ph(t, c[1] + .4, c[1] + 1))}">NAVEEN TILES &nbsp;/&nbsp; SINCE 1983</div>`;
  return h;
}

const SCENES = { intro, overview, qc, outro };
window.renderAt = T => {
  UID = 0; T = Math.min(T, TOTAL - .001);
  const sc = TL.find(s => T >= s.start && T < s.start + s.dur) || TL[TL.length - 1], t = T - sc.start;
  const fn = SCENES[sc.id] || stepScene, last = sc === TL[TL.length - 1];
  const a = Math.min(E(ph(t, 0, .3)), last ? 1 - E(ph(t, sc.dur - .6, sc.dur - .1)) : 1 - E(ph(t, sc.dur - .28, sc.dur)));
  const dark = sc.id === 'intro' || sc.id === 'outro';
  root.style.background = last ? '#000' : (dark ? C.navy : C.cream);
  root.innerHTML = `<div class="abs" style="inset:0;opacity:${a}">${fn(sc, t)}</div>`;
};
renderAt(+(new URLSearchParams(location.search).get('t') || 0));
