'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { AvatarSVG } from '@/components/avatar/AvatarSVG';
import { BASE_AVATARS, CONTINENT_LABELS } from '@/lib/avatars';
import { Globe, Target, TrendingUp, CheckCircle, Sparkles } from 'lucide-react';

const LANGUAGES = [
  { code: 'en', name: 'Inglese', flag: '🇬🇧' },
  { code: 'es', name: 'Spagnolo', flag: '🇪🇸' },
  { code: 'fr', name: 'Francese', flag: '🇫🇷' },
  { code: 'de', name: 'Tedesco', flag: '🇩🇪' },
  { code: 'pt', name: 'Portoghese', flag: '🇵🇹' },
  { code: 'ru', name: 'Russo', flag: '🇷🇺' },
];

const LEVELS = [
  {
    value: 'beginner',
    title: 'Principiante',
    description: 'Sto iniziando da zero o conosco solo poche parole',
  },
  {
    value: 'intermediate',
    title: 'Intermedio',
    description: 'Riesco a sostenere conversazioni semplici',
  },
  {
    value: 'advanced',
    title: 'Avanzato',
    description: 'Parlo fluentemente ma voglio perfezionarmi',
  },
];

const GOALS = [
  { minutes: 10, label: '10 min/giorno', subtitle: 'Rilassato' },
  { minutes: 15, label: '15 min/giorno', subtitle: 'Costante' },
  { minutes: 30, label: '30 min/giorno', subtitle: 'Impegnato' },
  { minutes: 60, label: '60 min/giorno', subtitle: 'Intensivo' },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedGoal, setSelectedGoal] = useState(15);
  const [selectedAvatarId, setSelectedAvatarId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const TOTAL_STEPS = 4;

  const handleComplete = async () => {
    setIsLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('No user found');

      const { error } = await supabase.from('user_profiles').insert({
        user_id: user.id,
        native_language: 'it',
        learning_language: selectedLanguage,
        level: selectedLevel,
        daily_goal_minutes: selectedGoal,
        avatar_id: selectedAvatarId || 'euro_m',
        streak_count: 0,
        total_conversations: 0,
        total_words_learned: 0,
      });

      if (error) throw error;

      // Se vuole personalizzare l'avatar con AI, porta alla pagina avatar
      // altrimenti vai alla dashboard
      router.push('/dashboard');
    } catch (error) {
      console.error('Error creating profile:', error);
      alert('Errore durante la configurazione. Riprova.');
    } finally {
      setIsLoading(false);
    }
  };

  // Avatar da mostrare nello step 4: una selezione rappresentativa di 6
  const featuredAvatars = [
    BASE_AVATARS.find((a) => a.id === 'euro_m')!,
    BASE_AVATARS.find((a) => a.id === 'africa_f')!,
    BASE_AVATARS.find((a) => a.id === 'asia_f')!,
    BASE_AVATARS.find((a) => a.id === 'me_m')!,
    BASE_AVATARS.find((a) => a.id === 'latam_m')!,
    BASE_AVATARS.find((a) => a.id === 'euro_f')!,
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4">
      <div className="max-w-3xl w-full py-8">

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Passo {step} di {TOTAL_STEPS}
            </span>
            <span className="text-sm font-medium text-primary-600">
              {Math.round((step / TOTAL_STEPS) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>

        {/* ── STEP 1: Lingua ──────────────────────── */}
        {step === 1 && (
          <div className="animate-fade-in">
            <div className="text-center mb-8">
              <Globe className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Quale lingua vuoi imparare?
              </h2>
              <p className="text-gray-600">Scegli la lingua che vuoi praticare</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {LANGUAGES.map((lang) => (
                <Card
                  key={lang.code}
                  hover
                  onClick={() => setSelectedLanguage(lang.code)}
                  className={`text-center cursor-pointer ${
                    selectedLanguage === lang.code ? 'ring-2 ring-primary-600 bg-primary-50' : ''
                  }`}
                >
                  <div className="text-5xl mb-3">{lang.flag}</div>
                  <h3 className="text-xl font-semibold">{lang.name}</h3>
                </Card>
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <Button onClick={() => setStep(2)} disabled={!selectedLanguage} variant="primary" size="lg">
                Continua →
              </Button>
            </div>
          </div>
        )}

        {/* ── STEP 2: Livello ─────────────────────── */}
        {step === 2 && (
          <div className="animate-fade-in">
            <div className="text-center mb-8">
              <TrendingUp className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Qual è il tuo livello attuale?
              </h2>
              <p className="text-gray-600">Questo ci aiuterà a personalizzare le conversazioni</p>
            </div>

            <div className="space-y-4">
              {LEVELS.map((level) => (
                <Card
                  key={level.value}
                  hover
                  onClick={() => setSelectedLevel(level.value)}
                  className={`cursor-pointer ${
                    selectedLevel === level.value ? 'ring-2 ring-primary-600 bg-primary-50' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedLevel === level.value ? 'border-primary-600 bg-primary-600' : 'border-gray-300'
                      }`}
                    >
                      {selectedLevel === level.value && <CheckCircle className="w-4 h-4 text-white" />}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{level.title}</h3>
                      <p className="text-gray-600">{level.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-8 flex justify-between">
              <Button onClick={() => setStep(1)} variant="outline">← Indietro</Button>
              <Button onClick={() => setStep(3)} disabled={!selectedLevel} variant="primary" size="lg">
                Continua →
              </Button>
            </div>
          </div>
        )}

        {/* ── STEP 3: Obiettivo ───────────────────── */}
        {step === 3 && (
          <div className="animate-fade-in">
            <div className="text-center mb-8">
              <Target className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Qual è il tuo obiettivo giornaliero?
              </h2>
              <p className="text-gray-600">Quanto tempo vuoi dedicare ogni giorno?</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {GOALS.map((goal) => (
                <Card
                  key={goal.minutes}
                  hover
                  onClick={() => setSelectedGoal(goal.minutes)}
                  className={`text-center cursor-pointer ${
                    selectedGoal === goal.minutes ? 'ring-2 ring-primary-600 bg-primary-50' : ''
                  }`}
                >
                  <h3 className="text-2xl font-bold text-primary-600 mb-1">{goal.label}</h3>
                  <p className="text-gray-600">{goal.subtitle}</p>
                </Card>
              ))}
            </div>

            <div className="mt-8 flex justify-between">
              <Button onClick={() => setStep(2)} variant="outline">← Indietro</Button>
              <Button onClick={() => setStep(4)} variant="primary" size="lg">
                Continua →
              </Button>
            </div>
          </div>
        )}

        {/* ── STEP 4: Scegli Tutor AI ─────────────── */}
        {step === 4 && (
          <div className="animate-fade-in">
            <div className="text-center mb-8">
              <Sparkles className="w-16 h-16 text-primary-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Scegli il tuo Tutor AI
              </h2>
              <p className="text-gray-600">
                Con chi vuoi praticare? Potrai personalizzarlo dopo con l'AI generativa!
              </p>
            </div>

            {/* Featured avatar grid (6 rappresentativi) */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              {featuredAvatars.map((avatar) => (
                <div
                  key={avatar.id}
                  onClick={() => setSelectedAvatarId(avatar.id)}
                  className={`relative cursor-pointer rounded-2xl p-4 flex flex-col items-center gap-2 transition-all duration-200 ${
                    selectedAvatarId === avatar.id
                      ? 'ring-4 ring-primary-600 bg-primary-50 shadow-lg scale-105'
                      : 'bg-white hover:shadow-md border border-gray-100'
                  }`}
                >
                  {selectedAvatarId === avatar.id && (
                    <div className="absolute top-2 right-2 w-7 h-7 bg-primary-600 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <AvatarSVG avatarId={avatar.id} size={90} />
                  <p className="font-bold text-gray-900">{avatar.name}</p>
                  <p className="text-xs text-gray-500">{avatar.origin}</p>
                  <p className="text-xs">{CONTINENT_LABELS[avatar.continent]}</p>
                </div>
              ))}
            </div>

            <p className="text-center text-sm text-gray-500 mb-6">
              Hai scelto: <strong>{selectedAvatarId ? BASE_AVATARS.find(a => a.id === selectedAvatarId)?.name : 'nessuno'}</strong>
              {' '}• Potrai scegliere tra tutti i 10 tutor e personalizzarli dopo!
            </p>

            <div className="mt-4 flex justify-between">
              <Button onClick={() => setStep(3)} variant="outline">← Indietro</Button>
              <Button
                onClick={handleComplete}
                variant="primary"
                size="lg"
                isLoading={isLoading}
                disabled={!selectedAvatarId}
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Inizia il percorso! 🚀
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
