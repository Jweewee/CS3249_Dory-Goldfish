import React from 'react';
import { theme } from '../../styles/theme';

interface MemoryChipProps {
  count?: number;
}

const MemoryChip: React.FC<MemoryChipProps> = ({ count = 1 }) => {
  return (
    <div style={styles.chip}>
      <span style={styles.icon}>💭</span>
      <span style={styles.text}>
        {count === 1 ? 'Memory' : `${count} memories`}
      </span>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  chip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: theme.spacing.xs,
    width: 'fit-content',
    height: '24px',
    padding: `4px 10px`,
    backgroundColor: theme.colors.ui.memoryChip,
    borderRadius: '12px',
    marginBottom: '6px',
  },
  icon: {
    fontSize: '14px',
    lineHeight: 1,
  },
  text: {
    fontSize: theme.typography.fontSize.caption,
    color: theme.colors.text.secondary,
    lineHeight: 1,
  },
};

export default MemoryChip;
