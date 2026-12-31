import test from 'node:test';
import assert from 'node:assert/strict';
import { makeApp } from '../src/web.js';
import { makeDemo } from '../src/demo.js';
import { makeGoogle } from '../src/google.js';
import { openDb } from '../src/db.js';
import { makeBox } from '../src/crypto.js';
import { makeWorker } from '../src/worker.js';
import { testConfig } from './helpers.js';

async function start(t, extra, fetchFn) {
  const cfg = testConfig(extra);
  const db = openDb(':memory:');
  const box = makeBox(cfg.secret);
  const google = makeGoogle(cfg, db, box, fetchFn);
  const demo = makeDemo(db);
  const googleFor = (u) => (u.demo ? demo : google);
  let n = 0;
  const ai = { makeReply: async () => ({ reply: `Thanks ${++n}`, ok: true, problem: '' }), freeStatus: async () => 'ready' };
  const worker = makeWorker({ db, ai, googleFor });
  const server = makeApp({ cfg, db, box, google, googleFor, worker, ai }).listen(0);
  await new Promise((r) => server.once('listening', r));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;
  const visitor = () => {
    const jar = {};
    return async (path, method = 'GET', body, headers = { 'x-app': '1' }) => {
      const res = await fetch(base + path, {
        method, redirect: 'manual',
        headers: { ...headers, cookie: Object.entries(jar).map(([k, v]) => `${k}=${v}`).join('; '), ...(body ? { 'content-type': 'application/json' } : {}) },
        body: body && JSON.stringify(body),
      });
      for (const c of res.headers.getSetCookie()) { const [k, v] = c.split(';')[0].split('='); jar[k] = v; }
      const text = await res.text();
      let data = text;
      try { data = JSON.parse(text); } catch { /* a page */ }
      return { status: res.status, data, location: res.headers.get('location') };
    };
  };
  return { db, visitor, box };
}
const until = async (fn) => {
  for (let i = 0; i < 100; i++) { const v = await fn(); if (v) return v; await new Promise((r) => setTimeout(r, 20)); }
  throw new Error('timed out');
};
async function demoClient(s) {
  const go = s.visitor();
  await go('/api/demo', 'POST');
  await go('/api/businesses', 'POST', { names: ['accounts/demo/locations/cafe'] });
  const id = (await go('/api/state')).data.businesses[0].id;
  return { go, id };
}

test('demo client: choose, answer, turn on, approve, automatic reply', async (t) => {
  const s = await start(t);
  const { go, id } = await demoClient(s);
  assert.equal((await go(`/api/businesses/${id}/power`, 'POST', { on: true, agree: true })).status, 400); // no answers yet
  await go(`/api/businesses/${id}`, 'PATCH', { about: 'Dosa and coffee' });
  assert.equal((await go(`/api/businesses/${id}/power`, 'POST', { on: true })).status, 400); // no consent
  assert.equal((await go(`/api/businesses/${id}/power`, 'POST', { on: true, agree: true })).data.enabled, true);
  const waiting = await until(async () => { const { data } = await go('/api/reviews'); return data.waiting.length === 4 && data.waiting; });
  await go(`/api/reviews/${waiting[0].id}/post`, 'POST', { reply: 'My own words' });
  await go(`/api/businesses/${id}/demo-review`, 'POST', { stars: 5, comment: 'Great' });
  const sent = await until(async () => { const { data } = await go('/api/reviews'); return data.sent.length === 2 && data.sent; });
  assert.deepEqual(sent.map((x) => x.approvedBy).sort(), ['auto', 'owner']);
});
test('one client cannot touch another client', async (t) => {
  const s = await start(t);
  const a = await demoClient(s);
  const b = await demoClient(s);
  await a.go(`/api/businesses/${a.id}`, 'PATCH', { about: 'x' });
  await a.go(`/api/businesses/${a.id}/power`, 'POST', { on: true, agree: true });
  const review = (await until(async () => { const { data } = await a.go('/api/reviews'); return data.waiting[0]; })).id;
  for (const [path, method] of [[`/api/businesses/${a.id}`, 'PATCH'], [`/api/businesses/${a.id}`, 'DELETE'], [`/api/businesses/${a.id}/power`, 'POST'],
    [`/api/reviews/${review}/post`, 'POST'], [`/api/reviews/${review}/rewrite`, 'POST'], [`/api/reviews/${review}/skip`, 'POST']]) {
    assert.equal((await b.go(path, method, { reply: 'hacked' })).status, 404, path);
  }
  assert.equal((await b.go('/api/reviews')).data.waiting.length, 0);
});
test('admin needs the password; other sites cannot send actions', async (t) => {
  const s = await start(t);
  const { go } = await demoClient(s);
  assert.equal((await go('/api/admin/overview')).status, 401);
  assert.equal((await go('/api/logout', 'POST', {}, {})).status, 403);
  assert.equal((await go('/api/admin/login', 'POST', { password: 'nope' })).status, 401);
  assert.equal((await go('/api/admin/login', 'POST', { password: 'correct-horse' })).status, 200);
  assert.equal((await go('/api/admin/ai', 'PUT', { mode: 'claude', claudeModel: 'claude-sonnet-5-6' })).status, 400);
  await go('/api/admin/ai', 'PUT', { mode: 'claude', claudeModel: 'claude-sonnet-5-6', claudeKey: 'secret-key' });
  const { data } = await go('/api/admin/overview');
  assert.equal(data.ai.hasKey, true);
  assert.ok(!JSON.stringify(data).includes('secret-key'));
  assert.notEqual(s.db.setting('claudeKey'), 'secret-key');
});
test('Google sign-in, list, read and reply use the right calls', async (t) => {
  const calls = [];
  const idToken = `x.${Buffer.from(JSON.stringify({ sub: '77', email: 'o@example.com', name: 'Owner' })).toString('base64url')}.x`;
  const review = { name: 'accounts/1/locations/2/reviews/9', reviewer: { displayName: 'Ravi' }, starRating: 'FIVE', comment: 'Nice' };
  const fake = async (url, opts = {}) => {
    calls.push([opts.method || 'GET', String(url).split('?')[0], opts.body]);
    const now = new Date(Date.now() + 1000).toISOString();
    const body = url.includes('/token') ? { access_token: 'a', refresh_token: 'r', expires_in: 3600, id_token: idToken, scope: 'openid https://www.googleapis.com/auth/business.manage' }
      : url.endsWith('/reply') ? {} : url.includes('/reviews/9') ? { ...review, createTime: now }
        : url.includes('/reviews') ? { reviews: [{ ...review, createTime: now }] }
          : url.includes('/locations') ? { locations: [{ name: 'locations/2', title: 'Shop' }] } : { accounts: [{ name: 'accounts/1' }] };
    return { ok: true, status: 200, json: async () => body };
  };
  const s = await start(t, { GOOGLE_CLIENT_ID: 'id', GOOGLE_CLIENT_SECRET: 's' }, fake);
  const go = s.visitor();
  const state = new URL((await go('/auth/google')).location).searchParams.get('state');
  assert.equal((await s.visitor()(`/auth/google/callback?state=${state}&code=c`)).location, '/?signin=failed'); // someone else's link
  assert.equal((await go(`/auth/google/callback?state=${state}&code=c`)).location, '/');
  assert.equal(s.box.open(s.db.get('SELECT refresh_token AS t FROM users').t), 'r');
  const [found] = (await go('/api/google-businesses')).data;
  assert.equal(found.name, 'accounts/1/locations/2');
  await go('/api/businesses', 'POST', { names: [found.name, 'accounts/9/locations/9'] });
  const { businesses } = (await go('/api/state')).data;
  assert.equal(businesses.length, 1);
  await go(`/api/businesses/${businesses[0].id}`, 'PATCH', { about: 'x' });
  await go(`/api/businesses/${businesses[0].id}/power`, 'POST', { on: true, agree: true });
  await until(async () => (await go('/api/reviews')).data.sent.length);
  const put = calls.find((c) => c[0] === 'PUT');
  assert.equal(put[1], 'https://mybusiness.googleapis.com/v4/accounts/1/locations/2/reviews/9/reply');
  assert.deepEqual(JSON.parse(put[2]), { comment: 'Thanks 1' });
});
