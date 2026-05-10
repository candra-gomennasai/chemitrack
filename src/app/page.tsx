"use client";

import React from 'react';
import { Card } from '@/components/ui/Card';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Section */}
      <section className="header-section">
        <div className="greeting">
          <h1>Beranda Dashboard</h1>
          <p>Ringkasan inventaris dan aktivitas laboratorium hari ini.</p>
        </div>

      </section>

      {/* Top Quick Stats - Unified Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: '1rem',
        width: '100%'
      }}>
        <Card variant="glass" style={{ borderLeft: '4px solid var(--accent)', padding: '1.25rem' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Total Bahan</span>
          <h2 style={{ fontSize: '1.75rem', margin: 0, fontWeight: 800 }}>842</h2>
        </Card>
        
        <Card variant="glass" style={{ borderLeft: '4px solid #8b5e4c', padding: '1.25rem' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Total Batch</span>
          <h2 style={{ fontSize: '1.75rem', margin: 0, fontWeight: 800 }}>1,284</h2>
        </Card>

        <Card variant="glass" style={{ borderLeft: '4px solid #ef4444', padding: '1.25rem' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Segera Kadaluarsa</span>
          <h2 style={{ fontSize: '1.75rem', margin: 0, color: '#ef4444', fontWeight: 800 }}>8</h2>
        </Card>

        <Card variant="glass" style={{ borderLeft: '4px solid #f59e0b', padding: '1.25rem' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Stok Rendah</span>
          <h2 style={{ fontSize: '1.75rem', margin: 0, color: '#f59e0b', fontWeight: 800 }}>14</h2>
        </Card>
      </div>

    </div>
  );
}
