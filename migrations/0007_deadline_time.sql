-- Offer deadlines get a time of day (India time). Older offers keep closing at the end of their deadline day.
ALTER TABLE offers ADD COLUMN deadline_time TEXT NOT NULL DEFAULT '23:59'; -- HH:MM, 24-hour
