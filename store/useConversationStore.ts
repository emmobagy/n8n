import { create } from 'zustand';
import { Message } from '@/lib/supabase';

interface ConversationState {
  messages: Message[];
  isLoading: boolean;
  currentScenario: string | null;
  addMessage: (message: Message) => void;
  setMessages: (messages: Message[]) => void;
  setLoading: (isLoading: boolean) => void;
  setScenario: (scenario: string) => void;
  clearConversation: () => void;
}

export const useConversationStore = create<ConversationState>((set) => ({
  messages: [],
  isLoading: false,
  currentScenario: null,
  addMessage: (message) => set((state) => ({
    messages: [...state.messages, message]
  })),
  setMessages: (messages) => set({ messages }),
  setLoading: (isLoading) => set({ isLoading }),
  setScenario: (scenario) => set({ currentScenario: scenario }),
  clearConversation: () => set({ messages: [], currentScenario: null }),
}));
