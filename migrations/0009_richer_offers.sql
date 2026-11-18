-- Offer catalogue metadata from the testing portal (source, mode, divisions, release window).
ALTER TABLE offers ADD COLUMN source TEXT NOT NULL DEFAULT 'global'
  CHECK (source IN ('exchange', 'global', 'reserved'));
ALTER TABLE offers ADD COLUMN mode TEXT NOT NULL DEFAULT 'regular'
  CHECK (mode IN ('regular', 'fcfs', 'cobe', 'remote'));
-- Newline-separated Karunya division names; blank = visible to every member.
ALTER TABLE offers ADD COLUMN divisions TEXT NOT NULL DEFAULT '';
-- Optional India-time release window as datetime-local strings (YYYY-MM-DDTHH:MM); blank = no extra window.
ALTER TABLE offers ADD COLUMN release_opens_at TEXT NOT NULL DEFAULT '';
ALTER TABLE offers ADD COLUMN release_closes_at TEXT NOT NULL DEFAULT '';

-- Student division for matching released offers.
ALTER TABLE members ADD COLUMN division TEXT NOT NULL DEFAULT '';
