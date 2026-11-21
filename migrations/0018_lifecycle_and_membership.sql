-- Outbound offer lifecycle (keeps is_open in sync for older queries).
ALTER TABLE offers ADD COLUMN lifecycle TEXT NOT NULL DEFAULT 'released'
  CHECK (lifecycle IN ('draft', 'scheduled', 'released', 'closed'));
UPDATE offers SET lifecycle = CASE WHEN is_open = 1 THEN 'released' ELSE 'closed' END;

-- Membership drive + expressions of interest.
CREATE TABLE membership_drives (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  fee_note TEXT NOT NULL DEFAULT '',
  instructions TEXT NOT NULL DEFAULT '',
  opens_at TEXT NOT NULL DEFAULT '',
  closes_at TEXT NOT NULL DEFAULT '',
  published INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE TABLE membership_eois (
  id TEXT PRIMARY KEY,
  drive_id TEXT NOT NULL REFERENCES membership_drives(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  register_number TEXT NOT NULL DEFAULT '',
  division TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN (
    'submitted',
    'payment_verification',
    'clarification',
    'approved',
    'rejected'
  )),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  UNIQUE (drive_id, email)
);
CREATE INDEX membership_eois_drive ON membership_eois (drive_id);
CREATE INDEX membership_eois_status ON membership_eois (status);
