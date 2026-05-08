import React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';

/**
 * Dashboard Home Page
 * Displays a high-level overview of inventory metrics, critical alerts, and usage trends.
 * Uses Atomic UI components for consistent design and accessibility.
 */
export default function Home() {
  return (
    <>
      {/* Header Section: Contextual greeting and period selector */}
      <section className="header-section">
        <div className="greeting">
          <h1>Selamat pagi, Candra</h1>
          <p>
            Pantau tingkat stok bahan kimia, kelola kepatuhan MSDS, dan lacak pergerakan material berbahaya dari pusat kendali laboratorium Anda.
          </p>
        </div>

      </section>

      {/* Main Bento Grid: Data visualization and key metrics */}
      <div className="bento-grid">
        
        {/* Inventory Summary Card */}
        <Card className="bento-col-4" variant="default">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <span style={{ color: 'var(--text-muted)', fontSize: 'var(--fs-sm)' }}>Total Nilai Inventaris</span>
              <h2 style={{ fontSize: 'var(--fs-h1)', margin: '0.5rem 0' }}>Rp 1.42M</h2>
              <Badge variant="success" size="sm">↑ 8.4% vs bulan lalu</Badge>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn-primary" aria-label="Tambah Bahan Baru">
                <span>⊕</span> Tambah Bahan
              </button>
              <button className="btn-secondary" aria-label="Lihat Laporan Lengkap">
                Lihat Laporan
              </button>
            </div>

            <div style={{ marginTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ fontWeight: 600, fontSize: 'var(--fs-sm)' }}>Bahan Kimia Kritis | 12 item</span>
                <button className="pill-btn" aria-label="Menu Opsi">•••</button>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { name: 'Asam Nitrat', status: 'Segera Kedaluwarsa', badge: 'danger' },
                  { name: 'Natrium Sianida', status: 'Stok Rendah', badge: 'warning' },
                  { name: 'Kloroform', status: 'Stabil', badge: 'success' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem', borderRadius: 'var(--radius-lg)', background: 'var(--bg-page)', border: '1px solid var(--border)' }}>
                    <div style={{ width: '40px', height: '40px', background: 'var(--bg-pill)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>🧪</div>
                    <div style={{ flexGrow: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 'var(--fs-sm)' }}>{item.name}</div>
                      <Badge variant={item.badge as any} size="sm">{item.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Stats Grid */}
        <div className="bento-col-4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <Card className="bento-col-2" variant="accent">
            <span style={{ fontSize: 'var(--fs-xs)', opacity: 0.8 }}>Material Berbahaya</span>
            <h3 style={{ fontSize: 'var(--fs-h1)', margin: '0.5rem 0' }}>412 <span style={{ fontSize: 'var(--fs-base)' }}>Unit</span></h3>
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.4rem 0.8rem', borderRadius: '100px', display: 'inline-block', fontSize: 'var(--fs-xs)', fontWeight: 600 }}>
              ↑ 12% bulan ini
            </div>
            <div style={{ position: 'absolute', right: '-10px', top: '-10px', fontSize: '5rem', opacity: 0.1 }}>⚠️</div>
          </Card>

          <Card className="bento-col-1">
            <span style={{ color: 'var(--text-muted)', fontSize: 'var(--fs-xs)' }}>Kepatuhan</span>
            <h3 style={{ fontSize: 'var(--fs-h2)', margin: '0.5rem 0' }}>98.2%</h3>
            <Badge variant="success" size="sm">↑ 2%</Badge>
          </Card>

          <Card className="bento-col-1">
            <span style={{ color: 'var(--text-muted)', fontSize: 'var(--fs-xs)' }}>Tugas Aktif</span>
            <h3 style={{ fontSize: 'var(--fs-h2)', margin: '0.5rem 0' }}>14</h3>
            <span style={{ color: 'var(--text-muted)', fontSize: 'var(--fs-xs)' }}>Menunggu Persetujuan</span>
          </Card>

          <Card className="bento-col-2">
            <ProgressBar 
              value={84} 
              label="Kesehatan Penyimpanan" 
              subLabel="Tersedia: 1,200L"
            />
          </Card>
        </div>

        {/* Usage Trend Chart */}
        <Card className="bento-col-4">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: 'var(--fs-h3)', fontWeight: 600 }}>Penggunaan Bahan</h3>
              <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-muted)' }}>Tren Konsumsi vs. Stok Ulang</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <div style={{ width: '8px', height: '8px', background: 'var(--accent)', borderRadius: '50%' }}></div>
              <span style={{ fontSize: 'var(--fs-xs)', fontWeight: 600 }}>Penggunaan</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '220px', paddingBottom: '20px' }} aria-hidden="true">
            {[60, 45, 80, 55, 90, 70, 85, 40].map((h, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px', height: '100%', justifyContent: 'flex-end' }}>
                <div 
                  style={{ height: `${h}%`, minHeight: '20px' }} 
                  className="progress-fill bar-hover" 
                  title={`Level: ${h}%`}
                />
                <div 
                  style={{ height: `${h/2.5}%`, background: 'var(--text-main)', borderRadius: '6px 6px 12px 12px', opacity: 0.9 }} 
                />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--fs-xs)', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            {['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu'].map(m => <span key={m}>{m}</span>)}
          </div>
        </Card>

      </div>
    </>
  );
}
