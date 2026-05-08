import React from 'react';

export default function ProfilPage() {
  return (
    <>
      <section className="header-section">
        <div className="greeting">
          <h1>Profil Pengguna</h1>
          <p>Informasi akun dan riwayat aktivitas personal Anda di sistem ChemiTrack.</p>
        </div>
      </section>

      <div className="card" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ width: '120px', height: '120px', background: 'var(--accent-soft)', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
          👨‍🔬
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Dr. Ahmad Hidayat</h2>
        <p style={{ color: 'var(--text-muted)' }}>Senior Lab Supervisor</p>
        
        <div style={{ marginTop: '2rem', textAlign: 'left', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Email</span>
            <span style={{ fontWeight: 600 }}>ahmad.h@chemitrack.com</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Departemen</span>
            <span style={{ fontWeight: 600 }}>Analisis Organik</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Terakhir Login</span>
            <span style={{ fontWeight: 600 }}>Hari ini, 09:45 AM</span>
          </div>
        </div>

        <button className="btn-primary" style={{ marginTop: '2rem', width: '100%', justifyContent: 'center' }}>Edit Profil</button>
      </div>
    </>
  );
}
