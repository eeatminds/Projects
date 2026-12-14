// Turn a parsed stock question into the WhatsApp reply text.
// WhatsApp formatting: *bold*, _italic_.

import { wallPart } from './describe.js';
import { HELP_WORDS } from './vocab.js';
import { fmtNum, norm, zonedParts } from './util.js';

const MAX_LINES_PER_MESSAGE = 20;
const MAX_VARIANTS = 5;
const MAX_BATCHES = 6;
const MAX_REPLY_CHARS = 3500;

const SINGULAR = { boxes: 'box', pcs: 'pc', cartons: 'carton' };
function qtyText(n, unit) {
  const u = Math.abs(n) === 1 && SINGULAR[unit] ? SINGULAR[unit] : unit;
  return `${fmtNum(n)} ${u}`.trim();
}

function uniqueLabels(values) {
  const seen = new Set();
  const out = [];
  for (const v of values) {
    const k = norm(v);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(String(v).trim());
  }
  return out;
}

/**
 * Group rows of one design into variants (type · finish · grade · size),
 * each with stock per godown and per batch.
 */
export function groupVariants(rows) {
  const variants = new Map();
  for (const r of rows) {
    const part = wallPart(r.code); // 1043LT, 1043HL, 1043DK, 1043FL are different tiles
    const fields = [part, r.category, r.polish, r.grade, r._size || r.size].map(norm);
    const key = fields.join('|');
    if (!variants.has(key)) {
      variants.set(key, {
        fields,
        label: uniqueLabels([part, r.category, r.polish, r.grade, r.size]).join(' · '),
        part,
        ask: [part ? '' : r.category, r.size].filter(Boolean).join(' '), // type/size to ask for just this one
        size: r._size || null,
        total: 0,
        godowns: new Map(),
      });
    }
    const v = variants.get(key);
    const qty = Number(r.qty) || 0;
    v.total += qty > 0 ? qty : 0;
    const gname = r.godown || '';
    if (!v.godowns.has(gname)) v.godowns.set(gname, { name: gname, total: 0, batches: new Map() });
    const g = v.godowns.get(gname);
    if (qty <= 0) continue;
    g.total += qty;
    const bkey = norm(r.shade) || '-';
    if (!g.batches.has(bkey)) g.batches.set(bkey, { batch: r.shade || '', qty: 0, racks: new Set() });
    const b = g.batches.get(bkey);
    b.qty += qty;
    if (r.location) b.racks.add(r.location);
  }
  return [...variants.values()].sort((a, b) => b.total - a.total);
}

/** "🏬 Mangalore: No stock" or "🏬 No stock: Mangalore, Bhatkal" for godowns that have nothing. */
function noStockLine(names) {
  if (!names.length) return null;
  return names.length === 1 ? `🏬 ${names[0]}: *No stock*` : `🏬 *No stock:* ${names.join(', ')}`;
}

/** Godowns that have a stock list (and match a godown named in the question). */
function listedGodowns(index, parsed) {
  const asked = new Set(parsed.godowns.map(norm));
  return (index.meta.godowns || [])
    .filter((g) => g.uploadedAt && (!asked.size || asked.has(norm(g.name))))
    .map((g) => g.name);
}

function variantLines(v, unit, opts, allGodowns = []) {
  const lines = [];
  if (v.label) lines.push(`*${v.label}*`);
  if (v.total <= 0) {
    lines.push(allGodowns.length > 1 ? '❌ *No stock* in any godown' : '❌ *No stock*');
    return lines;
  }
  const godowns = [...v.godowns.values()].filter((g) => g.total > 0).sort((a, b) => b.total - a.total);
  for (const g of godowns) {
    lines.push(`🏬 ${g.name || 'Stock'}: *${qtyText(g.total, unit)}*`);
    if (!opts.showBatch) continue;
    const batches = [...g.batches.values()].sort((a, b) => b.qty - a.qty);
    const named = batches.filter((b) => b.batch);
    if (!named.length) continue;
    for (const b of batches.slice(0, MAX_BATCHES)) {
      const rack = opts.showRack && b.racks.size ? ` (${[...b.racks].slice(0, 3).join(', ')})` : '';
      lines.push(`   • ${b.batch || 'No batch'} – ${fmtNum(b.qty)}${rack}`);
    }
    if (batches.length > MAX_BATCHES) {
      const rest = batches.slice(MAX_BATCHES);
      lines.push(`   • +${rest.length} more batches – ${fmtNum(rest.reduce((s, b) => s + b.qty, 0))}`);
    }
  }
  if (godowns.length > 1) lines.push(`Total: *${qtyText(v.total, unit)}*`);
  return lines;
}

function codeTitle(index, code) {
  const rows = index.byCode.get(code) || [];
  const shown = index.display.get(code) || code;
  const name = rows.find((r) => r.name && norm(r.name) !== norm(shown))?.name;
  return name ? `*${shown}* – ${name}` : `*${shown}*`;
}

function availableSummary(index, code, unit) {
  return groupVariants(index.byCode.get(code) || [])
    .slice(0, 8)
    .map((v) => `• ${v.label || 'Stock'}: ${v.total > 0 ? qtyText(v.total, unit) : 'no stock'}`);
}

/** Reply block + log outcome for one found code. */
function foundBlock(index, item, parsed, opts) {
  const unit = index.meta.unit || 'boxes';
  const lines = [codeTitle(index, item.code)];
  const rows = index.filterRows(item, parsed);
  const allGodowns = listedGodowns(index, parsed);
  const godownsUsed = new Set(allGodowns);
  if (!rows.length) {
    const asked = [item.design, ...parsed.filterWords, ...parsed.sizes.map((s) => s.toLowerCase()), ...parsed.godowns].filter(Boolean).join(' ');
    lines.push(`❌ *No stock* in ${asked}.`);
    const avail = availableSummary(index, item.code, unit);
    if (avail.length) lines.push('Available:', ...avail);
    for (const r of index.byCode.get(item.code) || []) godownsUsed.add(r.godown);
    const size = groupVariants(index.byCode.get(item.code) || [])[0]?.size || null;
    return { text: lines.join('\n'), outcome: 'unavailable', godowns: godownsUsed, size };
  }
  for (const r of rows) godownsUsed.add(r.godown);
  const variants = groupVariants(rows);
  const inStock = variants.filter((v) => v.total > 0);
  // "Premium · 600x600" with nothing is not news next to "Shine · Premium · 600x600" with stock:
  // that godown's list just says less. The "No stock: <godowns>" line already names it.
  const covered = (v) => inStock.some((w) => v.fields.every((f, i) => !f || f === w.fields[i]));
  const empty = variants.filter((v) => v.total <= 0 && !covered(v));
  inStock.slice(0, MAX_VARIANTS).forEach((v, i) => {
    if (i > 0) lines.push('');
    lines.push(...variantLines(v, unit, opts, allGodowns));
  });
  if (inStock.length > MAX_VARIANTS) {
    const next = inStock[MAX_VARIANTS];
    const example = `${next.part || index.display.get(item.code)} ${next.ask || 'PGVT 600x1200'}`;
    lines.push('', `…${inStock.length - MAX_VARIANTS} more types in stock. Send type/size too, e.g. *${example}*`);
  }
  // Godowns with none of this design: one line for the design, not one under every type.
  if (inStock.length) {
    const withStock = new Set(inStock.flatMap((v) => [...v.godowns.values()].filter((g) => g.total > 0).map((g) => g.name)));
    const none = noStockLine(allGodowns.filter((name) => !withStock.has(name)));
    if (none) lines.push('', none);
  }
  if (empty.length) {
    if (!inStock.length && empty.length === 1) lines.push(...variantLines(empty[0], unit, opts, allGodowns));
    else if (!inStock.length) {
      lines.push(allGodowns.length > 1 ? '❌ *No stock* in any godown' : '❌ *No stock*');
      lines.push(...empty.slice(0, 6).map((v) => `• ${v.label || 'stock'}`));
      if (empty.length > 6) lines.push(`• +${empty.length - 6} more`);
    } else {
      const labels = empty.slice(0, 4).map((v) => v.label || 'stock').join(', ');
      lines.push('', `❌ *No stock:* ${labels}${empty.length > 4 ? ` +${empty.length - 4} more` : ''}`);
    }
  }
  const size = (inStock[0] || variants[0])?.size || null;
  return { text: lines.join('\n'), outcome: inStock.length ? 'in_stock' : 'out_of_stock', godowns: godownsUsed, size };
}

function optionsText(index, codes) {
  return codes
    .map((c) => {
      const name = index.byCode.get(c)?.find((r) => r.name)?.name || '';
      return `• ${index.display.get(c) || c}${name ? ` – ${name}` : ''}`;
    })
    .join('\n');
}

export function helpText(businessName, { isAdmin = false } = {}) {
  const lines = [
    `🙏 *${businessName} – Stock Check*`,
    '',
    'Send the design code with type, for example:',
    '• *1055 PGVT*',
    '• *4029 GVT 600x600*',
    '• *5091 DC premium*',
    '',
    'You can ask for many codes at once – one code per line.',
  ];
  if (isAdmin) {
    lines.push(
      '',
      '*Admin:*',
      '• Send a godown\'s stock Excel here to update it (file name or caption must have the godown name, e.g. *Hubli*)',
      '• *status* – see when each godown was last updated',
    );
  }
  return lines.join('\n');
}

const shortDate = (iso, timeZone) =>
  new Intl.DateTimeFormat('en-IN', { timeZone, day: 'numeric', month: 'short' }).format(new Date(iso));

export const OLD_LIST_DAYS = 3; // a list dated more than this many days ago is called out in replies

/**
 * "Stock as on 25 Nov: Hubli, Bhatkal" + a warning for lists more than 3 days old (by the date in the file,
 * else the upload day) and for godowns not updated today.
 */
export function stockFooter(index, godownNames, { timeZone, now = new Date() }) {
  const today = zonedParts(now, timeZone).date;
  const byDate = new Map();
  const old = [];
  const stale = [];
  for (const name of godownNames) {
    const g = index.godownMeta(name);
    if (!g?.uploadedAt) continue;
    const label = g.stockDate ? shortDate(`${g.stockDate}T12:00:00Z`, 'UTC') : shortDate(g.uploadedAt, timeZone);
    if (!byDate.has(label)) byDate.set(label, []);
    byDate.get(label).push(name);
    const uploadDay = zonedParts(new Date(g.uploadedAt), timeZone).date;
    const days = Math.round((Date.parse(today) - Date.parse(g.stockDate || uploadDay)) / 86400_000);
    if (days > OLD_LIST_DAYS) old.push(`${name} ${days} days`);
    else if (uploadDay !== today) stale.push(name);
  }
  if (!byDate.size) return '';
  const parts = [...byDate.entries()].map(([d, names]) => `${names.join(', ')} ${d}`);
  const lines = [`_Stock as on: ${parts.join(' · ')}_`];
  if (old.length) lines.push(`⚠️ *Old list* (more than ${OLD_LIST_DAYS} days): _${old.join(', ')} old – stock may have changed._`);
  if (stale.length) lines.push(`⚠️ _${stale.join(', ')} not updated today – stock may have changed._`);
  return lines.join('\n');
}

/**
 * Answer a whole message.
 * @returns {{relevant: boolean, help: boolean, reply: string, outcomes: Array<{code: string|null, token: string|null, outcome: string}>}}
 *   relevant=false means "this is not a stock question - stay silent".
 * @param {object} opts { timeZone, now, strict, businessName, showBatch, showRack }
 *   strict=true in groups: reply only when sure it is a stock question.
 */
export function answerMessage(index, text, opts = {}) {
  const { timeZone = 'Asia/Kolkata', now = new Date(), strict = false, businessName = 'Stock' } = opts;
  const view = { showBatch: opts.showBatch !== false, showRack: !!opts.showRack };
  const body = String(text || '').trim();
  if (!body) return { relevant: false, help: false, reply: '', outcomes: [] };
  if (HELP_WORDS.has(norm(body))) return { relevant: true, help: true, reply: helpText(businessName), outcomes: [] };

  const allLines = body.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const lines = allLines.slice(0, MAX_LINES_PER_MESSAGE).flatMap((l) => (index.isEmpty ? [l] : index.splitByCode(l)));
  const skippedLines = allLines.length - Math.min(allLines.length, MAX_LINES_PER_MESSAGE);

  let built = buildBlocks(index, lines, strict, view);
  if (!built.relevant) return { relevant: false, help: false, reply: '', outcomes: [] };
  if (index.isEmpty) {
    return { relevant: true, help: false, reply: "⏳ Today's stock list is not uploaded yet. Please try again a little later.", outcomes: built.outcomes };
  }
  // Many codes: drop the batch lines first, so every code still fits in one message.
  const size = (b) => b.blocks.reduce((n, x) => n + x.text.length + 2, 0);
  if (size(built) > MAX_REPLY_CHARS && view.showBatch) built = buildBlocks(index, lines, strict, { ...view, showBatch: false, showRack: false });

  const shown = [];
  let used = 0;
  for (const b of built.blocks) {
    if (shown.length && used + b.text.length + 2 > MAX_REPLY_CHARS) break;
    shown.push(b);
    used += b.text.length + 2;
  }
  const notShown = built.blocks.slice(shown.length).map((b) => b.label).filter(Boolean);
  let reply = shown.map((b) => b.text).join('\n\n');
  if (notShown.length) reply += `\n\n✋ Too many codes for one reply. Please send these again: ${notShown.join(', ')}`;
  if (skippedLines > 0) reply += `\n\n✋ Only the first ${MAX_LINES_PER_MESSAGE} lines were checked. Please send the other ${skippedLines} in another message.`;
  const godownsUsed = new Set(shown.flatMap((b) => [...b.godowns]));
  const footer = stockFooter(index, [...godownsUsed].filter(Boolean), { timeZone, now });
  if (footer) reply += `\n\n${footer}`;
  return { relevant: true, help: false, reply, outcomes: built.outcomes };
}

/** One reply block per asked code: {text, label, godowns}. */
function buildBlocks(index, lines, strict, view) {
  const blocks = [];
  const outcomes = [];
  let relevant = false;
  for (const line of lines) {
    const p = index.parse(line);
    const strongSignal = p.hint || p.filters.length > 0 || p.sizes.length > 0 || p.aliasWord || p.godowns.length > 0;
    const shortCodeOnly = p.tokenCount <= 2;
    // a line that names a real code is a stock question, so an unknown code next to it is reported too
    const sure = strongSignal || p.items.some((x) => x.type === 'found') || (!strict && shortCodeOnly);

    if (index.isEmpty) {
      const codeTok = p.leftovers.find((t) => /\d/.test(t) && norm(t).length >= 3);
      if (codeTok && (strongSignal || (!strict && shortCodeOnly))) {
        relevant = true;
        outcomes.push({ code: null, token: norm(codeTok), outcome: 'no_stock_list' });
      }
      continue;
    }

    for (const item of p.items) {
      if (item.type === 'found') {
        relevant = true;
        const b = foundBlock(index, item, p, view);
        const label = index.display.get(item.code) || item.code;
        blocks.push({ text: b.text, label, godowns: b.godowns });
        outcomes.push({ code: label, key: item.code, size: b.size, token: item.token || null, outcome: b.outcome });
      } else if (item.type === 'ambiguous') {
        if (strict && !strongSignal && !item.byName) continue;
        relevant = true;
        const head = item.byName ? `🔎 Found these designs for *${item.token.toLowerCase()}*:` : `🔎 *${item.token}* matches more than one design:`;
        const more = item.more ? `\n…and ${item.more} more` : '';
        blocks.push({ text: `${head}\n${optionsText(index, item.options)}${more}\nPlease send the full code.`, label: item.token, godowns: new Set() });
        outcomes.push({ code: null, token: item.token, outcome: 'ambiguous' });
      } else if (item.type === 'notfound') {
        if (!sure) continue;
        relevant = true;
        const sugg = item.options.length ? `\nDid you mean: ${item.options.map((c) => `*${index.display.get(c) || c}*`).join(', ')}?` : '';
        blocks.push({ text: `❌ *${item.token}* – *No stock*. This code is not in the stock list.${sugg}`, label: item.token, godowns: new Set() });
        outcomes.push({ code: null, token: item.token, outcome: 'not_found' });
      }
    }
  }
  return { blocks, outcomes, relevant };
}
