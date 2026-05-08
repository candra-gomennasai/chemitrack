"use client";

import { useState, useEffect } from "react";

export default function MobileBanner() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Only show on mobile screens
    const isMobile = window.innerWidth < 1024;
    const wasDismissed = sessionStorage.getItem("mobile-banner-dismissed");
    if (isMobile && !wasDismissed) {
      setShow(true);
    }
  }, []);

  const handleDismiss = () => {
    sessionStorage.setItem("mobile-banner-dismissed", "1");
    setDismissed(true);
    setShow(false);
  };

  if (!show || dismissed) return null;

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      zIndex: 99999,
      background: "rgba(0,0,0,0.75)",
      backdropFilter: "blur(8px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "1.5rem",
    }}>
      <div style={{
        background: "var(--bg-card)",
        borderRadius: "24px",
        padding: "2rem 1.75rem",
        maxWidth: "360px",
        width: "100%",
        border: "1px solid var(--border)",
        boxShadow: "0 24px 64px rgba(0,0,0,0.3)",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
        textAlign: "center",
      }}>
        {/* Icon */}
        <div style={{
          width: 64, height: 64,
          background: "var(--accent-soft)",
          borderRadius: "18px",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto",
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="14" x="2" y="3" rx="2"/>
            <path d="M8 21h8"/>
            <path d="M12 17v4"/>
          </svg>
        </div>

        {/* Title */}
        <div>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--text-main)", margin: 0 }}>
            Gunakan Mode Desktop
          </h2>
          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "0.5rem", lineHeight: 1.6 }}>
            ChemiTrack dirancang untuk layar desktop. Aktifkan <strong style={{ color: "var(--text-main)" }}>Desktop Mode</strong> di browser untuk pengalaman terbaik.
          </p>
        </div>

        {/* Steps */}
        <div style={{
          background: "var(--bg-page)",
          borderRadius: "14px",
          padding: "1rem",
          textAlign: "left",
          fontSize: "0.8rem",
          color: "var(--text-muted)",
          lineHeight: 1.8,
        }}>
          <div style={{ fontWeight: 700, color: "var(--text-main)", marginBottom: "0.5rem" }}>
            Cara aktifkan:
          </div>
          <div>1. Tap ⋮ (menu) di pojok kanan atas</div>
          <div>2. Pilih <strong style={{ color: "var(--text-main)" }}>"Situs desktop"</strong></div>
          <div style={{ marginTop: "0.5rem", color: "var(--accent)", fontSize: "0.75rem" }}>
            💡 Chrome: Menu → "Desktop site"
          </div>
        </div>

        {/* Dismiss */}
        <button
          onClick={handleDismiss}
          style={{
            background: "transparent",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            padding: "0.6rem 1rem",
            fontSize: "0.8rem",
            color: "var(--text-muted)",
            cursor: "pointer",
          }}
        >
          Lanjutkan tanpa desktop mode
        </button>
      </div>
    </div>
  );
}
