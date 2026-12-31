import test from 'node:test';
import assert from 'node:assert/strict';
import { hoursAgo, world } from './helpers.js';

const status = (w, ...ids) => ids.map((id) => w.review(id)?.status);

test('smart posts 4-5 stars and asks for 1-3 stars', async () => {
  const w = world();
  for (const n of [1, 2, 3, 4, 5]) w.add(n, n);
  await w.run();
  assert.deepEqual(status(w, 1, 2, 3, 4, 5), ['waiting', 'waiting', 'waiting', 'posted', 'posted']);
  assert.equal(w.posts.length, 2);
});
test('ask posts nothing by itself; auto posts everything', async () => {
  const ask = world({ mode: 'ask' });
  ask.add(1, 5);
  await ask.run();
  assert.deepEqual(status(ask, 1), ['waiting']);
  const auto = world({ mode: 'auto' });
  auto.add(1, 1);
  await auto.run();
  assert.deepEqual(status(auto, 1), ['posted']);
});
test('a reply that fails the check always waits, even in auto', async () => {
  const w = world({ mode: 'auto', reply: async () => ({ reply: 'bad', ok: false, problem: 'Invented a fact.' }) });
  w.add(1, 5);
  await w.run();
  assert.equal(w.review(1).status, 'waiting');
  assert.match(w.review(1).note, /Invented a fact/);
  assert.equal(w.posts.length, 0);
});
test('when the AI is down nothing is posted and it tries again later', async () => {
  const w = world({ mode: 'auto', reply: async () => { throw new Error('down'); } });
  w.add(1, 5);
  await w.run();
  assert.equal(w.review(1).status, 'new');
  assert.ok(w.review(1).next_try_at > new Date().toISOString());
  assert.equal(w.posts.length, 0);
});
test('reviews from before turning on wait; answered and very old ones are ignored', async () => {
  const w = world({ mode: 'auto' });
  w.add('old', 5, { createdAt: hoursAgo(48) });
  w.add('answered', 5, { reply: 'Thanks!' });
  w.add('ancient', 5, { createdAt: hoursAgo(24 * 40) });
  await w.run();
  assert.deepEqual(status(w, 'old', 'answered', 'ancient'), ['waiting', undefined, undefined]);
});
test('never overwrites a reply the owner wrote on Google', async () => {
  const w = world();
  w.add(1, 5);
  await w.worker.fetchBusiness(w.db.get('SELECT * FROM businesses'));
  w.live.get('r/1').reply = 'Mine';
  await w.worker.work();
  assert.equal(w.review(1).status, 'skipped');
  assert.equal(w.posts.length, 0);
});
test('a changed review is written again and waits for the owner', async () => {
  const w = world({ mode: 'auto' });
  w.add(1, 5);
  await w.run();
  Object.assign(w.live.get('r/1'), { stars: 1, comment: 'Changed my mind', updatedAt: hoursAgo(0) });
  await w.run();
  assert.equal(w.review(1).status, 'waiting');
  assert.equal(w.posts.length, 1);
});
test('a mode change while the AI is writing is respected', async () => {
  let w;
  w = world({ mode: 'auto', reply: async () => { w.db.run(`UPDATE businesses SET mode = 'ask'`); return { reply: 'Hi', ok: true, problem: '' }; } });
  w.add(1, 5);
  await w.run();
  assert.equal(w.review(1).status, 'waiting');
});
test('a reply Google rejects comes back to the owner', async () => {
  const w = world();
  w.add(1, 5);
  await w.run();
  Object.assign(w.live.get('r/1'), { replyRejected: true, rejectReason: 'OFF_TOPIC' });
  await w.run();
  assert.equal(w.review(1).status, 'waiting');
  assert.match(w.review(1).note, /off topic/);
});
test('ended plans and lost sign-ins stop all work', async () => {
  const w = world();
  w.add(1, 5);
  w.db.run('UPDATE users SET paid_until = ?', hoursAgo(1));
  await w.run();
  assert.equal(w.review(1), undefined);
  const g = world();
  g.google.fail = Object.assign(new Error('x'), { reconnect: true });
  await g.run();
  assert.equal(g.db.get('SELECT needs_reconnect AS n FROM users').n, 1);
});
test('a failed post is tried again, not lost', async () => {
  const w = world();
  w.add(1, 5);
  await w.worker.fetchBusiness(w.db.get('SELECT * FROM businesses'));
  w.google.fail = new Error('503');
  await w.worker.work();
  assert.equal(w.review(1).status, 'ready');
  w.google.fail = null;
  w.db.run(`UPDATE reviews SET next_try_at = ''`);
  await w.worker.work();
  assert.equal(w.review(1).status, 'posted');
});
test('review data is deleted after 30 days', async () => {
  const w = world();
  w.add(1, 5);
  await w.run();
  w.db.run('UPDATE reviews SET fetched_at = ?', hoursAgo(24 * 31));
  w.worker.cleanUp();
  assert.equal(w.review(1), undefined);
});
