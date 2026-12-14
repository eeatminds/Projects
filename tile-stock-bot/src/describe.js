// Understand tile descriptions as they are written in the godown sheets, e.g.
//   "1005-ESS-GVT"                                   -> design 1005, GVT
//   "1055P-ESS-PGVT"                                 -> design 1055P (base 1055), PGVT
//   "[4029-XKS] ECO-PARANAT GVT MATT 4029 (600X600)" -> design 4029, Paranat, GVT, Matt, Economy
//   "9645-EGS-VOX SMOK-DC"                           -> design 9645, Vox Smok, DC
//   "222 M" / "141 MATT" / "3552 GVT" / 366          -> design + finish/type
//   "PL WHITE" / "MIX COLOUR"                         -> no number: the text is the code
// and sheet names / titles such as "PRM 60X60 GVT & PGVT" or "STANDARD GVT&PGVT 600X1200".

import { sizeLabel } from './sizes.js';

export const GRADE_WORDS = {
  PRM: 'Premium', PREM: 'Premium', PREMIUM: 'Premium', PRE: 'Premium',
  STD: 'Standard', STANDARD: 'Standard', STAND: 'Standard',
  ECO: 'Economy', ECONOMY: 'Economy', ECON: 'Economy',
  COMMERCIAL: 'Commercial',
};

/** "PRE", "PREM", "prm" -> "Premium"; other text is kept as written. */
export function gradeName(value) {
  const text = String(value ?? '').trim();
  return GRADE_WORDS[text.toUpperCase().replace(/[^A-Z]/g, '')] || text;
}

export const TYPE_WORDS = {
  GVT: 'GVT', PGVT: 'PGVT', RGVT: 'RGVT', DC: 'DC', DCVT: 'DC', DBL: 'DC', FB: 'FB', FULLBODY: 'FB', FULLBDY: 'FB', BDY: 'FB',
  SSW: 'SSW', CERAMIC: 'Ceramic', CERAMICS: 'Ceramic', PORCELAIN: 'Porcelain', CEGRES: 'Cegres',
};

export const FINISH_WORDS = {
  SHINE: 'Shine', GLOSSY: 'Glossy', GLOSS: 'Glossy', MATT: 'Matt', MATTE: 'Matt', MAT: 'Matt',
  NANO: 'Nano', SHN: 'Shine', HG: 'HG', RUSTIC: 'Rustic', RUSTRIC: 'Rustic', CARVING: 'Carving', CR: 'Carving', SATIN: 'Satin',
  SUGAR: 'Sugar', LAPPATO: 'Lappato', LAPATO: 'Lappato', METALLIC: 'Metallic', POLISHED: 'Polished',
};

const PLANT_RE = /^[EHX]?(SS|KS|GS|HO|KM|SF)$/; // factory/plant codes like ESS, HSS, XKS, EGS
const DESIGN_RE = /^O?\d{2,6}[A-Z]{0,3}$/;
// Wall-tile pieces of one design: 1043LT / 1043HL / 1043DK / 1043FL, also "M603002LT", "5073HL1".
const WALL_PART_RE = /^M?0*(\d{3,6})(LT|HL|DK|FL|MLT)(\d|SFP?)?$/;

/** "1043HL" -> "1043HL", "M603002LT" -> "M603002LT"; '' for a code that is not a wall-tile piece. */
export function wallPart(code) {
  const c = String(code ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return WALL_PART_RE.test(c) ? c : '';
}
const NOISE = new Set(['AS', 'ON', 'GRADE', 'AND', 'OLD', 'STOCK', 'BOX', 'MM', 'TILE', 'TILES', 'NEW', 'THE', 'MIX',
  'FINISH', 'UTILITY', 'COLOUR', 'COLOR', 'SIZE']);

const titleCase = (s) => s.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());

/** "0708" -> "708", "O213" -> "213", "1055P" -> "1055". Non-numeric codes: letters+digits only. */
export function codeKey(value) {
  const n = String(value ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const m = n.match(/^O?0*(\d+)[A-Z]{0,3}$/);
  if (m) return m[1];
  return n;
}

function tokensOf(text) {
  return String(text ?? '')
    .toUpperCase()
    .replace(/\((?:[^()]|\([^()]*\))*\)/g, ' ') // "(600X600)", "(14TILE)", "(400X400(9T))"
    .replace(/[[\]&+]/g, ' ')
    .split(/[\s\-_/,.:]+/)
    .filter(Boolean);
}

function typeOf(t) {
  if (TYPE_WORDS[t]) return TYPE_WORDS[t];
  const m = t.match(/^[A-Z]?(PGVT|GVT)$/); // "APGVT", "XPGVT", "CGVT" variants
  return m ? m[1] : '';
}

/**
 * Split a description cell into its parts.
 * @returns {{design: string|null, base: string, name: string, type: string, finish: string, grade: string, label: string}}
 */
export function parseDescription(value) {
  const text = typeof value === 'number' ? String(value) : String(value ?? '').trim();
  const tokens = tokensOf(text).map((t) => t.replace(/[^A-Z0-9]/g, '')).filter(Boolean);
  let design = null;
  for (const t of tokens) {
    if ((DESIGN_RE.test(t) && /\d/.test(t)) || WALL_PART_RE.test(t)) {
      design = t.replace(/^O(?=\d)/, '0');
      break;
    }
  }
  // A 1-2 digit number is never a design by itself: "[ASNLUD01-EGS] PREM-ASIAN LUD-01" is ASNLUD01,
  // "OT 96" is OT96. Otherwise a question like "7139 - 4 boxes" would also answer design "04".
  const prefixUsed = new Set();
  let nameNumber = ''; // "ROCK MAGIC PEACH-01", "AMBER 10": a named design, the number is part of the name
  if (design && codeKey(design).length <= 2) {
    const short = codeKey(design);
    const lettered = tokens.find((t) => /^[A-Z]{2,}\d{1,3}[A-Z]?$/.test(t) && codeKey(t.match(/\d.*$/)[0]) === short);
    if (lettered) design = lettered;
    else {
      const at = tokens.indexOf(design);
      const before = [];
      for (let i = at - 1; i >= 0 && before.length < 2; i--) {
        const t = tokens[i];
        if (!/^[A-Z]{1,4}$/.test(t) || PLANT_RE.test(t) || GRADE_WORDS[t] || typeOf(t) || FINISH_WORDS[t]) break;
        before.unshift(t);
      }
      if (before.length) {
        before.forEach((t) => prefixUsed.add(t));
        design = before.join('') + design;
      } else {
        nameNumber = design;
        design = null;
      }
    }
  }
  const base = design ? design.match(WALL_PART_RE)?.[1] || codeKey(design) : '';
  const name = [];
  const finishes = [];
  let type = '';
  let grade = '';
  let designSeen = false;
  for (const t of tokens) {
    if (design && !designSeen && t.replace(/^O(?=\d)/, '0') === design) {
      designSeen = true;
      continue;
    }
    if (design && codeKey(t) === base && /\d/.test(t)) continue; // number repeated at the end ("... 4029", "888K")
    if (PLANT_RE.test(t) || prefixUsed.has(t)) continue;
    if (design && /^[A-Z]/.test(design) && design.endsWith(t) && /^\d+[A-Z]?$/.test(t)) continue; // "LUD-02C" in ASNLUD02C
    if (GRADE_WORDS[t]) {
      grade ||= GRADE_WORDS[t];
      continue;
    }
    const ty = typeOf(t);
    if (ty) {
      if (!type || ty === 'PGVT') type = ty;
      continue;
    }
    if (FINISH_WORDS[t]) {
      if (!finishes.includes(FINISH_WORDS[t])) finishes.push(FINISH_WORDS[t]);
      continue;
    }
    if (t === 'M' && design) {
      if (!finishes.includes('Matt')) finishes.push('Matt');
      continue;
    }
    if (/^\d+$/.test(t) || /^\d+T$/.test(t) || (t.length === 1 && design)) continue;
    name.push(t);
  }
  if (!design) {
    // No design number: the remaining words are the code ("PL WHITE", "GRENNZO BROWN").
    const label = (nameNumber && name.length ? [...name, nameNumber].join(' ') : name.join(' ')) || tokens.filter((t) => !PLANT_RE.test(t)).join(' ') || text.toUpperCase();
    return { design: null, base: codeKey(label), name: '', type, finish: finishes.join(' '), grade, label };
  }
  return { design, base, name: titleCase(name.join(' ')), type, finish: finishes.join(' '), grade, label: design };
}

/**
 * Grade from the factory code in a design: "1055P-ESS" -> Premium, "1055P-HSS" -> Standard, "4029-XKS" -> Economy.
 * (E = Premium, H = Standard, X = Economy, as in the PREM-/STD-/ECO- descriptions.) '' when there is none.
 */
export function plantGrade(text) {
  for (const t of tokensOf(text)) {
    const m = t.match(/^([EHX])(SS|KS|GS|HO|KM|SF)$/);
    if (m) return { E: 'Premium', H: 'Standard', X: 'Economy' }[m[1]];
  }
  return '';
}

/** Grade / type / finish / size hinted by a sheet name, title row or section row. */
export function contextFrom(text) {
  const tokens = tokensOf(text);
  const types = new Set();
  const finishes = [];
  let grade = '';
  for (const t of tokens) {
    if (GRADE_WORDS[t]) grade ||= GRADE_WORDS[t];
    else if (TYPE_WORDS[t]) types.add(TYPE_WORDS[t]);
    else if (FINISH_WORDS[t] && !finishes.includes(FINISH_WORDS[t])) finishes.push(FINISH_WORDS[t]);
  }
  const sizeMatch = String(text ?? '').toUpperCase().match(/(\d+(?:\.\d+)?)\s*[X*×]\s*(\d+(?:\.\d+)?)/);
  return {
    grade,
    type: types.size === 1 ? [...types][0] : '', // "GVT & PGVT" sheets: type comes from each row
    finish: finishes.join(' '),
    size: sizeMatch ? sizeLabel(sizeMatch[0]) : '',
  };
}

/** True when the text is just a heading like "PREMIUM", "PGVT", "GVT 800X1600". */
export function isSectionText(text) {
  const tokens = tokensOf(text);
  if (!tokens.length) return false;
  return tokens.every((t) => GRADE_WORDS[t] || TYPE_WORDS[t] || FINISH_WORDS[t] || NOISE.has(t) || /^\d+X\d+$/.test(t));
}
