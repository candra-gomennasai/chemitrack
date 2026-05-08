import React from 'react';

export default function KepatuhanPage() {
  return (
    <>
      <section className="header-section">
        <div className="greeting">
          <h1>Pusat Kepatuhan</h1>
          <p>Status audit, sertifikasi laboratorium, dan standar keselamatan kerja.</p>
        </div>
      </section>

      <div className="bento-grid">
        <div className="card" style={{ gridColumn: 'span 8' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Daftar Cek Kepatuhan Tahunan</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { task: 'Kalibrasi Timbangan Digital', status: 'Selesai', color: '#10b981' },
              { task: 'Pembaruan Izin Penyimpanan B3', status: 'Dalam Proses', color: '#f59e0b' },
              { task: 'Pelatihan K3 Staf Baru', status: 'Belum Mulai', color: 'var(--text-muted)' },
              { task: 'Inspeksi Alat Pemadam Api (APAR)', status: 'Selesai', color: '#10b981' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid var(--border)' }}>
                <span>{item.task}</span>
                <span style={{ fontWeight: 600, color: item.color }}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ gridColumn: 'span 4', background: '#fafafa' }}>
          <h3>Skor Kepatuhan</h3>
          <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--accent)', margin: '1.5rem 0' }}>A+</div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Laboratorium Anda memenuhi 98% standar regulasi lingkungan dan keselamatan.</p>
        </div>
      </div>
    </>
  );
}
