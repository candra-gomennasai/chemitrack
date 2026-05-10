import React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function ProfilPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Profil Pengguna</h1>
          <p>Informasi akun dan riwayat aktivitas personal Anda di sistem ChemiTrack.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Badge variant="success">Akun Aktif</Badge>
          <Badge variant="info">Role: Supervisor</Badge>
        </div>
      </section>

      <div className="bento-grid">
        <div className="bento-col-8">
          <Card variant="default" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div
                style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--accent), #f59e0b)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                }}
              >
                AH
              </div>
              <div style={{ flex: 1, minWidth: '240px' }}>
                <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>Dr. Ahmad Hidayat</h2>
                <p style={{ margin: '0.35rem 0 0 0', color: 'var(--text-muted)' }}>Senior Lab Supervisor</p>
                <div style={{ marginTop: '0.85rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <Badge variant="neutral" size="sm">Analisis Organik</Badge>
                  <Badge variant="warning" size="sm">ID: EMP-2481</Badge>
                  <Badge variant="info" size="sm">Shift Pagi</Badge>
                </div>
              </div>
              <button className="btn-primary" style={{ justifyContent: 'center' }}>Edit Profil</button>
            </div>

            <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '1rem',
                }}
              >
                <div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>EMAIL</p>
                  <p style={{ margin: '0.35rem 0 0 0', fontWeight: 600 }}>ahmad.h@chemitrack.com</p>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>NOMOR TELEPON</p>
                  <p style={{ margin: '0.35rem 0 0 0', fontWeight: 600 }}>+62 812-9457-3321</p>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>TERAKHIR LOGIN</p>
                  <p style={{ margin: '0.35rem 0 0 0', fontWeight: 600 }}>Hari ini, 09:45</p>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>LOKASI KERJA</p>
                  <p style={{ margin: '0.35rem 0 0 0', fontWeight: 600 }}>Lab Pusat - Lantai 3</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="bento-col-4" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Card variant="glass" style={{ borderLeft: '4px solid var(--accent)', padding: '1.25rem' }}>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>AKTIVITAS HARI INI</p>
            <h3 style={{ margin: '0.4rem 0 0 0', fontSize: '1.65rem' }}>18</h3>
            <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.85rem' }}>12 validasi batch, 6 approval stok</p>
          </Card>

          <Card variant="glass" style={{ borderLeft: '4px solid #3b82f6', padding: '1.25rem' }}>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>TINGKAT KEPATUHAN</p>
            <h3 style={{ margin: '0.4rem 0 0 0', fontSize: '1.65rem', color: '#2563eb' }}>98.7%</h3>
            <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.85rem' }}>Audit checklist 30 hari terakhir</p>
          </Card>

          <Card variant="glass" style={{ borderLeft: '4px solid #f59e0b', padding: '1.25rem' }}>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700 }}>JADWAL BERIKUTNYA</p>
            <h3 style={{ margin: '0.4rem 0 0 0', fontSize: '1.1rem' }}>Safety Review</h3>
            <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.85rem' }}>Senin, 08:30 - Ruang QA-2</p>
          </Card>
        </div>
      </div>

      <Card variant="default" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ margin: 0 }}>Aktivitas Terbaru</h3>
            <p style={{ margin: '0.35rem 0 0 0', fontSize: '0.85rem' }}>Ringkasan jejak aktivitas akun selama 24 jam terakhir.</p>
          </div>
          <Badge variant="neutral">Update Otomatis</Badge>
        </div>

        <div style={{ marginTop: '1rem', display: 'grid', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', border: '1px solid var(--border)', borderRadius: '12px', padding: '0.9rem 1rem' }}>
            <span>Approval pengeluaran Etanol Absolut (LOT-B45)</span>
            <span style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>10:13</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', border: '1px solid var(--border)', borderRadius: '12px', padding: '0.9rem 1rem' }}>
            <span>Validasi registrasi batch baru NaOH</span>
            <span style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>09:32</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', border: '1px solid var(--border)', borderRadius: '12px', padding: '0.9rem 1rem' }}>
            <span>Revisi batas minimum stok kategori Asam</span>
            <span style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>08:57</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
