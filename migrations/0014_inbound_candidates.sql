-- Inbound portfolio role (SQLite cannot ALTER CHECK — rebuild members).
CREATE TABLE members_new (
  email TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  register_number TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin', 'outgoing', 'hr', 'cma', 'inbound', 'super')),
  division TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
INSERT INTO members_new (email, name, register_number, role, division, created_at)
  SELECT email, name, register_number, role, division, created_at FROM members;
DROP TABLE members;
ALTER TABLE members_new RENAME TO members;

-- International candidates coming to Karunya (register only — no faculty-offer FK / uploads yet).
CREATE TABLE inbound_candidates (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  nationality TEXT NOT NULL DEFAULT '',
  home_university TEXT NOT NULL DEFAULT '',
  discipline TEXT NOT NULL DEFAULT '',
  internship_title TEXT NOT NULL DEFAULT '',
  proposed_start TEXT NOT NULL DEFAULT '',
  proposed_end TEXT NOT NULL DEFAULT '',
  supervisor TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  stage TEXT NOT NULL DEFAULT 'registered' CHECK (stage IN (
    'registered',
    'under_review',
    'accepted',
    'arrived',
    'active',
    'completed',
    'withdrawn',
    'not_accepted'
  )),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
CREATE INDEX inbound_candidates_stage ON inbound_candidates (stage);
CREATE INDEX inbound_candidates_email ON inbound_candidates (email);
