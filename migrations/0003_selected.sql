-- Admin marks the student(s) chosen for an offer; included in the Excel export.
ALTER TABLE applications ADD COLUMN selected INTEGER NOT NULL DEFAULT 0;
