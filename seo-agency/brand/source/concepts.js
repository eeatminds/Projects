// Four Rankyaan logo concepts, each with its own palette. Exports mark builders.
const P = {
  // A. Launch R: electric indigo to cyan
  A: { name: 'Electric Indigo', dark: '#0B0A24', ink: '#14123A', primary: '#5B3BFF', g1: '#7B5CFF', g2: '#22D3EE', accent: '#22D3EE', soft: '#EEF0FF', text: '#4A4870' },
  // B. Search Rocket: saffron night
  B: { name: 'Saffron Night', dark: '#081633', ink: '#0A1A3F', primary: '#FF7A00', g1: '#FFC300', g2: '#FF6A00', accent: '#FFC300', soft: '#FFF6EA', text: '#4B5675' },
  // C. Orbit One: emerald and lime
  C: { name: 'Emerald Lime', dark: '#03201D', ink: '#052E2A', primary: '#10B981', g1: '#C5F24A', g2: '#10B981', accent: '#C5F24A', soft: '#ECFBF4', text: '#3E5B55' },
  // D. Chart Rocket Pro: midnight sunrise
  D: { name: 'Midnight Sunrise', dark: '#0A0E1F', ink: '#111633', primary: '#FF4D3D', g1: '#FFB23F', g2: '#FF2E63', accent: '#FF8A3D', soft: '#FFF2EE', text: '#4E5470' },
};

const grad = (id, a, b, x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

// A. "Launch R": the stem of the R is a rocket. Nose above, flame below.
function markA(t, id, onDark) {
  const ink = onDark ? '#FFFFFF' : t.ink;
  return `<defs>${grad(id + 'g', t.g1, t.g2, 0.4, 1)}${grad(id + 'f', t.g2, t.g2 + '00')}</defs>
  <path d="M38 98 Q41 110 44 118 Q47 110 50 98 Z" fill="url(#${id}f)"/>
  <path d="M44 4 C55 13 58 26 58 38 L58 96 Q58 100 54 100 L34 100 Q30 100 30 96 L30 38 C30 26 33 13 44 4 Z" fill="url(#${id}g)"/>
  <path d="M30 80 L22 94 Q21 100 26 100 L30 100 Z" fill="${ink}"/>
  <path fill="${ink}" fill-rule="evenodd" d="M58 30 H74 A23 23 0 0 1 74 76 H58 Z M58 46 H72 A7 7 0 0 1 72 60 H58 Z"/>
  <path d="M66 72 H86 L104 100 H84 Z" fill="${ink}"/>
  <circle cx="44" cy="34" r="5.5" fill="${onDark ? t.dark : '#FFFFFF'}"/>`;
}

// B. "Search Rocket": a rocket bursting out of a search lens.
function markB(t, id, onDark) {
  const ink = onDark ? '#FFFFFF' : t.ink, gap = onDark ? t.dark : '#FFFFFF';
  return `<defs>${grad(id + 'g', t.g1, t.g2)}${grad(id + 'f', t.g1, t.g2 + '00')}</defs>
  <circle cx="48" cy="62" r="34" fill="none" stroke="${ink}" stroke-width="11"/>
  <path d="M73 87 L98 112" stroke="${ink}" stroke-width="14" stroke-linecap="round"/>
  <path d="M43 78 Q46 89 48 96 Q50 89 53 78 Z" fill="url(#${id}f)"/>
  <path d="M38 60 L31 72 Q30 79 35 79 L38 79 Z M58 60 L65 72 Q66 79 61 79 L58 79 Z" fill="${ink}" stroke="${gap}" stroke-width="3" paint-order="stroke"/>
  <path d="M48 4 C57 12 59 23 59 34 L59 76 Q59 80 55 80 L41 80 Q37 80 37 76 L37 34 C37 23 39 12 48 4 Z"
        fill="url(#${id}g)" stroke="${gap}" stroke-width="4.5" paint-order="stroke"/>
  <path d="M43.5 40 L50 35.5 L50 64" stroke="${onDark ? t.dark : '#FFFFFF'}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// C. "Orbit One": a rocket shaped as the numeral 1, circled by an orbit.
function markC(t, id, onDark) {
  const ink = onDark ? '#FFFFFF' : t.ink, gap = onDark ? t.dark : '#FFFFFF';
  const orbit = 'M10 78 C 10 60, 110 34, 110 52 C 110 70, 10 96, 10 78 Z';
  return `<defs>${grad(id + 'g', t.g1, t.g2, 0.3, 1)}${grad(id + 'o', t.g2, t.g1, 1, 0)}${grad(id + 'f', t.g1, t.g1 + '00')}
    <clipPath id="${id}back"><rect x="0" y="0" width="120" height="64"/></clipPath>
    <clipPath id="${id}front"><rect x="0" y="64" width="120" height="56"/></clipPath></defs>
  <path d="${orbit}" fill="none" stroke="url(#${id}o)" stroke-width="5" clip-path="url(#${id}back)" opacity=".55"/>
  <path d="M58 96 Q61 108 64 116 Q67 108 70 96 Z" fill="url(#${id}f)"/>
  <path d="M64 4 C74 13 76 25 76 36 L76 94 Q76 98 72 98 L56 98 Q52 98 52 94 L52 36 C52 25 54 13 64 4 Z" fill="${ink}"/>
  <path d="M52 30 L36 42" stroke="${ink}" stroke-width="11" stroke-linecap="round"/>
  <circle cx="64" cy="36" r="4.5" fill="${gap}"/>
  <path d="${orbit}" fill="none" stroke="${gap}" stroke-width="11" clip-path="url(#${id}front)"/>
  <path d="${orbit}" fill="none" stroke="url(#${id}o)" stroke-width="5" clip-path="url(#${id}front)"/>
  <circle cx="108" cy="49" r="4" fill="${t.g1}"/>`;
}

// D. "Chart Rocket Pro": the chosen chart rocket, upgraded with a sunrise gradient.
function markD(t, id, onDark) {
  const ink = onDark ? '#FFFFFF' : t.ink, ink2 = onDark ? 'rgba(255,255,255,.55)' : '#3A4170';
  return `<defs>${grad(id + 'g', t.g1, t.g2)}${grad(id + 'f', t.g1, t.g1 + '00')}</defs>
  <rect x="6"  y="72" width="24" height="36" rx="7" fill="${ink2}"/>
  <rect x="36" y="50" width="24" height="58" rx="7" fill="${ink}"/>
  <path d="M77 92 Q80 106 85 118 Q90 106 93 92 Z" fill="url(#${id}f)"/>
  <path d="M71 64 C66 70 63 78 63 92 L71 86 Z M99 64 C104 70 107 78 107 92 L99 86 Z" fill="${ink}"/>
  <path d="M85 2 C97 12 100 28 100 46 L100 88 Q100 92 96 92 L74 92 Q70 92 70 88 L70 46 C70 28 73 12 85 2 Z" fill="url(#${id}g)"/>
  <path d="M79 47 L87 41 L87 76" stroke="#FFFFFF" stroke-width="6.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}

module.exports = { P, marks: { A: markA, B: markB, C: markC, D: markD } };
