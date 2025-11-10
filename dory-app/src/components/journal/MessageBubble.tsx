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
    marginBottom: '12px',
    maxWidth: theme.dimensions.messageBubble.maxWidth,
  },
  bubble: {
    width: 'fit-content',
    maxWidth: '100%',
    wordWrap: 'break-word',
    lineHeight: theme.typography.lineHeight.veryLoose,
  },
  doryBubble: {
    backgroundColor: theme.colors.ui.doryMessageBg,
    padding: '12px 16px',
    borderRadius: '16px 16px 16px 4px',
    boxShadow: theme.shadows.sm,
  },
  userBubble: {
    backgroundColor: theme.colors.ui.userMessageBg,
    padding: '8px 0',
    alignSelf: 'flex-end',
  },
  text: {
    color: theme.colors.text.primary,
    margin: 0,
  },
};

export default MessageBubble;
