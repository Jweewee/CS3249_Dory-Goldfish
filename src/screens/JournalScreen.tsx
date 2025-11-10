import React, { useState } from 'react';
import { theme } from '../styles/theme';
import Header from '../components/layout/Header';
import MemorySidebar from '../components/layout/MemorySidebar';
import ConversationArea from '../components/journal/ConversationArea';
import InputArea from '../components/journal/InputArea';
import SuggestModal from '../components/journal/SuggestModal';
import { Message, Memory, SuggestPrompt } from '../types';

interface JournalScreenProps {
  onFinishEntry: () => void;
}

const JournalScreen: React.FC<JournalScreenProps> = ({ onFinishEntry }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isMemorySidebarOpen, setIsMemorySidebarOpen] = useState(false);
  const [isSuggestModalOpen, setIsSuggestModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Mock memories - will be replaced with actual API integration
  const mockMemories: Memory[] = [
    {
      id: '1',
      content: 'You mentioned feeling overwhelmed with work deadlines and struggling to set boundaries with your manager.',
      dateReferenced: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      preview: 'You mentioned feeling overwhelmed with work deadlines...',
    },
    {
      id: '2',
      content: 'You shared that painting used to bring you joy and you were considering picking it up again.',
      dateReferenced: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      preview: 'You shared that painting used to bring you joy...',
    },
  ];

  // Mock suggest prompts
  const mockPrompts: SuggestPrompt[] = [
    { id: '1', text: 'What\'s something that made you smile today?' },
    { id: '2', text: 'Is there something weighing on your mind right now?' },
    { id: '3', text: 'What would you like to feel more of in your life?' },
    { id: '4', text: 'Tell me about a moment when you felt truly yourself recently.' },
  ];

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate Dory's response (will be replaced with actual API call)
    setTimeout(() => {
      const doryResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'dory',
        content: getDoryResponse(userMessage.content),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, doryResponse]);
      setIsLoading(false);
    }, 1500);
  };

  // Mock Dory response generator
  const getDoryResponse = (userInput: string): string => {
    const responses = [
      "That sounds really meaningful. What does that feel like for you?",
      "I hear you. It's completely understandable to feel that way. How long have you been feeling this?",
      "That's an insightful observation. I'm curious what made you think of that now?",
      "It sounds like there's a lot going on. What part of this is weighing on you most?",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSelectPrompt = (promptText: string) => {
    setInputValue(promptText);
  };

  const getCurrentDate = () => {
    const now = new Date();
    return now.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).toUpperCase();
  };

  return (
    <div style={styles.container}>
      <Header onMenuClick={() => setIsMemorySidebarOpen(true)} />

      <div style={styles.dateBar}>
        <span style={styles.dateText}>{getCurrentDate()}</span>
      </div>

      <ConversationArea messages={messages} isLoading={isLoading} />

      <InputArea
        value={inputValue}
        onChange={setInputValue}
        onSend={handleSendMessage}
        onSuggest={() => setIsSuggestModalOpen(true)}
        onFinish={onFinishEntry}
        disabled={isLoading}
        hasMessages={messages.length > 0}
      />

      <MemorySidebar
        isOpen={isMemorySidebarOpen}
        memories={mockMemories}
        onClose={() => setIsMemorySidebarOpen(false)}
      />

      <SuggestModal
        isOpen={isSuggestModalOpen}
        prompts={mockPrompts}
        onSelectPrompt={handleSelectPrompt}
        onClose={() => setIsSuggestModalOpen(false)}
      />
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.colors.background.primary,
    position: 'relative',
  },
  dateBar: {
    height: theme.dimensions.dateBar.height,
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: theme.dimensions.header.height,
    backgroundColor: theme.colors.background.primary,
    zIndex: 50,
  },
  dateText: {
    fontSize: theme.typography.fontSize.caption,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.secondary,
    letterSpacing: '0.5px',
  },
};

export default JournalScreen;
