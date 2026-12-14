import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answerMessage } from '../src/replies.js';
import { StockIndex } from '../src/search.js';
import { HUBLI, MANGALORE, makeEnv, xlsx } from './helpers.js';

function env() {
  const e = makeEnv();
  e.stock.importFile(xlsx(HUBLI), 'HUBLI_GODOWN_STOCK.xlsx', { godownName: 'Hubli' });
  e.stock.importFile(xlsx(MANGALORE), 'MANGALORE_STOCK.xlsx', { godownName: 'Mangalore' });
  return e;
}
const ask = (e, text, opts = {}) => answerMessage(e.stock.index, text, { timeZone: 'Asia/Kolkata', businessName: 'Naveen Tiles', ...opts });

test('code + polish answers with every godown and batch', () => {
  const e = env();
  const a = ask(e, '1055 pgvt');
  assert.equal(a.relevant, true);
  assert.match(a.reply, /\*1055\*/);
  assert.match(a.reply, /PGVT · Premium · 600x600/);
  assert.match(a.reply, /🏬 Mangalore: \*77 boxes\*/);
  assert.match(a.reply, /🏬 Hubli: \*84 boxes\*/);
  assert.match(a.reply, /SS06\/21 – 46/);
  assert.match(a.reply, /Total: \*161 boxes\*/);
  assert.match(a.reply, /PGVT · Standard · 600x1200/);
  assert.doesNotMatch(a.reply, /\*GVT · /, 'GVT version must be filtered out');
  assert.match(a.reply, /Stock as on: Hubli, Mangalore 25 Nov/);
});

test('godown, size and grade filters', () => {
  const e = env();
  const hubli = ask(e, '1055 pgvt hubli').reply;
  assert.doesNotMatch(hubli, /Mangalore:/);
  const size = ask(e, '1055 pgvt 60x120').reply;
  assert.match(size, /600x1200/);
  assert.doesNotMatch(size, /600x600/);
  const std = ask(e, '1055 std').reply;
  assert.match(std, /Standard/);
  assert.doesNotMatch(std, /Premium/);
});

test('design suffix, typing without space, leading zero and names', () => {
  const e = env();
  assert.doesNotMatch(ask(e, '1055P').reply, /\*GVT/);
  assert.match(ask(e, '1005gvt').reply, /GVT · Premium · 600x600/);
  assert.match(ask(e, 'grand crema').reply, /\*5091\* – Grand Crema/);
  assert.match(ask(e, '5091 dc').reply, /DC · Shine · Premium/);
});

test('not available, out of stock, not found with suggestions', () => {
  const e = env();
  const na = ask(e, '1005 pgvt');
  assert.equal(na.outcomes[0].outcome, 'unavailable');
  assert.match(na.reply, /\*No stock\* in PGVT/);
  assert.match(na.reply, /Available:\n• GVT · Premium · 600x600: 206 boxes/);
  const zero = ask(e, '1202');
  assert.equal(zero.outcomes[0].outcome, 'out_of_stock');
  assert.match(zero.reply, /\*1202\*\n\*GVT · Premium · 600x600\*\n❌ \*No stock\* in any godown/);
  const nf = ask(e, '1006 gvt');
  assert.equal(nf.outcomes[0].outcome, 'not_found');
  assert.match(nf.reply, /\*1006\* – \*No stock\*\. This code is not in the stock list\./);
  assert.match(nf.reply, /Did you mean: .*\*1005\*/);
});

test('several codes, one per line', () => {
  const a = ask(env(), '1005\n3003 gvt\n9999 pgvt');
  assert.deepEqual(a.outcomes.map((o) => o.outcome), ['in_stock', 'in_stock', 'not_found']);
});

test('stays silent on normal chat', () => {
  const e = env();
  for (const t of ['ok thanks', 'call me on 9876543210', 'send 50 boxes tomorrow', 'good morning sir']) {
    assert.equal(ask(e, t).relevant, false, t);
  }
  // groups are stricter: an unknown bare number is ignored there
  assert.equal(ask(e, '7777', { strict: true }).relevant, false);
  assert.equal(ask(e, '7777', { strict: false }).relevant, true);
});

test('warns when a godown was not updated today', () => {
  const now = new Date('2026-12-14T11:00:00Z');
  const upload = '2026-12-12T05:00:00Z';
  const rows = ['Hubli', 'Mangalore'].map((godown) => ({ key: '1005', code: '1005', raw: '1005', name: '', category: 'GVT', polish: '', grade: '', size: '600x600', shade: '', location: '', qty: 5, godown }));
  const idx = new StockIndex(rows, { godowns: ['Hubli', 'Mangalore'].map((name) => ({ name, stockDate: '2026-12-12', uploadedAt: upload })) });
  const reply = answerMessage(idx, '1005', { now }).reply;
  assert.match(reply, /⚠️ _Hubli, Mangalore not updated today/);
  assert.doesNotMatch(reply, /Old list/, '2 days is not old');
});

test('a list more than 3 days old (by its own date) is called out', () => {
  const now = new Date('2026-12-14T11:00:00Z');
  const g = (name, stockDate, uploadedAt = now.toISOString()) => ({ name, stockDate, uploadedAt });
  const rows = ['Hubli', 'Jigani', 'Sira', 'Karaikal'].map((godown) => ({ key: '1055', code: '1055', raw: '1055', name: '', category: 'PGVT', polish: '', grade: '', size: '600x600', shade: '', location: '', qty: 5, godown }));
  const idx = new StockIndex(rows, {
    godowns: [g('Hubli', '2026-12-13'), g('Jigani', '2026-12-11'), g('Sira', '2026-12-10'), g('Karaikal', null, '2026-12-08T05:00:00Z')],
  });
  const reply = answerMessage(idx, '1055', { now }).reply;
  assert.match(reply, /⚠️ \*Old list\* \(more than 3 days\): _Sira 4 days, Karaikal 6 days old – stock may have changed\._/);
  assert.doesNotMatch(reply, /Karaikal not updated today/, 'one warning per godown');
  assert.doesNotMatch(reply, /Jigani 3 days|Hubli 1 days/);
});

test('batch and rack display settings', () => {
  const e = env();
  assert.doesNotMatch(ask(e, '1005', { showBatch: false }).reply, /SS01\/20/);
  assert.match(ask(e, '1005', { showRack: true }).reply, /SS01\/20 – 117 \(A25\)/);
});

test('new upload replaces only that godown', () => {
  const e = env();
  const updated = { 'PRM 60X60 GVT & PGVT': [['COLOUR CODE', 'BATCH', 'SIZE', 'BOX'], ['1005-ESS-GVT', 'NEW1', '600X600', 5]] };
  e.stock.importFile(xlsx(updated), 'hubli new.xlsx', { godownName: 'Hubli' });
  const a = ask(e, '1005').reply;
  assert.match(a, /Hubli: \*5 boxes\*/);
  assert.match(a, /Mangalore: \*64 boxes\*/);
  assert.doesNotMatch(a, /SS01\/20/, 'old Hubli batches are gone');
  assert.equal(ask(e, '3003').relevant, true);
  assert.match(ask(e, '3003').reply, /No stock\*\. This code is not in the stock list/, 'Hubli-only design disappears after the new Hubli file');
});

test('no stock uploaded yet', () => {
  const e = makeEnv();
  const a = answerMessage(e.stock.index, '1055 pgvt', {});
  assert.equal(a.relevant, true);
  assert.match(a.reply, /not uploaded yet/);
});

test('godowns without the design are shown as "No stock"', () => {
  const e = env();
  // 1055 PGVT Standard 600x1200 is only in Hubli
  const a = ask(e, '1055 pgvt std').reply;
  assert.match(a, /🏬 Hubli: \*18 boxes\*/);
  assert.match(a, /🏬 Mangalore: \*No stock\*/);
  assert.match(a, /Stock as on: Hubli, Mangalore 25 Nov/, 'dates shown for the "No stock" godown too');
  // several godowns without stock go on one line
  e.stock.importFile(xlsx(MANGALORE), 'BHATKAL.xlsx', { godownName: 'Bhatkal' });
  e.stock.importFile(xlsx({ S: [['COLOUR CODE', 'SIZE', 'BOX'], ['9001-GVT', '600X600', 3]] }), 'u.xlsx', { godownName: 'Udupi' });
  assert.match(ask(e, '1055 pgvt std').reply, /🏬 \*No stock:\* Bhatkal, Mangalore, Udupi/);
  // a godown named in the question limits the reply to it
  assert.match(ask(e, '3003 mangalore').reply, /\*No stock\* in mangalore|No stock in Mangalore/i);
});

test('wall-tile pieces (LT / HL / DK / FL) of one design are shown apart', () => {
  const now = new Date().toISOString();
  const r = (code, size, qty) => ({ key: '1043', code, raw: `${code}-EGS`, name: '', category: '', polish: '', grade: 'Premium', size, shade: '', location: '', qty, godown: 'Jigani' });
  const idx = new StockIndex(
    [r('1043HL', '300x600', 23), r('1043DK', '300x600', 83), r('1043LT', '300x450', 5), r('1043FL', '300x300', 233),
      { ...r('M603002LT', '300x600', 4), key: '603002' }, { ...r('603002FL', '300x300', 25), key: '603002' }],
    { godowns: [{ name: 'Jigani', uploadedAt: now }] },
  );
  const text = answerMessage(idx, '1043').reply;
  assert.match(text, /\*1043DK · Premium · 300x600\*\n🏬 Jigani: \*83 boxes\*/);
  assert.match(text, /\*1043HL · Premium · 300x600\*\n🏬 Jigani: \*23 boxes\*/, 'not added to the DK boxes of the same size');
  assert.match(answerMessage(idx, '1043 hl').reply, /1043HL/);
  assert.doesNotMatch(answerMessage(idx, '1043 hl').reply, /1043DK/);
  assert.match(answerMessage(idx, '603002').reply, /M603002LT · Premium · 300x600\*\n🏬 Jigani: \*4 boxes/, 'M603002LT is found by its number');
});

test('PRE / PREM / Premium from different godowns are one grade', () => {
  const now = new Date().toISOString();
  const r = (godown, grade, qty) => ({ key: '1055', code: '1055', raw: '1055', name: '', category: 'PGVT', polish: '', grade, size: '600x600', shade: '', location: '', qty, godown });
  const idx = new StockIndex([r('Hubli', 'Premium', 314), r('Mysore', 'PRE', 68), r('Mysore', 'PREM', 0)], {
    godowns: [{ name: 'Hubli', uploadedAt: now }, { name: 'Mysore', uploadedAt: now }],
  });
  const text = answerMessage(idx, '1055').reply;
  assert.match(text, /\*PGVT · Premium · 600x600\*\n🏬 Hubli: \*314 boxes\*\n🏬 Mysore: \*68 boxes\*/);
  assert.doesNotMatch(text, /PRE\b|PREM\b|No stock/);
  assert.match(answerMessage(idx, '1055 prem mysore').reply, /68 boxes/);
});

test('an empty item that only says less than one in stock is not listed as "No stock"', () => {
  const now = new Date().toISOString();
  const r = (godown, category, polish, qty) => ({ key: '366', code: '366', raw: '366', name: '', category, polish, grade: 'Premium', size: '600x600', shade: '', location: '', qty, godown });
  const idx = new StockIndex([r('Hubli', '', 'Shine', 381), r('Jigani', 'PGVT', '', 1), r('Mysore', '', '', 0), r('Mysore', 'GVT', 'Matt', 0)], {
    godowns: ['Hubli', 'Jigani', 'Mysore'].map((name) => ({ name, uploadedAt: now })),
  });
  const text = answerMessage(idx, '366').reply;
  assert.match(text, /🏬 Mysore: \*No stock\*/);
  assert.doesNotMatch(text, /❌ \*No stock:\* Premium · 600x600/);
  assert.match(text, /❌ \*No stock:\* GVT · Matt · Premium · 600x600/, 'a different item with nothing is still listed');
});
