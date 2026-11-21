-- Portal role rename: inbound → incoming (SQLite cannot ALTER CHECK — rebuild members).
CREATE TABLE members_new (
  email TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  register_number TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin', 'outgoing', 'hr', 'cma', 'incoming', 'super')),
  division TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
INSERT INTO members_new (email, name, register_number, role, division, created_at)
  SELECT email, name, register_number,
         CASE WHEN role = 'inbound' THEN 'incoming' ELSE role END,
         division, created_at
  FROM members;
DROP TABLE members;
ALTER TABLE members_new RENAME TO members;

-- Incoming academics: activities + enrolments against inbound_candidates (table name kept).
CREATE TABLE incoming_activities (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('lab', 'project')),
  instructor TEXT NOT NULL DEFAULT '',
  start_date TEXT NOT NULL DEFAULT '',
  end_date TEXT NOT NULL DEFAULT '',
  venue TEXT NOT NULL DEFAULT '',
  schedule_note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  UNIQUE (code)
);
CREATE INDEX incoming_activities_status ON incoming_activities (status);

CREATE TABLE incoming_enrolments (
  id TEXT PRIMARY KEY,
  activity_id TEXT NOT NULL REFERENCES incoming_activities(id) ON DELETE CASCADE,
  candidate_id TEXT NOT NULL REFERENCES inbound_candidates(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'enrolled' CHECK (status IN ('enrolled', 'completed', 'withdrawn')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  UNIQUE (activity_id, candidate_id)
);
CREATE INDEX incoming_enrolments_activity ON incoming_enrolments (activity_id);
CREATE INDEX incoming_enrolments_candidate ON incoming_enrolments (candidate_id);
