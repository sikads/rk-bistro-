CREATE TABLE rk_sessions (id TEXT PRIMARY KEY, expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX rk_expires ON rk_sessions(expires);
--> statement-breakpoint
CREATE TABLE rk_limits (id TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX rk_limit_expiry ON rk_limits(expires);
