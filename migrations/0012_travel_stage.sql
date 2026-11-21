-- Pre-departure clearance after host acceptance. Blank until accepted_by_host.
ALTER TABLE applications ADD COLUMN travel_stage TEXT NOT NULL DEFAULT ''
  CHECK (travel_stage IN (
    '',
    'preparing_documents',
    'evidence_reviewed',
    'resubmission_requested',
    'cleared'
  ));
UPDATE applications
SET travel_stage = 'preparing_documents'
WHERE host_stage = 'accepted_by_host' AND travel_stage = '';
