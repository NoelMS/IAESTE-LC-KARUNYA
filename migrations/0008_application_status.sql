-- Admin review pipeline (testing-site style). New apps default to submitted; old selected ticks become selected.
ALTER TABLE applications ADD COLUMN status TEXT NOT NULL DEFAULT 'submitted'
  CHECK (status IN ('submitted', 'under_review', 'shortlisted', 'selected', 'waitlisted', 'not_selected', 'nominated', 'withdrawn'));
UPDATE applications SET status = 'selected' WHERE selected = 1;
