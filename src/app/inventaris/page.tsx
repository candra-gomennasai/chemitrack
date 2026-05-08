"use client";

import React, { useState } from 'react';

export default function InventarisPage() {
  const [showModal, setShowModal] = useState(false);


  const items = [
    { code: "ASA-001", batch: "ASA-001-B01", name: "Asam Klorida (HCl)", loc: "Rak A-01", unitSize: "500 ml", unitCount: 3, remaining: "1,250 ml", status: "Tersedia", expiry: "06 Jan 2026" },
    { code: "ETA-001", batch: "ETA-001-B01", name: "Etanol Absolut", loc: "Lemari P-02", unitSize: "1 L", unitCount: 5, remaining: "4,800 ml", status: "Tersedia", expiry: "06 Feb 2027" },
    { code: "NAT-001", batch: "NAT-001-B01", name: "Natrium Hidroksida (NaOH)", loc: "Rak B-05", unitSize: "1 kg", unitCount: 1, remaining: "150 g", status: "Hampir Habis", expiry: "06 Jan 2027" },
    { code: "ASA-001", batch: "ASA-001-B02", name: "Asam Klorida (HCl)", loc: "Rak A-02", unitSize: "500 ml", unitCount: 0, remaining: "0 ml", status: "Habis", expiry: "01 Dec 2024" },
  ];

  const getStatusBadge = (status: string) => {
    const colors = {
      "Tersedia": { bg: "rgba(34, 197, 94, 0.1)", text: "#22c55e" },
      "Hampir Habis": { bg: "rgba(245, 158, 11, 0.1)", text: "#f59e0b" },
      "Habis": { bg: "rgba(239, 68, 68, 0.1)", text: "#ef4444" },
      "Kadaluarsa": { bg: "rgba(239, 68, 68, 0.1)", text: "#ef4444" }
    };
    const style = colors[status as keyof typeof colors] || colors["Tersedia"];
    return <span className="badge" style={{ background: 'var(--bg-pill)', color: style.text, fontWeight: 600 }}>{status}</span>;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Stok Bahan Kimia</h1>
          <p>Pantau ketersediaan stok riil, sisa volume per unit, dan status kelaikan bahan secara real-time.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-secondary" style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}>Opname Stok</button>
        </div>
      </section>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ padding: '2rem', paddingBottom: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flexGrow: 1, maxWidth: '400px' }}>
            <span style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }}>🔍</span>
            <input type="text" placeholder="Cari Kode atau Nama Bahan..." style={{ paddingLeft: '3rem', borderRadius: '100px', width: '100%' }} />
          </div>
          <select style={{ minWidth: '180px', borderRadius: '100px', padding: '0.75rem 1.5rem', border: '1px solid var(--border)' }}>
            <option>Semua Status</option>
            <option>Tersedia</option>
            <option>Hampir Habis</option>
            <option>Habis</option>
            <option>Kadaluarsa</option>
          </select>
        </div>

        <div style={{ overflowX: 'auto', padding: '0 1rem 1rem 1rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Bahan Kimia</th>
                <th>ID Batch</th>
                <th>Lokasi</th>
                <th>Ukuran Unit</th>
                <th>Jumlah Unit</th>
                <th>Total Sisa Isi</th>
                <th>Status</th>
                <th>Masa Berlaku</th>
                <th style={{ textAlign: 'center' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i} className="table-row-hover">
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: 600 }}>{item.name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.code}</span>
                    </div>
                  </td>
                  <td>{item.batch}</td>
                  <td>{item.loc}</td>
                  <td>{item.unitSize}</td>
                  <td>
                    <span style={{ fontWeight: 600 }}>{item.unitCount}</span> <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Unit</span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{item.remaining}</td>
                  <td>{getStatusBadge(item.status)}</td>
                  <td style={{ color: item.status === 'Kadaluarsa' ? '#ef4444' : 'inherit' }}>{item.expiry}</td>
                  <td style={{ textAlign: 'center' }}>
                    <button className="table-action-btn" style={{ margin: '0 auto' }}>Gunakan</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>



      {/* Modal Tambah Batch Baru */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '950px', maxHeight: '95vh', overflowY: 'auto', padding: '2.5rem', borderRadius: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>Tambah Batch Baru</h2>
                <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Lengkapi detail informasi untuk batch kimia baru di bawah ini.</p>
              </div>
              <button onClick={() => setShowModal(false)} style={{ background: 'var(--bg-pill)', border: 'none', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>&times;</button>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {/* Checkbox Section */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--accent-soft)', borderRadius: '100px', border: '1px solid var(--border)', width: 'fit-content' }}>
                <input type="checkbox" id="new-def" style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                <label htmlFor="new-def" style={{ fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' }}>Buat definisi bahan kimia baru?</label>
              </div>

              {/* Grid Form Section */}
              <div className="form-grid-responsive">
                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Bahan Kimia (Kode)</label>
                <select><option>Pilih Kode Bahan...</option></select>

                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Nama Bahan Kimia</label>
                <input type="text" readOnly placeholder="Otomatis" style={{ opacity: 0.7 }} />

                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>ID Batch</label>
                <input type="text" defaultValue="B-579643" />

                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Suhu Penyimpanan</label>
                <input type="text" placeholder="Misal: 4°C - 8°C" />

                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Nomor Lot</label>
                <input type="text" />

                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Nomor Katalog</label>
                <input type="text" placeholder="Opsional" />

                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Lokasi Penyimpanan</label>
                <input type="text" placeholder="Misal: Lemari A1" />

                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Ukuran per Unit</label>
                <input type="number" defaultValue="1" />

                <div className="form-label-with-hint">
                  <label style={{ fontWeight: 600, fontSize: '0.9rem', display: 'block' }}>Satuan Ukuran Unit</label>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Dasar: N/A</span>
                </div>
                <input type="text" placeholder="Misal: ml, g, botol" />

                <div className="form-label-with-hint">
                  <label style={{ fontWeight: 600, fontSize: '0.9rem', display: 'block' }}>Jumlah Kontainer</label>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Dihitung otomatis</span>
                </div>
                <input type="number" defaultValue="0" />

                <div className="form-label-with-hint">
                  <label style={{ fontWeight: 600, fontSize: '0.9rem', display: 'block' }}>Stok Awal Batch</label>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Dalam satuan dasar</span>
                </div>
                <input type="number" defaultValue="0" />

                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Tanggal Masuk</label>
                <input type="date" defaultValue="2026-05-06" />

                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Tanggal Kadaluarsa</label>
                <input type="date" defaultValue="2026-05-06" />
              </div>

              {/* Full Width Section */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Catatan Tambahan (Opsional)</label>
                <textarea rows={3} style={{ borderRadius: '20px', padding: '1.25rem' }}></textarea>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)} style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}>Batal</button>
                <button type="button" className="btn-primary" onClick={() => setShowModal(false)} style={{ borderRadius: '100px', padding: '0.75rem 2.5rem' }}>Simpan Batch</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
