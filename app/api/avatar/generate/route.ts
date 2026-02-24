import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { buildCustomAvatarPrompt, BASE_AVATARS, AvatarCustomization } from '@/lib/avatars';
import { supabase } from '@/lib/supabase';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { avatarId, customization, userId } = await request.json();

    if (!avatarId || !userId) {
      return NextResponse.json(
        { error: 'avatarId e userId sono richiesti' },
        { status: 400 }
      );
    }

    // Trova l'avatar base
    const baseAvatar = BASE_AVATARS.find((a) => a.id === avatarId);
    if (!baseAvatar) {
      return NextResponse.json(
        { error: 'Avatar non trovato' },
        { status: 404 }
      );
    }

    // Costruisci il prompt con personalizzazioni
    const prompt = customization
      ? buildCustomAvatarPrompt(baseAvatar, customization as AvatarCustomization)
      : baseAvatar.dallePrompt;

    // Genera l'immagine con DALL-E 3
    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: prompt,
      n: 1,
      size: '1024x1024',
      quality: 'standard',
      style: 'vivid',
    });

    const imageUrl = response.data[0].url;

    if (!imageUrl) {
      throw new Error('DALL-E non ha restituito un URL immagine');
    }

    // Salva la personalizzazione nel profilo utente
    const { error: updateError } = await supabase
      .from('user_profiles')
      .update({
        avatar_id: avatarId,
        avatar_customized_url: imageUrl,
        avatar_customization: customization || null,
      })
      .eq('user_id', userId);

    if (updateError) {
      console.error('Error saving avatar:', updateError);
      // Non bloccare la risposta anche se il salvataggio fallisce
    }

    return NextResponse.json({
      success: true,
      imageUrl,
      prompt, // Utile per debug
    });
  } catch (error: any) {
    console.error('Avatar generation error:', error);

    // Gestione errori specifici OpenAI
    if (error.code === 'billing_hard_limit_reached') {
      return NextResponse.json(
        { error: 'Limite di spesa OpenAI raggiunto. Controlla il tuo account.' },
        { status: 429 }
      );
    }

    if (error.code === 'content_policy_violation') {
      return NextResponse.json(
        { error: 'Il prompt non è consentito. Prova una personalizzazione diversa.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: error.message || 'Errore nella generazione dell\'avatar' },
      { status: 500 }
    );
  }
}
