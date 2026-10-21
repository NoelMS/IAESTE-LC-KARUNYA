-- Proof of work links (GitHub, certificate folders), one URL per line, and the last-semester marksheet.
ALTER TABLE applications ADD COLUMN links TEXT NOT NULL DEFAULT '';
ALTER TABLE applications ADD COLUMN marksheet_key TEXT;
