// ---------- helpers ----------
const c01 = x => Math.max(0, Math.min(1, x));
const ph = (t, a, b) => c01((t - a) / (b - a));
const E = x => { x = c01(x); return x * x * (3 - 2 * x); };
const out = x => 1 - Math.pow(1 - c01(x), 3);
const back = x => { x = c01(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, t) => a + (b - a) * t;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return 'rgb(' + A.map((v, i) => Math.round(lerp(v, B[i], c01(t)))).join(',') + ')'; };
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
let UID = 0; const uid = () => 'u' + (UID++);

const C = { navy: '#121F3D', orange: '#EF6524', cream: '#F8F7F4', sand: '#F2EFE9', gray: '#70747B', line: '#DCD8D0', ink: '#2B2F36',
  blue: '#0B6DB7', conc: '#CBC7BF', concD: '#B3AEA5', adh: '#8F8B85', adhD: '#76726C', tile: '#F1EBE1', tileB: '#D8CDBB', steel: '#AEB6C1', memb: '#6E8EAE', grout: '#B7AFA2', water: '#7DB7E8', yellow: '#F2B632' };

const MODE = new URLSearchParams(location.search).get('mode') || 'land';
const W = MODE === 'land' ? 1920 : 1080, H = MODE === 'land' ? 1080 : 1920;
document.documentElement.className = MODE;

// ---------- content ----------
const STAGES = ['Prepare', 'Build the bond', 'Install', 'Finish'];
const stageOf = n => n <= 3 ? 0 : n <= 7 ? 1 : n <= 10 ? 2 : 3;
const STEPS = {
  s01: { n: 1, title: 'Inspect & verify the substrate', sub: 'Confirm that the base is suitable before any tile or bonding material is placed.', pts: ['Check substrate strength and stability.', 'Check level, flatness and moisture.', 'Clean, repair and level the base.'], chk: 'Base is sound, clean and within tolerance.', pills: ['STABLE', 'LEVEL & DRY', 'CLEAN'] },
  s02: { n: 2, title: 'Plan the set-out and dry-lay', sub: 'Plan the pattern before fixing to control alignment, cuts and visual balance.', pts: ['Mark the main setting-out lines.', 'Dry-lay tiles with planned joint width.', 'Balance cuts at walls and doorways.'], chk: 'Lines are straight; cuts are balanced.', pills: ['LINES', 'DRY-LAY', 'CUTS BALANCED'] },
  s03: { n: 3, title: 'Level the base', sub: 'Bring the base to a flat, even plane before the bond is built.', pts: ['Fill the low spots.', 'Take down the high spots.', 'Let the levelling layer cure.'], chk: 'Surface is flat, even and cured.', pills: ['LOW SPOTS', 'HIGH SPOTS', 'CURED'] },
  s04: { n: 4, title: 'Waterproof wet areas', sub: 'Create a continuous water-control layer before tiling where the design requires it.', pts: ['Apply primer if the system requires it.', 'Seal corners, joints and pipe openings.', 'Apply membrane and allow it to cure.'], chk: 'Waterproofing is continuous and tested.', pills: ['PRIMER', 'SEALED', 'MEMBRANE'] },
  s05: { n: 5, title: 'Mix the tile adhesive', sub: 'Prepare a consistent adhesive batch with the correct water ratio and working time.', pts: ['Measure clean water as specified.', 'Add powder and mix to a smooth paste.', 'Allow slake time, then remix if required.'], chk: 'Adhesive is smooth and within pot life.', pills: ['WATER', 'MIXED', 'SLAKED'] },
  s06: { n: 6, title: 'Key-in and comb the adhesive', sub: 'Create full, even ridges that transfer to the tile back and support the tile continuously.', pts: ['Key a thin coat into the substrate.', 'Comb adhesive in straight, parallel lines.', 'Spread only what can be tiled in time.'], chk: 'Ridges are even and transfer properly.', pills: ['KEY COAT', 'COMBED', 'IN TIME'] },
  s07: { n: 7, title: 'Back-butter large-format tiles', sub: 'Improve contact on large, heavy or textured-back tiles where required by the adhesive system.', pts: ['Apply a thin coat to the tile back.', 'Fill the back texture evenly.', 'Set the tile into fresh combed adhesive.'], chk: 'Flat trowel, clean tile, suction lifters for large formats, approved adhesive.', chkLabel: 'TOOLS', pills: ['THIN COAT', 'FILLED', 'SET'] },
  s08: { n: 8, title: 'Place, align and space tiles', sub: 'Set each tile into fresh adhesive while maintaining plane, joint width and pattern.', pts: ['Place tile onto fresh adhesive.', 'Move across ridges to collapse them.', 'Use spacers and check alignment.'], chk: 'Tiles are aligned and fully supported.', pills: ['PLACED', 'BEDDED', 'SPACED'] },
  s09: { n: 9, title: 'Cut edges and penetrations', sub: 'Complete accurate perimeter, corner and service cuts without compromising tile support.', pts: ['Measure and mark each cut carefully.', 'Cut with a suitable tile cutter or wet saw.', 'Drill service holes with a diamond bit.'], chk: 'Cuts fit neatly without forced pressure.', pills: ['MARKED', 'CUT', 'DRILLED'] },
  s10: { n: 10, title: 'Cure and protect the installation', sub: 'Allow the bonding material to set without movement, water exposure or premature loading.', pts: ['Keep traffic off during curing.', 'Protect tiles from impact and water.', 'Wait the specified time before grouting.'], chk: 'Tiles remain undisturbed while curing.', pills: ['NO TRAFFIC', 'PROTECTED', 'CURED'] },
  s11: { n: 11, title: 'Grout the joints', sub: 'Fill clean, adequately cured joints with a grout suited to joint width and exposure.', pts: ['Clean joints and remove spacers.', 'Mix grout as directed by the maker.', 'Pack joints fully with a rubber float.'], chk: 'Joints are full and evenly finished.', pills: ['JOINTS CLEAN', 'GROUT MIXED', 'PACKED'] },
  s12: { n: 12, title: 'Final clean, inspect and hand over', sub: 'Remove residue and verify the completed tile surface before releasing the area.', pts: ['Remove grout haze with an approved method.', 'Inspect joints, edges, cuts and tile levels.', 'Check drainage and movement joints.'], chk: 'Microfibre cloth, clean water, approved residue remover, inspection light, checklist.', chkLabel: 'TOOLS', pills: ['HAZE GONE', 'INSPECTED', 'DRAINAGE'] },
};
const OVERVIEW = [['01–03', 'Prepare', 'Inspect • set out • level', [1, 2, 3]], ['04–07', 'Build the bond', 'Waterproof • mix • comb • back-butter', [4, 5, 6, 7]], ['08–10', 'Install', 'Place • cut • protect', [8, 9, 10]], ['11–12', 'Finish', 'Grout • clean • inspect', [11, 12]]];
const QC = [['COVERAGE', 'Lift sample tiles to confirm adhesive transfer.'], ['OPEN TIME', 'Do not fix tiles onto skinned-over adhesive.'], ['FLATNESS', 'Check levels and lippage as work progresses.'], ['JOINTS', 'Keep grout and movement joints as specified.'], ['SLOPE', 'Direct wet-area floors towards the drain.'], ['CURING', 'Protect the installation for the stated cure time.']];

// ---------- shared svg bits ----------
const tick = (x, y, s, col = '#fff', w = 5) => `<path d="M${x - s} ${y} l${s * .7} ${s * .7} l${s * 1.3} ${-s * 1.4}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function pills(labels, q) {
  const n = labels.length, gap = 18, w = (780 - gap * (n - 1)) / n; let s = '';
  labels.forEach((l, i) => {
    const on = E(ph(q[i], .82, 1)), x = 60 + i * (w + gap), pop = 1 + .06 * Math.sin(Math.PI * ph(q[i], .82, 1));
    s += `<g transform="translate(${x + w / 2} 641) scale(${pop}) translate(${-w / 2} -27)">
      <rect width="${w}" height="54" rx="27" fill="${mix('#FFFFFF', C.navy, on)}" stroke="${mix(C.line, C.navy, on)}" stroke-width="2.5"/>
      <circle cx="28" cy="27" r="13" fill="${mix(C.sand, C.orange, on)}"/>${on > .3 ? tick(27, 28, 5.5, '#fff', 3.6) : ''}
      <text x="${w / 2 + 14}" y="35" text-anchor="middle" font-size="20" font-weight="800" letter-spacing="1.2" fill="${mix(C.gray, '#FFFFFF', on)}">${l}</text></g>`;
  });
  return s;
}
function speck(seed, x, y, w, h, n, col = 'rgba(0,0,0,.09)') { const r = rng(seed); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(x + r() * w).toFixed(1)}" cy="${(y + r() * h).toFixed(1)}" r="${(1 + r() * 2.4).toFixed(1)}" fill="${col}"/>`; return s; }
const FX = 60, FY = 50, FW = 780, FH = 530; // floor area inside the 900x700 stage
const floor = (fill = C.conc, seed = 7) => `<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="16" fill="${fill}"/>` + speck(seed, FX + 8, FY + 8, FW - 16, FH - 16, 150);
function tile(x, y, w, h, o = {}) {
  const id = uid();
  return `<g ${o.tf ? `transform="${o.tf}"` : ''} opacity="${o.op ?? 1}"><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/></clipPath>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${o.fill || C.tile}" stroke="${o.stroke || C.tileB}" stroke-width="2"/>
  <g clip-path="url(#${id})"><polygon points="${x + w * .08},${y} ${x + w * .42},${y} ${x},${y + h * .42} ${x},${y + h * .08}" fill="#fff" opacity=".55"/>
  <polygon points="${x + w},${y + h * .55} ${x + w},${y + h * .7} ${x + w * .7},${y + h} ${x + w * .55},${y + h}" fill="#fff" opacity=".35"/></g></g>`;
}
// serpentine sweep: returns rect list (for clip) and head position
function serp(q, rows, x, y, w, h, vertical = false) {
  let rects = '', head = null; const rh = (vertical ? w : h) / rows;
  for (let i = 0; i < rows; i++) {
    const r = E(c01(q * rows - i)); if (r <= 0) continue;
    const rev = i % 2 === 1, len = (vertical ? h : w) * r;
    if (!vertical) { const rx = rev ? x + w - len : x; rects += `<rect x="${rx}" y="${y + i * rh}" width="${len}" height="${rh + .5}"/>`; if (r < 1 || i === rows - 1) head = { x: rev ? x + w - len : x + len, y: y + i * rh + rh / 2, rev, i, r }; }
    else { const ry = rev ? y + h - len : y; rects += `<rect x="${x + i * rh}" y="${ry}" width="${rh + .5}" height="${len}"/>`; if (r < 1 || i === rows - 1) head = { x: x + i * rh + rh / 2, y: rev ? y + h - len : y + len, rev, i, r }; }
  }
  return { rects, head };
}
const clip = (rects, inner) => { const id = uid(); return `<clipPath id="${id}">${rects}</clipPath><g clip-path="url(#${id})">${inner}</g>`; };
function ring(cx, cy, r, p, label, done) {
  const c = 2 * Math.PI * r, a = -Math.PI / 2 + 2 * Math.PI * p;
  return `<g><circle cx="${cx}" cy="${cy}" r="${r + 16}" fill="#fff" stroke="${C.line}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.sand}" stroke-width="12"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.orange}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 ${cx} ${cy})"/>
  ${done ? tick(cx - 3, cy + 2, r * .3, C.navy, 9) : `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(a) * r * .62}" y2="${cy + Math.sin(a) * r * .62}" stroke="${C.navy}" stroke-width="7" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r * .42}" stroke="${C.navy}" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="${C.navy}"/>`}
  ${label ? `<text x="${cx}" y="${cy + r + 52}" text-anchor="middle" font-size="22" font-weight="800" letter-spacing="2" fill="${C.navy}">${label}</text>` : ''}</g>`;
}
// top-down trowel; blade centred at (x,y), handle pointing by angle
function trowel(x, y, ang, o = {}) {
  const bw = o.bw || 150, bh = o.bh || 62; let teeth = '';
  if (o.notched) for (let i = 0; i < 9; i++) teeth += `<rect x="${-bw / 2 + 6 + i * (bw - 12) / 9}" y="${bh / 2 - 2}" width="${(bw - 12) / 18}" height="11" fill="${C.steel}"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${ang})"><rect x="${-bw / 2 + 5}" y="${-bh / 2 + 7}" width="${bw}" height="${bh}" rx="6" fill="rgba(0,0,0,.16)"/>
  <rect x="${-bw / 2}" y="${-bh / 2}" width="${bw}" height="${bh}" rx="6" fill="${o.fill || C.steel}" stroke="#8A929E" stroke-width="2"/>${teeth}
  <rect x="${-bw * .3}" y="${-bh / 2 - 26}" width="${bw * .6}" height="24" rx="12" fill="${C.orange}"/><rect x="-5" y="${-bh / 2 - 8}" width="10" height="20" fill="#8A929E"/></g>`;
}
function roller(x, y, ang) {
  return `<g transform="translate(${x} ${y}) rotate(${ang})"><rect x="-17" y="-66" width="40" height="140" rx="18" fill="rgba(0,0,0,.15)"/><rect x="-22" y="-72" width="40" height="140" rx="18" fill="#E9EDF2" stroke="#9AA3AF" stroke-width="2"/>
  <path d="M-2 -72 v-16 h-52 v70" fill="none" stroke="#6B7480" stroke-width="7" stroke-linejoin="round"/><rect x="-66" y="-22" width="24" height="86" rx="10" fill="${C.orange}"/></g>`;
}
