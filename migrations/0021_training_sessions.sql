-- Progress belongs to the authenticated learner; training APIs are preview-only.
CREATE TABLE IF NOT EXISTS training_sessions (
 actor TEXT PRIMARY KEY COLLATE NOCASE,
 id TEXT NOT NULL UNIQUE,
 started_at TEXT NOT NULL,
 progress_json TEXT NOT NULL DEFAULT '{}'
);
