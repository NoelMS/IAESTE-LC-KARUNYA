-- Extra LC roles (SQLite cannot ALTER CHECK — rebuild members).
CREATE TABLE members_new (
  email TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  register_number TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN (
    'member', 'admin', 'outgoing', 'hr', 'cma', 'incoming', 'faculty',
    'president', 'pr', 'finance', 'super'
  )),
  division TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
INSERT INTO members_new (email, name, register_number, role, division, created_at)
  SELECT email, name, register_number, role, division, created_at FROM members;
DROP TABLE members;
ALTER TABLE members_new RENAME TO members;

-- Faculty offer campaigns (window + instructions; offers may link).
CREATE TABLE faculty_campaigns (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  academic_year TEXT NOT NULL DEFAULT '',
  opens_at TEXT NOT NULL DEFAULT '',
  closes_at TEXT NOT NULL DEFAULT '',
  introduction TEXT NOT NULL DEFAULT '',
  published INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
ALTER TABLE faculty_offers ADD COLUMN campaign_id TEXT REFERENCES faculty_campaigns(id);
CREATE INDEX faculty_offers_campaign ON faculty_offers (campaign_id);

-- Audit trail (append-only).
CREATE TABLE audit_log (
  id TEXT PRIMARY KEY,
  at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  actor_email TEXT NOT NULL DEFAULT '',
  actor_name TEXT NOT NULL DEFAULT '',
  action TEXT NOT NULL,
  entity TEXT NOT NULL DEFAULT '',
  detail TEXT NOT NULL DEFAULT '',
  ip TEXT NOT NULL DEFAULT ''
);
CREATE INDEX audit_log_at ON audit_log (at DESC);

-- In-portal notifications.
CREATE TABLE notifications (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  href TEXT NOT NULL DEFAULT '',
  read INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
CREATE INDEX notifications_email ON notifications (email, read, created_at DESC);

-- Email outbox (queue only — Workers free plan has no SMTP; mark sent manually / later provider).
CREATE TABLE email_outbox (
  id TEXT PRIMARY KEY,
  recipient TEXT NOT NULL,
  subject TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'sent', 'failed')),
  attempts INTEGER NOT NULL DEFAULT 0,
  queued_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  sent_at TEXT NOT NULL DEFAULT '',
  error TEXT NOT NULL DEFAULT ''
);
CREATE INDEX email_outbox_status ON email_outbox (status, queued_at DESC);

-- PR media posts (lean showcase; not full upload factory).
CREATE TABLE media_posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  platform TEXT NOT NULL DEFAULT 'other' CHECK (platform IN ('youtube', 'facebook', 'instagram', 'other')),
  url TEXT NOT NULL DEFAULT '',
  caption TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_by TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

-- Finance stipend records (records only — does not transfer money).
CREATE TABLE stipend_records (
  id TEXT PRIMARY KEY,
  candidate_id TEXT NOT NULL REFERENCES inbound_candidates(id) ON DELETE CASCADE,
  period TEXT NOT NULL DEFAULT '',
  amount REAL NOT NULL DEFAULT 0,
  note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'paid', 'void')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
CREATE INDEX stipend_records_candidate ON stipend_records (candidate_id);
