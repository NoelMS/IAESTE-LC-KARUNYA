-- Host coordination after nomination. Blank until nominated; then documents_pending → … → accepted/rejected.
ALTER TABLE applications ADD COLUMN host_stage TEXT NOT NULL DEFAULT ''
  CHECK (host_stage IN (
    '',
    'documents_pending',
    'ready_to_submit',
    'submitted_to_host',
    'additional_info',
    'accepted_by_host',
    'rejected_by_host'
  ));
UPDATE applications SET host_stage = 'documents_pending' WHERE status = 'nominated' AND host_stage = '';
