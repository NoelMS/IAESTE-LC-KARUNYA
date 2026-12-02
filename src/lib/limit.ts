import { getDb } from './platform';

// Counters live in the DB, so a limit holds across edge locations, containers, and restarts.
export function limiter(name: string, max: number, windowMs: number) {
  const id = (key: string) => `${name}:${key}`;
  return {
    async blocked(key: string) {
      const row = await getDb().prepare('SELECT n, reset FROM hits WHERE key = ?').bind(id(key)).first<{ n: number; reset: number }>();
      return !!row && row.reset > Date.now() && row.n >= max;
    },
    async hit(key: string) {
      const now = Date.now();
      await getDb().batch([
        getDb().prepare(
          `INSERT INTO hits (key, n, reset) VALUES (?1, 1, ?2)
           ON CONFLICT (key) DO UPDATE SET
             n = CASE WHEN reset < ?3 THEN 1 ELSE n + 1 END,
             reset = CASE WHEN reset < ?3 THEN ?2 ELSE reset END`,
        ).bind(id(key), now + windowMs, now),
        getDb().prepare('DELETE FROM hits WHERE reset < ?').bind(now),
      ]);
    },
    clear: async (key: string) => void (await getDb().prepare('DELETE FROM hits WHERE key = ?').bind(id(key)).run()),
  };
}

// Generous: students on campus Wi-Fi share one IP.
export const applyLimit = limiter('apply', 30, 15 * 60 * 1000);
