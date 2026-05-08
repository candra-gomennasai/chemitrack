"use client";

import React from 'react';
import { useTheme } from '@/context/ThemeContext';

/**
 * ThemeSwitcher Component
 * Allows users to toggle between available application themes.
 * Designed as a minimalist horizontal pill matching the enterprise UI.
 */
export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const themes = [
    { id: 'light', color: '#ff6b3d', label: 'Light' },
    { id: 'dark', color: '#6366f1', label: 'Dark' },
    { id: 'cyan', color: '#06b6d4', label: 'Cyan' },
    { id: 'orange', color: '#f97316', label: 'Orange' },
  ] as const;

  return (
    <div className="theme-pill-horizontal">
      {themes.map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          className={`theme-btn-item ${theme === t.id ? 'active' : ''}`}
          style={{ '--theme-color': t.color } as React.CSSProperties}
          title={`Switch to ${t.label} Theme`}
          aria-label={`${t.label} Theme`}
        >
          <span className="theme-color-preview" />
        </button>
      ))}
    </div>
  );
};
