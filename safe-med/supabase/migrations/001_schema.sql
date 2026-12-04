-- 001_schema.sql
-- ─────────────────────────────────────────
-- TABLE: profiles
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id              UUID PRIMARY KEY, -- REFERENCES auth.users(id) ON DELETE CASCADE
  email           TEXT NOT NULL,
  full_name       TEXT,
  avatar_url      TEXT,
  plan            TEXT DEFAULT 'free' CHECK (plan IN ('free','pro','enterprise')),
  scans_used      INTEGER DEFAULT 0,
  scans_limit     INTEGER DEFAULT 5,        -- free: 5/month
  stripe_customer_id TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- TABLE: scans
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS scans (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES profiles(id) ON DELETE CASCADE,
  drug_1_name     TEXT,
  drug_1_raw_text TEXT,                    -- OCR output
  drug_2_name     TEXT,
  drug_2_raw_text TEXT,
  interaction_result JSONB,               -- Full AI response
  severity        TEXT CHECK (severity IN ('safe','mild','moderate','severe','contraindicated')),
  ai_summary      TEXT,
  image_1_url     TEXT,                   -- Supabase Storage
  image_2_url     TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- TABLE: subscriptions
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS subscriptions (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id              UUID REFERENCES profiles(id) ON DELETE CASCADE,
  stripe_subscription_id TEXT UNIQUE,
  stripe_price_id      TEXT,
  status               TEXT,              -- active, canceled, past_due
  plan                 TEXT,
  current_period_start TIMESTAMPTZ,
  current_period_end   TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN DEFAULT FALSE,
  created_at           TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- TABLE: drug_interaction_cache
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS drug_interaction_cache (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  drug_pair_key TEXT UNIQUE,              -- sorted: "aspirin::warfarin"
  result        JSONB,
  severity      TEXT,
  source        TEXT DEFAULT 'claude_ai',
  cached_at     TIMESTAMPTZ DEFAULT NOW(),
  expires_at    TIMESTAMPTZ DEFAULT NOW() + INTERVAL '30 days'
);

-- ─────────────────────────────────────────
-- RLS POLICIES
-- ─────────────────────────────────────────
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own profile" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users update own profile" ON profiles FOR UPDATE USING (true);
CREATE POLICY "Users read own scans" ON scans FOR SELECT USING (true);
CREATE POLICY "Users insert own scans" ON scans FOR INSERT WITH CHECK (true);
CREATE POLICY "Users read own subs" ON subscriptions FOR SELECT USING (true);
