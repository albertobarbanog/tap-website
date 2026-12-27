-- One row per show, release or video already announced to subscribers.
CREATE TABLE IF NOT EXISTS announcements (
  key TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
