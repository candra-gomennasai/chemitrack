"use client";

import React, { useState } from 'react';
import { DatePicker } from '@/components/ui/DatePicker';

export default function InventarisPage() {
  const [showModal, setShowModal] = useState(false);
  const [entryDate, setEntryDate] = useState<Date | null>(new Date('2026-05-06'));
  const [expiryDate, setExpiryDate] = useState<Date | null>(new Date('2026-05-06'));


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

      <div className="card master-card-container">
        <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flexGrow: 1, maxWidth: '400px' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }}>🔍</span>
            <input type="text" placeholder="Cari Kode atau Nama Bahan..." style={{ paddingLeft: '2.5rem', borderRadius: '100px', width: '100%' }} />
          </div>
          <select style={{ minWidth: '180px', borderRadius: '100px', padding: '0.75rem 1.5rem', border: '1px solid var(--border)', background: 'var(--bg-pill)', fontSize: '0.9rem' }}>
            <option>Semua Status</option>
            <option>Tersedia</option>
            <option>Hampir Habis</option>
            <option>Habis</option>
            <option>Kadaluarsa</option>
          </select>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Bahan Kimia</th>
                <th>ID Batch</th>
                <th>Lokasi</th>
                <th>Unit</th>
                <th>Jumlah</th>
                <th>Sisa Isi</th>
                <th>Status</th>
                <th>EXP</th>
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
                  <td style={{ whiteSpace: 'nowrap' }}>{item.batch}</td>
                  <td>{item.loc}</td>
                  <td>{item.unitSize}</td>
                  <td>
                    <span style={{ fontWeight: 600 }}>{item.unitCount}</span> <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Unit</span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{item.remaining}</td>
                  <td>{getStatusBadge(item.status)}</td>
                  <td style={{ color: item.status === 'Kadaluarsa' ? '#ef4444' : 'inherit', whiteSpace: 'nowrap' }}>{item.expiry}</td>
                  <td style={{ textAlign: 'center' }}>
                    <button className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.75rem', borderRadius: '100px' }}>Gunakan</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah Batch Baru */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box" style={{ maxWidth: '950px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>Tambah Batch Baru</h2>
                <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Lengkapi detail informasi untuk batch kimia baru.</p>
              </div>
              <button onClick={() => setShowModal(false)} style={{ background: 'var(--bg-pill)', border: 'none', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>&times;</button>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1.25rem', background: 'var(--accent-soft)', borderRadius: '100px', border: '1px solid var(--border)', width: 'fit-content' }}>
                <input type="checkbox" id="new-def" style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                <label htmlFor="new-def" style={{ fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>Buat definisi bahan kimia baru?</label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                <div className="form-field">
                  <label>Bahan Kimia (Kode)</label>
                  <select><option>Pilih Kode Bahan...</option></select>
                </div>
                <div className="form-field">
                  <label>Nama Bahan Kimia</label>
                  <input type="text" readOnly placeholder="Otomatis" style={{ opacity: 0.7, background: 'var(--bg-page)' }} />
                </div>
                <div className="form-field">
                  <label>ID Batch</label>
                  <input type="text" defaultValue="B-579643" />
                </div>
                <div className="form-field">
                  <label>Suhu Penyimpanan</label>
                  <input type="text" placeholder="Misal: 4°C - 8°C" />
                </div>
                <div className="form-field">
                  <label>Nomor Lot</label>
                  <input type="text" />
                </div>
                <div className="form-field">
                  <label>Nomor Katalog</label>
                  <input type="text" placeholder="Opsional" />
                </div>
                <div className="form-field">
                  <label>Lokasi Penyimpanan</label>
                  <input type="text" placeholder="Misal: Lemari A1" />
                </div>
                <div className="form-field">
                  <label>Ukuran per Unit</label>
                  <input type="number" defaultValue="1" />
                </div>
                <div className="form-field">
                  <label>Satuan Ukuran Unit</label>
                  <input type="text" placeholder="Misal: ml, g, botol" />
                </div>
                <div className="form-field">
                  <label>Jumlah Kontainer</label>
                  <input type="number" defaultValue="0" />
                </div>
                <div className="form-field">
                  <label>Stok Awal Batch</label>
                  <input type="number" defaultValue="0" />
                </div>
                <div className="form-field">
                  <label>Tanggal Masuk</label>
                  <DatePicker 
                    value={entryDate} 
                    onChange={setEntryDate} 
                    placeholder="Pilih Tanggal Masuk" 
                  />
                </div>
                <div className="form-field">
                  <label>Tanggal Kadaluarsa</label>
                  <DatePicker 
                    value={expiryDate} 
                    onChange={setExpiryDate} 
                    placeholder="Pilih Tanggal Kadaluarsa" 
                  />
                </div>
              </div>

              <div className="form-field">
                <label>Catatan Tambahan (Opsional)</label>
                <textarea rows={3} style={{ borderRadius: '16px' }}></textarea>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Batal</button>
                <button type="button" className="btn-primary" onClick={() => setShowModal(false)}>Simpan Batch</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
