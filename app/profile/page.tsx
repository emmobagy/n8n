'use client';

import { useEffect, useState } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Navigation } from '@/components/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { supabase } from '@/lib/supabase';
import { useUserStore } from '@/store/useUserStore';
import { TrendingUp, BookOpen, MessageSquare, Award, Calendar, Sparkles } from 'lucide-react';
import { formatDate, getLanguageFlag } from '@/lib/utils';
import { AvatarDisplay } from '@/components/avatar/AvatarSVG';
import { BASE_AVATARS } from '@/lib/avatars';
import Link from 'next/link';

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}

function ProfileContent() {
  const { profile } = useUserStore();
  const [vocabulary, setVocabulary] = useState<any[]>([]);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [weeklyStats, setWeeklyStats] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProfileData();
  }, [profile]);

  const loadProfileData = async () => {
    if (!profile) return;

    try {
      // Load vocabulary
      const { data: vocabData } = await supabase
        .from('vocabulary')
        .select('*')
        .eq('user_id', profile.user_id)
        .order('learned_at', { ascending: false })
        .limit(10);

      // Load achievements
      const { data: achievementsData } = await supabase
        .from('achievements')
        .select('*')
        .eq('user_id', profile.user_id)
        .order('earned_at', { ascending: false });

      // Load weekly stats
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      const { data: statsData } = await supabase
        .from('daily_stats')
        .select('*')
        .eq('user_id', profile.user_id)
        .gte('date', weekAgo.toISOString().split('T')[0])
        .order('date', { ascending: true });

      setVocabulary(vocabData || []);
      setAchievements(achievementsData || []);
      setWeeklyStats(statsData || []);
    } catch (error) {
      console.error('Error loading profile data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8 pb-20 md:pb-8">
        {/* Profile Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-4">
            {/* Avatar section */}
            <div className="flex items-center gap-4">
              <AvatarDisplay
                avatarId={profile.avatar_id || undefined}
                customizedUrl={profile.avatar_customized_url || undefined}
                size={96}
              />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Il Tuo Profilo</h1>
                <p className="text-gray-600">
                  Stai imparando {getLanguageFlag(profile.learning_language)}{' '}
                  <Badge variant="info" className="ml-2">
                    {profile.level === 'beginner' && 'Principiante'}
                    {profile.level === 'intermediate' && 'Intermedio'}
                    {profile.level === 'advanced' && 'Avanzato'}
                  </Badge>
                </p>
              </div>
            </div>

            {/* Tutor card */}
            {profile.avatar_id && (
              <div className="flex-1 bg-gradient-to-r from-primary-50 to-purple-50 rounded-xl p-4 border border-primary-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AvatarDisplay
                      avatarId={profile.avatar_id}
                      customizedUrl={profile.avatar_customized_url || undefined}
                      size={56}
                    />
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Il tuo tutor AI</p>
                      <p className="font-bold text-gray-900">
                        {BASE_AVATARS.find((a) => a.id === profile.avatar_id)?.name || 'Tutor'}
                      </p>
                      <p className="text-xs text-gray-500">
                        {BASE_AVATARS.find((a) => a.id === profile.avatar_id)?.origin}
                      </p>
                    </div>
                  </div>
                  <Link href="/avatar">
                    <button className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium">
                      <Sparkles className="w-4 h-4" />
                      Cambia
                    </button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="text-center py-6">
              <MessageSquare className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <p className="text-3xl font-bold text-gray-900 mb-1">
                {profile.total_conversations}
              </p>
              <p className="text-gray-600">Conversazioni Totali</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="text-center py-6">
              <BookOpen className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <p className="text-3xl font-bold text-gray-900 mb-1">
                {profile.total_words_learned}
              </p>
              <p className="text-gray-600">Parole Apprese</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="text-center py-6">
              <Calendar className="w-12 h-12 text-orange-600 mx-auto mb-3" />
              <p className="text-3xl font-bold text-gray-900 mb-1">
                {profile.streak_count}
              </p>
              <p className="text-gray-600">Giorni di Streak</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Vocabulary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary-600" />
              Vocabolario Recente
            </CardTitle>
          </CardHeader>
          <CardContent>
            {vocabulary.length > 0 ? (
              <div className="space-y-3">
                {vocabulary.map((word) => (
                  <div
                    key={word.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">{word.word}</p>
                      <p className="text-sm text-gray-600">{word.translation}</p>
                      {word.context && (
                        <p className="text-xs text-gray-500 mt-1 italic">{word.context}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="default">
                        Livello {word.mastery_level}/5
                      </Badge>
                      <span className="text-xs text-gray-500">
                        {formatDate(word.learned_at)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center py-6">
                Nessuna parola ancora appresa. Inizia una conversazione!
              </p>
            )}
          </CardContent>
        </Card>

        {/* Achievements */}
        {achievements.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary-600" />
                Traguardi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className="flex items-start gap-3 p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200"
                  >
                    <span className="text-3xl">{achievement.icon || '🏆'}</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDate(achievement.earned_at)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Weekly Activity Chart */}
        {weeklyStats.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary-600" />
                Attività Settimanale
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between gap-2 h-48">
                {weeklyStats.map((stat, idx) => {
                  const maxTime = Math.max(...weeklyStats.map((s) => s.practice_time_seconds));
                  const heightPercent = maxTime > 0 ? (stat.practice_time_seconds / maxTime) * 100 : 0;

                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <div className="relative w-full bg-gray-200 rounded-t" style={{ height: `${heightPercent}%` }}>
                        <div className="absolute inset-0 bg-primary-600 rounded-t"></div>
                      </div>
                      <span className="text-xs text-gray-600">
                        {new Date(stat.date).toLocaleDateString('it-IT', { weekday: 'short' })}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
