ALTER TABLE training_sessions ADD COLUMN resetting INTEGER NOT NULL DEFAULT 0;
ALTER TABLE training_sessions ADD COLUMN revision INTEGER NOT NULL DEFAULT 0;
ALTER TABLE training_sessions ADD COLUMN reset_lease TEXT;
ALTER TABLE training_sessions ADD COLUMN record_prefix TEXT;
UPDATE training_sessions SET record_prefix='TRAINING '||substr(id,1,8);
-- IDs are discovered by server-side designation, never supplied by a reset body.
CREATE TABLE training_records (
 session_id TEXT NOT NULL,
 kind TEXT NOT NULL,
 record_id TEXT NOT NULL,
 PRIMARY KEY(kind,record_id)
);
CREATE TABLE training_files (
 session_id TEXT NOT NULL,
 file_key TEXT NOT NULL,
 PRIMARY KEY(session_id,file_key)
);

-- Short-lived write leases prevent reset from racing an in-flight practice save.
CREATE TABLE training_mutations (
 id TEXT PRIMARY KEY,
 session_id TEXT NOT NULL,
 expires_at TEXT NOT NULL
);
CREATE INDEX training_mutations_session ON training_mutations(session_id,expires_at);
