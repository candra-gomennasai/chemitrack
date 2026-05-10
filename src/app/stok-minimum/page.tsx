"use client";

import React, { useState, useEffect } from 'react';

export default function StokMinimumPage() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showModal]);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedBahan, setSelectedBahan] = useState("Pilih bahan kimia dari katalog...");
  

  const lowStockItems = [
    { code: "ASA-001-B01", name: "Asam Klorida (HCl)", min: 1000, unit: "ml" },
    { code: "ETA-001-B01", name: "Etanol Absolut", min: 1000, unit: "ml" },
    { code: "RAG-001-B01", name: "Reagen XYZ", min: 5, unit: "kit" },
    { code: "MET-001-B01", name: "Metanol HPLC Grade", min: 1000, unit: "L" },
    { code: "KAL-001-B01", name: "Kalium Permanganat (KMnO4)", min: 500, unit: "g" },
    { code: "AIR-001-B01", name: "Air Deionisasi", min: 1000, unit: "L" },
  ];

  const bahanOptions = [
    "Asam Klorida (HCl)",
    "Etanol Absolut",
    "Metanol HPLC Grade",
    "Kalium Permanganat (KMnO4)",
    "Air Deionisasi"
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Master Stok Minimum</h1>
          <p>Atur ambang batas stok minimum untuk peringatan otomatis ketersediaan bahan.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)} style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}>
          <span style={{ marginRight: '0.5rem' }}>⊕</span> Set Threshold Baru
        </button>
      </section>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ padding: '2rem', paddingBottom: '1rem' }}>
          <div style={{ position: 'relative', maxWidth: '400px' }}>
            <span style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }}>🔍</span>
            <input type="text" placeholder="Cari kode atau nama bahan..." style={{ paddingLeft: '3rem', borderRadius: '100px', fontSize: '0.9rem' }} />
          </div>
        </div>

        <div style={{ overflowX: 'auto', padding: '0 1rem 1rem 1rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Batch</th>
                <th>Nama Bahan</th>
                <th style={{ textAlign: 'right' }}>Stok Minimum</th>
                <th>Satuan Dasar</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {lowStockItems.map((item, i) => (
                <tr key={i} className="table-row-hover">
                  <td style={{ fontWeight: 600 }}>{item.code}</td>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}>{item.min}</td>
                  <td>{item.unit}</td>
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

      {/* Modal Tambah Stok Minimum */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '600px', padding: '3rem', borderRadius: '32px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 800 }}>Tambah Stok Minimum Baru</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'var(--bg-pill)', border: 'none', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>&times;</button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '2.5rem' }}>Tentukan ambang batas persediaan untuk bahan kimia terpilih.</p>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)' }}>Bahan Kimia</label>
                
                {/* Custom Premium Dropdown */}
                <div 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  style={{ 
                    borderRadius: '100px', 
                    padding: '1rem 1.5rem', 
                    background: 'white', 
                    border: dropdownOpen ? '2px solid var(--accent)' : '1px solid var(--border)',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all 0.2s ease',
                    color: selectedBahan.includes("Pilih") ? 'var(--text-muted)' : 'var(--text-main)',
                    fontWeight: selectedBahan.includes("Pilih") ? 400 : 600
                  }}
                >
                  <span>{selectedBahan}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transition: '0.3s', transform: dropdownOpen ? 'rotate(180deg)' : 'none' }}><path d="m6 9 6 6 6-6"/></svg>
                </div>

                {dropdownOpen && (
                  <div style={{ 
                    position: 'absolute', 
                    top: '100%', 
                    left: 0, 
                    right: 0, 
                    background: 'white', 
                    borderRadius: '24px', 
                    marginTop: '0.5rem', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)', 
                    border: '1px solid var(--border)',
                    zIndex: 10,
                    maxHeight: '200px',
                    overflowY: 'auto',
                    padding: '0.5rem'
                  }}>
                    {bahanOptions.map((opt) => (
                      <div 
                        key={opt}
                        onClick={() => {
                          setSelectedBahan(opt);
                          setDropdownOpen(false);
                        }}
                        style={{ 
                          padding: '0.75rem 1.25rem', 
                          borderRadius: '100px', 
                          cursor: 'pointer',
                          transition: '0.2s',
                          fontSize: '0.9rem',
                          fontWeight: 500
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-pill)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        {opt}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)' }}>Stok Minimum (dalam Satuan Dasar)</label>
                <input type="number" defaultValue="0" style={{ borderRadius: '100px', padding: '1rem 1.5rem', border: '1px solid var(--border)' }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary" style={{ borderRadius: '100px', padding: '0.8rem 2rem' }}>Batal</button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-primary" style={{ borderRadius: '100px', padding: '0.8rem 2.5rem' }}>Simpan Data</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
