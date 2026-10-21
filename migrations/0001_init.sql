-- Applied with `wrangler d1 migrations apply DB` (add --local for the dev database).

CREATE TABLE offers (
  id TEXT PRIMARY KEY,
  offer_number TEXT NOT NULL UNIQUE,
  country TEXT NOT NULL,
  field TEXT NOT NULL,
  company TEXT NOT NULL,
  min_weeks INTEGER NOT NULL CHECK (min_weeks > 0),
  max_weeks INTEGER NOT NULL CHECK (max_weeks >= min_weeks),
  deadline TEXT NOT NULL, -- YYYY-MM-DD, India time
  description TEXT NOT NULL DEFAULT '',
  pdf_key TEXT,
  is_open INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE TABLE applications (
  id TEXT PRIMARY KEY,
  offer_id TEXT NOT NULL REFERENCES offers(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  register_number TEXT NOT NULL,
  email TEXT NOT NULL,
  factsheet_key TEXT NOT NULL,
  pul_key TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  UNIQUE (offer_id, register_number)
);

-- Attempt counters for login and application rate limits, shared by every Cloudflare location.
CREATE TABLE hits (
  key TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  reset INTEGER NOT NULL -- epoch ms
);
