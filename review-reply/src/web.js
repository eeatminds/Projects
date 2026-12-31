import express from 'express';
import { AI_MODES, CLAUDE_MODELS, LANGUAGE_KEYS } from './ai.js';
import { randomToken, sameText, sha256 } from './crypto.js';
import { isActive } from './worker.js';
import { privacyPage, termsPage } from './pages.js';

const DAY = 86_400_000;
const iso = (ms = Date.now()) => new Date(ms).toISOString();

class Oops extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}
const cookies = (req) => Object.fromEntries(
  (req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).filter((p) => p.length === 2));

function limiter(max, windowMs) {
  const hits = new Map();
  return (key) => {
    const now = Date.now();
    if (hits.size > 5000) for (const [k, v] of hits) if (v.until < now) hits.delete(k);
    const h = hits.get(key);
    if (!h || h.until < now) {
      hits.set(key, { n: 1, until: now + windowMs });
      return;
    }
    if (++h.n > max) throw new Oops('Too many tries. Please wait a few minutes.', 429);
  };
}

export function makeApp({ cfg, db, box, google, googleFor, worker, ai }) {
  const app = express();
  const secure = cfg.publicUrl.startsWith('https:');
  if (cfg.host === '127.0.0.1') app.set('trust proxy', 'loopback');
  app.disable('x-powered-by');
  app.use((req, res, next) => {
    res.set({
      'content-security-policy': "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
      'x-content-type-options': 'nosniff', 'referrer-policy': 'same-origin',
      ...(secure ? { 'strict-transport-security': 'max-age=31536000' } : {}),
    });
    next();
  });
  app.get('/health', (req, res) => res.json({ ok: true }));
  app.get('/privacy', (req, res) => res.send(privacyPage(cfg)));
  app.get('/terms', (req, res) => res.send(termsPage(cfg)));
  app.get('/admin', (req, res) => res.sendFile('admin.html', { root: 'public' }));
  app.use(express.static('public'));
  app.use(express.json({ limit: '50kb' }));

  // Other websites cannot send this header, so they cannot act for a signed-in client.
  app.use('/api', (req, res, next) => {
    res.set('cache-control', 'no-store');
    if (req.method !== 'GET' && req.get('x-app') !== '1') throw new Oops('Please reload the page.', 403);
    next();
  });

  const cookieOptions = { httpOnly: true, sameSite: 'lax', secure, path: '/' };
  const oldLogin = limiter(8, 15 * 60_000);
  const demoLimit = limiter(10, 60 * 60_000);

  function startSession(res, { userId = null, admin = 0 }) {
    const token = randomToken();
    const ms = admin ? DAY : 30 * DAY;
    db.run('INSERT INTO sessions VALUES (?,?,?,?)', sha256(token), userId, admin, iso(Date.now() + ms));
    res.cookie(admin ? 'admin' : 'session', token, { ...cookieOptions, maxAge: ms });
  }
  const session = (req, name) => {
    const token = cookies(req)[name];
    return token && db.get('SELECT * FROM sessions WHERE token = ? AND expires_at > ?', sha256(token), iso());
  };
  const currentUser = (req) => {
    const s = session(req, 'session');
    return s?.user_id ? db.get('SELECT * FROM users WHERE id = ?', s.user_id) : null;
  };
  const needUser = (req, res, next) => {
    req.user = currentUser(req);
    if (!req.user) throw new Oops('Please sign in.', 401);
    if (req.user.blocked) throw new Oops('This account is paused. Please contact support.', 403);
    next();
  };
  const needAdmin = (req, res, next) => {
    if (!session(req, 'admin')?.admin) throw new Oops('Please log in.', 401);
    next();
  };
  // Every lookup includes the user id, so one client can never reach another client's data.
  const myBusiness = (req, id = req.params.id) => {
    const b = db.get('SELECT * FROM businesses WHERE id = ? AND user_id = ?', Number(id) || 0, req.user.id);
    if (!b) throw new Oops('Business not found.', 404);
    return b;
  };
  const myReview = (req) => {
    const r = db.get(
      `SELECT r.*, b.title FROM reviews r JOIN businesses b ON b.id = r.business_id WHERE r.id = ? AND b.user_id = ?`,
      Number(req.params.id) || 0, req.user.id);
    if (!r) throw new Oops('Review not found.', 404);
    return r;
  };

  // ---- Sign in ----
  app.get('/auth/google', (req, res) => {
    if (!cfg.googleReady) throw new Oops('Google sign-in is not set up yet.', 503);
    const state = randomToken();
    const verifier = randomToken();
    res.cookie('signin', `${state}.${verifier}`, { ...cookieOptions, maxAge: 600_000 });
    res.redirect(google.signInUrl(state, verifier));
  });
  app.get('/auth/google/callback', async (req, res) => {
    const [state, verifier] = (cookies(req).signin || '').split('.');
    res.clearCookie('signin', cookieOptions);
    if (!state || !req.query.state || !sameText(state, req.query.state) || !req.query.code) return res.redirect('/?signin=failed');
    let who;
    try {
      who = await google.finishSignIn(String(req.query.code), verifier);
    } catch (e) {
      console.error('[signin]', e.message);
      return res.redirect('/?signin=failed');
    }
    if (!who.canManage || !who.refreshToken) return res.redirect('/?signin=permission');
    db.run(
      `INSERT INTO users (google_sub, email, name, refresh_token, paid_until, created_at) VALUES (?,?,?,?,?,?)
       ON CONFLICT(google_sub) DO UPDATE SET email = excluded.email, name = excluded.name,
       refresh_token = excluded.refresh_token, needs_reconnect = 0`,
      who.sub, who.email, who.name, box.lock(who.refreshToken), iso(Date.now() + cfg.trialDays * DAY), iso());
    const user = db.get('SELECT * FROM users WHERE google_sub = ?', who.sub);
    google.forget(user.id);
    startSession(res, { userId: user.id });
    res.redirect('/');
  });
  app.post('/api/demo', (req, res) => {
    if (!cfg.demoMode) throw new Oops('The demo is switched off.', 404);
    demoLimit(req.ip);
    const { lastInsertRowid } = db.run(
      'INSERT INTO users (name, email, demo, paid_until, created_at) VALUES (?,?,1,?,?)',
      'Demo', '', iso(Date.now() + 3 * DAY), iso());
    startSession(res, { userId: Number(lastInsertRowid) });
    res.json({ ok: true });
  });
  app.post('/api/logout', (req, res) => {
    for (const name of ['session', 'admin']) {
      const token = cookies(req)[name];
      if (token) db.run('DELETE FROM sessions WHERE token = ?', sha256(token));
      res.clearCookie(name, cookieOptions);
    }
    res.json({ ok: true });
  });

  // ---- Client pages ----
  const showBusiness = (b) => ({
    id: b.id, title: b.title, address: b.address, about: b.about, tone: b.tone, language: b.language,
    phone: b.phone, mode: b.mode, enabled: Boolean(b.enabled), agreed: Boolean(b.consent_at),
    checkedAt: b.checked_at, error: Boolean(b.error),
  });
  app.get('/api/state', (req, res) => {
    const u = currentUser(req);
    res.json({
      appName: cfg.appName, support: cfg.supportEmail, demoMode: cfg.demoMode, googleReady: cfg.googleReady,
      user: u && {
        name: u.name, email: u.email, demo: Boolean(u.demo), blocked: Boolean(u.blocked),
        active: isActive(u), paidUntil: u.paid_until, needsReconnect: Boolean(u.needs_reconnect),
      },
      businesses: u ? db.all('SELECT * FROM businesses WHERE user_id = ? ORDER BY id', u.id).map(showBusiness) : [],
    });
  });
  app.get('/api/google-businesses', needUser, async (req, res) => {
    try {
      res.json(await googleFor(req.user).listBusinesses(req.user));
    } catch (e) {
      console.error('[google]', e.message);
      if (e.reconnect) db.run('UPDATE users SET needs_reconnect = 1 WHERE id = ?', req.user.id);
      throw new Oops(e.reconnect ? 'Please sign in with Google again.' : 'Google did not answer. Please try again in a few minutes.', 502);
    }
  });
  app.post('/api/businesses', needUser, async (req, res) => {
    const wanted = Array.isArray(req.body?.names) ? req.body.names : [];
    // Taken from Google again, so a client can only add businesses they really manage.
    const mine = await googleFor(req.user).listBusinesses(req.user);
    for (const g of mine.filter((x) => wanted.includes(x.name))) {
      db.run(
        `INSERT INTO businesses (user_id, google_name, title, address, created_at) VALUES (?,?,?,?,?)
         ON CONFLICT(user_id, google_name) DO NOTHING`, req.user.id, g.name, g.title, g.address, iso());
    }
    res.json({ ok: true });
  });
  app.patch('/api/businesses/:id', needUser, (req, res) => {
    const b = myBusiness(req);
    const next = { ...b, ...req.body };
    const text = (v, max) => String(v ?? '').trim().slice(0, max);
    if (!['smart', 'ask', 'auto'].includes(next.mode)) throw new Oops('Choose how replies are sent.');
    if (!['friendly', 'formal'].includes(next.tone)) throw new Oops('Choose friendly or formal.');
    if (!LANGUAGE_KEYS.includes(next.language)) throw new Oops('Choose a language.');
    const phone = text(next.phone, 20);
    if (phone && !/^\+?[\d\s-]{8,20}$/.test(phone)) throw new Oops('Please check the phone number.');
    db.run('UPDATE businesses SET about = ?, tone = ?, language = ?, phone = ?, mode = ? WHERE id = ?',
      text(next.about, 600), next.tone, next.language, phone, next.mode, b.id);
    res.json(showBusiness(myBusiness(req)));
  });
  app.post('/api/businesses/:id/power', needUser, async (req, res) => {
    const b = myBusiness(req);
    if (!req.body?.on) {
      db.run('UPDATE businesses SET enabled = 0 WHERE id = ?', b.id);
    } else {
      if (!isActive(req.user)) throw new Oops('Your plan has ended. Please contact us to continue.', 402);
      if (!b.about) throw new Oops('First tell us what your business does.');
      if (!b.consent_at && req.body.agree !== true) throw new Oops('Please tick the box to allow replies in your name.');
      db.run('UPDATE businesses SET enabled = 1, consent_at = COALESCE(consent_at, ?), started_at = ? WHERE id = ?', iso(), iso(), b.id);
      await worker.fetchBusiness(myBusiness(req));
      worker.kick();
    }
    res.json(showBusiness(myBusiness(req)));
  });
  app.delete('/api/businesses/:id', needUser, (req, res) => {
    db.run('DELETE FROM businesses WHERE id = ?', myBusiness(req).id);
    res.json({ ok: true });
  });
  app.get('/api/reviews', needUser, (req, res) => {
    const list = (statuses, order, limit) => db.all(
      `SELECT r.id, r.business_id AS businessId, b.title, r.reviewer, r.stars, r.comment, r.review_at AS reviewAt, r.status,
              r.reply, r.note, r.approved_by AS approvedBy, r.posted_at AS postedAt
       FROM reviews r JOIN businesses b ON b.id = r.business_id
       WHERE b.user_id = ? AND r.status IN (${statuses}) ORDER BY ${order} LIMIT ${limit}`, req.user.id);
    res.json({
      waiting: list("'waiting'", 'r.review_at DESC', 100),
      working: list("'new','ready'", 'r.id', 100),
      sent: list("'posted'", 'r.posted_at DESC', 50),
    });
  });
  app.post('/api/reviews/:id/post', needUser, (req, res) => {
    const r = myReview(req);
    const reply = String(req.body?.reply ?? '').trim();
    if (!reply) throw new Oops('Please write a reply first.');
    if (Buffer.byteLength(reply) > 4096) throw new Oops('This reply is too long for Google.');
    const done = db.run(
      `UPDATE reviews SET reply = ?, status = 'ready', approved_by = 'owner', tries = 0, next_try_at = '' WHERE id = ? AND status = 'waiting'`,
      reply, r.id);
    if (!done.changes) throw new Oops('This review has changed. Please look again.', 409);
    worker.kick();
    res.json({ ok: true });
  });
  app.post('/api/reviews/:id/rewrite', needUser, (req, res) => {
    const r = myReview(req);
    if (!db.get('SELECT enabled FROM businesses WHERE id = ?', r.business_id).enabled) {
      throw new Oops('Turn auto reply on first, then we can write again.');
    }
    db.run(`UPDATE reviews SET status = 'new', must_ask = 1, note = '', tries = 0, next_try_at = '' WHERE id = ? AND status = 'waiting'`, r.id);
    worker.kick();
    res.json({ ok: true });
  });
  app.post('/api/reviews/:id/skip', needUser, (req, res) => {
    db.run(`UPDATE reviews SET status = 'skipped', note = '' WHERE id = ? AND status = 'waiting'`, myReview(req).id);
    res.json({ ok: true });
  });
  // Demo only: play the customer and leave a review.
  app.post('/api/businesses/:id/demo-review', needUser, (req, res) => {
    if (!req.user.demo) throw new Oops('Only in the demo.', 404);
    const b = myBusiness(req);
    if (!b.enabled) throw new Oops('Turn auto reply on first.');
    const stars = Number(req.body?.stars);
    if (![1, 2, 3, 4, 5].includes(stars)) throw new Oops('Choose the stars.');
    const { n } = db.get(
      'SELECT COUNT(*) AS n FROM reviews r JOIN businesses b ON b.id = r.business_id WHERE b.user_id = ?', req.user.id);
    if (n >= 40) throw new Oops('The demo is full. Please start a new one.');
    db.run(
      `INSERT INTO reviews (business_id, google_name, reviewer, stars, comment, review_at, updated_at, fetched_at) VALUES (?,?,?,?,?,?,?,?)`,
      b.id, `${b.google_name}/reviews/${randomToken()}`, String(req.body.name || 'Test Customer').slice(0, 60),
      stars, String(req.body.comment || '').slice(0, 1500), iso(), iso(), iso());
    worker.kick();
    res.json({ ok: true });
  });
  app.delete('/api/account', needUser, async (req, res) => {
    await googleFor(req.user).revoke(req.user).catch((e) => console.error('[google] revoke:', e.message));
    db.run('DELETE FROM users WHERE id = ?', req.user.id);
    res.clearCookie('session', cookieOptions);
    res.json({ ok: true });
  });

  // ---- Your own admin page ----
  app.post('/api/admin/login', (req, res) => {
    oldLogin(req.ip);
    if (!sameText(req.body?.password ?? '', cfg.adminPassword)) throw new Oops('Wrong password.', 401);
    startSession(res, { admin: 1 });
    res.json({ ok: true });
  });
  app.get('/api/admin/overview', needAdmin, async (req, res) => {
    res.json({
      appName: cfg.appName,
      ai: {
        mode: db.setting('aiMode', 'free'), claudeModel: db.setting('claudeModel', CLAUDE_MODELS[0]), claudeModels: CLAUDE_MODELS,
        hasKey: Boolean(db.setting('claudeKey')), freeModel: cfg.ollamaModel, freeStatus: await ai.freeStatus(),
      },
      googleReady: cfg.googleReady, emailReady: Boolean(cfg.smtpUrl),
      clients: db.all(
        `SELECT u.id, u.name, u.email, u.blocked, u.paid_until AS paidUntil, u.needs_reconnect AS needsReconnect, u.created_at AS createdAt,
           (SELECT COUNT(*) FROM businesses b WHERE b.user_id = u.id) AS businesses,
           (SELECT COUNT(*) FROM businesses b WHERE b.user_id = u.id AND b.enabled = 1) AS turnedOn,
           (SELECT COUNT(*) FROM reviews r JOIN businesses b ON b.id = r.business_id WHERE b.user_id = u.id AND r.status = 'posted') AS sent,
           (SELECT COUNT(*) FROM reviews r JOIN businesses b ON b.id = r.business_id WHERE b.user_id = u.id AND r.status = 'waiting') AS waiting,
           (SELECT b.error FROM businesses b WHERE b.user_id = u.id AND b.error IS NOT NULL LIMIT 1) AS error
         FROM users u WHERE u.demo = 0 ORDER BY u.id DESC`),
    });
  });
  app.patch('/api/admin/clients/:id', needAdmin, (req, res) => {
    const u = db.get('SELECT * FROM users WHERE id = ? AND demo = 0', Number(req.params.id) || 0);
    if (!u) throw new Oops('Client not found.', 404);
    if (req.body?.blocked !== undefined) db.run('UPDATE users SET blocked = ? WHERE id = ?', req.body.blocked ? 1 : 0, u.id);
    if (req.body?.paidUntil !== undefined) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(req.body.paidUntil) || Number.isNaN(Date.parse(req.body.paidUntil))) throw new Oops('Choose a date.');
      db.run('UPDATE users SET paid_until = ? WHERE id = ?', `${req.body.paidUntil}T23:59:59.000Z`, u.id);
    }
    worker.kick();
    res.json({ ok: true });
  });
  app.put('/api/admin/ai', needAdmin, (req, res) => {
    const { mode, claudeModel, claudeKey, removeKey } = req.body || {};
    if (!Object.hasOwn(AI_MODES, mode)) throw new Oops('Choose which AI to use.');
    if (!CLAUDE_MODELS.includes(claudeModel)) throw new Oops('Choose a Claude model.');
    const key = String(claudeKey || '').trim();
    const hasKey = key || (!removeKey && db.setting('claudeKey'));
    if (mode !== 'free' && !hasKey) throw new Oops('Paste a Claude key first.');
    if (key) db.setSetting('claudeKey', box.lock(key));
    else if (removeKey) db.setSetting('claudeKey', '');
    db.setSetting('aiMode', mode);
    db.setSetting('claudeModel', claudeModel);
    res.json({ ok: true });
  });
  app.post('/api/admin/test', needAdmin, async (req, res) => {
    const started = Date.now();
    const b = { title: 'Sunrise Cafe', address: 'MG Road, Bengaluru', about: 'South Indian breakfast and filter coffee', phone: '9876543210', tone: 'friendly', language: 'same' };
    const r = { reviewer: 'Test', stars: Number(req.body?.stars) || 5, comment: String(req.body?.comment || '').slice(0, 1500) };
    try {
      const out = await ai.makeReply(b, r, []);
      res.json({ ...out, seconds: Math.round((Date.now() - started) / 1000) });
    } catch (e) {
      throw new Oops(`The AI did not answer: ${e.message}`, 502);
    }
  });

  app.use('/api', () => { throw new Oops('Not found.', 404); });
  app.use((err, req, res, next) => {
    const known = err instanceof Oops;
    if (!known) console.error('[web]', err);
    const status = known ? err.status : err.status || 500;
    const message = known ? err.message : 'Something went wrong. Please try again.';
    if (req.path.startsWith('/api')) res.status(status).json({ error: message });
    else res.status(status).type('text').send(message);
  });
  return app;
}
