-- ============================================
-- MIGRATION: Aggiunta sistema avatar
-- Esegui questo nel SQL Editor di Supabase
-- ============================================

-- Aggiunta colonne avatar alla tabella user_profiles
ALTER TABLE user_profiles
ADD COLUMN IF NOT EXISTS avatar_id VARCHAR(50) DEFAULT 'default',
ADD COLUMN IF NOT EXISTS avatar_customized_url TEXT,
ADD COLUMN IF NOT EXISTS avatar_customization JSONB;

-- Tabella degli avatar base disponibili
CREATE TABLE IF NOT EXISTS base_avatars (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  origin VARCHAR(100) NOT NULL,
  continent VARCHAR(50) NOT NULL,
  gender VARCHAR(20) NOT NULL,
  description TEXT NOT NULL,
  dalle_prompt TEXT NOT NULL,
  skin_tone VARCHAR(30) NOT NULL,
  hair_color VARCHAR(30) NOT NULL,
  eye_color VARCHAR(30) NOT NULL,
  personality_traits TEXT[],
  languages_spoken TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Dati degli avatar base (diversità globale)
INSERT INTO base_avatars (id, name, origin, continent, gender, description, dalle_prompt, skin_tone, hair_color, eye_color, personality_traits, languages_spoken) VALUES
-- Europa
('euro_m', 'Marco', 'Italia/Europa', 'europe', 'male',
 'Tutor europeo entusiasta con capelli castani e occhi verdi',
 'friendly male language tutor, European appearance, brown hair, green eyes, warm smile, professional casual outfit, white background, portrait style, digital illustration',
 'light', 'brown', 'green',
 ARRAY['paziente', 'professionale', 'incoraggiante'],
 ARRAY['Italiano', 'Inglese', 'Francese']),

('euro_f', 'Sophie', 'Francia/Europa', 'europe', 'female',
 'Tutor europea con capelli biondi e occhi azzurri',
 'friendly female language tutor, European appearance, blonde hair, blue eyes, warm smile, professional casual outfit, white background, portrait style, digital illustration',
 'light', 'blonde', 'blue',
 ARRAY['energica', 'creativa', 'amichevole'],
 ARRAY['Francese', 'Inglese', 'Spagnolo']),

-- Africa
('africa_m', 'Kofi', 'Ghana/Africa Occidentale', 'africa', 'male',
 'Tutor africano con sorriso contagioso e occhi scuri',
 'friendly male language tutor, West African appearance, black short hair, dark brown eyes, bright smile, professional casual outfit, white background, portrait style, digital illustration',
 'dark', 'black', 'dark brown',
 ARRAY['caloroso', 'divertente', 'motivante'],
 ARRAY['Inglese', 'Swahili', 'Francese']),

('africa_f', 'Amara', 'Etiopia/Africa Orientale', 'africa', 'female',
 'Tutor africana con capelli naturali e sorriso caldo',
 'friendly female language tutor, East African appearance, natural black hair, dark eyes, warm smile, professional casual outfit, white background, portrait style, digital illustration',
 'dark', 'black', 'dark brown',
 ARRAY['saggia', 'paziente', 'ispirazionale'],
 ARRAY['Amarico', 'Inglese', 'Arabo']),

-- Asia
('asia_m', 'Yuki', 'Giappone/Asia', 'asia', 'male',
 'Tutor asiatico con capelli neri e occhi a mandorla',
 'friendly male language tutor, East Asian appearance, straight black hair, brown eyes, polite smile, professional casual outfit, white background, portrait style, digital illustration',
 'light tan', 'black', 'dark brown',
 ARRAY['preciso', 'rispettoso', 'diligente'],
 ARRAY['Giapponese', 'Inglese', 'Cinese']),

('asia_f', 'Mei', 'Cina/Asia', 'asia', 'female',
 'Tutor asiatica con capelli neri lisci e sorriso dolce',
 'friendly female language tutor, East Asian appearance, long straight black hair, dark eyes, gentle smile, professional casual outfit, white background, portrait style, digital illustration',
 'light tan', 'black', 'dark brown',
 ARRAY['gentile', 'attenta', 'precisa'],
 ARRAY['Cinese', 'Inglese', 'Coreano']),

-- Medio Oriente
('me_m', 'Reza', 'Iran/Medio Oriente', 'middle_east', 'male',
 'Tutor mediorientale con capelli scuri e occhi espressivi',
 'friendly male language tutor, Middle Eastern appearance, dark hair, expressive dark eyes, warm smile, professional casual outfit, white background, portrait style, digital illustration',
 'olive', 'dark brown', 'dark brown',
 ARRAY['eloquente', 'culturale', 'ospitale'],
 ARRAY['Farsi', 'Inglese', 'Arabo']),

('me_f', 'Layla', 'Libano/Medio Oriente', 'middle_east', 'female',
 'Tutor mediorientale con capelli mossi scuri e occhi espressivi',
 'friendly female language tutor, Middle Eastern appearance, wavy dark hair, expressive brown eyes, warm smile, professional casual outfit, white background, portrait style, digital illustration',
 'olive', 'dark brown', 'brown',
 ARRAY['calorosa', 'letterata', 'poetica'],
 ARRAY['Arabo', 'Inglese', 'Francese']),

-- America Latina
('latam_m', 'Carlos', 'Messico/America Latina', 'latin_america', 'male',
 'Tutor latinoamericano con capelli neri e sorriso vivace',
 'friendly male language tutor, Latin American appearance, black hair, warm brown eyes, bright smile, professional casual outfit, white background, portrait style, digital illustration',
 'brown', 'black', 'brown',
 ARRAY['vivace', 'passionale', 'espressivo'],
 ARRAY['Spagnolo', 'Inglese', 'Portoghese']),

('latam_f', 'Isabella', 'Brasile/America Latina', 'latin_america', 'female',
 'Tutor latinoamericana con capelli castani mossi e occhi caldi',
 'friendly female language tutor, Latin American appearance, wavy brown hair, warm brown eyes, vibrant smile, professional casual outfit, white background, portrait style, digital illustration',
 'brown', 'dark brown', 'brown',
 ARRAY['vibrante', 'empatica', 'energica'],
 ARRAY['Portoghese', 'Spagnolo', 'Inglese']);
