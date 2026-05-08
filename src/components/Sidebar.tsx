"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION_CONFIG } from "./navigation";

const GROUP_LABELS: Record<string, string> = {
  brand: 'Beranda',
  inventory: 'Master Data',
  'stock-main': 'Inventaris',
  mutasi: 'Mutasi Stok',
  laporan: 'Laporan',
  analisis: 'Analisis',
};

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

/**
 * Sidebar — CSS controls mobile vs desktop rendering.
 * Close button: CSS shows only on mobile (≤680px).
 * Edge tab:     CSS shows only on desktop (≥681px).
 */
export default function Sidebar({ isOpen, onToggle, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Sidebar panel */}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-hidden'}`}>

        {/* Header: brand + close button */}
        <div className="sidebar-header-row">
          <div className="sidebar-brand-block">
            <div className="sidebar-logo-mark">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/>
              </svg>
            </div>
            <span className="sidebar-brand-name">ChemiTrack</span>
          </div>

          {/* Close button — CSS: display:none on desktop, display:flex on mobile */}
          <button
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Tutup menu"
            style={{ touchAction: 'manipulation' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Navigation groups */}
        <nav className="sidebar-nav">
          {NAVIGATION_CONFIG.map((group) => (
            <div key={group.id} className="sidebar-section">
              <span className="sidebar-section-label">{GROUP_LABELS[group.id] ?? group.id}</span>
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`sidebar-nav-item ${pathname === item.href ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <span className="sidebar-nav-text">{item.label}</span>
                  {pathname === item.href && <span className="sidebar-active-dot" />}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        {/* Sidebar Footer: Profile Section */}
        <div className="sidebar-footer">
          <div className="profile-pill">
            <div className="profile-avatar">CG</div>
            <div className="profile-details">
              <span className="profile-name">Candra G.</span>
              <span className="profile-role">Admin • ChemiTrack</span>
            </div>
            <div className="profile-chevron">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </div>
          </div>
        </div>
      </aside>

      {/* Premium edge tab — CSS: display:none on mobile, visible on desktop */}
      <button
        className={`sidebar-edge-tab ${isOpen ? 'open' : 'closed'}`}
        style={{ left: isOpen ? 'calc(1.5rem + 220px - 14px)' : '0px' }}
        onClick={onToggle}
        aria-label={isOpen ? 'Sembunyikan Sidebar' : 'Tampilkan Sidebar'}
        title={isOpen ? 'Sembunyikan Sidebar' : 'Tampilkan Sidebar'}
      >
        <span className="sidebar-edge-tab-track">
          <svg className="sidebar-edge-tab-chevron" width="12" height="12"
            viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </span>
      </button>
    </>
  );
}
