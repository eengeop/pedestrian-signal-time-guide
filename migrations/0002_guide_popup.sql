CREATE TABLE IF NOT EXISTS guide_popup_dismissals (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  hidden_on_date TEXT NOT NULL
);
