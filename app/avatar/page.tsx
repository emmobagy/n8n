'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { AvatarSVG, AvatarDisplay } from '@/components/avatar/AvatarSVG';
import {
  BASE_AVATARS,
  CUSTOMIZATION_OPTIONS,
  CONTINENT_LABELS,
  type AvatarCustomization,
  type BaseAvatar,
} from '@/lib/avatars';
import { useUserStore } from '@/store/useUserStore';
import { supabase } from '@/lib/supabase';
import { Sparkles, ChevronLeft, ChevronRight, Check, Loader2, RefreshCw } from 'lucide-react';

export default function AvatarPage() {
  return (
    <ProtectedRoute>
      <AvatarContent />
    </ProtectedRoute>
  );
}

type Step = 'select' | 'customize' | 'preview';

function AvatarContent() {
  const { profile, setProfile } = useUserStore();
  const router = useRouter();

  const [step, setStep] = useState<Step>('select');
  const [selectedAvatar, setSelectedAvatar] = useState<BaseAvatar | null>(null);
  const [continentFilter, setContinentFilter] = useState<string>('all');
  const [genderFilter, setGenderFilter] = useState<'all' | 'male' | 'female'>('all');

  // Customization state
  const [customization, setCustomization] = useState<AvatarCustomization>({
    outfitStyle: 'casual',
    background: 'white',
    mood: 'encouraging',
  });

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [generationError, setGenerationError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Filter avatars
  const filteredAvatars = BASE_AVATARS.filter((a) => {
    const matchesContinent = continentFilter === 'all' || a.continent === continentFilter;
    const matchesGender = genderFilter === 'all' || a.gender === genderFilter;
    return matchesContinent && matchesGender;
  });

  // Group by continent for display
  const continents = [...new Set(BASE_AVATARS.map((a) => a.continent))];

  const handleSelectAvatar = (avatar: BaseAvatar) => {
    setSelectedAvatar(avatar);
    setGeneratedUrl(null);
    setGenerationError('');
  };

  const handleCustomizationChange = (key: keyof AvatarCustomization, value: any) => {
    setCustomization((prev) => ({ ...prev, [key]: value }));
    setGeneratedUrl(null); // Reset generated image when customization changes
  };

  const handleToggleAccessory = (acc: string) => {
    setCustomization((prev) => {
      const accessories = prev.accessories || [];
      const has = accessories.includes(acc as any);
      return {
        ...prev,
        accessories: has
          ? accessories.filter((a) => a !== acc)
          : [...accessories, acc as any],
      };
    });
    setGeneratedUrl(null);
  };

  const handleGenerateAvatar = async () => {
    if (!selectedAvatar || !profile) return;

    setIsGenerating(true);
    setGenerationError('');

    try {
      const response = await fetch('/api/avatar/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          avatarId: selectedAvatar.id,
          customization,
          userId: profile.user_id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Errore nella generazione');
      }

      setGeneratedUrl(data.imageUrl);
      setStep('preview');
    } catch (error: any) {
      setGenerationError(error.message || 'Errore nella generazione dell\'avatar');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveAvatar = async () => {
    if (!profile || !selectedAvatar) return;

    setIsSaving(true);

    try {
      // Salva avatar nel profilo
      const { data, error } = await supabase
        .from('user_profiles')
        .update({
          avatar_id: selectedAvatar.id,
          avatar_customized_url: generatedUrl || null,
          avatar_customization: customization,
        })
        .eq('user_id', profile.user_id)
        .select()
        .single();

      if (error) throw error;

      setProfile(data);
      router.push('/dashboard');
    } catch (error) {
      console.error('Error saving avatar:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveWithoutGeneration = async () => {
    if (!profile || !selectedAvatar) return;

    setIsSaving(true);

    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .update({
          avatar_id: selectedAvatar.id,
          avatar_customized_url: null,
          avatar_customization: null,
        })
        .eq('user_id', profile.user_id)
        .select()
        .single();

      if (error) throw error;

      setProfile(data);
      router.push('/dashboard');
    } catch (error) {
      console.error('Error saving avatar:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8 pb-20 md:pb-8 max-w-5xl">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8 text-primary-600" />
            <h1 className="text-3xl font-bold text-gray-900">Il tuo Tutor AI</h1>
          </div>
          <p className="text-gray-600">
            Scegli il tutor con cui praticare le conversazioni e personalizzalo con l'AI
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-8">
          {[
            { key: 'select', label: '1. Scegli Tutor' },
            { key: 'customize', label: '2. Personalizza' },
            { key: 'preview', label: '3. Anteprima' },
          ].map((s, idx) => (
            <div key={s.key} className="flex items-center gap-2">
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  step === s.key
                    ? 'bg-primary-600 text-white'
                    : ['customize', 'preview'].includes(s.key) &&
                      step === 'preview' && s.key === 'customize'
                    ? 'bg-primary-100 text-primary-700'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step === 'preview' && s.key !== 'preview' && (
                  <Check className="w-4 h-4" />
                )}
                {s.label}
              </div>
              {idx < 2 && <ChevronRight className="w-4 h-4 text-gray-400" />}
            </div>
          ))}
        </div>

        {/* ═══════════════════════════════════ */}
        {/* STEP 1: SELEZIONE AVATAR           */}
        {/* ═══════════════════════════════════ */}
        {step === 'select' && (
          <div className="animate-fade-in">
            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="flex gap-2">
                <span className="text-sm font-medium text-gray-700 my-auto">Continente:</span>
                <button
                  onClick={() => setContinentFilter('all')}
                  className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                    continentFilter === 'all' ? 'bg-primary-600 text-white' : 'bg-white border text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Tutti 🌍
                </button>
                {continents.map((c) => (
                  <button
                    key={c}
                    onClick={() => setContinentFilter(c)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                      continentFilter === c ? 'bg-primary-600 text-white' : 'bg-white border text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {CONTINENT_LABELS[c]}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <span className="text-sm font-medium text-gray-700 my-auto">Genere:</span>
                {(['all', 'male', 'female'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setGenderFilter(g)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                      genderFilter === g ? 'bg-primary-600 text-white' : 'bg-white border text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {g === 'all' ? 'Tutti' : g === 'male' ? '👨 Uomo' : '👩 Donna'}
                  </button>
                ))}
              </div>
            </div>

            {/* Avatar Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
              {filteredAvatars.map((avatar) => (
                <div
                  key={avatar.id}
                  onClick={() => handleSelectAvatar(avatar)}
                  className={`relative cursor-pointer rounded-2xl p-4 flex flex-col items-center gap-3 transition-all duration-200 ${
                    selectedAvatar?.id === avatar.id
                      ? 'ring-4 ring-primary-600 bg-primary-50 shadow-lg scale-105'
                      : 'bg-white hover:shadow-md hover:scale-102 border border-gray-100'
                  }`}
                >
                  {/* Selected checkmark */}
                  {selectedAvatar?.id === avatar.id && (
                    <div className="absolute top-2 right-2 w-7 h-7 bg-primary-600 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}

                  {/* Avatar SVG */}
                  <AvatarSVG avatarId={avatar.id} size={100} />

                  {/* Info */}
                  <div className="text-center">
                    <p className="font-bold text-gray-900">{avatar.name}</p>
                    <p className="text-xs text-gray-500">{avatar.origin}</p>
                    <span className="text-xs mt-1 inline-block">
                      {CONTINENT_LABELS[avatar.continent]}
                    </span>
                  </div>

                  {/* Traits */}
                  <div className="flex flex-wrap gap-1 justify-center">
                    {avatar.personalityTraits.slice(0, 2).map((trait) => (
                      <span key={trait} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Selected avatar detail panel */}
            {selectedAvatar && (
              <Card className="mb-6 bg-gradient-to-r from-primary-50 to-purple-50 border border-primary-200">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <AvatarSVG avatarId={selectedAvatar.id} size={140} className="mx-auto md:mx-0 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-bold text-gray-900">{selectedAvatar.name}</h3>
                      <Badge variant="info">{selectedAvatar.origin}</Badge>
                      <Badge variant="default">
                        {selectedAvatar.gender === 'male' ? '👨 Uomo' : '👩 Donna'}
                      </Badge>
                    </div>
                    <p className="text-gray-700 mb-4">{selectedAvatar.description}</p>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-semibold text-gray-700 mb-2">✨ Personalità:</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedAvatar.personalityTraits.map((t) => (
                            <Badge key={t} variant="success">{t}</Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-700 mb-2">🗣️ Lingue parlate:</p>
                        <div className="flex flex-wrap gap-2">
                          {selectedAvatar.languagesSpoken.map((l) => (
                            <Badge key={l} variant="info">{l}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            <div className="flex justify-between">
              <Button variant="ghost" onClick={handleSaveWithoutGeneration} isLoading={isSaving} disabled={!selectedAvatar}>
                Usa senza personalizzare
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={() => setStep('customize')}
                disabled={!selectedAvatar}
              >
                Personalizza con AI →
              </Button>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════ */}
        {/* STEP 2: PERSONALIZZAZIONE          */}
        {/* ═══════════════════════════════════ */}
        {step === 'customize' && selectedAvatar && (
          <div className="animate-fade-in">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Preview column */}
              <div>
                <div className="sticky top-20">
                  <Card className="text-center">
                    <h3 className="text-lg font-semibold mb-4">Anteprima</h3>
                    {generatedUrl ? (
                      <img
                        src={generatedUrl}
                        alt="Avatar generato"
                        className="w-48 h-48 rounded-full mx-auto object-cover ring-4 ring-primary-300 shadow-xl"
                      />
                    ) : (
                      <AvatarSVG avatarId={selectedAvatar.id} size={192} className="mx-auto" />
                    )}
                    <div className="mt-4">
                      <p className="text-xl font-bold text-gray-900">{selectedAvatar.name}</p>
                      <p className="text-sm text-gray-500">{selectedAvatar.origin}</p>
                    </div>

                    {generationError && (
                      <div className="mt-4 p-3 bg-red-50 rounded-lg text-sm text-red-600">
                        {generationError}
                      </div>
                    )}
                  </Card>
                </div>
              </div>

              {/* Customization column */}
              <div className="space-y-6">
                <Card>
                  <h3 className="text-lg font-semibold mb-4">🎨 Personalizza il Tutor</h3>

                  {/* Hair Style */}
                  <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      💇 Stile Capelli
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {CUSTOMIZATION_OPTIONS.hairStyle.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => handleCustomizationChange('hairStyle', opt.value)}
                          className={`p-2 rounded-lg border text-sm transition-colors ${
                            customization.hairStyle === opt.value
                              ? 'border-primary-600 bg-primary-50 text-primary-700'
                              : 'border-gray-200 hover:border-gray-300 text-gray-700'
                          }`}
                        >
                          <div className="text-xl mb-1">{opt.emoji}</div>
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Outfit Style */}
                  <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      👕 Abbigliamento
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {CUSTOMIZATION_OPTIONS.outfitStyle.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => handleCustomizationChange('outfitStyle', opt.value)}
                          className={`p-2 rounded-lg border text-sm transition-colors flex items-center gap-2 ${
                            customization.outfitStyle === opt.value
                              ? 'border-primary-600 bg-primary-50 text-primary-700'
                              : 'border-gray-200 hover:border-gray-300 text-gray-700'
                          }`}
                        >
                          <span className="text-xl">{opt.emoji}</span>
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Accessories */}
                  <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ✨ Accessori (multipli)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {CUSTOMIZATION_OPTIONS.accessories.map((opt) => {
                        const isSelected = customization.accessories?.includes(opt.value as any);
                        return (
                          <button
                            key={opt.value}
                            onClick={() => handleToggleAccessory(opt.value)}
                            className={`p-2 rounded-lg border text-sm transition-colors flex items-center gap-2 ${
                              isSelected
                                ? 'border-primary-600 bg-primary-50 text-primary-700'
                                : 'border-gray-200 hover:border-gray-300 text-gray-700'
                            }`}
                          >
                            <span className="text-xl">{opt.emoji}</span>
                            {opt.label}
                            {isSelected && <Check className="w-4 h-4 ml-auto text-primary-600" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Background */}
                  <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      🖼️ Sfondo
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {CUSTOMIZATION_OPTIONS.background.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => handleCustomizationChange('background', opt.value)}
                          className={`p-2 rounded-lg border text-sm transition-colors ${
                            customization.background === opt.value
                              ? 'border-primary-600 bg-primary-50 text-primary-700'
                              : 'border-gray-200 hover:border-gray-300 text-gray-700'
                          }`}
                        >
                          <div className="text-xl mb-1">{opt.emoji}</div>
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mood */}
                  <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      😊 Espressione
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {CUSTOMIZATION_OPTIONS.mood.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => handleCustomizationChange('mood', opt.value)}
                          className={`p-2 rounded-lg border text-sm transition-colors flex items-center gap-2 ${
                            customization.mood === opt.value
                              ? 'border-primary-600 bg-primary-50 text-primary-700'
                              : 'border-gray-200 hover:border-gray-300 text-gray-700'
                          }`}
                        >
                          <span className="text-xl">{opt.emoji}</span>
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Cost note */}
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-700">
                    💡 La generazione AI usa DALL-E 3 (~$0.04 per immagine). Puoi anche
                    usare l'avatar base senza generare.
                  </p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap justify-between gap-4 mt-8">
              <Button variant="outline" onClick={() => setStep('select')}>
                <ChevronLeft className="w-4 h-4 mr-1" /> Torna alla selezione
              </Button>
              <div className="flex gap-3">
                <Button variant="secondary" onClick={handleSaveWithoutGeneration} isLoading={isSaving}>
                  Usa avatar base
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleGenerateAvatar}
                  isLoading={isGenerating}
                >
                  {isGenerating ? (
                    <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Generando...</>
                  ) : (
                    <><Sparkles className="w-5 h-5 mr-2" /> Genera con AI</>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════ */}
        {/* STEP 3: PREVIEW FINALE             */}
        {/* ═══════════════════════════════════ */}
        {step === 'preview' && selectedAvatar && (
          <div className="animate-fade-in max-w-2xl mx-auto">
            <Card className="text-center py-10">
              <div className="mb-6">
                {generatedUrl ? (
                  <img
                    src={generatedUrl}
                    alt="Il tuo avatar"
                    className="w-56 h-56 rounded-full mx-auto object-cover ring-4 ring-primary-400 shadow-2xl"
                  />
                ) : (
                  <AvatarSVG avatarId={selectedAvatar.id} size={224} className="mx-auto" />
                )}
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Ciao! Sono {selectedAvatar.name}! 👋
              </h2>
              <p className="text-gray-600 mb-2">{selectedAvatar.description}</p>
              <p className="text-sm text-gray-500 mb-8">
                Provengo da {selectedAvatar.origin} • {CONTINENT_LABELS[selectedAvatar.continent]}
              </p>

              <div className="flex flex-wrap gap-3 justify-center mb-8">
                {selectedAvatar.personalityTraits.map((t) => (
                  <Badge key={t} variant="success">{t}</Badge>
                ))}
              </div>

              <div className="bg-primary-50 rounded-xl p-4 mb-8 text-left">
                <p className="text-primary-800 italic text-sm">
                  "Sono qui per aiutarti a imparare attraverso conversazioni naturali e coinvolgenti.
                  Sarò il tuo compagno di pratica linguistica, correggerò i tuoi errori con gentilezza
                  e ti aiuterò a migliorare giorno dopo giorno. Iniziamo?"
                </p>
                <p className="text-primary-600 text-xs mt-2 text-right">— {selectedAvatar.name}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  onClick={() => {
                    setGeneratedUrl(null);
                    setStep('customize');
                  }}
                >
                  <RefreshCw className="w-4 h-4 mr-2" /> Rigenera
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleSaveAvatar}
                  isLoading={isSaving}
                >
                  <Check className="w-5 h-5 mr-2" /> Scegli {selectedAvatar.name}!
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
