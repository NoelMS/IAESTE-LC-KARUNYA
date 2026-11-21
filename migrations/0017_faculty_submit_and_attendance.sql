-- Faculty self-submit role (SQLite cannot ALTER CHECK — rebuild members).
CREATE TABLE members_new (
  email TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  register_number TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin', 'outgoing', 'hr', 'cma', 'incoming', 'faculty', 'super')),
  division TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
INSERT INTO members_new (email, name, register_number, role, division, created_at)
  SELECT email, name, register_number, role, division, created_at FROM members;
DROP TABLE members;
ALTER TABLE members_new RENAME TO members;

-- Who submitted the faculty offer (blank = committee-entered).
ALTER TABLE faculty_offers ADD COLUMN submitted_by TEXT NOT NULL DEFAULT '';

-- Assessment on enrolments + per-session attendance.
ALTER TABLE incoming_enrolments ADD COLUMN marks TEXT NOT NULL DEFAULT '';
ALTER TABLE incoming_enrolments ADD COLUMN assessment_note TEXT NOT NULL DEFAULT '';

CREATE TABLE incoming_attendance (
  id TEXT PRIMARY KEY,
  enrolment_id TEXT NOT NULL REFERENCES incoming_enrolments(id) ON DELETE CASCADE,
  session_date TEXT NOT NULL,
  present INTEGER NOT NULL DEFAULT 1 CHECK (present IN (0, 1)),
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  UNIQUE (enrolment_id, session_date)
);
CREATE INDEX incoming_attendance_enrolment ON incoming_attendance (enrolment_id);
