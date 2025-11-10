import React from 'react';
import { theme } from '../../styles/theme';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header style={styles.header}>
      <div style={styles.brand}>Dory</div>
      <button
        style={styles.menuButton}
        onClick={onMenuClick}
        aria-label="View conversation memories"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <line x1="3" y1="6" x2="21" y2="6" strokeWidth="2" strokeLinecap="round" />
          <line x1="3" y1="12" x2="21" y2="12" strokeWidth="2" strokeLinecap="round" />
          <line x1="3" y1="18" x2="21" y2="18" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </header>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  header: {
    height: theme.dimensions.header.height,
    padding: `0 ${theme.spacing.md}`,
    backgroundColor: theme.colors.primary.warmBeige,
    borderBottom: `1px solid ${theme.colors.border.default}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  brand: {
    fontSize: theme.typography.fontSize.h3,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
  },
  menuButton: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.colors.text.primary,
    cursor: 'pointer',
    transition: `opacity ${theme.animations.standard}`,
  },
};

export default Header;
