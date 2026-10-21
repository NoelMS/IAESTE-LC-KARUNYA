-- Stored file sizes, so uploads can stop before R2's free 10 GB is reached.
ALTER TABLE offers ADD COLUMN bytes INTEGER NOT NULL DEFAULT 0;
ALTER TABLE applications ADD COLUMN bytes INTEGER NOT NULL DEFAULT 0;
