-- Manual selection ranking (1 = top). Null means unranked.
ALTER TABLE applications ADD COLUMN rank INTEGER
  CHECK (rank IS NULL OR (rank >= 1 AND rank <= 999));
