import React from 'react';
import { theme } from '../../styles/theme';
import type { Message } from '../../types';
import MemoryChip from '../common/MemoryChip';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isDory = message.type === 'dory';

  return (
    <div
      style={{
        ...styles.messageContainer,
        alignItems: isDory ? 'flex-start' : 'flex-end',
      }}
    >
      {isDory && message.memoryReferences && message.memoryReferences.length > 0 && (
        <MemoryChip count={message.memoryReferences.length} />
      )}

      <div
        style={{
          ...styles.bubble,
          ...(isDory ? styles.doryBubble : styles.userBubble),
        }}
      >
        <p style={{
          ...styles.text,
          fontSize: isDory ? theme.typography.fontSize.doryMessage : theme.typography.fontSize.userMessage,
          color: isDory ? theme.colors.text.primary : theme.colors.text.secondary,
        }}>
          {message.content}
        </p>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  messageContainer: {
    display: 'flex',
    flexDirection: 'column',
    marginBottom: '16px',
    maxWidth: theme.dimensions.messageBubble.maxWidth,
  },
  bubble: {
    width: 'fit-content',
    maxWidth: '100%',
    wordWrap: 'break-word',
    lineHeight: theme.typography.lineHeight.veryLoose,
  },
  doryBubble: {
    backgroundColor: 'rgba(245, 241, 235, 0.4)', // Very subtle, low opacity background
    padding: '12px 16px',
    borderRadius: '16px 16px 16px 4px',
    border: '1px solid rgba(201, 197, 188, 0.15)', // Faint border
  },
  userBubble: {
    backgroundColor: 'transparent', // No background - journal entry style
    padding: '4px 0',
    alignSelf: 'flex-end',
    borderLeft: 'none',
    fontStyle: 'normal',
  },
  text: {
    color: theme.colors.text.primary,
    margin: 0,
  },
};

export default MessageBubble;
