import React from 'react';
import { theme } from '../../styles/theme';

const LoadingDots: React.FC = () => {
  return (
    <div style={styles.container}>
      <span style={{ ...styles.dot, animationDelay: '0ms' }}>•</span>
      <span style={{ ...styles.dot, animationDelay: '200ms' }}>•</span>
      <span style={{ ...styles.dot, animationDelay: '400ms' }}>•</span>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    gap: '4px',
    alignItems: 'center',
    padding: `${theme.spacing.sm} 0`,
  },
  dot: {
    fontSize: '20px',
    color: theme.colors.text.tertiary,
    animation: 'fade 1s ease-in-out infinite',
    lineHeight: 1,
  },
};

// Add keyframes to global styles
const styleSheet = document.styleSheets[0];
const keyframes = `
  @keyframes fade {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 1; }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideInRight {
    from { transform: translateX(100%); }
    to { transform: translateX(0); }
  }
  @keyframes slideUpFromBottom {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }
`;
styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

export default LoadingDots;
