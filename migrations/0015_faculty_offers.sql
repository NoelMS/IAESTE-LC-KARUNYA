-- Internal faculty exchange offers (not the student outbound catalogue).
CREATE TABLE faculty_offers (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  supervisor TEXT NOT NULL DEFAULT '',
  division TEXT NOT NULL DEFAULT '',
  research TEXT NOT NULL DEFAULT '',
  slots INTEGER NOT NULL DEFAULT 1 CHECK (slots >= 1 AND slots <= 20),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN (
    'draft',
    'under_review',
    'revision_required',
    'ready_for_agc',
    'rejected'
  )),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
CREATE INDEX faculty_offers_status ON faculty_offers (status);

-- Link inbound candidates to a Ready-for-AGC faculty offer (optional).
ALTER TABLE inbound_candidates ADD COLUMN faculty_offer_id TEXT REFERENCES faculty_offers(id);
CREATE INDEX inbound_candidates_offer ON inbound_candidates (faculty_offer_id);
