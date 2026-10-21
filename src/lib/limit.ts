import { env } from 'cloudflare:workers';

// Counters live in D1, so a limit holds across every Cloudflare location and restart.
export function limiter(name: string, max: number, windowMs: number) {
  const id = (key: string) => `${name}:${key}`;
  return {
    async blocked(key: string) {
      const row = await env.DB.prepare('SELECT n, reset FROM hits WHERE key = ?').bind(id(key)).first<{ n: number; reset: number }>();
      return !!row && row.reset > Date.now() && row.n >= max;
    },
    async hit(key: string) {
      const now = Date.now();
      await env.DB.batch([
        env.DB.prepare(
          `INSERT INTO hits (key, n, reset) VALUES (?1, 1, ?2)
           ON CONFLICT (key) DO UPDATE SET
             n = CASE WHEN reset < ?3 THEN 1 ELSE n + 1 END,
             reset = CASE WHEN reset < ?3 THEN ?2 ELSE reset END`,
        ).bind(id(key), now + windowMs, now),
        env.DB.prepare('DELETE FROM hits WHERE reset < ?').bind(now),
      ]);
    },
    clear: async (key: string) => void (await env.DB.prepare('DELETE FROM hits WHERE key = ?').bind(id(key)).run()),
  };
}

// 5 wrong passwords per IP, then locked for 15 minutes.
export const loginLimit = limiter('login', 5, 15 * 60 * 1000);
// Generous: students on campus Wi-Fi share one IP.
export const applyLimit = limiter('apply', 30, 15 * 60 * 1000);
