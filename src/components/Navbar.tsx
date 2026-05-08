"use client";

import React from 'react';

interface NavbarProps {
  onMenuOpen?: () => void; // triggers sidebar toggle
}

export default function Navbar({ onMenuOpen }: NavbarProps) {
  return (
    <nav className="navbar-container">
      <div className="navbar-left">
        {/* Hamburger — CSS: display:none on desktop, display:flex on mobile */}
        <button
          className="sidebar-toggle-btn"
          onClick={onMenuOpen}
          aria-label="Buka Menu"
          style={{ touchAction: 'manipulation' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </div>

      <div className="navbar-right-group">
        {/* Profile and ThemeSwitcher removed per user request */}
      </div>
    </nav>
  );
}