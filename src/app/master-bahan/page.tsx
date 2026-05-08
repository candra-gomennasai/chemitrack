"use client";

import React, { useState, useEffect } from 'react';
import { SearchableDropdown } from '@/components/ui/SearchableDropdown';

export default function MasterBahanPage() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showModal]);

  const [bahanList, setBahanList] = useState([
    { code: "CHEM001", name: "Asam Klorida (HCl)", category: "Asam", unit: "ml", description: "Cairan bening, sangat korosif." },
    { code: "CHEM002", name: "Natrium Hidroksida (NaOH)", category: "Basa", unit: "kg", description: "Padatan putih, higroskopis." },
    { code: "CHEM003", name: "Etanol Absolut", category: "Pelarut", unit: "ml", description: "Cairan mudah terbakar, kemurnian >99%." },
  ]);

  const [newBahan, setNewBahan] = useState({
    name: "",
    category: "Asam",
    unit: "ml",
    description: ""
  });

  const categoryOptions = [
    { label: "Asam", value: "Asam" },
    { label: "Basa", value: "Basa" },
    { label: "Solvent", value: "Solvent" },
    { label: "Garam", value: "Garam" },
    { label: "Oksidator", value: "Oksidator" },
  ];

  const unitOptions = [
    { label: "ml", value: "ml" },
    { label: "L", value: "L" },
    { label: "g", value: "g" },
    { label: "kg", value: "kg" },
    { label: "kit", value: "kit" },
  ];

  const generateCode = (name: string) => {
    if (!name || name.length < 2) return "---";
    const prefix = name.replace(/\s/g, '').substring(0, 3).toUpperCase();
    const count = bahanList.filter(b => b.code.startsWith(prefix)).length + 1;
    const suffix = count.toString().padStart(3, '0');
    return `${prefix}-${suffix}`;
  };

  const handleSave = () => {
    if (!newBahan.name) return;
    const code = generateCode(newBahan.name);
    setBahanList([...bahanList, { ...newBahan, code }]);
    setShowModal(false);
    setNewBahan({ name: "", category: "Asam", unit: "ml", description: "" });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1 style={{ fontWeight: 800 }}>Master Bahan Kimia</h1>
          <p>Kelola katalog utama bahan kimia dan generate kode referensi otomatis.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)} style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}>
          <span style={{ marginRight: '0.5rem' }}>⊕</span> Tambah Katalog Bahan
        </button>
      </section>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ padding: '2rem', paddingBottom: '1rem' }}>
          <div style={{ position: 'relative', maxWidth: '400px' }}>
            <span style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }}>🔍</span>
            <input type="text" placeholder="Cari bahan dalam katalog..." style={{ paddingLeft: '3rem', borderRadius: '100px', fontSize: '0.9rem' }} />
          </div>
        </div>

        <div style={{ overflowX: 'auto', padding: '0 1rem 1rem 1rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Kode</th>
                <th>Nama Bahan</th>
                <th>Kategori</th>
                <th>Satuan Default</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {bahanList.map((item, i) => (
                <tr key={i} className="table-row-hover">
                  <td><span className="badge badge-pill">{item.code}</span></td>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td>{item.category}</td>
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

      {/* Modal Tambah Bahan Baru */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '800px', padding: '3rem', borderRadius: '32px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)', position: 'relative', overflowY: 'auto', maxHeight: '90vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 800 }}>Daftarkan Bahan Baru</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'var(--bg-pill)', border: 'none', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>&times;</button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '2.5rem' }}>Masukkan detail bahan. Kode referensi akan di-generate secara otomatis.</p>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Nama Bahan Kimia</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Asam Asetat Glacial" 
                    value={newBahan.name}
                    onChange={(e) => setNewBahan({...newBahan, name: e.target.value})}
                    style={{ borderRadius: '12px', padding: '1rem 1.5rem', border: '1px solid var(--border)' }} 
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Kode Otomatis (Preview)</label>
                  <input 
                    type="text" 
                    disabled 
                    value={generateCode(newBahan.name)} 
                    style={{ borderRadius: '12px', padding: '1rem 1.5rem', background: 'var(--bg-pill)', color: 'var(--accent)', fontWeight: 700, border: 'none' }} 
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Kategori Bahan</label>
                  <SearchableDropdown 
                    options={categoryOptions}
                    placeholder="Pilih Kategori..."
                    onSelect={(val) => setNewBahan({...newBahan, category: val})}
                    defaultValue={newBahan.category}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Satuan Dasar</label>
                  <SearchableDropdown 
                    options={unitOptions}
                    placeholder="Pilih Satuan..."
                    onSelect={(val) => setNewBahan({...newBahan, unit: val})}
                    defaultValue={newBahan.unit}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Deskripsi Bahan</label>
                <textarea 
                  placeholder="Masukkan deskripsi atau peringatan bahaya..." 
                  value={newBahan.description}
                  onChange={(e) => setNewBahan({...newBahan, description: e.target.value})}
                  style={{ borderRadius: '24px', padding: '1rem 1.5rem', border: '1px solid var(--border)', minHeight: '100px', resize: 'none' }} 
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary" style={{ borderRadius: '100px', padding: '0.8rem 2rem' }}>Batal</button>
                <button type="button" onClick={handleSave} className="btn-primary" style={{ borderRadius: '100px', padding: '0.8rem 2.5rem' }}>Simpan Bahan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
