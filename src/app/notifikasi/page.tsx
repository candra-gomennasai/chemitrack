import React from 'react';

export default function NotifikasiPage() {
  const activities = [
    { status: 'status-danger', title: 'Stok Kritis: Asam Nitrat', description: 'Sisa stok di bawah 500ml. Segera lakukan pemesanan ulang.', time: '2 jam yang lalu', icon: '🚨' },
    { status: 'status-info', title: 'Pembaruan MSDS', description: 'Dokumen MSDS untuk Kloroform telah diperbarui ke versi 2024.', time: '5 jam yang lalu', icon: '📄' },
    { status: 'status-success', title: 'Audit Selesai', description: 'Laporan audit kepatuhan Q1 telah tersedia di menu Laporan.', time: 'Kemarin', icon: '✅' },
    { status: 'status-warning', title: 'Peringatan Suhu', description: 'Peringatan: Suhu penyimpanan reagen box B melewati batas normal.', time: 'Kemarin', icon: '🌡️' },
    { status: 'status-info', title: 'Pelatihan K3', description: 'Candra Pramudya telah mengunggah sertifikat pelatihan K3 baru.', time: '2 hari yang lalu', icon: '🎓' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Pusat Notifikasi</h1>
          <p>Daftar peringatan stok, pembaruan MSDS, dan pengumuman sistem.</p>
        </div>
        <button className="btn-secondary" style={{ fontSize: '0.8rem', padding: '0.6rem 1.2rem' }}>
          Tandai Semua Dibaca
        </button>
      </section>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {activities.map((item, i) => (
          <div key={i} className={`activity-item ${item.status}`} style={{ background: 'var(--bg-pill)', border: '1px solid var(--border)' }}>
            <div className="activity-icon">
              <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
            </div>
            <div style={{ flexGrow: 1 }}>
              <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-main)' }}>{item.title}</h4>
              <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.description}</p>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
              {item.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
