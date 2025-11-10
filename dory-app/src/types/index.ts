// Type definitions for Dory App

export interface Message {
  id: string;
  type: 'user' | 'dory';
  content: string;
  timestamp: Date;
  memoryReferences?: Memory[];
}

export interface Memory {
  id: string;
  content: string;
  dateReferenced: Date;
  preview?: string;
}

export interface Goal {
  id: string;
  action: string;
  description: string;
  type: 'immediate' | 'recurring' | 'communication' | 'meta';
  createdAt: Date;
  completed?: boolean;
}

export interface ConversationSummary {
  id: string;
  keyPhrase: {
    emoji: string;
    text: string;
  };
  reflection: string;
  insight: string;
  moods: string[];
  topics: string[];
  goals: Goal[];
  conversationDate: Date;
}

export interface Conversation {
  id: string;
  messages: Message[];
  startedAt: Date;
  summary?: ConversationSummary;
}

export interface SuggestPrompt {
  id: string;
  text: string;
  category?: string;
}

export type Tab = 'journal' | 'insights' | 'goals' | 'past';

export interface AppState {
  currentTab: Tab;
  activeConversation: Conversation | null;
  memories: Memory[];
  isMemorySidebarOpen: boolean;
  isSuggestModalOpen: boolean;
  inputValue: string;
  isLoading: boolean;
}
