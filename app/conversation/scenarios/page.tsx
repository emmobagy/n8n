'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { supabase } from '@/lib/supabase';
import { useUserStore } from '@/store/useUserStore';
import { Scenario } from '@/lib/supabase';

export default function ScenariosPage() {
  return (
    <ProtectedRoute>
      <ScenariosContent />
    </ProtectedRoute>
  );
}

function ScenariosContent() {
  const { profile } = useUserStore();
  const router = useRouter();
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [filter, setFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadScenarios();
  }, [profile]);

  const loadScenarios = async () => {
    if (!profile) return;

    try {
      const { data, error } = await supabase
        .from('scenarios')
        .select('*')
        .eq('language', profile.learning_language)
        .eq('is_active', true)
        .order('difficulty', { ascending: true });

      if (error) throw error;
      setScenarios(data || []);
    } catch (error) {
      console.error('Error loading scenarios:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectScenario = async (scenario: Scenario) => {
    if (!profile) return;

    try {
      // Create new conversation
      const { data: conversation, error } = await supabase
        .from('conversations')
        .insert({
          user_id: profile.user_id,
          scenario_id: scenario.id,
          language: profile.learning_language,
          level: profile.level,
        })
        .select()
        .single();

      if (error) throw error;

      // Navigate to chat
      router.push(`/conversation/${conversation.id}`);
    } catch (error) {
      console.error('Error creating conversation:', error);
      alert('Errore nella creazione della conversazione');
    }
  };

  const filteredScenarios = scenarios.filter((s) =>
    filter === 'all' ? true : s.difficulty === filter
  );

  const categoryColors: Record<string, string> = {
    daily: 'bg-blue-100 text-blue-800',
    travel: 'bg-purple-100 text-purple-800',
    work: 'bg-orange-100 text-orange-800',
    social: 'bg-green-100 text-green-800',
    shopping: 'bg-pink-100 text-pink-800',
    education: 'bg-yellow-100 text-yellow-800',
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8 pb-20 md:pb-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Scegli uno Scenario
          </h1>
          <p className="text-gray-600">
            Seleziona un contesto per la tua pratica conversazionale
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          <FilterButton
            active={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            Tutti
          </FilterButton>
          <FilterButton
            active={filter === 'beginner'}
            onClick={() => setFilter('beginner')}
          >
            Principiante
          </FilterButton>
          <FilterButton
            active={filter === 'intermediate'}
            onClick={() => setFilter('intermediate')}
          >
            Intermedio
          </FilterButton>
          <FilterButton
            active={filter === 'advanced'}
            onClick={() => setFilter('advanced')}
          >
            Avanzato
          </FilterButton>
        </div>

        {/* Scenarios Grid */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScenarios.map((scenario) => (
              <Card
                key={scenario.id}
                hover
                onClick={() => handleSelectScenario(scenario)}
                className="cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{scenario.icon || '💬'}</span>
                  <div className="flex flex-col gap-2 items-end">
                    <Badge
                      variant={
                        scenario.difficulty === 'beginner'
                          ? 'success'
                          : scenario.difficulty === 'intermediate'
                          ? 'warning'
                          : 'error'
                      }
                    >
                      {scenario.difficulty === 'beginner' && 'Principiante'}
                      {scenario.difficulty === 'intermediate' && 'Intermedio'}
                      {scenario.difficulty === 'advanced' && 'Avanzato'}
                    </Badge>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        categoryColors[scenario.category] || 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {scenario.category}
                    </span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">{scenario.name}</h3>
                <p className="text-sm text-gray-600">{scenario.description}</p>
              </Card>
            ))}
          </div>
        )}

        {filteredScenarios.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-gray-600">Nessuno scenario disponibile per questo filtro</p>
          </div>
        )}
      </div>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
        active
          ? 'bg-primary-600 text-white'
          : 'bg-white text-gray-700 hover:bg-gray-100'
      }`}
    >
      {children}
    </button>
  );
}
