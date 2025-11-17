import { NextRequest, NextResponse } from 'next/server';
import { generateConversationResponse } from '@/lib/openai';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const { conversationId, message, language, level, scenarioPrompt } = await request.json();

    // Get conversation history
    const { data: messages } = await supabase
      .from('messages')
      .select('role, content')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true })
      .limit(10); // Limit to last 10 messages for context

    // Format messages for OpenAI
    const chatHistory = messages?.map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    })) || [];

    // Add current user message
    chatHistory.push({
      role: 'user',
      content: message,
    });

    // Generate AI response
    const response = await generateConversationResponse(
      chatHistory,
      language,
      level,
      scenarioPrompt
    );

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate response' },
      { status: 500 }
    );
  }
}
