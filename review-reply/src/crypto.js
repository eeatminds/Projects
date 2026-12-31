import { createCipheriv, createDecipheriv, createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export const randomToken = () => randomBytes(32).toString('base64url');
export const sha256 = (s) => createHash('sha256').update(s).digest('base64url');

export function sameText(a, b) {
  return timingSafeEqual(Buffer.from(sha256(String(a))), Buffer.from(sha256(String(b))));
}

// Encrypts the saved Google sign-ins and the Claude key (AES-256-GCM).
export function makeBox(secret) {
  const key = scryptSync(secret, 'review-reply', 32);
  return {
    lock(text) {
      const iv = randomBytes(12);
      const c = createCipheriv('aes-256-gcm', key, iv);
      const body = Buffer.concat([c.update(text, 'utf8'), c.final()]);
      return Buffer.concat([iv, c.getAuthTag(), body]).toString('base64');
    },
    open(boxed) {
      const b = Buffer.from(boxed, 'base64');
      const d = createDecipheriv('aes-256-gcm', key, b.subarray(0, 12));
      d.setAuthTag(b.subarray(12, 28));
      return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8');
    },
  };
}
