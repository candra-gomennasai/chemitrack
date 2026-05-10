"use client";

import React, { useState, useEffect } from 'react';

export default function MasterBahanPage() {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ code: string; name: string } | null>(null);

  useEffect(() => {
    if (showModal || deleteTarget) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showModal, deleteTarget]);

  const [bahanList, setBahanList] = useState([
    { code: "ASA-001", name: "Asam Klorida (HCl)", category: "Asam", unit: "ml", description: "Cairan bening, sangat korosif." },
    { code: "NAT-001", name: "Natrium Hidroksida (NaOH)", category: "Basa", unit: "kg", description: "Padatan putih, higroskopis." },
    { code: "ETA-001", name: "Etanol Absolut", category: "Pelarut", unit: "ml", description: "Cairan mudah terbakar, kemurnian >99%." },
  ]);

  const [newBahan, setNewBahan] = useState({
    name: "",
    category: "Asam",
    unit: "ml",
    description: ""
  });

  const generateCode = (name: string) => {
    if (!name || name.length < 2) return "---";
    const prefix = name.replace(/\s/g, '').substring(0, 3).toUpperCase();
    const count = bahanList.filter(b => b.code.startsWith(prefix)).length + 1;
    const suffix = count.toString().padStart(3, '0');
    return `${prefix}-${suffix}`;
  };

  const handleSave = () => {
    if (!newBahan.name) return;
    if (editingCode) {
      setBahanList((prev) =>
        prev.map((item) =>
          item.code === editingCode
            ? { ...item, name: newBahan.name, description: newBahan.description }
            : item
        )
      );
      setShowModal(false);
      setEditingCode(null);
      setNewBahan({ name: "", category: "Asam", unit: "ml", description: "" });
      return;
    }
    const code = generateCode(newBahan.name);
    setBahanList([...bahanList, { ...newBahan, code }]);
    setShowModal(false);
    setNewBahan({ name: "", category: "Asam", unit: "ml", description: "" });
  };

  const handleEdit = (code: string) => {
    const target = bahanList.find((item) => item.code === code);
    if (!target) return;
    setEditingCode(code);
    setNewBahan({
      name: target.name,
      category: target.category,
      unit: target.unit,
      description: target.description,
    });
    setShowModal(true);
  };

  const handleDelete = (code: string) => {
    const target = bahanList.find((item) => item.code === code);
    if (!target) return;
    setDeleteTarget({ code, name: target.name });
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setBahanList((prev) => prev.filter((item) => item.code !== deleteTarget.code));
    setDeleteTarget(null);
  };

  const filteredBahanList = bahanList.filter((item) => {
    const keyword = searchTerm.toLowerCase();
    return (
      item.code.toLowerCase().includes(keyword) ||
      item.name.toLowerCase().includes(keyword) ||
      item.category.toLowerCase().includes(keyword) ||
      item.unit.toLowerCase().includes(keyword)
    );
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1 style={{ fontWeight: 800 }}>Master Bahan Kimia</h1>
          <p>Kelola daftar bahan kimia dan buat kode referensi secara otomatis.</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            setEditingCode(null);
            setNewBahan({ name: "", category: "Asam", unit: "ml", description: "" });
            setShowModal(true);
          }}
          style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}
        >
          <span style={{ marginRight: '0.5rem' }}>+</span> Tambah Bahan
        </button>
      </section>

      <div className="card master-card-container">
        <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ position: 'relative', maxWidth: '400px' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }}>🔍</span>
            <input
              type="text"
              placeholder="Cari bahan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '2.5rem', borderRadius: '100px', fontSize: '0.9rem', width: '100%' }}
            />
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Kode</th>
                <th>Nama Bahan</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredBahanList.map((item) => (
                <tr key={item.code} className="table-row-hover">
                  <td><span className="badge badge-pill">{item.code}</span></td>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                       <button className="table-action-btn" title="Edit" onClick={() => handleEdit(item.code)}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                      </button>
                      <button className="table-action-btn delete" title="Hapus" onClick={() => handleDelete(item.code)}>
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
        <div className="modal-overlay">
          <div className="modal-box" style={{ maxWidth: '860px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 800 }}>{editingCode ? 'Ubah Bahan' : 'Daftarkan Bahan Baru'}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'var(--bg-pill)', border: 'none', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>&times;</button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>Masukkan detail bahan. Kode referensi dibuat otomatis saat disimpan.</p>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="form-grid-2">
                <div className="form-field">
                  <label>Nama Bahan Kimia</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Asam Asetat Glacial" 
                    value={newBahan.name}
                    onChange={(e) => setNewBahan({...newBahan, name: e.target.value})}
                  />
                </div>
                <div className="form-field">
                  <label>Kode Otomatis (Preview)</label>
                  <input 
                    type="text" 
                    disabled 
                    value={editingCode ?? generateCode(newBahan.name)} 
                    style={{ background: 'var(--bg-page)', color: 'var(--accent)', fontWeight: 700, border: 'none' }} 
                  />
                </div>
              </div>

              <div className="form-field">
                <label>Deskripsi Bahan</label>
                <textarea 
                  placeholder="Masukkan deskripsi atau peringatan bahaya..." 
                  value={newBahan.description}
                  onChange={(e) => setNewBahan({...newBahan, description: e.target.value})}
                  style={{ minHeight: '100px', resize: 'none', borderRadius: '16px' }} 
                />
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Batal</button>
                <button type="button" onClick={handleSave} className="btn-primary">{editingCode ? 'Simpan Perubahan' : 'Simpan Bahan'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="modal-overlay">
          <div className="modal-box" style={{ maxWidth: '460px', padding: '2rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 800 }}>Hapus bahan?</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: '0.75rem 0 1.5rem 0' }}>
              Data <strong>{deleteTarget.name}</strong> akan dihapus dari daftar.
            </p>
            <div className="modal-footer" style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
              <button type="button" onClick={() => setDeleteTarget(null)} className="btn-secondary">Batal</button>
              <button type="button" onClick={confirmDelete} className="btn-primary" style={{ background: '#ef4444' }}>Hapus</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
