import React from 'react';

export default function PengaturanPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Pengaturan Laboratorium</h1>
          <p>Kelola identitas laboratorium, konfigurasi sistem, dan preferensi akun Anda.</p>
        </div>
      </section>

      <div className="bento-grid">
        <div className="card bento-col-8">
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span>🏢</span> Profil Laboratorium
          </h3>
          
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Nama Laboratorium</label>
              <input type="text" defaultValue="Lab Kimia Utama - Jakarta" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>ID Lisensi</label>
              <input type="text" defaultValue="ID-LAB-2024-001" disabled />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Lokasi</label>
                <select>
                  <option>Jakarta Selatan</option>
                  <option>Jakarta Utara</option>
                  <option>Jakarta Pusat</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Timezone</label>
                <select>
                  <option>Asia/Jakarta (GMT+7)</option>
                  <option>Asia/Makassar (GMT+8)</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
              <button className="btn-secondary">Batalkan</button>
              <button className="btn-primary">Simpan Perubahan</button>
            </div>
          </div>
        </div>

        <div className="card bento-col-4">
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span>🔐</span> Keamanan
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Pastikan akun Anda tetap aman dengan mengaktifkan otentikasi dua faktor.
          </p>
          <button className="btn-secondary" style={{ width: '100%', marginBottom: '1rem' }}>Ubah Password</button>
          <button className="btn-secondary" style={{ width: '100%', border: '1px solid #ff4444', color: '#ff4444' }}>Keluar dari Semua Perangkat</button>
        </div>
      </div>
    </div>
  );
}
