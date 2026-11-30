-- PR-managed public gallery photos (categories match /gallery films).
CREATE TABLE gallery_photos (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('Outgoing', 'Incoming', 'Events', 'Culture')),
  title TEXT NOT NULL,
  alt TEXT NOT NULL DEFAULT '',
  place TEXT NOT NULL DEFAULT '',
  year TEXT NOT NULL DEFAULT '',
  file_key TEXT NOT NULL,
  mime TEXT NOT NULL DEFAULT 'image/jpeg',
  bytes INTEGER NOT NULL DEFAULT 0,
  published INTEGER NOT NULL DEFAULT 0,
  created_by TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
CREATE INDEX gallery_photos_cat ON gallery_photos (category, published, created_at DESC);
