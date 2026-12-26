CREATE TABLE IF NOT EXISTS visits (
  id TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO visits (id, count, updated_at)
VALUES ('vikrant-total', 0, datetime('now'));