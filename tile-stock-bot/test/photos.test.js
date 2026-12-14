import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { StockBot } from '../src/bot.js';
import { PhotoService, buildPhotoIndex, codeFromName, listDriveTree, parseFolderId, parseFolderPage, pickPhoto } from '../src/photos.js';
import { HUBLI, makeEnv, xlsx } from './helpers.js';

test('design code from photo and folder names', () => {
  const cases = {
    '1055 AGRIYA WHITE.jpg': '1055',
    '7519C-IMPERO LUCIDO.jpeg': '7519',
    '4027-PGVT.jpeg': '4027',
    '3007-BLACK MERQUINA -FACE-1.jpeg': '3007',
    '12100.jpeg': '12100',
    '12700-Bricks Punch.jpeg': '12700',
    '0708 IVORY.jpg': '708',
    '5417-IZERBELSKY 1.JPG': '5417',
    '1-Plain Punch-001.jpg': null,
    '2 PUNCH-M4575-PK-008_2.jpg': null,
    '800X1600 CATTALOGUE DESIGN': null,
    'PGVT 60X60': null,
  };
  for (const [name, code] of Object.entries(cases)) assert.equal(codeFromName(name), code, name);
  assert.equal(parseFolderId('https://drive.google.com/drive/folders/1roL2WA7EQJt3eA5cRhD2yiHlCC35JyIC?usp=sharing'), '1roL2WA7EQJt3eA5cRhD2yiHlCC35JyIC');
  assert.equal(parseFolderId('not a link'), null);
});

test('photo index: design folder wins, faces rank lower, size from folder, junk skipped', () => {
  const rows = buildPhotoIndex([
    { id: 'a', name: '3804 MALIKA STATUARIO.jpg', folders: ['ALL SIRA MATIRIAL', 'PGVT 60X60'] },
    { id: 'b', name: '3804 MALIKA STATUARIO-F1.jpeg', folders: ['ALL SIRA MATIRIAL', 'PGVT 60X60'] },
    { id: 'c', name: '3804 MALIKA STATUARIO.jpg', folders: ['ALL SIRA MATIRIAL', 'PGVT-60X120'] },
    { id: 'd', name: '3007-BLACK MERQUINA -FACE-1.jpeg', folders: ['PGVT-60X120', '3008-BLACK MERQUINA'] },
    { id: 'e', name: '1-Plain Punch-001.jpg', folders: ['Parking', 'DRAFT'] },
    { id: 'f', name: 'TILES MANAGING DATA MCL.xlsx', folders: [] },
  ]);
  assert.equal(rows.length, 4);
  assert.equal(rows.find((r) => r.fileId === 'd').code, '3008', 'folder code beats the mistyped file name');
  assert.equal(rows.find((r) => r.fileId === 'b').rank, 1);
  assert.equal(rows.find((r) => r.fileId === 'c').size, '600X1200');
  const both = rows.filter((r) => r.code === '3804');
  assert.equal(pickPhoto(both, '600X1200').fileId, 'c', 'same tile size first');
  assert.equal(pickPhoto(both, '600X600').fileId, 'a', 'main photo before face 1');
});

const page = (entries) =>
  `<div class="flip-list">${entries
    .map(([id, name, folder]) => `<div class="flip-entry" id="entry-${id}"><a href="https://drive.google.com/${folder ? 'drive/folders' : 'file/d'}/${id}/view"><div class="flip-entry-title">${name}</div></a></div>`)
    .join('')}</div>`;

test('reads a public Drive folder tree', async () => {
  assert.deepEqual(parseFolderPage(page([['x1', 'A &amp; B.jpg', false]])), [{ id: 'x1', name: 'A & B.jpg', isFolder: false }]);
  const pages = {
    ROOT: page([['F1', 'GVT 60X60', true], ['p1', '1055 AGRIYA WHITE.jpg', false]]),
    F1: page([['p2', '4056 IMOLA.jpg', false]]),
  };
  const files = await listDriveTree('ROOT', async (url) => pages[new URL(url).searchParams.get('id')]);
  assert.deepEqual(files.map((f) => [f.name, f.folders.join('/')]), [['1055 AGRIYA WHITE.jpg', ''], ['4056 IMOLA.jpg', 'GVT 60X60']]);
  await assert.rejects(listDriveTree('X', async () => '<html>Sign in</html>'), /Anyone with the link/);
});

function photoEnv() {
  const e = makeEnv({ dataDir: mkdtempSync(join(tmpdir(), 'photos-')) });
  e.stock.importFile(xlsx(HUBLI), 'HUBLI.xlsx', { godownName: 'Hubli' });
  const pages = {
    ROOT: page([['F1', 'PGVT 60X60', true]]),
    F1: page([['img1055', '1055 AGRIYA WHITE.jpg', false], ['img1005', '1005 ONIX WHITE.jpg', false]]),
  };
  let downloads = 0;
  const fetchImpl = async (url) => {
    const u = new URL(url);
    if (u.pathname.includes('embeddedfolderview')) return new Response(pages[u.searchParams.get('id')], { headers: { 'content-type': 'text/html' } });
    downloads++;
    return new Response(Buffer.from(`JPEG:${u.searchParams.get('id')}:${u.searchParams.get('sz')}`), { headers: { 'content-type': 'image/jpeg' } });
  };
  const photos = new PhotoService({ ...e, fetchImpl, logger: { info() {}, warn() {} } });
  e.store.updateSettings({ photoFolder: 'https://drive.google.com/drive/folders/ROOTROOTROOT' });
  return { ...e, photos, downloads: () => downloads, pages };
}

test('sync builds the index and photos are cached after the first download', async () => {
  const e = photoEnv();
  // the fake folder id in settings maps to ROOT
  e.pages.ROOTROOTROOT = e.pages.ROOT;
  const st = await e.photos.sync();
  assert.equal(st.codes, 2);
  assert.equal(e.store.getSettings().photosSync.ok, true);
  const row = e.photos.photoFor('1055');
  const a = await e.photos.imageFor(row);
  assert.equal(a.image.toString(), 'JPEG:img1055:w1280');
  assert.equal(a.thumb.toString(), 'JPEG:img1055:w64');
  const before = e.downloads();
  await e.photos.imageFor(row);
  assert.equal(e.downloads(), before, 'second time comes from the server disk');
});

test('bot sends the photo with the stock reply as caption; falls back to text', async () => {
  const e = photoEnv();
  e.pages.ROOTROOTROOT = e.pages.ROOT;
  await e.photos.sync();
  e.store.upsertContact({ phone: '919800000001', name: 'Ravi', role: 'dealer' });
  const sent = [];
  const transport = {
    sendText: async (chatId, text) => sent.push({ kind: 'text', text }),
    sendImage: async (chatId, image, caption, quote, thumb) => sent.push({ kind: 'image', image: image.toString(), caption, thumb: !!thumb }),
  };
  const bot = new StockBot({ ...e, transport, logger: { warn() {}, error() {}, info() {} } });
  const dm = (text) => ({ id: String(Math.random()), chatId: '919800000001@s.whatsapp.net', isGroup: false, isSelfChat: false, fromMe: false, senderPhone: '919800000001', text, timestamp: new Date() });

  // one code -> one message: photo + stock as caption (type does not matter)
  const r1 = await bot.handle(dm('1055 pgvt'));
  assert.equal(r1.photos, 1);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].kind, 'image');
  assert.equal(sent[0].image, 'JPEG:img1055:w1280');
  assert.match(sent[0].caption, /Hubli: \*84 boxes\*/);
  assert.equal(sent[0].thumb, true);

  // several codes -> text first, then a photo per code that has one
  sent.length = 0;
  await bot.handle(dm('1055 pgvt\n1005\n3003'));
  assert.deepEqual(sent.map((s) => s.kind), ['text', 'image', 'image']);
  assert.deepEqual(sent.slice(1).map((s) => s.caption), ['*1055*', '*1005*']);

  // code without a photo -> plain text as before
  sent.length = 0;
  await bot.handle(dm('3003'));
  assert.deepEqual(sent.map((s) => s.kind), ['text']);

  // photo download fails -> the stock reply still goes out as text
  sent.length = 0;
  e.photos.imageFor = async () => { throw new Error('drive down'); };
  await bot.handle(dm('1005'));
  assert.deepEqual(sent.map((s) => s.kind), ['text']);
  assert.match(sent[0].text, /\*1005\*/);

  // switched off in Settings -> text only
  sent.length = 0;
  e.store.updateSettings({ photosEnabled: false });
  await bot.handle(dm('1055 pgvt'));
  assert.deepEqual(sent.map((s) => s.kind), ['text']);
});
