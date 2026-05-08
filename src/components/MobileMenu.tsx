"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION_CONFIG } from "./navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <div className={`mobile-menu-overlay ${isOpen ? "open" : ""}`} onClick={onClose}>
      <div className="mobile-menu-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="mobile-menu-close">
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <div style={{
              width: 32, height: 32,
              background: "var(--accent)",
              borderRadius: "10px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18"/>
              </svg>
            </div>
            <span className="mobile-menu-title">ChemiTrack</span>
          </div>
          <button className="mobile-menu-close-btn" onClick={onClose} aria-label="Tutup menu">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Nav Items */}
        {NAVIGATION_CONFIG.map((group) => (
          <div key={group.id} className="mobile-menu-group">
            {group.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`mobile-menu-item ${pathname === item.href ? "active" : ""}`}
                onClick={onClose}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
