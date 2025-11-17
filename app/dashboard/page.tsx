'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Navigation } from '@/components/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Progress } from '@/components/ui/Progress';
import { supabase } from '@/lib/supabase';
import { useUserStore } from '@/store/useUserStore';
import { MessageSquare, Flame, Trophy, BookOpen, TrendingUp, Clock } from 'lucide-react';
import { formatTime, getLanguageFlag } from '@/lib/utils';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const { profile } = useUserStore();
  const router = useRouter();
  const [stats, setStats] = useState({
    todayPracticeTime: 0,
    weekConversations: 0,
    recentScenarios: [] as any[],
  });

  useEffect(() => {
    loadDashboardData();
  }, [profile]);

  const loadDashboardData = async () => {
    if (!profile) return;

    try {
      // Get today's stats
      const today = new Date().toISOString().split('T')[0];
      const { data: todayStats } = await supabase
        .from('daily_stats')
        .select('practice_time_seconds')
        .eq('user_id', profile.user_id)
        .eq('date', today)
        .single();

      // Get recent conversations
      const { data: conversations } = await supabase
        .from('conversations')
        .select('*, scenarios(name, icon)')
        .eq('user_id', profile.user_id)
        .order('started_at', { ascending: false })
        .limit(3);

      setStats({
        todayPracticeTime: todayStats?.practice_time_seconds || 0,
        weekConversations: 0,
        recentScenarios: conversations || [],
      });
    } catch (error) {
      console.error('Error loading dashboard:', error);
    }
  };

  const handleStartConversation = () => {
    router.push('/conversation/scenarios');
  };

  if (!profile) return null;

  const goalProgress = (stats.todayPracticeTime / (profile.daily_goal_minutes * 60)) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8 pb-20 md:pb-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Benvenuto! 👋
          </h1>
          <p className="text-gray-600">
            Continua il tuo percorso di apprendimento
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Streak Card */}
          <Card>
            <CardContent className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Streak</p>
                <p className="text-2xl font-bold text-gray-900">
                  {profile.streak_count} giorni
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Total Conversations */}
          <Card>
            <CardContent className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <MessageSquare className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Conversazioni</p>
                <p className="text-2xl font-bold text-gray-900">
                  {profile.total_conversations}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Words Learned */}
          <Card>
            <CardContent className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Parole apprese</p>
                <p className="text-2xl font-bold text-gray-900">
                  {profile.total_words_learned}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Learning Language */}
          <Card>
            <CardContent className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg text-3xl">
                {getLanguageFlag(profile.learning_language)}
              </div>
              <div>
                <p className="text-sm text-gray-600">Livello</p>
                <Badge variant="info" className="text-sm">
                  {profile.level === 'beginner' && 'Principiante'}
                  {profile.level === 'intermediate' && 'Intermedio'}
                  {profile.level === 'advanced' && 'Avanzato'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Daily Goal Progress */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary-600" />
              Obiettivo Giornaliero
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">
                {formatTime(stats.todayPracticeTime)} / {profile.daily_goal_minutes} minuti
              </span>
              <span className="text-sm font-semibold text-primary-600">
                {Math.min(Math.round(goalProgress), 100)}%
              </span>
            </div>
            <Progress value={stats.todayPracticeTime} max={profile.daily_goal_minutes * 60} />
            {goalProgress >= 100 && (
              <div className="mt-3 p-3 bg-green-50 rounded-lg flex items-center gap-2">
                <Trophy className="w-5 h-5 text-green-600" />
                <span className="text-sm text-green-700 font-medium">
                  Obiettivo raggiunto oggi! 🎉
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Start Conversation */}
          <Card hover onClick={handleStartConversation} className="cursor-pointer">
            <CardContent className="text-center py-8">
              <MessageSquare className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Inizia Conversazione</h3>
              <p className="text-gray-600 mb-4">
                Scegli uno scenario e inizia a praticare
              </p>
              <Button variant="primary">Inizia Ora</Button>
            </CardContent>
          </Card>

          {/* Continue Learning */}
          <Card hover onClick={() => router.push('/profile')} className="cursor-pointer">
            <CardContent className="text-center py-8">
              <TrendingUp className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">I Tuoi Progressi</h3>
              <p className="text-gray-600 mb-4">
                Visualizza statistiche dettagliate
              </p>
              <Button variant="outline">Vedi Progressi</Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        {stats.recentScenarios.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary-600" />
                Attività Recente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.recentScenarios.map((conv: any) => (
                  <div
                    key={conv.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{conv.scenarios?.icon || '💬'}</span>
                      <div>
                        <p className="font-medium">{conv.scenarios?.name || 'Conversazione'}</p>
                        <p className="text-sm text-gray-600">
                          {conv.message_count} messaggi • {conv.corrections_count} correzioni
                        </p>
                      </div>
                    </div>
                    <Badge variant="success">Completato</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function Target({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"
      />
    </svg>
  );
}
