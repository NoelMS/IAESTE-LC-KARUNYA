-- SOP alignment: IR HR preference → portfolio assignment; Finance PFA/covenant register.

CREATE TABLE IF NOT EXISTS preference_forms (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  register_number TEXT NOT NULL DEFAULT '',
  preferences TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  assigned_portfolio TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'submitted',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE TABLE IF NOT EXISTS placement_fees (
  id TEXT PRIMARY KEY,
  student_name TEXT NOT NULL,
  email TEXT NOT NULL COLLATE NOCASE,
  offer_number TEXT NOT NULL DEFAULT '',
  doc_type TEXT NOT NULL DEFAULT 'pfa',
  internship_mode TEXT NOT NULL DEFAULT 'on-site',
  status TEXT NOT NULL DEFAULT 'requested',
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
