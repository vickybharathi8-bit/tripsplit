ALTER TABLE trips.participants ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES identity.users(id) ON DELETE SET NULL;
CREATE UNIQUE INDEX IF NOT EXISTS uq_trip_participant_user ON trips.participants(trip_id,user_id) WHERE user_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_participants_email ON trips.participants(lower(email));
ALTER TABLE finance.expenses ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
ALTER TABLE finance.expenses ADD COLUMN IF NOT EXISTS created_by UUID REFERENCES identity.users(id);
ALTER TABLE finance.expenses ADD COLUMN IF NOT EXISTS expense_date DATE DEFAULT CURRENT_DATE;
ALTER TABLE finance.budgets ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
CREATE TABLE IF NOT EXISTS notifications.messages (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), trip_id UUID NOT NULL REFERENCES trips.trips(id) ON DELETE CASCADE,
 user_id UUID NOT NULL REFERENCES identity.users(id) ON DELETE CASCADE, body TEXT NOT NULL CHECK(length(trim(body)) BETWEEN 1 AND 3000),
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_messages_trip_created ON notifications.messages(trip_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_expenses_created ON finance.expenses(created_at DESC);

ALTER TABLE planning.trip_notes ADD COLUMN IF NOT EXISTS pinned BOOLEAN NOT NULL DEFAULT FALSE;
