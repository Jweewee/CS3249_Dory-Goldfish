import React from 'react';
import { theme } from '../styles/theme';

const InsightsScreen: React.FC = () => {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Insights</h1>
      </header>

      <div style={styles.content}>
        <div style={styles.placeholder}>
          <span style={styles.icon}>💡</span>
          <p style={styles.text}>Your insights will appear here</p>
          <p style={styles.subtitle}>
            Pattern recognition, emotional trends, and weekly summaries coming soon
          </p>
        </div>
      </div>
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
  },
  header: {
    height: theme.dimensions.header.height,
    padding: `0 ${theme.spacing.md}`,
    display: 'flex',
    alignItems: 'center',
    borderBottom: `1px solid ${theme.colors.border.default}`,
  },
  title: {
    fontSize: theme.typography.fontSize.h2,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: 0,
  },
  content: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
  },
  placeholder: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing.md,
    textAlign: 'center',
  },
  icon: {
    fontSize: '64px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '20px',
  },
  text: {
    fontSize: theme.typography.fontSize.body,
    color: theme.colors.text.secondary,
    margin: 0,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.tertiary,
    margin: 0,
  },
};

export default InsightsScreen;
