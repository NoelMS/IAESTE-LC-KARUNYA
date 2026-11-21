-- Outbound internship stages after pre-departure clearance.
ALTER TABLE applications ADD COLUMN internship_stage TEXT NOT NULL DEFAULT ''
  CHECK (internship_stage IN (
    '',
    'arrival_pending',
    'in_progress',
    'under_review',
    'completed'
  ));
UPDATE applications
SET internship_stage = 'arrival_pending'
WHERE travel_stage = 'cleared' AND internship_stage = '';

-- Add CMA role (SQLite cannot ALTER CHECK — rebuild members).
CREATE TABLE members_new (
  email TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  register_number TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin', 'outgoing', 'hr', 'cma', 'super')),
  division TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
INSERT INTO members_new (email, name, register_number, role, division, created_at)
  SELECT email, name, register_number, role, division, created_at FROM members;
DROP TABLE members;
ALTER TABLE members_new RENAME TO members;

-- CMA visa guidance library (publishable country notes + optional PDF).
CREATE TABLE visa_guides (
  id TEXT PRIMARY KEY,
  country TEXT NOT NULL COLLATE NOCASE,
  title TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  pdf_key TEXT,
  bytes INTEGER NOT NULL DEFAULT 0,
  published INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  UNIQUE (country)
);
