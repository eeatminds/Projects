// SQLite storage (Node's built-in node:sqlite, no native build needed).
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

// reviews.status:
//   new     - the AI still has to write a reply
//   waiting - the owner has to check the reply
//   ready   - approved (by the owner or the rules), to be posted
//   posted  - on Google
//   skipped - the owner said no reply, or it was answered or removed on Google
const SCHEMA = `
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT, google_sub TEXT UNIQUE, email TEXT, name TEXT,
  refresh_token TEXT, needs_reconnect INTEGER NOT NULL DEFAULT 0, demo INTEGER NOT NULL DEFAULT 0,
  blocked INTEGER NOT NULL DEFAULT 0, paid_until TEXT NOT NULL, mailed_at TEXT, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY, user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  admin INTEGER NOT NULL DEFAULT 0, expires_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS businesses (
  id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  google_name TEXT NOT NULL, title TEXT NOT NULL, address TEXT NOT NULL DEFAULT '',
  about TEXT NOT NULL DEFAULT '', tone TEXT NOT NULL DEFAULT 'friendly',
  language TEXT NOT NULL DEFAULT 'same', phone TEXT NOT NULL DEFAULT '',
  mode TEXT NOT NULL DEFAULT 'smart', enabled INTEGER NOT NULL DEFAULT 0,
  consent_at TEXT, started_at TEXT, checked_at TEXT, error TEXT, created_at TEXT NOT NULL,
  UNIQUE (user_id, google_name)
);
CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT, business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  google_name TEXT NOT NULL, reviewer TEXT, stars INTEGER NOT NULL, comment TEXT NOT NULL DEFAULT '',
  review_at TEXT NOT NULL, updated_at TEXT NOT NULL, fetched_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new', must_ask INTEGER NOT NULL DEFAULT 0,
  reply TEXT NOT NULL DEFAULT '', note TEXT NOT NULL DEFAULT '', approved_by TEXT,
  tries INTEGER NOT NULL DEFAULT 0, next_try_at TEXT NOT NULL DEFAULT '', posted_at TEXT,
  UNIQUE (business_id, google_name)
);
CREATE INDEX IF NOT EXISTS idx_reviews_status ON reviews(status, next_try_at);
CREATE TABLE IF NOT EXISTS demo_replies (google_name TEXT PRIMARY KEY, comment TEXT NOT NULL);
`;

export function openDb(file) {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
  const raw = new DatabaseSync(file);
  raw.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
  raw.exec(SCHEMA);
  const cache = new Map();
  const prep = (sql) => {
    if (!cache.has(sql)) cache.set(sql, raw.prepare(sql));
    return cache.get(sql);
  };
  return {
    get: (sql, ...p) => prep(sql).get(...p),
    all: (sql, ...p) => prep(sql).all(...p),
    run: (sql, ...p) => prep(sql).run(...p),
    setting(key, fallback = '') {
      return prep('SELECT value FROM settings WHERE key = ?').get(key)?.value ?? fallback;
    },
    setSetting(key, value) {
      prep('INSERT INTO settings VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value').run(key, value);
    },
    close: () => raw.close(),
  };
}
