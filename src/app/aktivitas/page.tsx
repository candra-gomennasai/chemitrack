import React from 'react';

export default function AktivitasPage() {
  const activities = [
    { status: 'status-danger', title: 'Sisa stok di bawah 500ml. Segera lakukan pemesanan ulang.', time: '2 jam yang lalu', icon: '🚨' },
    { status: 'status-info', title: 'Dokumen MSDS untuk Kloroform telah diperbarui ke versi 2024.', time: '5 jam yang lalu', icon: '📄' },
    { status: 'status-success', title: 'Laporan audit kepatuhan Q1 telah tersedia di menu Laporan.', time: 'Kemarin', icon: '✅' },
    { status: 'status-warning', title: 'Peringatan: Suhu penyimpanan reagen box B melewati batas normal.', time: 'Kemarin', icon: '🌡️' },
    { status: 'status-info', title: 'Candra Pramudya telah mengunggah sertifikat pelatihan K3 baru.', time: '2 hari yang lalu', icon: '🎓' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Log & Notifikasi</h1>
          <p>Seluruh pembaruan sistem, peringatan stok, dan aktivitas kepatuhan laboratorium.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-secondary">Bersihkan Semua</button>
          <button className="btn-primary">Tandai Dibaca</button>
        </div>
      </section>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {activities.map((item, i) => (
          <div key={i} className={`activity-item ${item.status}`}>
            <div className="activity-icon">
              <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
            </div>
            <div style={{ flexGrow: 1 }}>
              <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600 }}>{item.title}</h4>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
              {item.time}
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', padding: '1rem' }}>
        <button className="btn-secondary" style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}>Muat Lebih Banyak</button>
      </div>
    </div>
  );
}
