-- Applicant details collected on the apply form; shown to Admin and in the Excel export.
ALTER TABLE applications ADD COLUMN phone TEXT NOT NULL DEFAULT '';
ALTER TABLE applications ADD COLUMN attendance REAL; -- class attendance, percent
ALTER TABLE applications ADD COLUMN passport_expiry TEXT NOT NULL DEFAULT ''; -- YYYY-MM-DD
ALTER TABLE applications ADD COLUMN nationality TEXT NOT NULL DEFAULT '';
