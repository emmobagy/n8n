import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database Types
export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  created_at: string;
}

export interface UserProfile {
  id: string;
  user_id: string;
  native_language: string;
  learning_language: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  daily_goal_minutes: number;
  streak_count: number;
  total_conversations: number;
  total_words_learned: number;
  created_at: string;
  updated_at: string;
}

export interface Conversation {
  id: string;
  user_id: string;
  scenario_id: string;
  language: string;
  level: string;
  started_at: string;
  ended_at?: string;
  message_count: number;
  corrections_count: number;
}

export interface Message {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant';
  content: string;
  corrections?: Correction[];
  created_at: string;
}

export interface Correction {
  original: string;
  corrected: string;
  explanation: string;
  type: 'grammar' | 'vocabulary' | 'spelling' | 'pronunciation';
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  category: 'daily' | 'travel' | 'work' | 'social';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  prompt: string;
  icon?: string;
}

export interface Achievement {
  id: string;
  user_id: string;
  type: string;
  title: string;
  description: string;
  earned_at: string;
}

export interface VocabularyWord {
  id: string;
  user_id: string;
  word: string;
  translation: string;
  language: string;
  context?: string;
  learned_at: string;
  review_count: number;
  mastery_level: number;
}
