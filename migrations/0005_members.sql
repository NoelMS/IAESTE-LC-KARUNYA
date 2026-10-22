-- Committee members allowed to sign in with Google. role decides which portfolio workspace opens.
CREATE TABLE members (
  email TEXT PRIMARY KEY, -- lowercase @karunya.edu.in
  name TEXT NOT NULL,
  register_number TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin', 'outgoing', 'hr', 'super')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

-- "My applications" looks applications up by the signed-in email.
CREATE INDEX applications_email ON applications (email);
