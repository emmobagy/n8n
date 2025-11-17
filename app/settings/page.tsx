'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Navigation } from '@/components/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { useUserStore } from '@/store/useUserStore';
import { Settings as SettingsIcon, User, Bell, Globe, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

const LANGUAGES = [
  { code: 'en', name: 'Inglese', flag: '🇬🇧' },
  { code: 'es', name: 'Spagnolo', flag: '🇪🇸' },
  { code: 'fr', name: 'Francese', flag: '🇫🇷' },
  { code: 'de', name: 'Tedesco', flag: '🇩🇪' },
  { code: 'pt', name: 'Portoghese', flag: '🇵🇹' },
  { code: 'ru', name: 'Russo', flag: '🇷🇺' },
];

const LEVELS = ['beginner', 'intermediate', 'advanced'];

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <SettingsContent />
    </ProtectedRoute>
  );
}

function SettingsContent() {
  const { profile, setProfile } = useUserStore();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Form state
  const [learningLanguage, setLearningLanguage] = useState(profile?.learning_language || 'en');
  const [level, setLevel] = useState(profile?.level || 'beginner');
  const [dailyGoal, setDailyGoal] = useState(profile?.daily_goal_minutes || 15);

  const handleSaveSettings = async () => {
    if (!profile) return;

    setIsLoading(true);
    setMessage('');

    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .update({
          learning_language: learningLanguage,
          level,
          daily_goal_minutes: dailyGoal,
        })
        .eq('user_id', profile.user_id)
        .select()
        .single();

      if (error) throw error;

      setProfile(data);
      setMessage('Impostazioni salvate con successo!');
    } catch (error) {
      console.error('Error saving settings:', error);
      setMessage('Errore nel salvataggio delle impostazioni');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8 pb-20 md:pb-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
            <SettingsIcon className="w-8 h-8" />
            Impostazioni
          </h1>
          <p className="text-gray-600">Personalizza la tua esperienza di apprendimento</p>
        </div>

        {/* Learning Settings */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary-600" />
              Preferenze di Apprendimento
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Language Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Lingua di Apprendimento
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLearningLanguage(lang.code)}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      learningLanguage === lang.code
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-2xl mb-1 block">{lang.flag}</span>
                    <span className="text-sm font-medium">{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Level Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Livello Attuale
              </label>
              <div className="grid grid-cols-3 gap-3">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setLevel(lvl as any)}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      level === lvl
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-sm font-medium capitalize">
                      {lvl === 'beginner' && 'Principiante'}
                      {lvl === 'intermediate' && 'Intermedio'}
                      {lvl === 'advanced' && 'Avanzato'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Daily Goal */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Obiettivo Giornaliero (minuti)
              </label>
              <Input
                type="number"
                value={dailyGoal}
                onChange={(e) => setDailyGoal(Number(e.target.value))}
                min={5}
                max={120}
              />
            </div>

            {message && (
              <div
                className={`p-3 rounded-lg ${
                  message.includes('successo')
                    ? 'bg-green-50 text-green-700'
                    : 'bg-red-50 text-red-700'
                }`}
              >
                {message}
              </div>
            )}

            <Button
              onClick={handleSaveSettings}
              variant="primary"
              className="w-full"
              isLoading={isLoading}
            >
              Salva Modifiche
            </Button>
          </CardContent>
        </Card>

        {/* Account Settings */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary-600" />
              Account
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="text-sm text-gray-600">{profile.user_id}</p>
                </div>
              </div>

              <Button variant="danger" onClick={handleLogout} className="w-full">
                <LogOut className="w-4 h-4 mr-2" />
                Esci dall'Account
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Notifications (Future Feature) */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary-600" />
              Notifiche
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 text-sm">
              Le notifiche saranno disponibili in una versione futura dell'app.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
