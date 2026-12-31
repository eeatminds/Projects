import { loadConfig } from '../src/config.js';
import { openDb } from '../src/db.js';
import { makeBox } from '../src/crypto.js';
import { makeWorker } from '../src/worker.js';

export const quiet = { error() {}, log() {} };
export const testConfig = (extra = {}) => loadConfig({ ADMIN_PASSWORD: 'correct-horse', APP_SECRET: 'x'.repeat(40), ...extra });
export const hoursAgo = (n) => new Date(Date.now() - n * 3_600_000).toISOString();

export function world({ mode = 'smart', reply } = {}) {
  const db = openDb(':memory:');
  const box = makeBox('x'.repeat(40));
  db.run('INSERT INTO users (name, email, paid_until, created_at) VALUES (?,?,?,?)', 'Asha', 'a@example.com', hoursAgo(-100), hoursAgo(100));
  db.run(`INSERT INTO businesses (user_id, google_name, title, about, mode, enabled, consent_at, started_at, created_at)
          VALUES (1,'accounts/1/locations/2','Cafe','Coffee',?,1,?,?,?)`, mode, hoursAgo(5), hoursAgo(5), hoursAgo(5));
  const live = new Map();
  const posts = [];
  const add = (id, stars, extra = {}) => live.set(`r/${id}`, {
    name: `r/${id}`, reviewer: 'Ravi', stars, comment: 'text', createdAt: hoursAgo(1), updatedAt: hoursAgo(1), reply: '', ...extra,
  });
  const google = {
    fail: null,
    listReviews: async () => { if (google.fail) throw google.fail; return [...live.values()]; },
    getReview: async (u, name) => live.get(name) || null,
    postReply: async (u, name, comment) => { if (google.fail) throw google.fail; posts.push([name, comment]); live.get(name).reply = comment; },
  };
  let n = 0;
  const ai = { makeReply: reply || (async () => ({ reply: `Thanks ${++n}`, ok: true, problem: '' })) };
  const worker = makeWorker({ db, ai, googleFor: () => google, log: quiet });
  const run = async () => { await worker.fetchBusiness(db.get('SELECT * FROM businesses WHERE id = 1')); await worker.work(); };
  const review = (id) => db.get('SELECT * FROM reviews WHERE google_name = ?', `r/${id}`);
  return { db, box, live, posts, add, google, worker, run, review };
}
