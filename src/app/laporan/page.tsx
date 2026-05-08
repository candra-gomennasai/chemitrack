import React from 'react';

export default function LaporanPage() {
  return (
    <>
      <section className="header-section">
        <div className="greeting">
          <h1>Laporan & Analitik</h1>
          <p>Analisis mendalam mengenai pengeluaran, penggunaan bahan, dan efisiensi operasional.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-secondary">Ekspor PDF</button>
          <button className="btn-primary">Generate Report Baru</button>
        </div>
      </section>

      <div className="bento-grid">
        <div className="card" style={{ gridColumn: 'span 12' }}>
          <h3>Tren Penggunaan Tahunan</h3>
          <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', gap: '20px', marginTop: '2rem' }}>
             {[30, 45, 60, 40, 80, 95, 70, 85, 60, 40, 55, 75].map((h, i) => (
               <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                 <div style={{ height: `${h}%`, background: 'var(--accent)', borderRadius: '8px', opacity: 0.8 }}></div>
                 <span style={{ fontSize: '0.7rem', textAlign: 'center', color: 'var(--text-muted)' }}>{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</span>
               </div>
             ))}
          </div>
        </div>

        <div className="card" style={{ gridColumn: 'span 6' }}>
          <h3>Top 5 Bahan Terpakai</h3>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
            {['Etanol', 'Asam Nitrat', 'Kloroform', 'Methanol', 'NaOH'].map((item, i) => (
              <li key={i} style={{ padding: '0.8rem 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                <span>{item}</span>
                <span style={{ fontWeight: 600 }}>{80 - i*10}%</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card" style={{ gridColumn: 'span 6' }}>
          <h3>Ringkasan Anggaran</h3>
          <div style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Sisa Anggaran Q2</span>
              <span style={{ fontWeight: 600 }}>Rp 45.000.000</span>
            </div>
            <div style={{ height: '12px', background: '#f0f0f0', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ width: '65%', height: '100%', background: '#10b981' }}></div>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1rem' }}>Penggunaan anggaran efisien, 35% penghematan dari periode sebelumnya.</p>
          </div>
        </div>
      </div>
    </>
  );
}
