import assert from 'node:assert/strict';
import { test } from 'node:test';
import { codeKey, parseDescription } from '../src/describe.js';
import { StockFileError, importStock } from '../src/importer.js';
import { sizeLabel } from '../src/sizes.js';
import { HUBLI, xlsx } from './helpers.js';

test('parses godown descriptions', () => {
  const cases = [
    ['1005-ESS-GVT', { design: '1005', base: '1005', type: 'GVT' }],
    ['1055P-ESS-PGVT', { design: '1055P', base: '1055', type: 'PGVT' }],
    ['[4029-XKS] ECO-PARANAT GVT MATT 4029 (600X600)', { design: '4029', name: 'Paranat', type: 'GVT', finish: 'Matt', grade: 'Economy' }],
    ['9645-EGS-VOX SMOK-DC', { design: '9645', name: 'Vox Smok', type: 'DC' }],
    ['0708-EKS] PREM-IVORY PLAIN SHINE 0708 (600X600)', { design: '0708', base: '708', finish: 'Shine', grade: 'Premium' }],
    ['222 M', { design: '222', finish: 'Matt' }],
    ['4209A-ESS-APGVT', { design: '4209A', base: '4209', type: 'PGVT' }],
    [366, { design: '366', base: '366' }],
    ['O213', { design: '0213', base: '213' }],
  ];
  for (const [input, expected] of cases) {
    const got = parseDescription(input);
    for (const [k, v] of Object.entries(expected)) assert.equal(got[k], v, `${input} -> ${k}`);
  }
  const noNumber = parseDescription('GRENNZO BROWN- PGVT-EGS');
  assert.equal(noNumber.design, null);
  assert.equal(noNumber.label, 'GRENNZO BROWN');
  assert.equal(noNumber.type, 'PGVT');
  assert.equal(codeKey('PL WHITE'), 'PLWHITE');
});

test('normalises sizes to nominal mm', () => {
  assert.equal(sizeLabel('BOX(600X600)'), '600x600');
  assert.equal(sizeLabel('1200X600'), '600x1200');
  assert.equal(sizeLabel('794X1588'), '800x1600');
  assert.equal(sizeLabel('592x592'), '600x600');
  assert.equal(sizeLabel('60x120'), '600x1200');
  assert.equal(sizeLabel('2x4'), '600x1200');
  assert.equal(sizeLabel('30*30'), '300x300');
  assert.equal(sizeLabel('MIX SIZE'), '');
});

test('reads the real godown layout: sheets, grades, batches, racks, totals, stock date', () => {
  const r = importStock(xlsx(HUBLI), 'HUBLI_CERAMICK_VITRIFIED_GODOWN_STOCK.xlsx');
  assert.equal(r.stockDate, '2026-11-25');
  assert.equal(r.columns.code, 'COLOUR CODE');
  assert.equal(r.columns.qty, 'BOX');
  assert.equal(r.unit, 'boxes');
  assert.equal(r.rows.length, 10, 'TOTAL rows must be skipped');
  const pgvt = r.rows.find((x) => x.code === '1055P' && x.shade === 'SS06/21');
  assert.deepEqual(
    { key: pgvt.key, category: pgvt.category, grade: pgvt.grade, size: pgvt.size, location: pgvt.location, qty: pgvt.qty },
    { key: '1055', category: 'PGVT', grade: 'Premium', size: '600x600', location: 'A12', qty: 46 },
  );
  const std = r.rows.find((x) => x.code === '3003');
  assert.equal(std.grade, 'Standard');
  assert.equal(std.size, '600x1200');
  const dc = r.rows.find((x) => x.key === '5091');
  assert.equal(dc.category, 'DC', 'type from sheet name "PREM DC 60X60"');
  assert.equal(dc.name, 'Grand Crema');
  // grade written in the description wins over the sheet name
  assert.equal(r.rows.find((x) => x.key === '4029').grade, 'Economy');
});

test('sheets claiming 16,000 columns are read quickly', () => {
  const t0 = Date.now();
  const r = importStock(xlsx(HUBLI, { hugeRef: true }), 'hubli.xlsx');
  assert.equal(r.rows.length, 10);
  assert.ok(Date.now() - t0 < 3000);
});

test('"Physical stock" / "Box" beats a generic "Quantity" column', () => {
  const buf = xlsx({
    'PRM 800X1600': [
      ['800X1600 PREMIUM GRADE AS ON', '25.11.2026'],
      ['COLOUR CODE', 'BATCH', 'SIZE', 'Product/Item Group', 'Quantity in Boxes', 'Quantity', 'BOX', 'LOCATION'],
      ['GVT 800X1600'],
      ['5421-GVT', 'SS01/24', '796X1592', 'Premium', 9, 22.86, 8, 'WG1'],
    ],
  });
  const r = importStock(buf, 'x.xlsx');
  assert.equal(r.rows.length, 1, 'section row "GVT 800X1600" is not an item');
  assert.equal(r.rows[0].qty, 8);
  assert.equal(r.rows[0].size, '800x1600');
});

test('"NEW STOCK" is the stock when it is the only stock column; "BOX" wins when both are there', () => {
  const buf = xlsx({
    'PRM 600X1200': [
      ['PREMIUM GVT&PGVT 600X1200 AS ON', '27.12.2026'],
      ['COLOUR CODE', 'BATCH', 'SIZE', 'NEW STOCK', 'LOCATION'],
      ['5001-ESS-GVT', 'SN08/25', 'BOX(1200X600)', 10, 'B15'],
      ['PGVT'],
      ['5001P-ESS-PGVT', 'SN 75', 'BOX(1200X600)', 180, 'p'],
    ],
    'PRM 800X1600': [
      ['800X1600 PREMIUM GRADE AS ON', '27.12.2026'],
      ['COLOUR CODE', 'BATCH', 'SIZE', 'BOX', 'LOCATION', 'NEW STOCK', 'DEFRENCE', 'LOCATION'],
      ['5421-ESS-GVT', 'SS01/24', '796X1592', 8, 'WG1', 9, 1, 'WG1'],
    ],
  });
  const r = importStock(buf, 'x.xlsx');
  assert.deepEqual(r.sheetsSkipped, []);
  assert.deepEqual(r.rows.map((x) => [x.code, x.category, x.size, x.qty]), [
    ['5001', 'GVT', '600x1200', 10],
    ['5001P', 'PGVT', '600x1200', 180],
    ['5421', 'GVT', '800x1600', 8],
  ]);
});

test('falls back to a grade-named quantity column and section rows set the grade', () => {
  const buf = xlsx({
    '50X50 OLDE': [
      ['PREMIUM'],
      ['COLOUR CODE', 'SIZE', 'BATCH', 'PREMIUM (A)', 'L.NO'],
      [123, '502X502', 'S 20', 115, 'MW10'],
      ['STANDARD'],
      [213, '498X498', 'S 03', 16, 'MW10'],
      [null, 'TOTAL', null, 131],
    ],
  });
  const r = importStock(buf, 'x.xlsx');
  assert.equal(r.rows.length, 2);
  assert.equal(r.rows[0].qty, 115);
  assert.equal(r.rows[0].grade, 'Premium');
  assert.equal(r.rows[1].grade, 'Standard');
  assert.equal(r.rows[1].size, '500x500');
  assert.match(r.warnings.join(' '), /PREMIUM \(A\)/);
});

test('simple one-sheet files and wide layouts also work', () => {
  const simple = importStock(Buffer.from('Design No,Name,Polish,Size,Qty\n8025,Statuario,PGVT,600x1200,120\n'), 'stock.csv');
  assert.equal(simple.rows[0].code, '8025');
  assert.equal(simple.rows[0].polish, 'PGVT');
  assert.equal(simple.rows[0].qty, 120);

  const wide = importStock(xlsx({ S: [['Code', 'Polish', 'Rack A', 'Rack B', 'Total'], ['8025', 'PGVT', 10, 5, 15]] }), 'w.xlsx');
  assert.equal(wide.layout, 'wide');
  assert.deepEqual(wide.rows.map((x) => [x.location, x.qty]), [['Rack A', 10], ['Rack B', 5]]);
});

test('bad files give a clear error', () => {
  assert.throws(() => importStock(Buffer.from('hello'), 'stock.pdf'), StockFileError);
  assert.throws(() => importStock(xlsx({ S: [['Name', 'City'], ['A', 'B']] }), 'x.xlsx'), /design code column/);
});

test('Sira layout: "DesignName" holds codes, two-cell section rows, CR = carving, date from file name', () => {
  const buf = xlsx({
    Sheet1: [
      ['DesignName', 'Size', 'Batch/Shade', 'BOXES'],
      ['7505 CR-GVT', '600X1200', 'SN05/26', 20],
      ['600X1200', 'GVT'],
      ['4056-GVT', '600X1200', 'SN11/26', 35],
      ['600X1200', 'PGVT'],
      ['4056-PGVT', '600X1200', 'SN11/26', 72],
      ['4200-PGVT', '600X1200', 'SN71/26', -6],
      [null, null, 'Size Sub Total :', 121],
      [],
      ['800X1600', 'CARVING'],
      ['7184-CR', '800X1600', 'SN03/26', 19],
      [null, null, 'Grand Total ::', 140],
    ],
  });
  const r = importStock(buf, 'SIRA_STOCK_AS_ON_12.12.2026.xlsx');
  assert.equal(r.columns.code, 'DesignName');
  assert.equal(r.stockDate, '2026-12-12');
  assert.equal(r.rows.length, 5, 'section and total rows are not items');
  assert.ok(!r.rows.some((x) => /^\d+X\d+$/i.test(x.code)));
  const carved = r.rows.find((x) => x.key === '7505');
  assert.deepEqual([carved.category, carved.polish, carved.size], ['GVT', 'Carving', '600x1200']);
  assert.equal(r.rows.find((x) => x.key === '7184').polish, 'Carving');
  assert.deepEqual(r.rows.filter((x) => x.key === '4056').map((x) => x.category).sort(), ['GVT', 'PGVT']);
  assert.equal(r.totalQty, 146, 'negative stock is not counted');
});

test('Jigani layout: many small tables per sheet, each with its own title and header', () => {
  const E = '';
  const file = xlsx({
    PGVT: [
      ['SAMPLE CERAMIC LTD-JIGANI BR.'],
      [E, ' ', E, E, '07.12.2026'],
      ['PREMIUM GRADE-4T'],
      ['L No', 'Mat_Cod', E, E, 'Mat_Batno', 'Stk_Box', 'Mf.date', 'SQMTR'],
      ['N-17', '366-EHO', E, '596*596', 'S01', 1, 'NO DATE'],
      [8, '2022-EHO', E, '500*500', 'HO/14', 26, 'NO DATE', 26],
      [E, 'TOTAL', E, E, E, 27],
      ['PVT-4T'],
      ['L No', 'Mat_Cod', E, 'Size', 'Mat_Batno', 'Stk_Box', 'Mf.date'],
      ['N-9', '1055P-ESS', 'PGVT', '600*600', 'SN23/25', 20, '15.11.2025', 28.8],
      [12, '1055P-ESS', 'PGVT', '600*600', 'SS07/22', 3, '05.12.2022'],
      ['N-11', '1055P-ESS', 'PGVT', '600*600', 'SN06/25', 0],
      ['PVT-600*1200 SIZE-4T (1.44)', E, E, E, E, E, E, 'SQMTR'],
      ['N-3', '1055P-ESS', 'PGVT', '600*1200', 'SN09/26', 13],
    ],
    STD: [
      [E, E, E, E, '07.12.2026'],
      ['L No', 'Mat_Cod', E, E, 'Mat_Batno', 'Stk_Box', 'Mf date'],
      [15, '501M-HKS', E, '396*396', 'KS61/9T', 18, '13.11.2018'],
      ['PARKING TILE -5T (0.80)', E, E, 'Size', 'batch', 'PREM', 'Mf date'],
      ['L No', 'Mat_Cod', E, E, 'Mat_Batno', 'Stk_Box', 'Mf date'],
      [7, '12000-HKS', 'PARKING TL', '400*400', 'KS01', 1, '15.11.25'],
      ['GVT-4T', E, E, E, E, 'STD', 'mf date'],
      ['N-11', '4404R-HSS', 'GVT', '600*600', 'SN25/25', 9],
      ['TTL', E, E, E, E, 28],
    ],
    'G SHINE': [
      [E, E, E, '07.12.2026'],
      ['300*300 SIZE-10T (0.9 )', E, E, E, 'Boxes', 'PRM'],
      [2, '3200-EGS', '300*300', 'GS1/10T', 23, ' '],
      [10, '3282-EGS', '300*300', 'GS02/10T', 49, '17.04.2014'],
      [E, E, E, E, 72],
      ['G-NANO 600*600 SIZE-4T (1.44)', E, 'Size', 'Batches', 'Boxes', 'mf date', 'Reserved'],
      ['N-5', '3300-EGS', '600*600', 'GS02/S1', 1, E, 'SMP'],
      ['N-3', '3311-EGS Matt', '600*600', 'GS03/S1', 7, 'NO.DATE'],
      [26, 'ROCK MAGIC PEACH-01', '600*600', 'GS/14', 9],
      ['G-DBL CHRG 600*600 SIZE-4T (1.44)', E, 'Size', 'Batches', 'Boxes', 'mf date'],
      ['N-1', '5082-EGS', '600*600', 'GS/01', 5],
    ],
    GVT: [
      [E, E, E, E, E, '07.12.2026'],
      ['PARKING TILE -5T (0.80)', E, E, 'Size', 'batch', 'PREM', 'Mf date'],
      ['L No', 'Mat_Cod', E, E, 'Mat_Batno', 'Stk_Box', 'Mf date'],
      [24, 12000, 'PARKING TL', '400*400', 'KS05', 199, '07.10.26'],
      ['GVT-4T', E, E, E, E, 'PRM', 'Mf date'],
      [8, 'GSMP-ESS', 'GVT', '600*600', 'SSNB/21', 10],
    ],
    'WALL TILE': [
      [E, E, E, E, '07.12.2026'],
      ['EGS-WALL TILES', E, E, E, E, E, '300*600', '5 T', 0.9],
      ['COLM#', 'CODE', 'SIZE', 'BOX', 'MF.DATE'],
      [21, '1043HL-EGS', '300*600', 23, '4.10.19'],
      [15, '1043DK-EGS', '300*600', 83, '18.05.23'],
      [E, 'TOTAL', E, 106],
      [E, 'ELEVATION (5 T) -(0.68)'],
      ['L No', '300*450 SIZE', E, 'BXS', 'Mf date'],
      [23, '177HDEV-EGS', '300*450', 6, 'no date'],
      ['L No', '600*300MM -8T', E, 'BXS'],
      [27, 'M603002LT-EKS', '600*300', 4],
      [E, 'STD-KKL'],
      [4, '1035FL-HKS', '300*300', 14, 'KS31/27.03.24'],
    ],
    ECO: [
      ['ECONOMY-4T', E, E, ' ', E, E, '07.12.2026'],
      ['L No', 'Mat_Cod', E, 'Mat_Batno', 'Grade', 'Stk_Box', 'Mf date'],
      [4, 4056, '596*596', 'ECO/NB/00', 'XKS', 1, '28.02.2017'],
    ],
  });
  const r = importStock(file, 'JIGST071226.xlsx');
  assert.deepEqual(r.sheetsSkipped, []);
  assert.equal(r.stockDate, '2026-12-07');
  const pick = (key) => r.rows.filter((x) => x.key === key).map((x) => [x.category, x.polish, x.grade, x.size, x.shade, x.qty]);
  assert.deepEqual(pick('366'), [['PGVT', '', 'Premium', '600x600', 'S01', 1]], 'type from the sheet name, not "CERAMIC" in the company title');
  assert.deepEqual(pick('1055'), [
    ['PGVT', '', 'Premium', '600x600', 'SN23/25', 20],
    ['PGVT', '', 'Premium', '600x600', 'SS07/22', 3],
    ['PGVT', '', 'Premium', '600x600', 'SN06/25', 0],
    ['PGVT', '', 'Premium', '600x1200', 'SN09/26', 13],
  ]);
  assert.deepEqual(pick('501'), [['', '', 'Standard', '400x400', 'KS61/9T', 18]]);
  assert.equal(r.rows.find((x) => x.key === '12000').name, 'Parking Tile');
  assert.deepEqual(pick('12000'), [['', '', 'Premium', '400x400', 'KS01', 1], ['', '', 'Premium', '400x400', 'KS05', 199]],
    '"PREM" over the boxes; a parking tile in the GVT sheet is not GVT');
  assert.deepEqual(pick('GSMP'), [['GVT', '', 'Premium', '600x600', 'SSNB/21', 10]]);
  assert.deepEqual(pick('5082'), [['DC', 'Shine', 'Premium', '600x600', 'GS/01', 5]], 'G-DBL CHRG = double charge');
  assert.ok(r.rows.every((x) => x.location === ''), 'L No is not kept');
  assert.deepEqual(pick('4404'), [['GVT', '', 'Standard', '600x600', 'SN25/25', 9]], '"STD" over the boxes column');
  assert.deepEqual(pick('3200'), [['', 'Shine', 'Premium', '300x300', 'GS1/10T', 23]], 'no code header: code column found by content');
  assert.deepEqual(pick('3311'), [['', 'Matt', 'Premium', '600x600', 'GS03/S1', 7]]);
  assert.deepEqual(pick('3300')[0].slice(1, 3), ['Nano', 'Premium']);
  assert.deepEqual(pick('ROCKMAGICPEACH01').length, 1, 'a named design keeps its number');
  assert.deepEqual(pick('4056'), [['', '', 'Economy', '600x600', 'ECO/NB/00', 1]], 'factory code XKS in the Grade column = Economy');
  assert.ok(!r.rows.some((x) => /^(TTL|TOTAL)$/.test(x.key)));
  // WALL TILE: titles and headers in the code column are not designs; grade from the factory code (EGS / HKS)
  assert.deepEqual(r.rows.filter((x) => x.key === '1043').map((x) => [x.code, x.grade, x.size, x.qty]), [
    ['1043HL', 'Premium', '300x600', 23],
    ['1043DK', 'Premium', '300x600', 83],
  ]);
  assert.deepEqual(r.rows.filter((x) => x.key === '603002').map((x) => [x.code, x.grade, x.qty]), [['M603002LT', 'Premium', 4]]);
  assert.deepEqual(r.rows.filter((x) => x.key === '1035').map((x) => [x.code, x.grade, x.qty]), [['1035FL', 'Standard', 14]]);
  assert.deepEqual(r.rows.filter((x) => /ELEVATION|^300450|^600300|KKL/.test(x.key)).map((x) => [x.key, x.raw, x.qty]), [], 'no designs made from titles');
  assert.equal(r.totalQty, 1 + 26 + 20 + 3 + 13 + 18 + 1 + 9 + 23 + 49 + 1 + 7 + 9 + 5 + 199 + 10 + 1 + 23 + 83 + 6 + 4 + 14);
});
