const ILL = {};
const tag = (x, y, txt, a = 1, col = C.navy) => a <= 0 ? '' : `<g opacity="${a}" transform="translate(${x} ${y})"><rect x="${-txt.length * 7.4 - 18}" y="-22" width="${txt.length * 14.8 + 36}" height="44" rx="22" fill="${col}"/><text x="0" y="7" text-anchor="middle" font-size="20" font-weight="800" letter-spacing="1.5" fill="#fff">${txt}</text></g>`;
function grid(cols, rows, tw, th, gap, fn) { // centred in floor
  const gw = cols * tw + (cols - 1) * gap, gh = rows * th + (rows - 1) * gap, x0 = FX + (FW - gw) / 2, y0 = FY + (FH - gh) / 2; let s = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) s += fn(i, j, x0 + i * (tw + gap), y0 + j * (th + gap));
  return { s, x0, y0, gw, gh };
}
const spacer = (x, y, sc = 1, op = 1) => `<g transform="translate(${x} ${y}) scale(${sc})" opacity="${op}"><rect x="-17" y="-4.5" width="34" height="9" rx="2" fill="${C.orange}"/><rect x="-4.5" y="-17" width="9" height="34" rx="2" fill="${C.orange}"/></g>`;
const ridges = (x, y, w, h, per = 16) => { const id = uid(); return `<pattern id="${id}" width="${per}" height="${per}" patternUnits="userSpaceOnUse"><rect width="${per}" height="${per}" fill="${C.adhD}"/><rect width="${per}" height="${per * .58}" fill="${C.adh}"/><rect width="${per}" height="2" fill="#A29E97"/></pattern><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>`; };

// 01 inspect
ILL.s01 = (q, t) => {
  let s = floor();
  const crack = 'M610 120 l-22 60 l30 44 l-26 58 l34 50 l-18 66';
  const r = rng(3); let dust = ''; const sweepX = FX - 80 + (FW + 160) * E(ph(q[2], .3, .95));
  for (let i = 0; i < 22; i++) { const x = 90 + r() * 700, y = 80 + r() * 460, rx = 14 + r() * 26; if (x > sweepX) dust += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * .45}" fill="#9E9689" opacity=".55"/>`; }
  s += dust;
  s += `<path d="${crack}" fill="none" stroke="#5E5A54" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fill = E(ph(q[2], 0, .45));
  if (fill > 0) s += `<path d="${crack}" fill="none" stroke="#DDD9D2" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${fill} 1"/>`;
  // tap test pulses
  [[220, 180], [420, 430], [300, 320]].forEach((p, i) => { const k = ph(q[0], i * .26, i * .26 + .42); if (k > 0 && k < 1) s += `<circle cx="${p[0]}" cy="${p[1]}" r="${12 + k * 70}" fill="none" stroke="${C.orange}" stroke-width="${7 * (1 - k)}"/><circle cx="${p[0]}" cy="${p[1]}" r="10" fill="${C.orange}" opacity="${1 - k}"/>`; if (k >= 1 && q[1] < .05) s += `<circle cx="${p[0]}" cy="${p[1]}" r="17" fill="${C.navy}"/>` + tick(p[0] - 1, p[1] + 1, 6, '#fff', 4); });
  // spirit level
  const inn = out(ph(q[1], 0, .3)), outt = E(ph(q[2], 0, .22)), lx = lerp(-520, 450, inn) + outt * 900;
  if (q[1] > 0 && outt < 1) { const bub = 46 * Math.exp(-4.2 * ph(q[1], .25, 1)) * Math.cos(ph(q[1], .25, 1) * 16);
    s += `<g transform="translate(${lx} 330) rotate(${(1 - inn) * -8})"><rect x="-265" y="-24" width="540" height="62" rx="8" fill="rgba(0,0,0,.18)"/><rect x="-270" y="-31" width="540" height="62" rx="8" fill="${C.yellow}" stroke="#C98F12" stroke-width="2.5"/>
    <rect x="-62" y="-17" width="124" height="34" rx="17" fill="#E9F6DA" stroke="#9BB77A" stroke-width="2.5"/><line x1="-19" y1="-17" x2="-19" y2="17" stroke="#55703A" stroke-width="2.5"/><line x1="19" y1="-17" x2="19" y2="17" stroke="#55703A" stroke-width="2.5"/>
    <ellipse cx="${bub}" cy="0" rx="16" ry="11" fill="#fff" stroke="#8FB36A" stroke-width="2"/>
    <circle cx="-200" cy="0" r="15" fill="#E9F6DA" stroke="#9BB77A" stroke-width="2.5"/><circle cx="200" cy="0" r="15" fill="#E9F6DA" stroke="#9BB77A" stroke-width="2.5"/></g>`;
    // moisture meter
    const mo = out(ph(q[1], .3, .55)); const needle = lerp(-60, 35, E(ph(q[1], .5, .9)));
    s += `<g transform="translate(680 ${lerp(640, 470, mo)})" opacity="${mo * (1 - outt)}"><rect x="-70" y="-62" width="140" height="124" rx="16" fill="${C.navy}"/><path d="M-44 14 A44 44 0 0 1 44 14" fill="none" stroke="#fff" stroke-width="7" opacity=".3"/><path d="M-44 14 A44 44 0 0 1 -10 -29" fill="none" stroke="#5FD08A" stroke-width="7"/>
    <line x1="0" y1="14" x2="${Math.sin(-needle * Math.PI / 180) * -40}" y2="${14 - Math.cos(needle * Math.PI / 180) * 40}" stroke="${C.orange}" stroke-width="5" stroke-linecap="round" transform="rotate(${-needle - 35} 0 14)"/><text y="46" text-anchor="middle" font-size="16" font-weight="800" letter-spacing="1.5" fill="#fff">MOISTURE</text></g>`; }
  // broom
  if (q[2] > .28 && q[2] < .97) s += `<g transform="translate(${sweepX} 315)"><rect x="-16" y="-250" width="40" height="500" rx="10" fill="#7B4F2C"/><rect x="24" y="-250" width="22" height="500" fill="${C.orange}" opacity=".85"/><rect x="-60" y="-14" width="50" height="28" rx="10" fill="#5A3B20"/></g>`;
  return s + pills(STEPS.s01.pills, q);
};

// 02 set-out
ILL.s02 = (q, t) => {
  let s = floor(); const cx = 450, cy = FY + FH / 2;
  const tw = 128, g = 8, cols = 5, rows = 3, gw = cols * tw + (cols - 1) * g, gh = rows * tw + (rows - 1) * g, x0 = cx - gw / 2, y0 = cy - gh / 2;
  // cut pieces first
  const k = E(ph(q[2], 0, .5)), cw = x0 - g - FX - 6, chh = y0 - g - FY - 6;
  if (k > 0) {
    for (let j = 0; j < rows; j++) { const y = y0 + j * (tw + g); s += tile(FX + 6, y, cw, tw, { op: k, fill: '#FBE3D4', stroke: C.orange }) + tile(x0 + gw + g, y, cw, tw, { op: k, fill: '#FBE3D4', stroke: C.orange }); }
    for (let i = 0; i < cols; i++) { const x = x0 + i * (tw + g); s += tile(x, FY + 6, tw, chh, { op: k, fill: '#FBE3D4', stroke: C.orange }) + tile(x, y0 + gh + g, tw, chh, { op: k, fill: '#FBE3D4', stroke: C.orange }); }
  }
  // tiles
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const d = Math.hypot(i - 2, j - 1) / 2.3, a = ph(q[1], d * .55, d * .55 + .35); if (a <= 0) continue;
    const x = x0 + i * (tw + g), y = y0 + j * (tw + g), sc = lerp(1.35, 1, back(a));
    s += tile(x, y, tw, tw, { op: c01(a * 2.5), tf: `translate(${x + tw / 2} ${y + tw / 2}) scale(${sc}) translate(${-x - tw / 2} ${-y - tw / 2})` });
  }
  // chalk lines (on top so they stay readable)
  const h = E(ph(q[0], .05, .5)), v = E(ph(q[0], .5, .95)), lo = 1 - .65 * E(ph(q[1], .2, .8));
  if (h > 0) s += `<line x1="${FX}" y1="${cy}" x2="${FX + FW * h}" y2="${cy}" stroke="${C.blue}" stroke-width="5" stroke-dasharray="2 0" opacity="${lo}"/>` + (h < 1 ? `<circle cx="${FX + FW * h}" cy="${cy}" r="16" fill="${C.blue}"/><circle cx="${FX + FW * h}" cy="${cy}" r="6" fill="#fff"/>` : '');
  if (v > 0) s += `<line x1="${cx}" y1="${FY}" x2="${cx}" y2="${FY + FH * v}" stroke="${C.blue}" stroke-width="5" opacity="${lo}"/>` + (v < 1 ? `<circle cx="${cx}" cy="${FY + FH * v}" r="16" fill="${C.blue}"/><circle cx="${cx}" cy="${FY + FH * v}" r="6" fill="#fff"/>` : '');
  if (v >= 1) s += `<circle cx="${cx}" cy="${cy}" r="11" fill="${C.blue}" opacity="${lo}"/>`;
  // equal marks
  const e = E(ph(q[2], .45, .8));
  if (e > 0) { const dim = (xa, xb, y) => `<g opacity="${e}"><line x1="${xa}" y1="${y}" x2="${xb}" y2="${y}" stroke="${C.navy}" stroke-width="4"/><line x1="${xa}" y1="${y - 13}" x2="${xa}" y2="${y + 13}" stroke="${C.navy}" stroke-width="4"/><line x1="${xb}" y1="${y - 13}" x2="${xb}" y2="${y + 13}" stroke="${C.navy}" stroke-width="4"/></g>`;
    s += dim(FX + 6, FX + 6 + cw, cy) + dim(x0 + gw + g, x0 + gw + g + cw, cy) + tag(FX + 6 + cw / 2 + 62, cy - 52, 'EQUAL', e, C.orange) + tag(x0 + gw + g + cw / 2 - 62, cy - 52, 'EQUAL', e, C.orange); }
  return s + pills(STEPS.s02.pills, q);
};

// 03 level (side section)
ILL.s03 = (q, t) => {
  const g = (x, m, w) => Math.exp(-((x - m) ** 2) / (2 * w * w)), base = 360, grind = E(ph(q[1], .15, .9));
  const ys = x => base + 46 * g(x, 220, 58) + 36 * g(x, 660, 50) - 44 * (1 - grind) * g(x, 450, 52);
  let top = '', fillP = '', f = E(ph(q[0], .1, .95));
  for (let x = FX; x <= FX + FW; x += 6) { top += `${x},${ys(x).toFixed(1)} `; }
  let s = `<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="16" fill="#EEF2F6"/>`;
  s += `<polygon points="${top} ${FX + FW},${FY + FH - 70} ${FX},${FY + FH - 70}" fill="${C.conc}"/>` + speck(5, FX + 6, 420, FW - 12, 85, 90);
  s += `<path d="M${FX} ${FY + FH - 70} h${FW} v54 a16 16 0 0 1 -16 16 h${-FW + 32} a16 16 0 0 1 -16 -16z" fill="#9C8F7E"/>`;
  // compound fill in dips
  const dip = (m, w, delay) => { const ff = E(c01((f - delay) / (1 - delay - .05))); let up = '', dn = ''; for (let x = m - 3 * w; x <= m + 3 * w; x += 5) { const y = ys(x), yt = y - (y - base) * ff; up += `${x},${yt.toFixed(1)} `; dn = `${x},${y.toFixed(1)} ` + dn; } return ff > 0 ? `<polygon points="${up}${dn}" fill="#7FA3C4"/>` : ''; };
  s += dip(220, 58, 0) + dip(660, 50, .4);
  // pour stream
  [[220, 0, .5], [660, .45, .95]].forEach(([x, a, b]) => { const k = ph(q[0], a, b); if (k > 0 && k < 1) s += `<g><rect x="${x - 7}" y="150" width="14" height="${ys(x) - 150}" rx="6" fill="#7FA3C4"/><g transform="translate(${x - 30} 120) rotate(-32)"><path d="M-50 -40 h100 l-12 80 h-76z" fill="${C.navy}"/><rect x="-56" y="-48" width="112" height="14" rx="6" fill="${C.orange}"/></g></g>`; });
  // grinder
  if (q[1] > 0 && q[1] < 1) { const gx = 450 + Math.sin(ph(q[1], 0, 1) * Math.PI * 3) * 70, gy = ys(gx) - 34;
    s += `<g transform="translate(${gx} ${gy})"><g transform="rotate(${t * 900})"><circle r="38" fill="#C9CED6" stroke="#6B7480" stroke-width="5"/><line x1="-38" x2="38" stroke="#6B7480" stroke-width="5"/><line y1="-38" y2="38" stroke="#6B7480" stroke-width="5"/></g><circle r="9" fill="${C.navy}"/><rect x="-26" y="-92" width="52" height="60" rx="12" fill="${C.orange}"/></g>`;
    const r = rng(Math.floor(t * 14)); for (let i = 0; i < 9; i++) s += `<circle cx="${gx + (r() - .5) * 150}" cy="${gy + 20 - r() * 60}" r="${2 + r() * 3}" fill="#9E9689" opacity=".7"/>`; }
  // reference line
  s += `<line x1="${FX + 10}" y1="${base}" x2="${FX + FW - 10}" y2="${base}" stroke="${C.orange}" stroke-width="3" stroke-dasharray="10 9" opacity=".8"/>`;
  // straightedge + cure ring
  const dn2 = out(ph(q[2], 0, .3));
  if (q[2] > 0) { s += `<g transform="translate(450 ${lerp(150, base - 24, dn2)})"><rect x="-300" y="-20" width="600" height="44" rx="7" fill="${C.yellow}" stroke="#C98F12" stroke-width="2.5"/><rect x="-46" y="-11" width="92" height="26" rx="13" fill="#E9F6DA" stroke="#9BB77A" stroke-width="2"/><ellipse cx="${30 * Math.exp(-5 * ph(q[2], .2, .8)) * Math.cos(q[2] * 18)}" cy="2" rx="13" ry="9" fill="#fff" stroke="#8FB36A" stroke-width="2"/></g>`;
    const rp = E(ph(q[2], .3, .9)); s += `<g opacity="${out(ph(q[2], .2, .4))}">${ring(450, 175, 50, rp, '', rp >= 1)}</g>`; }
  return s + pills(STEPS.s03.pills, q);
};

// 04 waterproof
ILL.s04 = (q, t) => {
  let s = floor(C.conc, 11);
  const ix = FX + 22, iy = FY + 22, iw = FW - 44, ih = FH - 44;
  const p1 = serp(q[0], 2, ix, iy, iw, ih);
  s += clip(p1.rects, `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#B9B2A4"/>` + speck(11, ix, iy, iw, ih, 120));
  const p3 = serp(ph(q[2], 0, .8), 4, ix, iy, iw, ih);
  s += clip(p3.rects, `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="${C.memb}"/>`);
  // walls
  s += `<rect x="${FX}" y="${FY}" width="${FW}" height="22" rx="8" fill="#DAD3C7"/><rect x="${FX}" y="${FY}" width="22" height="${FH}" rx="8" fill="#DAD3C7"/><rect x="${FX + FW - 22}" y="${FY}" width="22" height="${FH}" rx="8" fill="#DAD3C7"/><rect x="${FX}" y="${FY + FH - 22}" width="${FW}" height="22" rx="8" fill="#DAD3C7"/>`;
  // sealing band
  const b = E(ph(q[1], 0, .7)), per = 2 * (iw + ih) - 48;
  if (b > 0) s += `<rect x="${ix + 12}" y="${iy + 12}" width="${iw - 24}" height="${ih - 24}" fill="none" stroke="${mix(C.orange, '#4F7093', E(ph(q[2], .75, 1)) * .0)}" stroke-width="24" stroke-dasharray="${per * b} ${per}" opacity=".92"/>`;
  // pipe + drain
  const pr = E(ph(q[1], .6, 1));
  s += `<circle cx="690" cy="190" r="${30 + 26 * pr}" fill="${C.orange}" opacity="${pr * .92}"/><circle cx="690" cy="190" r="30" fill="#E6EAF0" stroke="#8A929E" stroke-width="5"/><circle cx="690" cy="190" r="15" fill="#5B6470"/>`;
  s += `<rect x="410" y="330" width="80" height="80" rx="10" fill="#DDE2E8" stroke="#8A929E" stroke-width="4"/>` + [0, 1, 2, 3].map(i => `<rect x="422" y="${343 + i * 15}" width="56" height="7" rx="3" fill="#5B6470"/>`).join('');
  if (p1.head && q[0] < 1 && q[0] > 0) s += roller(p1.head.x, p1.head.y, p1.head.rev ? 180 : 0);
  if (p3.head && q[2] > 0 && q[2] < .8) s += roller(p3.head.x, p3.head.y, p3.head.rev ? 180 : 0);
  // water beads when cured
  const w = ph(q[2], .78, 1);
  if (w > 0) [[250, 200], [560, 260], [330, 470], [640, 450], [180, 380]].forEach((p, i) => { const k = back(ph(w, i * .12, i * .12 + .4)); s += `<g transform="translate(${p[0]} ${p[1]}) scale(${k})"><ellipse rx="26" ry="19" fill="#CFE8FF" opacity=".92"/><ellipse cx="-8" cy="-6" rx="8" ry="5" fill="#fff"/></g>`; });
  return s + pills(STEPS.s04.pills, q);
};

// 05 mix
ILL.s05 = (q, t) => {
  let s = `<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="16" fill="#EEF2F6"/><rect x="${FX}" y="520" width="${FW}" height="60" fill="${C.conc}"/><path d="M${FX} 564 h${FW} v0 a16 16 0 0 1 -16 16 h${-FW + 32} a16 16 0 0 1 -16 -16z" fill="${C.conc}"/>`;
  const bx = 450, ty = 190, by = 520, tw = 380, bw = 290, xAt = (y, side) => bx + side * lerp(tw, bw, (y - ty) / (by - ty)) / 2;
  const lvl = lerp(0, .34, E(ph(q[0], .1, .9))) + lerp(0, .36, E(ph(q[1], 0, .6)));
  const col = mix(C.water, '#9A968F', E(ph(q[1], .15, .85))), ly = by - (by - ty) * lvl;
  const id = uid();
  s += `<clipPath id="${id}"><polygon points="${xAt(ty, -1)},${ty} ${xAt(ty, 1)},${ty} ${xAt(by, 1)},${by} ${xAt(by, -1)},${by}"/></clipPath>`;
  s += `<polygon points="${xAt(ty, -1)},${ty} ${xAt(ty, 1)},${ty} ${xAt(by, 1)},${by} ${xAt(by, -1)},${by}" fill="#F7F9FB"/>`;
  const mixing = (q[1] > .2 && q[1] < 1) || q[2] > .72, wob = mixing ? 7 : 2;
  let surf = ''; for (let x = xAt(ty, -1); x <= xAt(ty, 1) + 8; x += 12) surf += `${x},${(ly + Math.sin(x / 34 + t * (mixing ? 9 : 2.5)) * wob).toFixed(1)} `;
  if (lvl > 0) s += `<g clip-path="url(#${id})"><polygon points="${surf} ${xAt(ty, 1) + 10},${by} ${xAt(ty, -1)},${by}" fill="${col}"/></g>`;
  // water line mark
  const wl = by - (by - ty) * .34; s += `<line x1="${xAt(wl, -1) + 8}" y1="${wl}" x2="${xAt(wl, -1) + 70}" y2="${wl}" stroke="${C.blue}" stroke-width="5" stroke-linecap="round"/><text x="${xAt(wl, -1) - 14}" y="${wl + 7}" text-anchor="end" font-size="19" font-weight="800" letter-spacing="1.2" fill="${C.blue}">WATER LINE</text>`;
  // water stream
  if (q[0] > .05 && q[0] < .92) s += `<rect x="345" y="96" width="16" height="${ly - 96}" rx="8" fill="${C.water}"/><g transform="translate(310 92) rotate(28)"><rect x="-46" y="-40" width="80" height="84" rx="10" fill="#fff" stroke="${C.blue}" stroke-width="5"/><rect x="-46" y="-6" width="80" height="50" rx="6" fill="${C.water}" opacity=".7"/></g>`;
  // powder bag + particles
  if (q[1] > 0 && q[1] < .62) { const r = rng(Math.floor(t * 20)); for (let i = 0; i < 26; i++) s += `<circle cx="${520 + (r() - .5) * 70}" cy="${150 + r() * (ly - 150)}" r="${2 + r() * 4}" fill="#A9A49B"/>`;
    s += `<g transform="translate(630 118) rotate(-128)"><rect x="-62" y="-84" width="124" height="168" rx="12" fill="#E8DFCF" stroke="#BDAF97" stroke-width="3"/><rect x="-62" y="-30" width="124" height="46" fill="${C.orange}"/><text y="3" text-anchor="middle" font-size="20" font-weight="900" fill="#fff" letter-spacing="1">ADHESIVE</text></g>`; }
  // paddle
  const lift = q[2] > 0 ? (q[2] < .72 ? E(ph(q[2], 0, .15)) : 1 - E(ph(q[2], .72, .8))) : (1 - E(ph(q[1], .15, .3)));
  if (q[1] > .15) { const py = lerp(0, -300, lift), sp = mixing ? t * 14 : 0, bwid = 70 * Math.abs(Math.cos(sp)) + 12;
    s += `<g transform="translate(${bx} ${py})"><rect x="-7" y="40" width="14" height="430" rx="6" fill="#6B7480"/><g clip-path="${py === 0 ? `url(#${id})` : ''}">` + [0, 1, 2].map(i => `<ellipse cx="0" cy="${420 + i * 26}" rx="${70 * Math.abs(Math.cos(sp + i * 1.1)) + 12}" ry="9" fill="#5B6470"/>`).join('') + `</g><rect x="-50" y="-10" width="100" height="70" rx="14" fill="${C.yellow}" stroke="#C98F12" stroke-width="3"/><rect x="50" y="10" width="46" height="26" rx="12" fill="${C.navy}"/></g>`; }
  // bucket outline on top
  s += `<polygon points="${xAt(ty, -1)},${ty} ${xAt(ty, 1)},${ty} ${xAt(by, 1)},${by} ${xAt(by, -1)},${by}" fill="none" stroke="${C.navy}" stroke-width="9" stroke-linejoin="round"/><rect x="${xAt(ty, -1) - 14}" y="${ty - 12}" width="${tw + 28}" height="24" rx="12" fill="${C.navy}"/>`;
  // slake ring
  if (q[2] > .12 && q[2] < .8) { const rp = ph(q[2], .15, .7); s += `<g opacity="${Math.min(1, ph(q[2], .12, .2) * 1, 1 - ph(q[2], .72, .8))}">${ring(720, 180, 50, rp, 'SLAKE', rp >= 1)}</g>`; }
  if (q[2] >= .8) s += tag(720, 180, 'REMIX', out(ph(q[2], .8, .88)), C.orange);
  return s + pills(STEPS.s05.pills, q);
};

// 06 comb
ILL.s06 = (q, t) => {
  let s = floor(C.conc, 21); const zw = FW * .62;
  const a = serp(q[0], 3, FX, FY, zw, FH), b = serp(ph(q[1], 0, .92), 3, FX, FY, zw, FH);
  s += clip(a.rects + `<rect x="0" y="0" width="0" height="0"/>`, `<rect x="${FX}" y="${FY}" width="${zw}" height="${FH}" rx="16" fill="#A7A29A"/>`);
  s += clip(b.rects, ridges(FX, FY, zw, FH, 18));
  const k = E(ph(q[2], 0, .35));
  if (k > 0) { s += `<rect x="${FX + 8}" y="${FY + 8}" width="${zw - 8}" height="${FH - 16}" rx="10" fill="none" stroke="${C.orange}" stroke-width="6" stroke-dasharray="20 14" stroke-dashoffset="${-t * 30}" opacity="${k}"/>`;
    s += `<text x="${FX + zw + (FW - zw) / 2}" y="${FY + 80}" text-anchor="middle" font-size="22" font-weight="800" letter-spacing="2" fill="${C.gray}" opacity="${k}">NOT YET</text>`;
    const rp = E(ph(q[2], .3, .92)); s += `<g opacity="${k}">${ring(FX + zw + (FW - zw) / 2, 300, 62, rp, 'OPEN TIME', false)}</g>`;
    // tile dropping into working area before time is up
    const tl = ph(q[2], .35, .9); for (let i = 0; i < 2; i++) { const kk = ph(tl, i * .4, i * .4 + .45); if (kk > 0) s += tile(FX + 40 + i * 215, FY + 40, 200, 200, { op: c01(kk * 3), tf: `translate(${FX + 140 + i * 215} ${FY + 140}) scale(${lerp(1.3, 1, back(kk))}) translate(${-(FX + 140 + i * 215)} ${-(FY + 140)})` }); } }
  if (a.head && q[0] > 0 && q[0] < 1) s += trowel(a.head.x, a.head.y, a.head.rev ? -90 : 90, { bw: 170, bh: 66 });
  if (b.head && q[1] > 0 && q[1] < .92) s += trowel(b.head.x, b.head.y, b.head.rev ? -90 : 90, { bw: 170, bh: 66, notched: true });
  return s + pills(STEPS.s06.pills, q);
};

// 07 back-butter
ILL.s07 = (q, t) => {
  const f = E(ph(q[2], 0, .45)), seat = E(ph(q[2], .45, .95));
  let s = `<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="16" fill="#EEF2F6"/>`;
  s += `<g opacity="${E(ph(q[2], .05, .4))}">` + clip(`<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="16"/>`, ridges(FX, FY, FW, FH, 18)) + `</g>`;
  const S = 400, cx = 450, cy = FY + FH / 2, x = cx - S / 2, y = cy - S / 2, sx = Math.cos(f * Math.PI), sc = lerp(1, .9, seat), sh = lerp(26, 5, seat);
  let inner = '';
  if (sx > 0) { // back face
    let tex = ''; for (let i = 1; i < 8; i++) tex += `<line x1="${x + i * S / 8}" y1="${y}" x2="${x + i * S / 8}" y2="${y + S}" stroke="#B59E7E" stroke-width="5"/><line x1="${x}" y1="${y + i * S / 8}" x2="${x + S}" y2="${y + i * S / 8}" stroke="#B59E7E" stroke-width="5"/>`;
    const a = serp(q[0], 3, x, y, S, S, true), b = serp(ph(q[1], 0, .95), 3, x, y, S, S, true);
    inner = `<rect x="${x}" y="${y}" width="${S}" height="${S}" rx="6" fill="#D9C6A8" stroke="#B59E7E" stroke-width="3"/>${tex}` +
      clip(a.rects, `<rect x="${x}" y="${y}" width="${S}" height="${S}" rx="6" fill="#9A968F" opacity=".62"/>`) + clip(b.rects, `<rect x="${x}" y="${y}" width="${S}" height="${S}" rx="6" fill="#938F88"/>` + speck(9, x, y, S, S, 60, 'rgba(255,255,255,.18)'));
    if (a.head && q[0] > 0 && q[0] < 1) inner += trowel(a.head.x, a.head.y, a.head.rev ? 0 : 180, { bw: 133, bh: 60 });
    if (b.head && q[1] > 0 && q[1] < .95) inner += trowel(b.head.x, b.head.y, b.head.rev ? 0 : 180, { bw: 133, bh: 60 });
  } else inner = tile(x, y, S, S);
  s += `<rect x="${cx - S * sc * Math.abs(sx) / 2 + sh}" y="${cy - S * sc / 2 + sh}" width="${S * sc * Math.abs(sx)}" height="${S * sc}" rx="8" fill="rgba(0,0,0,.2)"/>`;
  s += `<g transform="translate(${cx} ${cy}) scale(${Math.max(.02, Math.abs(sx)) * sc} ${sc}) translate(${-cx} ${-cy})">${inner}</g>`;
  if (q[0] <= 0) s += tag(cx, FY + 34, 'TILE BACK', 1, C.gray);
  else if (sx < 0) { // suction lifters
    [[-95, 0], [95, 0]].forEach(p => s += `<g transform="translate(${cx + p[0] * sc} ${cy}) scale(${sc})" opacity="${1 - E(ph(q[2], .88, 1))}"><circle r="44" fill="${C.yellow}" stroke="#C98F12" stroke-width="4"/><circle r="24" fill="#3A3F47"/><rect x="-54" y="-9" width="108" height="18" rx="9" fill="#3A3F47"/></g>`); }
  return s + pills(STEPS.s07.pills, q);
};

// 08 place
ILL.s08 = (q, t) => {
  let s = clip(`<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="16"/>`, ridges(FX, FY, FW, FH, 18));
  const tw = 232, g = 12; let pos = [];
  const G = grid(3, 2, tw, tw, g, (i, j, x, y) => { pos.push([i, j, x, y]); return (i === 2 && j === 1) ? '' : tile(x, y, tw, tw); });
  s += G.s; const [, , nx, ny] = pos[5];
  const d = out(ph(q[0], .1, .8)), wob = q[1] > 0 ? Math.sin(q[1] * Math.PI * 6) * 16 * (1 - E(q[1])) : 0, off = lerp(20, 0, E(ph(q[1], .1, 1)));
  if (q[0] > .1) { const sc = lerp(1.28, 1, d), sh = lerp(34, 4, d), cx = nx + tw / 2, cy = ny + tw / 2 + off + wob;
    s += `<rect x="${nx + sh}" y="${ny + off + wob + sh}" width="${tw}" height="${tw}" rx="6" fill="rgba(0,0,0,.22)" opacity="${d}"/>` + tile(nx, ny + off + wob, tw, tw, { op: c01(d * 3), tf: `translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})` });
    if (q[1] > 0 && q[1] < .9) s += `<g opacity="${Math.sin(Math.PI * ph(q[1], 0, .9))}" fill="${C.orange}"><path d="M${cx} ${cy - 62} l26 34 h-52z"/><path d="M${cx} ${cy + 62} l26 -34 h-52z"/><rect x="${cx - 7}" y="${cy - 34}" width="14" height="68"/></g>`;
    if (q[1] <= 0 && d < 1) [[-56, 0], [56, 0]].forEach(p => s += `<g transform="translate(${cx + p[0]} ${cy}) scale(${sc})"><circle r="34" fill="${C.yellow}" stroke="#C98F12" stroke-width="4"/><circle r="18" fill="#3A3F47"/></g>`); }
  // spacers
  const pts = []; for (let i = 0; i <= 3; i++) for (let j = 0; j <= 2; j++) { if ((i === 0 || i === 3) && (j === 0 || j === 2)) continue; if (i === 0 || i === 3 || j === 0 || j === 2) continue; pts.push([G.x0 + i * (tw + g) - g / 2, G.y0 + j * (tw + g) - g / 2]); }
  [[1, 0.5], [2, 0.5], [0.5, 1], [1.5, 1], [2.5, 1], [1, 1.5], [2, 1.5]].forEach(([i, j]) => pts.push([G.x0 + i * (tw + g) - g / 2, G.y0 + j * (tw + g) - g / 2]));
  pts.forEach((p, i) => { const k = ph(q[2], i * .06, i * .06 + .22); if (k > 0) s += spacer(p[0], p[1], back(k)); });
  // alignment line
  const al = E(ph(q[2], .6, .95)); if (al > 0) s += `<line x1="${G.x0 - 14}" y1="${G.y0 + tw + g / 2}" x2="${G.x0 - 14 + (G.gw + 28) * al}" y2="${G.y0 + tw + g / 2}" stroke="${C.blue}" stroke-width="5" stroke-dasharray="16 10"/>`;
  return s + pills(STEPS.s08.pills, q);
};

// 09 cut
ILL.s09 = (q, t) => {
  let s = `<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="16" fill="#E3E7EC"/>` + speck(4, FX, FY, FW, FH, 60, 'rgba(0,0,0,.05)');
  const x = 170, y = 120, w = 560, h = 390, cutX = 560, split = E(ph(q[1], .7, 1)) * 34, hx = 340, hy = 315, hr = 52;
  // pipe below hole
  s += `<circle cx="${hx}" cy="${hy}" r="34" fill="#E6EAF0" stroke="#8A929E" stroke-width="5"/><circle cx="${hx}" cy="${hy}" r="17" fill="#5B6470"/>`;
  const hole = E(ph(q[2], .75, 1)), idm = uid();
  s += `<mask id="${idm}"><rect x="0" y="0" width="900" height="700" fill="#fff"/><circle cx="${hx}" cy="${hy}" r="${hr * hole}" fill="#000"/></mask>`;
  s += `<g mask="url(#${idm})">` + clip(`<rect x="${x}" y="${y}" width="${cutX - x - 2}" height="${h}"/>`, tile(x, y, w, h)) + `</g>`;
  s += `<g transform="translate(${split} ${split * .12}) rotate(${split * .05} ${cutX} ${y + h})">` + clip(`<rect x="${cutX + 2}" y="${y}" width="${x + w - cutX}" height="${h}"/>`, tile(x, y, w, h, { fill: split > 0 ? '#E9E2D6' : C.tile })) + `</g>`;
  // ruler + marks
  const ru = out(ph(q[0], 0, .35)), rOut = E(ph(q[1], 0, .2));
  if (q[0] > 0 && rOut < 1) { let tk = ''; for (let i = 0; i <= 28; i++) tk += `<line x1="${-280 + i * 20}" y1="-22" x2="${-280 + i * 20}" y2="${i % 5 ? -10 : -2}" stroke="${C.navy}" stroke-width="2.5"/>`; s += `<g transform="translate(450 ${lerp(-40, y - 26, ru) - rOut * 140})"><rect x="-290" y="-22" width="580" height="44" rx="5" fill="${C.yellow}" stroke="#C98F12" stroke-width="2.5"/>${tk}</g>`; }
  const ln = E(ph(q[0], .35, .7)), sc = E(ph(q[1], .15, .7));
  if (ln > 0 && split === 0) s += `<line x1="${cutX}" y1="${y}" x2="${cutX}" y2="${y + h * ln}" stroke="${C.navy}" stroke-width="4" stroke-dasharray="12 9"/>`;
  if (sc > 0 && split === 0) s += `<line x1="${cutX}" y1="${y}" x2="${cutX}" y2="${y + h * sc}" stroke="${C.orange}" stroke-width="6"/>`;
  const hc = E(ph(q[0], .65, 1)), cir = 2 * Math.PI * hr; if (hc > 0 && hole < 1) s += `<circle cx="${hx}" cy="${hy}" r="${hr}" fill="none" stroke="${C.navy}" stroke-width="4" stroke-dasharray="${cir * hc} ${cir}" transform="rotate(-90 ${hx} ${hy})"/>`;
  // cutter
  if (q[1] > .1 && q[1] < .74) { const cy = y + h * sc; s += `<g transform="translate(${cutX} ${cy})"><rect x="-44" y="-70" width="88" height="54" rx="12" fill="${C.orange}"/><rect x="-9" y="-20" width="18" height="22" fill="#6B7480"/><g transform="rotate(${t * 700})"><circle r="15" fill="#DDE2E8" stroke="#3A3F47" stroke-width="4"/><line x1="-15" x2="15" stroke="#3A3F47" stroke-width="3"/></g></g><rect x="${cutX + 60}" y="${y - 40}" width="14" height="${h + 80}" rx="7" fill="#6B7480" opacity=".7"/>`; }
  // drill
  if (q[2] > 0 && q[2] < .98) { const dp = E(ph(q[2], .1, .8)); s += `<g transform="translate(${hx} ${hy})"><g transform="rotate(${t * 800})"><circle r="${hr}" fill="none" stroke="#3A3F47" stroke-width="10" stroke-dasharray="14 9"/></g><circle r="${hr - 12}" fill="#5B6470" opacity="${.25 + dp * .5}"/><circle r="13" fill="${C.navy}"/></g>`;
    const r = rng(Math.floor(t * 16)); for (let i = 0; i < 12; i++) { const a = r() * 6.28, d = hr + 8 + r() * 44; s += `<circle cx="${hx + Math.cos(a) * d}" cy="${hy + Math.sin(a) * d}" r="${2 + r() * 3}" fill="${C.water}" opacity=".85"/>`; }
    s += tag(hx, hy - hr - 40, 'DIAMOND BIT', out(ph(q[2], .05, .2)) * (1 - ph(q[2], .85, .98)), C.navy); }
  return s + pills(STEPS.s09.pills, q);
};

function tiledFloor(cols, rows, tw, th, g, jointCol, spacers = 1, extra) {
  let s = `<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="16" fill="${jointCol}"/>`; if (extra) s += extra;
  const G = grid(cols, rows, tw, th, g, (i, j, x, y) => tile(x, y, tw, th)); s += G.s;
  G.pts = []; for (let i = 1; i < cols; i++) for (let j = 1; j < rows; j++) G.pts.push([G.x0 + i * (tw + g) - g / 2, G.y0 + j * (th + g) - g / 2]);
  return Object.assign(G, { s });
}

// 10 cure
ILL.s10 = (q, t) => {
  const G = tiledFloor(4, 3, 184, 166, 10, C.adhD); let s = G.s; G.pts.forEach(p => s += spacer(p[0], p[1]));
  // protective sheets
  const pr = q[1]; for (let i = 0; i < 2; i++) { const k = out(ph(pr, i * .3, i * .3 + .5)); if (k > 0) { const w = FW / 2 - 40, x = lerp(-w - 40, FX + 26 + i * (w + 28), k); let cor = ''; for (let l = 0; l < 14; l++) cor += `<line x1="${x}" y1="${FY + 56 + l * 30}" x2="${x + w}" y2="${FY + 56 + l * 30}" stroke="#C49E68" stroke-width="3" opacity=".6"/>`;
    s += clip(`<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="16"/>`, `<rect x="${x}" y="${FY + 40}" width="${w}" height="${FH - 80}" rx="10" fill="#DDBB8A" opacity=".9" stroke="#B88F58" stroke-width="3"/>${cor}`); } }
  // droplets bouncing off
  if (pr > .55) { const r = rng(2); for (let i = 0; i < 7; i++) { const x = 140 + r() * 620, yl = 120 + r() * 380, ph0 = (t * 1.1 + r()) % 1; const fy = ph0 < .5 ? lerp(FY - 30, yl, ph0 * 2) : yl - Math.sin((ph0 - .5) * 2 * Math.PI) * 26, fx = ph0 < .5 ? x : x + (ph0 - .5) * 70; s += `<ellipse cx="${fx}" cy="${fy}" rx="${ph0 < .5 ? 7 : 5}" ry="${ph0 < .5 ? 12 : 5}" fill="${C.water}" opacity="${c01((pr - .55) * 4) * (ph0 < .5 ? 1 : 1 - (ph0 - .5) * 2)}"/>`; } }
  // barrier tape
  const b = E(ph(q[0], .25, .7)); if (b > 0) { const id = uid(); s += `<pattern id="${id}" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(45) translate(${t * 12} 0)"><rect width="44" height="44" fill="${C.yellow}"/><rect width="22" height="44" fill="${C.ink}"/></pattern><rect x="${FX}" y="${FY + FH - 56}" width="${FW * b}" height="34" fill="url(#${id})"/>`; }
  // no-walk sign
  const nw = back(ph(q[0], 0, .35)) * (1 - E(ph(q[1], 0, .25))); if (nw > 0.01) s += `<g transform="translate(450 ${FY + FH / 2 - 10}) scale(${nw})"><circle r="104" fill="#fff" stroke="#D9352B" stroke-width="18"/><g fill="${C.navy}"><ellipse cx="-26" cy="-14" rx="21" ry="37"/><ellipse cx="-26" cy="46" rx="16" ry="14"/><ellipse cx="28" cy="-32" rx="21" ry="37" /><ellipse cx="28" cy="28" rx="16" ry="14"/></g><line x1="-72" y1="-72" x2="72" y2="72" stroke="#D9352B" stroke-width="18"/></g>`;
  const rp = E(ph(q[2], .12, .85)), ra = back(ph(q[2], 0, .18)); if (q[2] > 0) s += `<g transform="translate(450 ${FY + FH / 2 - 20}) scale(${ra}) translate(-450 ${-(FY + FH / 2 - 20)})">${ring(450, FY + FH / 2 - 20, 84, rp, '', rp >= 1)}</g>` + tag(450, FY + FH / 2 + 118, rp >= 1 ? 'READY TO GROUT' : 'CURING', ra, rp >= 1 ? C.orange : C.navy);
  return s + pills(STEPS.s10.pills, q);
};

// 11 grout
ILL.s11 = (q, t) => {
  const tw = 178, th = 158, g = 18, cols = 4, rows = 3, gw = cols * tw + (cols - 1) * g, gh = rows * th + (rows - 1) * g, x0 = FX + (FW - gw) / 2, y0 = FY + (FH - gh) / 2;
  const sw = serp(ph(q[2], 0, .92), 3, FX, FY, FW, FH);
  const dustC = mix('#8E877B', '#5F5B55', E(ph(q[0], .5, 1)));
  const G = tiledFloor(cols, rows, tw, th, g, dustC, 1, clip(sw.rects, `<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="16" fill="${C.grout}"/>`)); let s = G.s;
  G.pts.forEach((p, i) => { const k = ph(q[0], i * .09, i * .09 + .3); if (k < 1) s += spacer(p[0], p[1] - k * 46, 1 + k * .5, 1 - k); });
  // joint brush dot running along a joint
  if (q[0] > .45 && q[0] < 1) { const k = ph(q[0], .45, 1); s += `<circle cx="${lerp(FX + 20, FX + FW - 20, k)}" cy="${y0 + th + g / 2}" r="15" fill="${C.blue}" opacity=".9"/><circle cx="${lerp(FX + 20, FX + FW - 20, k) - 26}" cy="${y0 + th + g / 2}" r="8" fill="${C.blue}" opacity=".45"/>`; }
  // mixing badge
  const mb = back(ph(q[1], 0, .2)) * (1 - E(ph(q[2], 0, .15))); if (mb > .01) { let sw2 = ''; for (let i = 0; i < 3; i++) sw2 += `<path d="M0 0 C 30 -10 50 20 38 48" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".55" transform="rotate(${i * 120 + t * 420})"/>`;
    s += `<g transform="translate(450 ${FY + FH / 2}) scale(${mb})"><circle r="128" fill="${C.navy}"/><circle r="100" fill="${mix('#8FA0B5', C.grout, q[1])}"/>${sw2}<circle r="14" fill="#3A3F47"/></g>` + tag(450, FY + FH / 2 + 170, 'MIX AS DIRECTED', mb, C.orange); }
  // float
  if (sw.head && q[2] > 0 && q[2] < .92) s += `<g transform="translate(${sw.head.x} ${sw.head.y}) rotate(${sw.head.rev ? -24 : 24})"><rect x="-39" y="-82" width="88" height="176" rx="12" fill="rgba(0,0,0,.18)"/><rect x="-44" y="-88" width="88" height="176" rx="12" fill="#2F6F5E" stroke="#1E4A3E" stroke-width="3"/><rect x="-13" y="-56" width="26" height="112" rx="13" fill="${C.orange}"/></g>`;
  return s + pills(STEPS.s11.pills, q);
};

// 12 clean + inspect
ILL.s12 = (q, t) => {
  const tw = 178, th = 158, g = 14; const G = tiledFloor(4, 3, tw, th, g, C.grout); let s = G.s;
  // drain in centre joint crossing
  const dx = G.x0 + 2 * (tw + g) - g / 2, dy = G.y0 + 1.5 * (th + g) - g / 2;
  s += `<rect x="${dx - 36}" y="${dy - 36}" width="72" height="72" rx="10" fill="#DDE2E8" stroke="#8A929E" stroke-width="4"/>` + [0, 1, 2, 3].map(i => `<rect x="${dx - 25}" y="${dy - 26 + i * 15}" width="50" height="7" rx="3" fill="#5B6470"/>`).join('');
  // haze (remaining part only)
  const w = serp(ph(q[0], 0, .9), 3, FX, FY, FW, FH); const idm = uid(), r = rng(8); let hz = '';
  for (let i = 0; i < 26; i++) hz += `<ellipse cx="${FX + r() * FW}" cy="${FY + r() * FH}" rx="${60 + r() * 90}" ry="${30 + r() * 50}" fill="#fff" opacity="${.5 + r() * .35}" transform="rotate(${r() * 60 - 30} 450 315)"/>`;
  s += `<mask id="${idm}"><rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="16" fill="#fff"/><g fill="#000">${w.rects}</g></mask><g mask="url(#${idm})"><rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" fill="#fff" opacity=".4"/>${hz}</g>`;
  if (w.head && q[0] > 0 && q[0] < .9) s += `<g transform="translate(${w.head.x} ${w.head.y})"><rect x="-44" y="-84" width="98" height="176" rx="20" fill="rgba(0,0,0,.16)"/><rect x="-50" y="-90" width="98" height="176" rx="20" fill="#F5C33B" stroke="#C99A17" stroke-width="3"/>${speck(3, -40, -80, 78, 156, 26, 'rgba(0,0,0,.12)')}</g>`;
  // sparkles
  const sp = ph(q[0], .55, 1); if (sp > 0 && q[1] < .3) [[210, 150], [640, 210], [330, 470], [700, 480]].forEach((p, i) => { const k = Math.sin(Math.PI * ph(sp, i * .15, i * .15 + .5)); if (k > 0) s += `<path transform="translate(${p[0]} ${p[1]}) scale(${k})" d="M0 -34 Q4 -4 34 0 Q4 4 0 34 Q-4 4 -34 0 Q-4 -4 0 -34z" fill="#fff" stroke="${C.yellow}" stroke-width="3"/>`; });
  // inspection: magnifier visits three points
  const stops = [[G.x0 + tw + g / 2, G.y0 + th * .5], [G.x0 + G.gw - 8, G.y0 + th + g + th * .5], [G.x0 + tw * .5, G.y0 + G.gh - 6], [dx + 130, dy - 110]];
  if (q[1] > 0) { const k = q[1] * 3, i = Math.min(2, Math.floor(k)), f = E(c01((k - i) * 1.7)), a = stops[i === 0 ? 3 : i - 1], b = stops[i], mx = lerp(a[0], b[0], f), my = lerp(a[1], b[1], f);
    stops.slice(0, 3).forEach((p, j) => { const done = ph(q[1], (j + .62) / 3, (j + .95) / 3); if (done > 0) s += `<g transform="translate(${p[0]} ${p[1]}) scale(${back(done)})"><circle r="24" fill="${C.orange}"/>${tick(-1, 1, 8, '#fff', 5)}</g>`; });
    const mo = 1 - E(ph(q[2], 0, .2)); if (mo > 0) s += `<g transform="translate(${mx} ${my})" opacity="${mo}"><line x1="46" y1="46" x2="104" y2="104" stroke="${C.navy}" stroke-width="20" stroke-linecap="round"/><circle r="62" fill="rgba(255,255,255,.35)" stroke="${C.navy}" stroke-width="12"/><path d="M-36 -22 A44 44 0 0 1 -8 -42" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`; }
  // drainage + movement joint
  const d = E(ph(q[2], .1, .5)); if (d > 0) { [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const x1 = dx + a * 250, y1 = dy + b * 150, x2 = dx + a * 62, y2 = dy + b * 52; s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.blue}" stroke-width="9" stroke-linecap="round" stroke-dasharray="26 20" stroke-dashoffset="${-t * 90}" opacity="${d}"/><circle cx="${x2}" cy="${y2}" r="11" fill="${C.blue}" opacity="${d}"/>`; });
    const per = 2 * (FW + FH) - 40, m = E(ph(q[2], .4, .9)); s += `<rect x="${FX + 9}" y="${FY + 9}" width="${FW - 18}" height="${FH - 18}" rx="10" fill="none" stroke="${C.orange}" stroke-width="10" stroke-dasharray="${per * m} ${per}"/>`;
    s += tag(450, FY + 44, 'MOVEMENT JOINT', E(ph(q[2], .6, .8)), C.orange); }
  return s + pills(STEPS.s12.pills, q);
};
