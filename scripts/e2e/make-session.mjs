import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function loadSecret(root) {
  const env = readFileSync(resolve(root, '.env'), 'utf8');
  const m = env.match(/^PORTAL_SECRET=(.*)$/m);
  if (!m) throw new Error('PORTAL_SECRET missing in .env');
  return m[1].trim();
}

export function makeSession(email, secret, ageSec = 8 * 3600) {
  const b64 = (s) => Buffer.from(String(s)).toString('base64url');
  const body = [b64(email.toLowerCase()), b64(String(Date.now() + ageSec * 1000))].join('.');
  const sig = createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${sig}`;
}

export function portalCookie(baseUrl, email, root = process.cwd()) {
  const secret = loadSecret(root);
  const u = new URL(baseUrl);
  return {
    name: 'portal',
    value: makeSession(email, secret),
    domain: u.hostname,
    path: '/',
    httpOnly: true,
    sameSite: 'Lax',
  };
}
