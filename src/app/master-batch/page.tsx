"use client";

import React, { useState, useEffect } from 'react';
import { SearchableDropdown } from '@/components/ui/SearchableDropdown';

export default function MasterBatchPage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedBahan, setSelectedBahan] = useState("Pilih Bahan Kimia...");
  const [selectedSatuan, setSelectedSatuan] = useState("ml");

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showModal]);

  const materialToCode = {
    "Asam Klorida (HCl)": "ASA-001",
    "Natrium Hidroksida (NaOH)": "NAT-001",
    "Etanol Absolut": "ETA-001"
  };

  const [batchList, setBatchList] = useState([
    { id: "ASA-001-B01", material: "Asam Klorida (HCl)", lotNumber: "LOT-A12", catalogNo: "CAT-10293", unitSize: "500 ml", storageTemp: "2-8°C", location: "Rak A-01", mfgDate: "2024-01-10", expDate: "2026-01-10", manufacturer: "Merck KGaA", notes: "Segel utuh" },
    { id: "ETA-001-B01", material: "Etanol Absolut", lotNumber: "LOT-B45", catalogNo: "CAT-20456", unitSize: "1 L", storageTemp: "Suhu Ruang", location: "Lemari P-02", mfgDate: "2023-11-15", expDate: "2025-11-15", manufacturer: "Sigma-Aldrich", notes: "-" },
    { id: "NAT-001-B01", material: "Natrium Hidroksida (NaOH)", lotNumber: "LOT-C78", catalogNo: "CAT-30789", unitSize: "1 kg", storageTemp: "Kering", location: "Rak B-05", mfgDate: "2024-02-01", expDate: "2027-02-01", manufacturer: "IndoLab", notes: "Hati-hati korosif" },
  ]);

  const generateBatchId = (materialName: string) => {
    const matCode = materialToCode[materialName as keyof typeof materialToCode] || "UNKNOWN";
    if (matCode === "UNKNOWN") return "---";
    
    const count = batchList.filter(b => b.material === materialName).length + 1;
    return `${matCode}-B${count.toString().padStart(2, '0')}`;
  };

  const bahanOptions = [
    { label: "Asam Klorida (HCl)", value: "Asam Klorida (HCl)" },
    { label: "Natrium Hidroksida (NaOH)", value: "Natrium Hidroksida (NaOH)" },
    { label: "Etanol Absolut", value: "Etanol Absolut" },
  ];

  const satuanOptions = [
    { label: "ml", value: "ml" },
    { label: "L", value: "L" },
    { label: "g", value: "g" },
    { label: "kg", value: "kg" },
    { label: "kit", value: "kit" },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1 style={{ fontWeight: 800 }}>Master Batch & Lot</h1>
          <p>Registrasi dan pelacakan batch produksi untuk memastikan ketertelusuran bahan kimia.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)} style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}>
          <span style={{ marginRight: '0.5rem' }}>⊕</span> Registrasi Batch Baru
        </button>
      </section>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ padding: '2rem', paddingBottom: '1rem' }}>
          <div style={{ position: 'relative', maxWidth: '400px' }}>
            <span style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }}>🔍</span>
            <input type="text" placeholder="Cari ID Batch atau No. Lot..." style={{ paddingLeft: '3rem', borderRadius: '100px', fontSize: '0.9rem' }} />
          </div>
        </div>

        <div className="table-container" style={{ padding: '0 1rem 1rem 1rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Batch</th>
                <th>Bahan Kimia</th>
                <th>No. Lot</th>
                <th>No. Katalog</th>
                <th>Ukuran Unit</th>
                <th>Suhu Simpan</th>
                <th>Lokasi</th>
                <th>Tanggal MFG</th>
                <th>Tanggal EXP</th>
                <th>Produsen</th>
                <th>Catatan</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {batchList.map((item, i) => (
                <tr key={i} className="table-row-hover">
                  <td>{item.id}</td>
                  <td style={{ fontWeight: 600 }}>{item.material}</td>
                  <td><span className="badge badge-pill">{item.lotNumber}</span></td>
                  <td>{item.catalogNo}</td>
                  <td>{item.unitSize}</td>
                  <td>{item.storageTemp}</td>
                  <td>{item.location}</td>
                   <td style={{ color: 'var(--text-muted)' }}>{item.mfgDate}</td>
                   <td>{item.expDate}</td>
                  <td>{item.manufacturer}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{item.notes}</td>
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

      {/* Modal Registrasi Batch */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '900px', padding: '3rem', borderRadius: '32px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)', position: 'relative', overflowY: 'auto', maxHeight: '90vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 800 }}>Registrasi Batch Baru</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'var(--bg-pill)', border: 'none', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>&times;</button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '2.5rem' }}>Masukkan detail batch untuk pelacakan *compliance* dan kualitas.</p>

            <div className="modal-content-wrapper">
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Pilih Bahan Kimia</label>
                    <SearchableDropdown 
                      options={bahanOptions}
                      placeholder="Pilih Bahan Kimia..."
                      onSelect={setSelectedBahan}
                      defaultValue={selectedBahan}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>ID Batch (Otomatis)</label>
                    <input 
                      type="text" 
                      disabled 
                      value={generateBatchId(selectedBahan)} 
                      style={{ borderRadius: '12px', padding: '1rem 1.5rem', background: 'var(--bg-pill)', color: 'var(--accent)', fontWeight: 700, border: 'none' }} 
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Satuan Dasar</label>
                    <SearchableDropdown 
                      options={satuanOptions}
                      placeholder="Pilih Satuan..."
                      onSelect={setSelectedSatuan}
                      defaultValue={selectedSatuan}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Nomor Katalog</label>
                    <input type="text" placeholder="Contoh: CAT-10293" style={{ borderRadius: '12px', padding: '1rem 1.5rem', border: '1px solid var(--border)' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Nomor Lot (Produksi)</label>
                    <input type="text" placeholder="Contoh: LOT-Z99" style={{ borderRadius: '12px', padding: '1rem 1.5rem', border: '1px solid var(--border)' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Ukuran Unit</label>
                    <input type="text" placeholder="Contoh: 500" style={{ borderRadius: '12px', padding: '1rem 1.5rem', border: '1px solid var(--border)' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Tanggal Produksi (MFG)</label>
                    <input type="date" style={{ borderRadius: '12px', padding: '1rem 1.5rem', border: '1px solid var(--border)' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Tanggal Kadaluarsa (EXP)</label>
                    <input type="date" style={{ borderRadius: '12px', padding: '1rem 1.5rem', border: '1px solid var(--border)' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Suhu Penyimpanan</label>
                    <input type="text" placeholder="Contoh: 2-8°C" style={{ borderRadius: '12px', padding: '1rem 1.5rem', border: '1px solid var(--border)' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Lokasi Penyimpanan</label>
                    <input type="text" placeholder="Contoh: Rak A-01" style={{ borderRadius: '12px', padding: '1rem 1.5rem', border: '1px solid var(--border)' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Produsen / Suplier</label>
                    <input type="text" placeholder="Contoh: Merck, Sigma, dll." style={{ borderRadius: '12px', padding: '1rem 1.5rem', border: '1px solid var(--border)' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Catatan Tambahan</label>
                  <textarea placeholder="Masukkan catatan atau keterangan khusus mengenai batch ini..." style={{ borderRadius: '24px', padding: '1rem 1.5rem', border: '1px solid var(--border)', minHeight: '80px', resize: 'none' }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                  <button type="button" onClick={() => setShowModal(false)} className="btn-secondary" style={{ borderRadius: '100px', padding: '0.8rem 2rem' }}>Batal</button>
                  <button type="button" onClick={() => setShowModal(false)} className="btn-primary" style={{ borderRadius: '100px', padding: '0.8rem 2.5rem' }}>Simpan Batch</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
