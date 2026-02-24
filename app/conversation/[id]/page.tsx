'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { supabase } from '@/lib/supabase';
import { useUserStore } from '@/store/useUserStore';
import { Send, AlertCircle, CheckCircle, X } from 'lucide-react';
import type { Message, Conversation } from '@/lib/supabase';
import { AvatarDisplay } from '@/components/avatar/AvatarSVG';
import { BASE_AVATARS } from '@/lib/avatars';

export default function ConversationPage() {
  return (
    <ProtectedRoute>
      <ConversationContent />
    </ProtectedRoute>
  );
}

function ConversationContent() {
  const params = useParams();
  const conversationId = params.id as string;
  const { profile } = useUserStore();
  const router = useRouter();

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [scenario, setScenario] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadConversation();
    loadMessages();
  }, [conversationId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadConversation = async () => {
    try {
      const { data: conv, error } = await supabase
        .from('conversations')
        .select('*, scenarios(*)')
        .eq('id', conversationId)
        .single();

      if (error) throw error;

      setConversation(conv);
      setScenario(conv.scenarios);
    } catch (error) {
      console.error('Error loading conversation:', error);
    }
  };

  const loadMessages = async () => {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true });

      if (error) throw error;
      setMessages(data || []);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading || !profile) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');
    setIsLoading(true);

    try {
      // Save user message
      const { data: savedUserMessage, error: userError } = await supabase
        .from('messages')
        .insert({
          conversation_id: conversationId,
          role: 'user',
          content: userMessage,
        })
        .select()
        .single();

      if (userError) throw userError;

      setMessages((prev) => [...prev, savedUserMessage]);

      // Call AI API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId,
          message: userMessage,
          language: profile.learning_language,
          level: profile.level,
          scenarioPrompt: scenario?.prompt || '',
        }),
      });

      if (!response.ok) throw new Error('Failed to get AI response');

      const aiResponse = await response.json();

      // Save AI message with corrections
      const { data: savedAiMessage, error: aiError } = await supabase
        .from('messages')
        .insert({
          conversation_id: conversationId,
          role: 'assistant',
          content: aiResponse.message,
          corrections: aiResponse.corrections || null,
          new_words: aiResponse.newWords || null,
        })
        .select()
        .single();

      if (aiError) throw aiError;

      setMessages((prev) => [...prev, savedAiMessage]);

      // Update conversation stats
      await supabase
        .from('conversations')
        .update({
          message_count: messages.length + 2,
          corrections_count: (conversation?.corrections_count || 0) + (aiResponse.corrections?.length || 0),
        })
        .eq('id', conversationId);

      // Save new words to vocabulary
      if (aiResponse.newWords && aiResponse.newWords.length > 0) {
        for (const word of aiResponse.newWords) {
          await supabase.from('vocabulary').upsert({
            user_id: profile.user_id,
            word: word.word,
            translation: word.translation,
            language: profile.learning_language,
            context: word.context,
          });
        }

        // Update total words learned
        await supabase
          .from('user_profiles')
          .update({
            total_words_learned: profile.total_words_learned + aiResponse.newWords.length,
          })
          .eq('user_id', profile.user_id);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Errore nell\'invio del messaggio');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEndConversation = async () => {
    try {
      await supabase
        .from('conversations')
        .update({ ended_at: new Date().toISOString() })
        .eq('id', conversationId);

      // Update total conversations
      if (profile) {
        await supabase
          .from('user_profiles')
          .update({
            total_conversations: profile.total_conversations + 1,
          })
          .eq('user_id', profile.user_id);
      }

      router.push('/dashboard');
    } catch (error) {
      console.error('Error ending conversation:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navigation />

      {/* Header */}
      <div className="bg-white border-b px-4 py-3">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar tutor nell'header */}
            <AvatarDisplay
              avatarId={profile?.avatar_id || 'euro_m'}
              customizedUrl={profile?.avatar_customized_url || undefined}
              size={52}
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-semibold">
                  {profile?.avatar_id
                    ? BASE_AVATARS.find((a) => a.id === profile.avatar_id)?.name || 'Tutor AI'
                    : 'Tutor AI'}
                </h1>
                <span className="text-xl">{scenario?.icon || '💬'}</span>
              </div>
              <p className="text-xs text-gray-500">
                {scenario?.name} •{' '}
                {(scenario?.description || '').slice(0, 50)}
                {(scenario?.description || '').length > 50 ? '…' : ''}
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleEndConversation}>
            <X className="w-4 h-4 mr-1" />
            Termina
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto container mx-auto px-4 py-6 pb-24">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-end gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {/* Avatar tutor accanto al messaggio */}
              {message.role === 'assistant' && (
                <AvatarDisplay
                  avatarId={profile?.avatar_id || 'euro_m'}
                  customizedUrl={profile?.avatar_customized_url || undefined}
                  size={36}
                  className="flex-shrink-0 mb-1"
                />
              )}

              <div
                className={`max-w-[75%] ${
                  message.role === 'user'
                    ? 'bg-primary-600 text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl'
                    : 'bg-white rounded-tl-2xl rounded-tr-2xl rounded-br-2xl shadow-md'
                }`}
              >
                {/* Nome tutor sopra il messaggio AI */}
                {message.role === 'assistant' && (
                  <div className="px-4 pt-2 pb-0">
                    <span className="text-xs font-semibold text-primary-600">
                      {BASE_AVATARS.find((a) => a.id === (profile?.avatar_id || 'euro_m'))?.name || 'Tutor AI'}
                    </span>
                  </div>
                )}
                <div className="px-4 py-3">
                  <p className={message.role === 'user' ? 'text-white' : 'text-gray-900'}>
                    {message.content}
                  </p>
                </div>

                {/* Corrections */}
                {message.corrections && message.corrections.length > 0 && (
                  <div className="border-t border-gray-200 px-4 py-3 bg-yellow-50">
                    <p className="text-sm font-semibold text-yellow-800 mb-2 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      Correzioni
                    </p>
                    {message.corrections.map((correction: any, idx: number) => (
                      <div key={idx} className="text-sm mb-2 last:mb-0">
                        <div className="flex items-start gap-2">
                          <span className="text-red-600 line-through">{correction.original}</span>
                          <span>→</span>
                          <span className="text-green-600 font-medium">{correction.corrected}</span>
                        </div>
                        <p className="text-gray-700 text-xs mt-1 ml-2">{correction.explanation}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* New Words */}
                {message.new_words && message.new_words.length > 0 && (
                  <div className="border-t border-gray-200 px-4 py-3 bg-green-50">
                    <p className="text-sm font-semibold text-green-800 mb-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Nuove Parole
                    </p>
                    {message.new_words.map((word: any, idx: number) => (
                      <div key={idx} className="text-sm mb-1 last:mb-0">
                        <span className="font-medium text-gray-900">{word.word}</span>
                        <span className="text-gray-600"> - {word.translation}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 md:pb-4 pb-20">
        <div className="container mx-auto max-w-4xl">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Scrivi il tuo messaggio..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              disabled={isLoading}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              isLoading={isLoading}
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
