// Product photos from a public Google Drive folder.
//
// The admin pastes the Drive folder link in Settings. The bot reads the folder
// tree (no Google login needed while the folder is "Anyone with the link can
// view"), finds the design code in each photo's file or folder name, and keeps
// a small index: code -> photo. When someone asks for a code, the photo is
// fetched once at WhatsApp size and cached on the server.
//
//   "1055 AGRIYA WHITE.jpg"              -> 1055
//   "7519C-IMPERO LUCIDO.jpeg"           -> 7519   (polish / type letters don't matter)
//   "3008-BLACK MERQUINA/3007-...F1.jpeg" -> 3008  (a design folder's code wins)
//   "12100.jpeg"                         -> 12100
//   "1-Plain Punch-001.jpg"              -> skipped (no design code)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { codeKey } from './describe.js';
import { sizeKey } from './sizes.js';

const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;
const CODE_AT_START = /^\s*O?(\d{3,6})[A-Z]{0,2}(?=$|[\s\-_.()&,])/i;
const FACE = /(?:^|[\s\-_])(?:F\d{1,2}|FACE[\s\-_]*\d{1,2}|\d{1,2}|[A-G])$/i;
const MAX_FOLDERS = 600;

/** Folder id from a Drive link ("https://drive.google.com/drive/folders/<id>?usp=...") or a bare id. */
export function parseFolderId(value) {
  const s = String(value || '').trim();
  const m = s.match(/folders\/([A-Za-z0-9_-]{10,})/) || s.match(/[?&]id=([A-Za-z0-9_-]{10,})/) || s.match(/^([A-Za-z0-9_-]{10,})$/);
  return m ? m[1] : null;
}

/** Design code at the start of a file or folder name, or null. */
export function codeFromName(name) {
  const m = String(name || '').replace(IMAGE_EXT, '').match(CODE_AT_START);
  return m ? codeKey(m[1]) : null;
}

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

/** Parse Drive's public folder page into [{ id, name, isFolder }]. */
export function parseFolderPage(html) {
  const out = [];
  const re = /<div class="flip-entry" id="entry-([^"]+)"[\s\S]*?<a href="([^"]+)"[\s\S]*?<div class="flip-entry-title">([\s\S]*?)<\/div>/g;
  let m;
  while ((m = re.exec(html))) out.push({ id: m[1], name: decode(m[3]).trim(), isFolder: m[2].includes('/folders/') });
  return out;
}

/** Walk a public Drive folder tree. Returns [{ id, name, folders: [names from the root down] }] for every file. */
export async function listDriveTree(rootId, fetchText) {
  const files = [];
  const queue = [{ id: rootId, folders: [] }];
  let visited = 0;
  while (queue.length && visited < MAX_FOLDERS) {
    const { id, folders } = queue.shift();
    visited++;
    const html = await fetchText(`https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(id)}`);
    if (visited === 1 && !/flip-entry|flip-list/.test(html)) {
      throw new Error('Could not open the Drive folder. Share it as "Anyone with the link can view".');
    }
    for (const e of parseFolderPage(html)) {
      if (e.isFolder) queue.push({ id: e.id, folders: [...folders, e.name] });
      else files.push({ id: e.id, name: e.name, folders });
    }
  }
  return files;
}

/** Turn a Drive file list into photo index rows [{ code, fileId, name, path, size, rank }]. */
export function buildPhotoIndex(files) {
  const rows = [];
  for (const f of files) {
    if (!IMAGE_EXT.test(f.name)) continue;
    // A folder named after one design ("5417-IZERBELSKY") is the design; else the file name carries the code.
    let folderCode = null;
    for (let i = f.folders.length - 1; i >= 0; i--) {
      const c = codeFromName(f.folders[i]);
      if (c) {
        folderCode = c;
        break;
      }
    }
    const code = folderCode || codeFromName(f.name);
    if (!code) continue;
    let size = null;
    for (let i = f.folders.length - 1; i >= 0 && !size; i--) size = sizeKey(f.folders[i]);
    const base = f.name.replace(IMAGE_EXT, '').trim();
    rows.push({ code, fileId: f.id, name: f.name, path: f.folders.join(' / '), size, rank: FACE.test(base) ? 1 : 0 });
  }
  return rows;
}

/** Best photo for a code: same tile size first, then the main photo over "face 1/2/3" variants. */
export function pickPhoto(rows, preferredSize) {
  if (!rows.length) return null;
  return [...rows].sort(
    (a, b) =>
      Number(b.size === preferredSize) - Number(a.size === preferredSize) ||
      a.rank - b.rank ||
      a.name.length - b.name.length ||
      a.name.localeCompare(b.name),
  )[0];
}

export class PhotoService {
  /**
   * @param {object} deps { store, config, logger, fetchImpl }
   */
  constructor({ store, config, logger = console, fetchImpl = globalThis.fetch }) {
    this.store = store;
    this.config = config;
    this.logger = logger;
    this.fetch = fetchImpl;
    this.dir = join(config.dataDir, 'photos');
    this.syncing = false;
  }

  async fetchText(url) {
    const res = await this.fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (stock-bot photo sync)' } });
    if (!res.ok) throw new Error(`Drive answered ${res.status}`);
    return res.text();
  }

  async fetchBuffer(url) {
    const res = await this.fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (stock-bot photo sync)' }, redirect: 'follow' });
    if (!res.ok) throw new Error(`Drive answered ${res.status}`);
    const type = res.headers.get('content-type') || '';
    if (!type.startsWith('image/')) throw new Error('Drive did not return an image (is the file shared?)');
    return Buffer.from(await res.arrayBuffer());
  }

  status() {
    const s = this.store.getSettings();
    return { ...this.store.photoStats(), sync: s.photosSync, syncing: this.syncing, folder: s.photoFolder, enabled: s.photosEnabled };
  }

  /** Re-read the Drive folder and rebuild the code -> photo index. */
  async sync() {
    if (this.syncing) return this.status();
    const folderId = parseFolderId(this.store.getSettings().photoFolder);
    if (!folderId) throw new Error('Paste the Google Drive folder link in Settings first.');
    this.syncing = true;
    const started = new Date();
    try {
      const files = await listDriveTree(folderId, (u) => this.fetchText(u));
      const rows = buildPhotoIndex(files);
      this.store.replacePhotos(rows);
      const stats = this.store.photoStats();
      this.store.updateSettings({ photosSync: { at: started.toISOString(), ok: true, files: files.length, photos: stats.photos, codes: stats.codes } });
      this.logger.info?.({ files: files.length, codes: stats.codes }, 'photo sync done');
    } catch (err) {
      this.store.updateSettings({ photosSync: { at: started.toISOString(), ok: false, error: String(err.message || err) } });
      throw err;
    } finally {
      this.syncing = false;
    }
    return this.status();
  }

  /** The index row for a code (or null). preferredSize like "600X1200". */
  photoFor(code, preferredSize) {
    return pickPhoto(this.store.photosFor(code), preferredSize || null);
  }

  /** WhatsApp-size JPEG + tiny preview for a photo row, cached on disk. */
  async imageFor(row) {
    mkdirSync(this.dir, { recursive: true });
    const safe = row.fileId.replace(/[^A-Za-z0-9_-]/g, '');
    const big = join(this.dir, `${safe}.jpg`);
    const small = join(this.dir, `${safe}.thumb.jpg`);
    if (!existsSync(big)) {
      writeFileSync(big, await this.fetchBuffer(`https://drive.google.com/thumbnail?id=${encodeURIComponent(row.fileId)}&sz=w1280`));
    }
    if (!existsSync(small)) {
      try {
        writeFileSync(small, await this.fetchBuffer(`https://drive.google.com/thumbnail?id=${encodeURIComponent(row.fileId)}&sz=w64`));
      } catch {
        /* the preview is optional */
      }
    }
    return { image: readFileSync(big), thumb: existsSync(small) ? readFileSync(small) : null };
  }
}
