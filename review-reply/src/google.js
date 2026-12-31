// Google sign-in and Google Business Profile: list businesses, read reviews, post replies.
import { sha256 } from './crypto.js';

const STARS = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
const MANAGE = 'https://www.googleapis.com/auth/business.manage';
const REVIEWS = 'https://mybusiness.googleapis.com/v4/';

export class GoogleError extends Error {
  constructor(message, { status = 0, reconnect = false } = {}) {
    super(message);
    this.status = status;
    this.reconnect = reconnect;
  }
}

const toReview = (r) => ({
  name: r.name,
  reviewer: r.reviewer?.isAnonymous ? '' : r.reviewer?.displayName || '',
  stars: STARS[r.starRating] || 0,
  comment: r.comment || '',
  createdAt: new Date(r.createTime).toISOString(),
  updatedAt: new Date(r.updateTime || r.createTime).toISOString(),
  reply: r.reviewReply?.comment || '',
  replyRejected: r.reviewReply?.reviewReplyState === 'REJECTED',
  rejectReason: r.reviewReply?.policyViolation || '',
});

export function makeGoogle(cfg, db, box, fetchFn = fetch) {
  const access = new Map(); // user id -> { token, until }
  const redirectUri = `${cfg.publicUrl}/auth/google/callback`;

  async function tokenCall(params) {
    const res = await fetchFn('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: cfg.googleClientId, client_secret: cfg.googleClientSecret, ...params,
      }),
      signal: AbortSignal.timeout(20_000),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new GoogleError(`Google sign-in failed (${data.error || res.status})`, {
        status: res.status, reconnect: data.error === 'invalid_grant',
      });
    }
    return data;
  }

  async function accessToken(user) {
    const hit = access.get(user.id);
    if (hit && hit.until > Date.now()) return hit.token;
    if (!user.refresh_token) throw new GoogleError('Please sign in with Google again', { reconnect: true });
    const t = await tokenCall({ grant_type: 'refresh_token', refresh_token: box.open(user.refresh_token) });
    access.set(user.id, { token: t.access_token, until: Date.now() + (t.expires_in - 120) * 1000 });
    return t.access_token;
  }

  async function call(user, url, { method = 'GET', body } = {}) {
    const res = await fetchFn(url, {
      method,
      headers: {
        authorization: `Bearer ${await accessToken(user)}`,
        ...(body ? { 'content-type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(30_000),
    });
    if (res.status === 401) access.delete(user.id);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new GoogleError(data.error?.message || `Google answered ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async function pages(user, url, key, max = 50) {
    const out = [];
    let token = '';
    for (let i = 0; i < max; i++) {
      const u = new URL(url);
      if (token) u.searchParams.set('pageToken', token);
      const data = await call(user, u.href);
      out.push(...(data[key] || []));
      token = data.nextPageToken;
      if (!token) break;
    }
    return out;
  }

  return {
    signInUrl(state, verifier) {
      const u = new URL('https://accounts.google.com/o/oauth2/v2/auth');
      u.search = new URLSearchParams({
        client_id: cfg.googleClientId, redirect_uri: redirectUri, response_type: 'code',
        scope: `openid email profile ${MANAGE}`, access_type: 'offline', prompt: 'consent',
        state, code_challenge: sha256(verifier), code_challenge_method: 'S256',
      });
      return u.href;
    },
    async finishSignIn(code, verifier) {
      const t = await tokenCall({
        grant_type: 'authorization_code', code, code_verifier: verifier, redirect_uri: redirectUri,
      });
      // This token came straight from Google over https, so its signature needs no second check.
      const id = JSON.parse(Buffer.from(t.id_token.split('.')[1], 'base64url').toString());
      return {
        sub: id.sub, email: id.email || '', name: id.name || id.email || '',
        refreshToken: t.refresh_token, canManage: (t.scope || '').split(' ').includes(MANAGE),
      };
    },
    forget: (userId) => access.delete(userId),
    async revoke(user) {
      access.delete(user.id);
      if (!user.refresh_token) return;
      await fetchFn('https://oauth2.googleapis.com/revoke', {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ token: box.open(user.refresh_token) }),
        signal: AbortSignal.timeout(20_000),
      });
    },
    async listBusinesses(user) {
      const accounts = await pages(
        user, 'https://mybusinessaccountmanagement.googleapis.com/v1/accounts?pageSize=20', 'accounts');
      const found = new Map();
      for (const a of accounts) {
        const locations = await pages(
          user,
          `https://mybusinessbusinessinformation.googleapis.com/v1/${a.name}/locations?pageSize=100&readMask=name,title,storefrontAddress`,
          'locations');
        for (const l of locations) {
          if (found.has(l.name)) continue; // the same shop can sit in two groups
          const s = l.storefrontAddress;
          found.set(l.name, {
            name: `${a.name}/${l.name}`, title: l.title || 'My business',
            address: s ? [...(s.addressLines || []), s.locality].filter(Boolean).join(', ') : '',
          });
        }
      }
      return [...found.values()];
    },
    // Newest first, back to `since`.
    async listReviews(user, businessName, since) {
      const out = [];
      let token = '';
      do {
        const u = new URL(`${REVIEWS}${businessName}/reviews`);
        u.searchParams.set('pageSize', '50');
        u.searchParams.set('orderBy', 'updateTime desc');
        if (token) u.searchParams.set('pageToken', token);
        const data = await call(user, u.href);
        const batch = (data.reviews || []).map(toReview);
        out.push(...batch.filter((r) => r.updatedAt >= since));
        token = batch.length && batch.at(-1).updatedAt >= since ? data.nextPageToken : '';
      } while (token);
      return out;
    },
    async getReview(user, name) {
      try {
        return toReview(await call(user, REVIEWS + name));
      } catch (e) {
        if (e.status === 404) return null;
        throw e;
      }
    },
    postReply: (user, name, comment) =>
      call(user, `${REVIEWS}${name}/reply`, { method: 'PUT', body: { comment } }),
  };
}
