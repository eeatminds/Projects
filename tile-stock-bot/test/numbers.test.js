// Numbers in messages that are not design codes, lettered codes like ASNLUD01, and grade words.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseDescription } from '../src/describe.js';
import { answerMessage } from '../src/replies.js';
import { StockIndex, nonCodeNumbers } from '../src/search.js';
import { StockService } from '../src/stock-service.js';
import { makeEnv, testConfig } from './helpers.js';

const row = (o) => ({ godown: 'Hubli', polish: '', category: '', grade: '', size: '600x600', shade: '', location: '', qty: 10, ...o });

function index() {
  const rows = [
    row({ ...desc('[ASNLUD01-EGS] PREM-ASIAN LUD-01 MATT'), grade: 'Premium', qty: 23 }),
    row({ ...desc('[ASNLUD04-EGS] PREM-ASIAN LUD-04 MATT'), grade: 'Premium', qty: 6 }),
    row({ ...desc('[ASNLUD11-EGS] PREM-ASIAN LUD-11 MATT'), grade: 'Premium', qty: 9 }),
    row({ ...desc('OT 96 (PL IVORY)'), qty: 4 }),
    row({ ...desc('ROCK MAGIC PEACH-01'), qty: 9 }),
    row({ key: '7139', code: '7139', raw: '7139-ESS-PGVT', category: 'PGVT', grade: 'Premium', qty: 53 }),
    row({ key: '7139', code: '7139', raw: '7139', category: 'GVT', size: '800x1600', godown: 'Sira', qty: 52 }),
    row({ key: '100', code: '100', raw: '100-EGS', grade: 'Premium', qty: 0 }),
    row({ key: '4029', code: '4029', raw: '4029-XKS', category: 'GVT', grade: 'Economy', qty: 12 }),
  ];
  return new StockIndex(rows, { godowns: [{ name: 'Hubli', uploadedAt: new Date().toISOString() }, { name: 'Sira', uploadedAt: new Date().toISOString() }] });
}
function desc(raw) {
  const d = parseDescription(raw);
  return { key: d.base, code: d.design || d.label, raw, name: d.name };
}
const codes = (idx, text) => answerMessage(idx, text).outcomes.map((o) => o.code || o.token);

test('a 1-2 digit number in a lettered code keeps its letters', () => {
  assert.deepEqual(pick(parseDescription('[ASNLUD01-EGS] PREM-ASIAN LUD-01 MATT')), ['ASNLUD01', 'ASNLUD01', 'Asian Lud']);
  assert.deepEqual(pick(parseDescription('[ASNLUD02C-EGS] PREM-ASIAN LUD-02C MATT')), ['ASNLUD02C', 'ASNLUD02C', 'Asian Lud']);
  assert.deepEqual(pick(parseDescription('OT 96 (PL IVORY)')), ['OT96', 'OT96', '']);
  assert.deepEqual(pick(parseDescription('1055P-ESS-PGVT')), ['1055P', '1055', ''], 'normal codes unchanged');
  assert.deepEqual(pick(parseDescription('0708-EKS] PREM-IVORY PLAIN SHINE 0708 (600X600)')), ['0708', '708', 'Ivory Plain']);
});
const pick = (d) => [d.design, d.base, d.name];

test('quantities, dates and small numbers are not design codes', () => {
  const idx = index();
  assert.deepEqual(codes(idx, '7139 100 boxes'), ['7139']);
  assert.deepEqual(codes(idx, '7139 - 4 box'), ['7139']);
  assert.deepEqual(codes(idx, '7139 pgvt qty 100'), ['7139']);
  assert.deepEqual(codes(idx, '14.12.2026 7139'), ['7139']);
  assert.deepEqual(codes(idx, '7139 50pcs'), ['7139']);
  for (const text of ['4', '11', '02', 'ok 4 boxes sent', 'call me at 10']) assert.equal(answerMessage(idx, text).relevant, false, text);
  // a number alone or with "box" is still a code when nothing else in the message is
  assert.deepEqual(codes(idx, '100'), ['100']);
  assert.deepEqual(codes(idx, '7139 box'), ['7139']);
  assert.deepEqual(codes(idx, 'qty 7139'), ['7139']);
});

test('lettered codes are found by their name and number', () => {
  const idx = index();
  for (const text of ['asian lud 01', 'ASNLUD01', 'lud 01', 'lud-1', 'Asian Lud 1']) assert.deepEqual(codes(idx, text), ['ASNLUD01'], text);
  assert.deepEqual(codes(idx, 'lud 11'), ['ASNLUD11']);
  assert.deepEqual(codes(idx, 'ot 96'), ['OT96']);
  assert.deepEqual(codes(idx, 'rock magic peach 01'), ['ROCK MAGIC PEACH 01']);
  assert.deepEqual(codes(idx, 'rock magic peach'), ['ROCK MAGIC PEACH 01']);
});

test('every spelling of a grade means the same grade', () => {
  const idx = index();
  for (const word of ['premium', 'prem', 'prm', 'primium', 'premiun', 'PREMIUM']) {
    const a = answerMessage(idx, `7139 ${word}`);
    assert.match(a.reply, /PGVT · Premium/, word);
  }
  assert.match(answerMessage(idx, '4029 eco').reply, /Economy/);
  assert.match(answerMessage(idx, '4029 economi').reply, /Economy/);
});

test('a godown whose list has no grade is not hidden by a grade word', () => {
  const idx = index();
  const reply = answerMessage(idx, '7139 premium').reply;
  assert.match(reply, /🏬 Hubli: \*53 boxes\*/);
  assert.match(reply, /🏬 Sira: \*52 boxes\*/, 'Sira has no grades in its sheet');
  // but where the godown does list grades, the asked grade is kept
  const eco = answerMessage(idx, '7139 eco').reply;
  assert.doesNotMatch(eco, /Hubli: \*53/);
  assert.match(eco, /🏬 Sira: \*52 boxes\*/);
});

test('old report entries: quantities and small numbers are removed, real codes stay', () => {
  assert.deepEqual([...nonCodeNumbers('7139 100 boxes')].sort(), ['100']);
  assert.deepEqual([...nonCodeNumbers('11')], ['11']);
  assert.deepEqual([...nonCodeNumbers('7139 - 02')], ['2']);
  assert.deepEqual([...nonCodeNumbers('100')], []);

  const e = makeEnv();
  const log = (text, outcomes) => e.store.logQuery({ chatId: 'c', senderPhone: '919800000001', text, outcomes });
  log('7139 100 boxes', [{ code: '7139', outcome: 'in_stock' }, { code: '100', outcome: 'out_of_stock' }]);
  log('11', [{ code: '11', outcome: 'out_of_stock' }]);
  log('7139 - 02', [{ code: '7139', outcome: 'in_stock' }, { code: '02', outcome: 'in_stock' }]);
  log('100', [{ code: '100', outcome: 'out_of_stock' }]);
  const stock = new StockService({ store: e.store, config: testConfig() });
  assert.equal(stock.cleanQueryLog(), 3);
  assert.equal(stock.cleanQueryLog(), 0, 'runs only once');
  const r = e.store.report(new Date(0).toISOString());
  assert.deepEqual(r.topCodes.map((c) => c.code).sort(), ['100', '7139']);
  assert.deepEqual(r.outOfStock.map((c) => c.code), ['100']);
});

test('stock saved by an older version with 1-2 digit codes is re-read', () => {
  const e = makeEnv();
  e.store.db.exec(`INSERT INTO godowns(name, created_at) VALUES('Hubli', '2026-12-01');
    INSERT INTO stock(godown_id, upload_id, key, code, raw, name, qty) VALUES(1, 1, '1', '01', '[ASNLUD01-EGS] PREM-ASIAN LUD-01 MATT', 'Asian Lud', 23)`);
  const stock = new StockService({ store: e.store, config: testConfig() });
  assert.deepEqual(e.store.db.prepare('SELECT key, code FROM stock').all().map((r) => ({ ...r })), [{ key: 'ASNLUD01', code: 'ASNLUD01' }]);
  assert.equal(stock.fixTinyCodes(), 0);
});

test('several codes in one message', () => {
  const idx = index();
  // each code with its own type on one line
  const a = answerMessage(idx, 'pls check 7139 pgvt, 4029 gvt');
  assert.deepEqual(a.outcomes.map((o) => [o.code, o.outcome]), [['7139', 'in_stock'], ['4029', 'in_stock']]);
  assert.doesNotMatch(a.reply, /No stock\* in/);
  // one type after all the codes is for all of them
  assert.deepEqual(answerMessage(idx, '7139 4029 gvt').outcomes.map((o) => o.outcome), ['in_stock', 'in_stock']);
  // an unknown code in a list is answered too
  assert.deepEqual(codes(idx, '7139 4029 9999'), ['7139', '4029', '9999']);
  // a godown with none of a design gets one line for the design, not one per type
  const b = answerMessage(idx, '4029').reply;
  assert.equal(b.match(/Sira: \*No stock\*/g).length, 1);
});

test('many codes: every code answered, batch lines dropped to fit, nothing cut mid-way', () => {
  const rows = [];
  const all = Array.from({ length: 30 }, (_, i) => String(5001 + i));
  for (const code of all) {
    for (const godown of ['Hubli', 'Sira']) {
      for (let b = 1; b <= 5; b++) rows.push(row({ key: code, code, raw: code, category: 'PGVT', grade: 'Premium', godown, shade: `SN${b}/26`, qty: b * 7 }));
    }
  }
  const idx = new StockIndex(rows, { godowns: [{ name: 'Hubli', uploadedAt: new Date().toISOString() }, { name: 'Sira', uploadedAt: new Date().toISOString() }] });
  const few = answerMessage(idx, all.slice(0, 3).join(' ')).reply;
  assert.match(few, /SN5\/26 – 35/, 'batches shown when it fits');
  const many = answerMessage(idx, all.join(' ')).reply;
  assert.doesNotMatch(many, /SN5\/26/, 'batch lines dropped for a long list');
  assert.match(many, /\*5001\*/);
  const missing = all.filter((c) => !many.includes(`*${c}*`));
  if (missing.length) assert.match(many, new RegExp(`Please send these again: ${missing.join(', ')}`));
  assert.ok(many.length < 4200);
  const lines = answerMessage(idx, all.slice(0, 25).join('\n')).reply;
  assert.match(lines, /Only the first 20 lines were checked\. Please send the other 5/);
});
