"use client";

import React, { useState, useEffect } from 'react';

export default function MasterSatuanPage() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showModal]);
  const [satuanList, setSatuanList] = useState([
    { id: 1, name: "Mililiter", symbol: "ml", category: "Volume" },
    { id: 2, name: "Liter", symbol: "L", category: "Volume" },
    { id: 3, name: "Gram", symbol: "g", category: "Berat" },
    { id: 4, name: "Kilogram", symbol: "kg", category: "Berat" },
    { id: 5, name: "Kit", symbol: "kit", category: "Paket" },
  ]);

  const [newSatuan, setNewSatuan] = useState({ name: "", symbol: "", category: "Volume" });

  const handleSave = () => {
    if (!newSatuan.name || !newSatuan.symbol) return;
    setSatuanList([...satuanList, { ...newSatuan, id: Date.now() }]);
    setShowModal(false);
    setNewSatuan({ name: "", symbol: "", category: "Volume" });
  };


  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Master Satuan Pengukuran</h1>
          <p>Kelola daftar satuan yang digunakan untuk inventaris dan stok minimum.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)} style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}>
          <span style={{ marginRight: '0.5rem' }}>⊕</span> Tambah Satuan Baru
        </button>
      </section>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ overflowX: 'auto', padding: '1rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Satuan</th>
                <th>Simbol/Singkatan</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {satuanList.map((item) => (
                <tr key={item.id} className="table-row-hover">
                  <td style={{ fontWeight: 500 }}>{item.name}</td>
                  <td><span style={{ fontWeight: 600, color: 'var(--text-main)', background: 'var(--bg-page)', border: '1px solid var(--border)', padding: '0.25rem 0.75rem', borderRadius: '100px', fontSize: 'var(--fs-xs)' }}>{item.symbol}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                       <button className="table-action-btn" title="Edit">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                      </button>
                      <button className="table-action-btn delete" title="Hapus">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah Satuan */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', padding: '3rem', borderRadius: '32px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>Tambah Satuan Baru</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'var(--bg-pill)', border: 'none', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>&times;</button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>Definisikan satuan baru untuk digunakan dalam sistem.</p>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Nama Satuan (Lengkap)</label>
                <input 
                  type="text" 
                  placeholder="Contoh: Miligram" 
                  value={newSatuan.name}
                  onChange={(e) => setNewSatuan({...newSatuan, name: e.target.value})}
                  style={{ borderRadius: '100px', padding: '1rem 1.5rem' }} 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Simbol/Singkatan</label>
                <input 
                  type="text" 
                  placeholder="Contoh: mg" 
                  value={newSatuan.symbol}
                  onChange={(e) => setNewSatuan({...newSatuan, symbol: e.target.value})}
                  style={{ borderRadius: '100px', padding: '1rem 1.5rem' }} 
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary" style={{ borderRadius: '100px', padding: '0.8rem 1.5rem' }}>Batal</button>
                <button type="button" onClick={handleSave} className="btn-primary" style={{ borderRadius: '100px', padding: '0.8rem 2rem' }}>Simpan Satuan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
