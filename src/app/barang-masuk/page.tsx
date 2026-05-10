"use client";

import React, { useState, useEffect } from 'react';
import { DatePicker } from '@/components/ui/DatePicker';

export default function BarangMasukPage() {
  const [showModal, setShowModal] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [selectedBatch, setSelectedBatch] = useState("Pilih Batch...");
  const [selectedUnit, setSelectedUnit] = useState("Pilih Unit...");
  const [selectedPetugas, setSelectedPetugas] = useState("Pilih Petugas...");
  const [mfgDate, setMfgDate] = useState<Date | null>(null);
  const [expDate, setExpDate] = useState<Date | null>(null);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showModal]);


  const batchData = {
    "ASA-001-B01": { 
      name: "Asam Klorida (HCl)", 
      unit: "ml", 
      units: [
        { id: "ASA-001-B01-01", stock: "500 ml", original: "500 ml" },
        { id: "ASA-001-B01-02", stock: "150 ml", original: "500 ml" }
      ] 
    },
    "ETA-001-B01": { 
      name: "Etanol Absolut", 
      unit: "ml", 
      units: [
        { id: "ETA-001-B01-01", stock: "500 ml", original: "500 ml" }
      ] 
    },
    "NAT-001-B01": { 
      name: "Natrium Hidroksida (NaOH)", 
      unit: "g", 
      units: [
        { id: "NAT-001-B01-01", stock: "1 kg", original: "1 kg" },
        { id: "NAT-001-B01-02", stock: "1 kg", original: "1 kg" },
        { id: "NAT-001-B01-03", stock: "400 g", original: "1 kg" }
      ] 
    },
  };

  const batchOptions = Object.keys(batchData);
  const petugasOptions = ["Admin Lab", "John Doe", "Jane Smith"];

  const currentBatchInfo = batchData[selectedBatch as keyof typeof batchData] || { name: "", unit: "-" };

  const transactions = [
    { id: "IN-20240501", date: "2024-05-01 09:15", name: "Asam Klorida (HCl)", batch: "ASA-001-B01", qty: "500 ml", user: "Admin Lab", source: "PO-88293" },
    { id: "IN-20240502", date: "2024-05-02 14:30", name: "Etanol Absolut", batch: "ETA-001-B01", qty: "2 L", user: "Supervisor", source: "PO-88294" },
    { id: "IN-20240503", date: "2024-05-03 10:00", name: "Natrium Hidroksida (NaOH)", batch: "NAT-001-B01", qty: "1 kg", user: "Admin Lab", source: "Internal Transfer" },
  ];

  interface CustomDropdownProps {
    id: string;
    selected: string;
    setSelected: (val: string) => void;
    options: any[];
    label: string;
    placeholder: string;
  }

  const CustomDropdown = ({ id, selected, setSelected, options, label, placeholder }: CustomDropdownProps) => {
    const isOpen = openDropdownId === id;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', position: 'relative' }}>
        <label style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-main)' }}>{label}</label>
        <div 
          onClick={(e) => { e.stopPropagation(); setOpenDropdownId(isOpen ? null : id); }}
          style={{ 
            borderRadius: '12px', padding: '0.85rem 1.25rem', background: 'white', 
            border: isOpen ? '2px solid var(--accent)' : '1px solid var(--border)',
            cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            transition: 'all 0.2s ease', color: selected === placeholder ? 'var(--text-muted)' : 'var(--text-main)',
            fontWeight: selected === placeholder ? 400 : 500
          }}
        >
          <span style={{ fontSize: '0.95rem' }}>{selected}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transition: '0.3s', transform: isOpen ? 'rotate(180deg)' : 'none' }}><path d="m6 9 6 6 6-6"/></svg>
        </div>
        {isOpen && (
          <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'white', borderRadius: '12px', marginTop: '0.4rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', border: '1px solid var(--border)', zIndex: 100, maxHeight: '200px', overflowY: 'auto', padding: '0.4rem' }}>
            {options.map((opt) => {
              const val = typeof opt === 'string' ? opt : opt.id;
              const labelText = typeof opt === 'string' ? opt : `${opt.id} (Sisa: ${opt.stock})`;
              return (
                <div 
                  key={val} 
                  onClick={() => { setSelected(val); setOpenDropdownId(null); }} 
                  style={{ padding: '0.75rem 1rem', borderRadius: '8px', cursor: 'pointer', transition: '0.2s', fontSize: '0.9rem', fontWeight: 500, display: 'flex', justifyContent: 'space-between' }} 
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-pill)'} 
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <span>{val}</span>
                  {typeof opt !== 'string' && (
                    <span style={{ color: opt.stock === opt.original ? '#22c55e' : 'var(--text-muted)', fontSize: '0.8rem', fontWeight: opt.stock === opt.original ? 600 : 500 }}>
                      {opt.stock === opt.original ? 'Segel' : 'Sisa'}: {opt.stock}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1 style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'var(--accent)', color: 'white', width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 2v20"/><path d="m5 9 7-7 7 7"/></svg>
            </div>
            Log Barang Masuk
          </h1>
          <p>Monitor mutasi stok kimia yang masuk ke laboratorium secara real-time.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)} style={{ borderRadius: '12px', padding: '0.85rem 2rem' }}>
          <span style={{ marginRight: '0.5rem' }}>⊕</span> Catat Penerimaan
        </button>
      </section>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ padding: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', borderBottom: '1px solid var(--border)' }}>
          <div style={{ position: 'relative', flexGrow: 1, maxWidth: '350px' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }}>🔍</span>
            <input type="text" placeholder="Cari ID Transaksi..." style={{ paddingLeft: '2.5rem', borderRadius: '10px', width: '100%', border: '1px solid var(--border)' }} />
          </div>
        </div>

        <div className="table-container" style={{ padding: '0 1rem 1rem 1rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Transaksi</th>
                <th>Waktu</th>
                <th>Bahan</th>
                <th>ID Batch</th>
                <th>Jumlah</th>
                <th>Petugas</th>
                <th>Catatan</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((item) => (
                <tr key={item.id} className="table-row-hover">
                  <td>{item.id}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{item.date}</td>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td>{item.batch}</td>
                  <td style={{ fontWeight: 600, color: '#22c55e' }}>+ {item.qty}</td>
                  <td>{item.user}</td>
                  <td style={{ color: 'var(--text-muted)', fontStyle: 'italic', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>-</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '1rem' }} onClick={() => setOpenDropdownId(null)}>
          <div className="card" style={{ width: '100%', maxWidth: '550px', padding: 0, borderRadius: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.15)', maxHeight: '90vh', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }} onClick={e => e.stopPropagation()}>
            <div style={{ padding: '1.75rem 1.25rem', overflowY: 'auto', flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>Catat Barang Masuk</h2>
                <button onClick={() => { setShowModal(false); setSelectedBatch("Pilih Batch..."); setSelectedUnit("Pilih Unit..."); }} style={{ color: 'var(--text-muted)', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
              </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <CustomDropdown 
                  id="batch"
                  selected={selectedBatch}
                  setSelected={(val) => { setSelectedBatch(val); setSelectedUnit("Pilih Unit..."); }}
                  options={batchOptions}
                  label="Pilih ID Batch"
                  placeholder="Pilih Batch..."
                />

                <CustomDropdown 
                  id="unit"
                  selected={selectedUnit}
                  setSelected={setSelectedUnit}
                  options={currentBatchInfo.units || []}
                  label="Pilih Unit Spesifik"
                  placeholder="Pilih Unit..."
                />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <label style={{ fontWeight: 600, fontSize: '0.85rem' }}>Nama Bahan</label>
                  <input type="text" readOnly value={currentBatchInfo.name} placeholder="Otomatis terisi..." style={{ borderRadius: '12px', padding: '0.85rem 1.25rem', background: 'var(--bg-pill)', border: 'none', color: 'var(--text-main)', fontWeight: 600 }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <label style={{ fontWeight: 600, fontSize: '0.85rem' }}>Jumlah Masuk</label>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <input type="number" placeholder="0" style={{ borderRadius: '12px', padding: '0.85rem 1.25rem', border: '1px solid var(--border)', flexGrow: 1 }} />
                    <div style={{ borderRadius: '12px', width: '80px', background: 'var(--bg-pill)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--accent)', fontSize: '0.9rem' }}>{currentBatchInfo.unit}</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.85rem' }}>MFG Date</label>
                    <DatePicker value={mfgDate} onChange={setMfgDate} placeholder="Pilih Tgl" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <label style={{ fontWeight: 600, fontSize: '0.85rem' }}>EXP Date</label>
                    <DatePicker value={expDate} onChange={setExpDate} placeholder="Pilih Tgl" />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <label style={{ fontWeight: 600, fontSize: '0.85rem' }}>Sumber / Referensi</label>
                  <input type="text" placeholder="PO-XXXX atau Supplier" style={{ borderRadius: '12px', padding: '0.85rem 1.25rem', border: '1px solid var(--border)' }} />
                </div>

                <CustomDropdown 
                  id="petugas"
                  selected={selectedPetugas}
                  setSelected={setSelectedPetugas}
                  options={petugasOptions}
                  label="Petugas Pelaksana"
                  placeholder="Pilih Petugas..."
                />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <label style={{ fontWeight: 600, fontSize: '0.85rem' }}>Catatan Tambahan</label>
                  <textarea placeholder="Keterangan opsional..." style={{ borderRadius: '12px', padding: '1rem 1.25rem', border: '1px solid var(--border)', minHeight: '80px', resize: 'none' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                  <button type="button" onClick={() => setShowModal(false)} className="btn-secondary" style={{ borderRadius: '12px', padding: '0.85rem' }}>Batal</button>
                  <button type="button" onClick={() => setShowModal(false)} className="btn-primary" style={{ borderRadius: '12px', padding: '0.85rem', justifyContent: 'center' }}>Simpan Log</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
