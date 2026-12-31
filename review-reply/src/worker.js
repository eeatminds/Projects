// Background work: fetch new reviews, let the AI write, post what is approved.
const DAY = 86_400_000;
const KEEP_DAYS = 30; // Google allows review data to be stored for at most 30 days

const iso = (ms = Date.now()) => new Date(ms).toISOString();

export function canAutoPost(mode, stars) {
  if (mode === 'auto') return true;
  return mode === 'smart' && stars >= 4;
}
export const isActive = (user) => !user.blocked && user.paid_until > iso();

export function makeWorker({ db, ai, googleFor, mailer, log = console }) {
  const userOf = (b) => db.get('SELECT * FROM users WHERE id = ?', b.user_id);

  function noteGoogleError(user, b, e) {
    log.error(`[google] business ${b.id}: ${e.message}`);
    if (e.reconnect) db.run('UPDATE users SET needs_reconnect = 1 WHERE id = ?', user.id);
    db.run('UPDATE businesses SET error = ? WHERE id = ?', e.message.slice(0, 300), b.id);
  }

  function saveReview(b, r) {
    const old = db.get('SELECT * FROM reviews WHERE business_id = ? AND google_name = ?', b.id, r.name);
    if (!old) {
      if (r.reply || r.createdAt < iso(Date.now() - KEEP_DAYS * DAY)) return;
      // Reviews from before the owner turned it on always wait for the owner.
      const before = r.createdAt < b.started_at ? 1 : 0;
      db.run(
        `INSERT INTO reviews (business_id, google_name, reviewer, stars, comment, review_at, updated_at, fetched_at, must_ask, note)
         VALUES (?,?,?,?,?,?,?,?,?,?)`,
        b.id, r.name, r.reviewer, r.stars, r.comment, r.createdAt, r.updatedAt, iso(), before,
        before ? 'This review came before you turned auto reply on.' : '');
      return;
    }
    if (old.status === 'posted' && r.replyRejected && r.reply === old.reply) {
      db.run(`UPDATE reviews SET status = 'waiting', must_ask = 1, approved_by = NULL, note = ? WHERE id = ?`,
        `Google did not accept this reply (${r.rejectReason.toLowerCase().replaceAll('_', ' ') || 'no reason given'}). Please change it.`, old.id);
    } else if (r.stars !== old.stars || r.comment !== old.comment) {
      db.run(
        `UPDATE reviews SET stars = ?, comment = ?, updated_at = ?, status = 'new', must_ask = 1, approved_by = NULL,
         tries = 0, next_try_at = '', note = 'The customer changed this review.' WHERE id = ?`,
        r.stars, r.comment, r.updatedAt, old.id);
    } else if (r.reply && !r.replyRejected && ['new', 'waiting'].includes(old.status) && r.reply !== old.reply && !old.posted_at) {
      db.run(`UPDATE reviews SET status = 'skipped', note = 'Already answered on Google.' WHERE id = ?`, old.id);
    }
  }

  async function fetchBusiness(b) {
    const user = userOf(b);
    if (!isActive(user) || user.needs_reconnect) return;
    try {
      const since = iso(Date.now() - KEEP_DAYS * DAY);
      const list = await googleFor(user).listReviews(user, b.google_name, since);
      if (!db.get('SELECT 1 FROM businesses WHERE id = ?', b.id)) return; // removed meanwhile
      for (const r of list) saveReview(b, r);
      db.run('UPDATE businesses SET checked_at = ?, error = NULL WHERE id = ?', iso(), b.id);
    } catch (e) {
      noteGoogleError(user, b, e);
    }
  }

  const retryLater = (review, message) => {
    const minutes = Math.min(60, 2 ** review.tries);
    db.run('UPDATE reviews SET tries = tries + 1, next_try_at = ?, note = ? WHERE id = ? AND status = ?',
      iso(Date.now() + minutes * 60_000), message, review.id, review.status);
  };

  async function writeOne(review) {
    const b = db.get('SELECT * FROM businesses WHERE id = ?', review.business_id);
    const recent = db.all(
      `SELECT reply FROM reviews WHERE business_id = ? AND id != ? AND reply != '' ORDER BY id DESC LIMIT 50`, b.id, review.id,
    ).map((x) => x.reply);
    // A rewrite must not repeat the reply that the owner turned down.
    if (review.reply) recent.unshift(review.reply);
    let out;
    try {
      out = await ai.makeReply(b, review, recent);
    } catch (e) {
      log.error(`[ai] review ${review.id}: ${e.message}`);
      retryLater(review, 'The AI is busy. We will try again soon.');
      return;
    }
    // Read the settings again: the owner may have changed them while the AI was writing.
    const now = db.get('SELECT * FROM businesses WHERE id = ?', review.business_id);
    if (!now) return;
    const auto = out.ok && !review.must_ask && now.enabled && canAutoPost(now.mode, review.stars);
    let note = review.must_ask ? review.note : '';
    if (!out.ok) note = `Please check this one: ${out.problem}`;
    const done = db.run(
      `UPDATE reviews SET reply = ?, note = ?, status = ?, approved_by = ?, tries = 0, next_try_at = ''
       WHERE id = ? AND status = 'new' AND updated_at = ?`,
      out.reply, note, auto ? 'ready' : 'waiting', auto ? 'auto' : null, review.id, review.updated_at);
    if (!auto && done.changes) await mailer?.waiting(userOf(now)).catch((e) => log.error(`[mail] ${e.message}`));
  }

  async function postOne(review) {
    const b = db.get('SELECT * FROM businesses WHERE id = ?', review.business_id);
    const user = userOf(b);
    const google = googleFor(user);
    try {
      // Look first: never overwrite a reply the owner wrote on Google in the meantime.
      const live = await google.getReview(user, review.google_name);
      const skip = !live ? 'The customer removed this review.'
        : live.reply && live.reply !== review.reply && !review.posted_at ? 'Already answered on Google.' : '';
      if (skip) {
        db.run(`UPDATE reviews SET status = 'skipped', note = ? WHERE id = ?`, skip, review.id);
        return;
      }
      if (live.stars !== undefined && (live.stars !== review.stars || live.comment !== review.comment)) {
        saveReview(b, live); // changed since we wrote: write again and ask the owner
        return;
      }
      await google.postReply(user, review.google_name, review.reply);
      db.run(`UPDATE reviews SET status = 'posted', posted_at = ?, note = '', tries = 0 WHERE id = ?`, iso(), review.id);
    } catch (e) {
      noteGoogleError(user, b, e);
      retryLater(review, 'Google did not take the reply yet. We will try again soon.');
    }
  }

  const NEXT = (status, extra) => `
    SELECT r.* FROM reviews r JOIN businesses b ON b.id = r.business_id JOIN users u ON u.id = b.user_id
    WHERE r.status = '${status}' AND r.next_try_at <= ? AND u.blocked = 0 AND u.paid_until > ? AND u.needs_reconnect = 0 ${extra}
    ORDER BY u.demo, r.tries, r.id LIMIT 1`;

  let posting = false;
  let writing = false;
  async function drain(status, extra, job) {
    for (;;) {
      const r = db.get(NEXT(status, extra), iso(), iso());
      if (!r) return;
      await job(r);
    }
  }
  async function post() {
    if (posting) return;
    posting = true;
    try {
      await drain('ready', `AND (b.enabled = 1 OR r.approved_by = 'owner')`, postOne);
    } finally {
      posting = false;
    }
  }
  // One review at a time: a free model on a normal server cannot do more.
  async function write() {
    if (writing) return;
    writing = true;
    try {
      await drain('new', 'AND b.enabled = 1', async (r) => {
        await writeOne(r);
        await post();
      });
    } finally {
      writing = false;
    }
  }

  function cleanUp() {
    db.run('DELETE FROM reviews WHERE fetched_at < ?', iso(Date.now() - KEEP_DAYS * DAY));
    db.run('DELETE FROM sessions WHERE expires_at < ?', iso());
    db.run('DELETE FROM users WHERE demo = 1 AND created_at < ?', iso(Date.now() - 2 * DAY));
    db.run(`DELETE FROM demo_replies WHERE google_name NOT IN (SELECT google_name FROM reviews)`);
  }

  async function work() {
    await post();
    await write();
  }
  const safely = (fn) => fn().catch((e) => log.error('[worker]', e));

  return {
    fetchBusiness, work, cleanUp,
    kick: () => { safely(post); safely(write); },
    async fetchAll() {
      for (const b of db.all('SELECT * FROM businesses WHERE enabled = 1')) await fetchBusiness(b);
    },
    start(pollMinutes) {
      const poll = async () => {
        cleanUp();
        await this.fetchAll();
        this.kick();
      };
      safely(poll);
      setInterval(() => safely(poll), pollMinutes * 60_000);
      setInterval(() => this.kick(), 20_000);
    },
  };
}
