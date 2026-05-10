"use client";

import React, { useState, useEffect } from 'react';

export default function MasterKategoriPage() {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: number; name: string } | null>(null);

  useEffect(() => {
    if (showModal || deleteTarget) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showModal, deleteTarget]);

  const [categories, setCategories] = useState([
    { id: 1, name: "Asam", description: "Bahan kimia bersifat asam kuat/lemah", count: 12 },
    { id: 2, name: "Basa", description: "Bahan kimia bersifat basa kuat/lemah", count: 8 },
    { id: 3, name: "Solvent", description: "Pelarut organik dan anorganik", count: 25 },
    { id: 4, name: "Indikator", description: "Zat untuk menunjukkan pH atau reaksi", count: 5 },
    { id: 5, name: "Reagen", description: "Zat kimia untuk analisis laboratorium", count: 40 },
  ]);

  const [newCategory, setNewCategory] = useState({ name: "", description: "" });

  const handleSave = () => {
    if (!newCategory.name) return;
    if (editingId) {
      setCategories((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, name: newCategory.name, description: newCategory.description }
            : item
        )
      );
      setShowModal(false);
      setEditingId(null);
      setNewCategory({ name: "", description: "" });
      return;
    }
    setCategories([...categories, { ...newCategory, id: Date.now(), count: 0 }]);
    setShowModal(false);
    setNewCategory({ name: "", description: "" });
  };

  const handleEdit = (id: number) => {
    const target = categories.find((item) => item.id === id);
    if (!target) return;
    setEditingId(id);
    setNewCategory({ name: target.name, description: target.description });
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    const target = categories.find((item) => item.id === id);
    if (!target) return;
    setDeleteTarget({ id, name: target.name });
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setCategories((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const filteredCategories = categories.filter((item) => {
    const keyword = searchTerm.toLowerCase();
    return (
      item.name.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword)
    );
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Master Kategori Bahan</h1>
          <p>Kelola kategori bahan kimia untuk memudahkan pencarian dan pelaporan.</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => {
            setEditingId(null);
            setNewCategory({ name: "", description: "" });
            setShowModal(true);
          }}
          style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}
        >
          <span style={{ marginRight: '0.5rem' }}>+</span> Tambah Kategori
        </button>
      </section>

      <div className="card master-card-container">
        <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ position: 'relative', maxWidth: '400px' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }}>🔍</span>
            <input
              type="text"
              placeholder="Cari kategori..."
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
                <th>Nama Kategori</th>
                <th>Deskripsi</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredCategories.map((item) => (
                <tr key={item.id} className="table-row-hover">
                  <td style={{ fontWeight: 800 }}>{item.name}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.description}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                       <button className="table-action-btn" title="Edit" onClick={() => handleEdit(item.id)}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                      </button>
                      <button className="table-action-btn delete" title="Hapus" onClick={() => handleDelete(item.id)}>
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

      {/* Modal Tambah Kategori */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box" style={{ maxWidth: '680px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>{editingId ? 'Ubah Kategori' : 'Tambah Kategori Baru'}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'var(--bg-pill)', border: 'none', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>&times;</button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>Tambahkan kategori baru untuk pengelompokan bahan kimia.</p>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="form-field">
                <label>Nama Kategori</label>
                <input 
                  type="text" 
                  placeholder="Contoh: Solvent" 
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                  style={{ borderRadius: '100px' }} 
                />
              </div>

              <div className="form-field">
                <label>Deskripsi (Opsional)</label>
                <textarea 
                  placeholder="Penjelasan singkat kategori..." 
                  value={newCategory.description}
                  onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                  rows={3}
                  style={{ borderRadius: '16px', padding: '1rem' }} 
                />
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Batal</button>
                <button type="button" onClick={handleSave} className="btn-primary">{editingId ? 'Simpan Perubahan' : 'Simpan Kategori'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="modal-overlay">
          <div className="modal-box" style={{ maxWidth: '460px', padding: '2rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 800 }}>Hapus kategori?</h2>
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
