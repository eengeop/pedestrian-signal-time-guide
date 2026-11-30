CREATE TABLE IF NOT EXISTS provider_daily_calls (
  provider TEXT NOT NULL,
  day TEXT NOT NULL,
  used INTEGER NOT NULL CHECK (used >= 0),
  PRIMARY KEY (provider, day)
);
