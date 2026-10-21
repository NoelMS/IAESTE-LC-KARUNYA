import { createHmac, timingSafeEqual } from 'node:crypto';
import { env as cf } from 'cloudflare:workers';

export const portfolios = ['outgoing', 'hr', 'admin'] as const;
export type Portfolio = (typeof portfolios)[number];
export type Role = Portfolio | 'super';

export const cookieName = 'portal';
export const maxAge = 60 * 60 * 8;

// Secrets: `wrangler secret put` in production, .env locally.
const env = (k: string) => (cf as unknown as Record<string, string | undefined>)[k];
const secret = () => env('PORTAL_SECRET') ?? '';
const sign = (v: string) => createHmac('sha256', secret()).update(v).digest('hex');
const same = (a: string, b: string) => {
  const x = Buffer.from(sign(a)), y = Buffer.from(sign(b)); // hash first so lengths match
  return timingSafeEqual(x, y);
};

// Passwords come from env: PORTAL_PW_SUPER, PORTAL_PW_OUTGOING, PORTAL_PW_HR, PORTAL_PW_ADMIN.
export function roleForPassword(pw: string): Role | null {
  if (!secret()) return null; // fail closed when unconfigured
  for (const role of ['super', ...portfolios] as Role[]) {
    const expected = env(`PORTAL_PW_${role.toUpperCase()}`);
    if (expected && same(pw, expected)) return role;
  }
  return null;
}

export const makeToken = (role: Role) => {
  const exp = Date.now() + maxAge * 1000;
  const body = `${role}.${exp}`;
  return `${body}.${sign(body)}`;
};

export function roleFromToken(token?: string): Role | null {
  if (!token || !secret()) return null;
  const [role, exp, sig] = token.split('.');
  const body = `${role}.${exp}`;
  if (!sig || !same(sig, sign(body)) || Number(exp) < Date.now()) return null;
  return role as Role;
}

export const canAccess = (role: Role | null | undefined, p: Portfolio) => role === 'super' || role === p;
