-- ============================================
-- LINGUAAI DATABASE SCHEMA
-- ============================================
-- Questo file contiene tutto lo schema del database
-- Da eseguire nel SQL Editor di Supabase
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USER PROFILES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  native_language VARCHAR(10) NOT NULL DEFAULT 'it',
  learning_language VARCHAR(10) NOT NULL DEFAULT 'en',
  level VARCHAR(20) NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')) DEFAULT 'beginner',
  daily_goal_minutes INTEGER NOT NULL DEFAULT 15,
  streak_count INTEGER NOT NULL DEFAULT 0,
  last_practice_date DATE,
  total_conversations INTEGER NOT NULL DEFAULT 0,
  total_words_learned INTEGER NOT NULL DEFAULT 0,
  total_practice_time INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- SCENARIOS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS scenarios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(20) NOT NULL CHECK (category IN ('daily', 'travel', 'work', 'social', 'shopping', 'education')),
  difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  prompt TEXT NOT NULL,
  icon VARCHAR(50),
  language VARCHAR(10) NOT NULL DEFAULT 'en',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- CONVERSATIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  scenario_id UUID REFERENCES scenarios(id) ON DELETE SET NULL,
  language VARCHAR(10) NOT NULL,
  level VARCHAR(20) NOT NULL,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  ended_at TIMESTAMP WITH TIME ZONE,
  message_count INTEGER NOT NULL DEFAULT 0,
  corrections_count INTEGER NOT NULL DEFAULT 0,
  duration_seconds INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- MESSAGES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  corrections JSONB,
  new_words JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- VOCABULARY TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS vocabulary (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  word VARCHAR(100) NOT NULL,
  translation VARCHAR(100) NOT NULL,
  language VARCHAR(10) NOT NULL,
  context TEXT,
  learned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  review_count INTEGER NOT NULL DEFAULT 0,
  mastery_level INTEGER NOT NULL DEFAULT 0 CHECK (mastery_level >= 0 AND mastery_level <= 5),
  last_reviewed_at TIMESTAMP WITH TIME ZONE,
  UNIQUE(user_id, word, language)
);

-- ============================================
-- ACHIEVEMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(100) NOT NULL,
  description TEXT,
  icon VARCHAR(50),
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- DAILY STATS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS daily_stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date DATE NOT NULL,
  practice_time_seconds INTEGER NOT NULL DEFAULT 0,
  conversations_count INTEGER NOT NULL DEFAULT 0,
  words_learned INTEGER NOT NULL DEFAULT 0,
  corrections_received INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX idx_user_profiles_user_id ON user_profiles(user_id);
CREATE INDEX idx_conversations_user_id ON conversations(user_id);
CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX idx_vocabulary_user_id ON vocabulary(user_id);
CREATE INDEX idx_achievements_user_id ON achievements(user_id);
CREATE INDEX idx_daily_stats_user_date ON daily_stats(user_id, date);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE vocabulary ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_stats ENABLE ROW LEVEL SECURITY;

-- User Profiles Policies
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  USING (auth.uid() = user_id);

-- Conversations Policies
CREATE POLICY "Users can view own conversations"
  ON conversations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own conversations"
  ON conversations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own conversations"
  ON conversations FOR UPDATE
  USING (auth.uid() = user_id);

-- Messages Policies
CREATE POLICY "Users can view own messages"
  ON messages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM conversations
      WHERE conversations.id = messages.conversation_id
      AND conversations.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own messages"
  ON messages FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM conversations
      WHERE conversations.id = messages.conversation_id
      AND conversations.user_id = auth.uid()
    )
  );

-- Vocabulary Policies
CREATE POLICY "Users can view own vocabulary"
  ON vocabulary FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own vocabulary"
  ON vocabulary FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own vocabulary"
  ON vocabulary FOR UPDATE
  USING (auth.uid() = user_id);

-- Achievements Policies
CREATE POLICY "Users can view own achievements"
  ON achievements FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own achievements"
  ON achievements FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Daily Stats Policies
CREATE POLICY "Users can view own daily stats"
  ON daily_stats FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own daily stats"
  ON daily_stats FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own daily stats"
  ON daily_stats FOR UPDATE
  USING (auth.uid() = user_id);

-- Scenarios are public (everyone can read)
ALTER TABLE scenarios ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Scenarios are viewable by everyone"
  ON scenarios FOR SELECT
  USING (true);

-- ============================================
-- FUNCTIONS AND TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for user_profiles
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to update streak
CREATE OR REPLACE FUNCTION update_streak()
RETURNS TRIGGER AS $$
DECLARE
  last_practice DATE;
  current_streak INTEGER;
BEGIN
  SELECT last_practice_date, streak_count INTO last_practice, current_streak
  FROM user_profiles WHERE user_id = NEW.user_id;

  -- Check if practiced today already
  IF last_practice = CURRENT_DATE THEN
    RETURN NEW;
  END IF;

  -- Check if practiced yesterday (continue streak)
  IF last_practice = CURRENT_DATE - INTERVAL '1 day' THEN
    UPDATE user_profiles
    SET streak_count = streak_count + 1,
        last_practice_date = CURRENT_DATE
    WHERE user_id = NEW.user_id;
  -- Started new streak
  ELSIF last_practice IS NULL OR last_practice < CURRENT_DATE - INTERVAL '1 day' THEN
    UPDATE user_profiles
    SET streak_count = 1,
        last_practice_date = CURRENT_DATE
    WHERE user_id = NEW.user_id;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update streak when conversation starts
CREATE TRIGGER update_user_streak
  AFTER INSERT ON conversations
  FOR EACH ROW
  EXECUTE FUNCTION update_streak();

-- ============================================
-- SEED DATA - SCENARI PREDEFINITI
-- ============================================

INSERT INTO scenarios (name, description, category, difficulty, prompt, icon, language) VALUES
-- BEGINNER SCENARIOS
('Al Ristorante', 'Ordina il cibo in un ristorante e interagisci con il cameriere', 'daily', 'beginner', 'You are a friendly waiter in a restaurant. Help the customer order food, answer questions about the menu, and be patient with their language learning.', '🍽️', 'en'),
('Al Supermercato', 'Fai la spesa e chiedi dove trovare i prodotti', 'shopping', 'beginner', 'You are a helpful store clerk. Assist the customer in finding products and answer their questions about prices and locations.', '🛒', 'en'),
('Presentarsi', 'Impara a presentarti e fare conversazione base', 'social', 'beginner', 'You are a friendly person meeting someone new. Have a simple conversation about names, origins, hobbies, and work.', '👋', 'en'),

-- INTERMEDIATE SCENARIOS
('All''Aeroporto', 'Check-in, controllo passaporti e imbarco', 'travel', 'intermediate', 'You are an airport staff member. Help with check-in, boarding pass, luggage questions, and provide flight information.', '✈️', 'en'),
('Colloquio di Lavoro', 'Pratica un colloquio di lavoro professionale', 'work', 'intermediate', 'You are a hiring manager conducting a job interview. Ask about experience, skills, and career goals. Be professional but friendly.', '💼', 'en'),
('Dal Dottore', 'Descrivi sintomi e ricevi consigli medici', 'daily', 'intermediate', 'You are a doctor in a clinic. Listen to patient symptoms, ask relevant questions, and provide basic medical advice.', '🏥', 'en'),

-- ADVANCED SCENARIOS
('Negoziazione Commerciale', 'Negozia termini di un contratto aziendale', 'work', 'advanced', 'You are a business partner negotiating a deal. Discuss terms, prices, deadlines, and reach an agreement professionally.', '🤝', 'en'),
('Dibattito Politico', 'Discuti temi di attualità e politica', 'social', 'advanced', 'You are a person with moderate political views. Engage in a respectful debate about current events and social issues.', '🗳️', 'en'),
('Presentazione Conferenza', 'Pratica una presentazione professionale', 'work', 'advanced', 'You are an audience member at a professional conference. Ask insightful questions about the presentation topic.', '🎤', 'en');

-- Add Spanish scenarios
INSERT INTO scenarios (name, description, category, difficulty, prompt, icon, language) VALUES
('En el Restaurante', 'Ordina il cibo in un ristorante spagnolo', 'daily', 'beginner', 'Eres un camarero amable en un restaurante español. Ayuda al cliente a pedir comida.', '🍽️', 'es'),
('En el Aeropuerto', 'Check-in in aeroporto in Spagna', 'travel', 'intermediate', 'Eres un empleado del aeropuerto. Ayuda con el check-in y la información de vuelos.', '✈️', 'es');

-- Add French scenarios
INSERT INTO scenarios (name, description, category, difficulty, prompt, icon, language) VALUES
('Au Restaurant', 'Ordina il cibo in un ristorante francese', 'daily', 'beginner', 'Vous êtes un serveur sympathique dans un restaurant français. Aidez le client à commander.', '🍽️', 'fr'),
('À l''Aéroport', 'Check-in in aeroporto in Francia', 'travel', 'intermediate', 'Vous êtes un employé de l''aéroport. Aidez avec l''enregistrement et les informations de vol.', '✈️', 'fr');
