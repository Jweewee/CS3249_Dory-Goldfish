import React from 'react';
import { theme } from '../../styles/theme';
import type { ConversationSummary } from '../../types';

interface SummaryScreenProps {
  summary: ConversationSummary;
  onBack: () => void;
  onShare: () => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({ summary, onBack, onShare }) => {
  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <button style={styles.backButton} onClick={onBack} aria-label="Go back">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button style={styles.shareButton} onClick={onShare} aria-label="Share entry">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <polyline points="16 6 12 2 8 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="12" y1="2" x2="12" y2="15" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      {/* Content */}
      <div style={styles.content}>
        {/* Key Phrase */}
        <div style={styles.keyPhraseSection}>
          <div style={styles.emoji}>{summary.keyPhrase.emoji}</div>
          <h1 style={styles.keyPhraseText}>{summary.keyPhrase.text}</h1>
        </div>

        <div style={styles.divider} />

        {/* Reflection */}
        <div style={styles.reflectionSection}>
          <p style={styles.reflectionText}>{summary.reflection}</p>
        </div>

        <div style={styles.divider} />

        {/* Insight */}
        <div style={styles.insightSection}>
          <div style={styles.insightLabel}>
            <span style={styles.insightIcon}>💡</span>
            <span style={styles.insightLabelText}>INSIGHT</span>
          </div>
          <p style={styles.insightText}>{summary.insight}</p>
        </div>

        <div style={styles.divider} />

        {/* Goals */}
        {summary.goals.length > 0 && (
          <>
            <div style={styles.goalsSection}>
              <div style={styles.goalsHeader}>
                <span style={styles.goalsIcon}>🎯</span>
                <h2 style={styles.goalsTitle}>Goals</h2>
              </div>
              <ul style={styles.goalsList}>
                {summary.goals.map((goal) => (
                  <li key={goal.id} style={styles.goalItem}>
                    <strong>{goal.action}:</strong> {goal.description}
                  </li>
                ))}
              </ul>
            </div>

            <div style={styles.divider} />
          </>
        )}

        {/* Mood & Topics */}
        <div style={styles.moodTopicsSection}>
          <h3 style={styles.moodTopicsLabel}>Mood & Topics</h3>
          <div style={styles.tagContainer}>
            {[...summary.moods, ...summary.topics].map((tag, index) => (
              <span key={index} style={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.background.primary,
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    height: theme.dimensions.header.height,
    padding: `0 ${theme.spacing.md}`,
    backgroundColor: theme.colors.background.primary,
    borderBottom: `1px solid ${theme.colors.border.default}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.colors.text.primary,
    cursor: 'pointer',
  },
  shareButton: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.colors.text.secondary,
    cursor: 'pointer',
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: theme.spacing.md,
  },
  keyPhraseSection: {
    padding: `${theme.spacing.xl} ${theme.spacing.lg} ${theme.spacing.lg}`,
    backgroundColor: theme.colors.background.elevated,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
  },
  emoji: {
    fontSize: '32px',
    marginBottom: theme.spacing.sm,
  },
  keyPhraseText: {
    fontSize: theme.typography.fontSize.h2,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    lineHeight: theme.typography.lineHeight.normal,
    margin: 0,
  },
  divider: {
    width: '100%',
    height: '1px',
    backgroundColor: theme.colors.border.default,
    margin: `${theme.spacing.lg} 0`,
  },
  reflectionSection: {
    padding: `0 ${theme.spacing.sm}`,
  },
  reflectionText: {
    fontSize: theme.typography.fontSize.body,
    lineHeight: theme.typography.lineHeight.veryLoose,
    color: theme.colors.text.primary,
    textAlign: 'left',
    margin: 0,
  },
  insightSection: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.ui.doryMessageBg,
    borderRadius: theme.borderRadius.md,
    borderLeft: `4px solid ${theme.colors.primary.softTerracotta}`,
    margin: `0 ${theme.spacing.sm}`,
  },
  insightLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: '6px',
  },
  insightIcon: {
    fontSize: '20px',
  },
  insightLabelText: {
    fontSize: theme.typography.fontSize.caption,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.primary.mutedClay,
    letterSpacing: '0.5px',
  },
  insightText: {
    fontSize: '15px',
    lineHeight: theme.typography.lineHeight.loose,
    color: theme.colors.text.primary,
    fontStyle: 'italic',
    margin: 0,
  },
  goalsSection: {
    padding: `0 ${theme.spacing.sm}`,
  },
  goalsHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  goalsIcon: {
    fontSize: '20px',
  },
  goalsTitle: {
    fontSize: theme.typography.fontSize.h3,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: 0,
  },
  goalsList: {
    listStyle: 'disc',
    paddingLeft: '20px',
    margin: 0,
  },
  goalItem: {
    fontSize: '15px',
    lineHeight: theme.typography.lineHeight.veryLoose,
    color: theme.colors.text.primary,
    marginBottom: '12px',
  },
  moodTopicsSection: {
    padding: `0 ${theme.spacing.sm} ${theme.spacing.xl}`,
  },
  moodTopicsLabel: {
    fontSize: theme.typography.fontSize.bodySmall,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.secondary,
    marginBottom: '12px',
  },
  tagContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  tag: {
    padding: '6px 12px',
    backgroundColor: theme.colors.ui.memoryChip,
    borderRadius: '16px',
    fontSize: '13px',
    color: theme.colors.text.primary,
    border: `1px solid ${theme.colors.border.default}`,
  },
};

export default SummaryScreen;
