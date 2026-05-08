"use client";

import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Start false (safe default: sidebar closed on mobile)
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // On desktop: restore last preference (default: open)
    if (!window.matchMedia('(max-width: 680px)').matches) {
      const saved = localStorage.getItem('ct-sidebar');
      setIsOpen(saved !== 'false'); // default true on desktop
    }
    // On mobile: stays false (drawer closed by default) ✓
  }, []);

  const toggle = () => {
    setIsOpen(prev => {
      const next = !prev;
      // Persist desktop preference only
      if (!window.matchMedia('(max-width: 680px)').matches) {
        localStorage.setItem('ct-sidebar', String(next));
      }
      return next;
    });
  };

  const close = () => setIsOpen(false);

  return (
    <div className={`dashboard-container ${isOpen ? 'sidebar-is-open' : 'sidebar-is-closed'}`}>
      <Sidebar isOpen={isOpen} onToggle={toggle} onClose={close} />

      <main className="main-content">
        {/* onMenuOpen passed so Navbar shows hamburger on mobile */}
        <Navbar onMenuOpen={toggle} />
        {children}
      </main>

      {/* Overlay — CSS hides this on desktop */}
      {isOpen && (
        <div
          className="mobile-overlay-active"
          onClick={close}
        />
      )}
    </div>
  );
}
