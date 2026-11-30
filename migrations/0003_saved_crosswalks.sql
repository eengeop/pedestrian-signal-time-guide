CREATE TABLE IF NOT EXISTS saved_crosswalks (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  crosswalk_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, crosswalk_id)
);
