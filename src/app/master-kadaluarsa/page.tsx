"use client";

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { DatePicker } from '@/components/ui/DatePicker';

interface BatchAlert {
  id: string;
  name: string;
  lot: string;
  expDate: Date | null;
  alertDate: Date | null;
}

export default function MasterKadaluarsaPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [batches, setBatches] = useState<BatchAlert[]>([
    { id: "ASA-001-B01", name: "Asam Klorida (HCl)", lot: "LOT-A12", expDate: new Date(2024, 4, 10), alertDate: new Date(2024, 3, 10) },
    { id: "ETA-001-B01", name: "Etanol Absolut", lot: "LOT-B45", expDate: new Date(2024, 4, 25), alertDate: null },
    { id: "NAT-001-B01", name: "Natrium Hidroksida (NaOH)", lot: "LOT-C78", expDate: new Date(2026, 4, 8), alertDate: null },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempAlertDate, setTempAlertDate] = useState<Date | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BatchAlert | null>(null);

  useEffect(() => {
    if (editingId || deleteTarget) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [editingId, deleteTarget]);

  const handleEdit = (batch: BatchAlert) => {
    setEditingId(batch.id);
    setTempAlertDate(batch.alertDate);
  };

  const handleSave = (id: string) => {
    setBatches(prev => prev.map(b => b.id === id ? { ...b, alertDate: tempAlertDate } : b));
    setEditingId(null);
  };

  const handleDelete = (batch: BatchAlert) => {
    setDeleteTarget(batch);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setBatches((prev) => prev.filter((b) => b.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const filteredBatches = batches.filter((batch) => {
    const keyword = searchTerm.toLowerCase();
    return (
      batch.id.toLowerCase().includes(keyword) ||
      batch.name.toLowerCase().includes(keyword) ||
      batch.lot.toLowerCase().includes(keyword)
    );
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Master Konfigurasi Alert Kadaluarsa</h1>
          <p>Tentukan tanggal spesifik untuk notifikasi peringatan dini pada setiap batch bahan kimia.</p>
        </div>
      </section>

      <div className="bento-grid">
         <div className="bento-col-12">
            <Card variant="glass" style={{ borderLeft: '4px solid var(--accent)', padding: '1.5rem' }}>
               <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ background: 'var(--accent-soft)', color: 'var(--accent)', padding: '0.75rem', borderRadius: '12px' }}>
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                  </div>
                  <div>
                     <h4 style={{ margin: '0 0 0.25rem 0' }}>Informasi Konfigurasi</h4>
                     <p style={{ margin: 0, fontSize: '0.85rem' }}>Tanggal Alert harus diset sebelum Tanggal Kadaluarsa (EXP). Sistem akan mengirimkan notifikasi dashboard saat tanggal tersebut tercapai.</p>
                  </div>
               </div>
            </Card>
         </div>
      </div>

      <div className="card master-card-container">
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <h3 style={{ margin: 0 }}>Daftar Batch & Pengaturan Alert</h3>
           <Badge variant="info">Total: {batches.length} Batch</Badge>
        </div>
        <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ position: 'relative', maxWidth: '420px' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }}>🔍</span>
            <input
              type="text"
              placeholder="Cari batch..."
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
                <th>ID Batch</th>
                <th>Nama Bahan</th>
                <th>No. Lot</th>
                <th>Tanggal Kadaluarsa (EXP)</th>
                <th>Tanggal Alert Notifikasi</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredBatches.map((batch) => (
                <tr key={batch.id} className="table-row-hover">
                  <td style={{ fontWeight: 600 }}>{batch.id}</td>
                  <td style={{ fontWeight: 600 }}>{batch.name}</td>
                  <td><Badge variant="neutral">{batch.lot}</Badge></td>
                  <td style={{ fontWeight: 700 }}>
                    {batch.expDate?.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {batch.alertDate ? (
                        <>
                          <span style={{ fontWeight: 700, color: 'var(--accent)' }}>
                            {batch.alertDate.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                          </span>
                          <Badge variant="warning" size="sm">Active</Badge>
                        </>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Belum diatur</span>
                      )}
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <button className="table-action-btn" title="Atur Alert" onClick={() => handleEdit(batch)}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                      </button>
                      <button className="table-action-btn delete" title="Hapus" onClick={() => handleDelete(batch)}>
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

      {editingId && (
        <div className="modal-overlay">
          <div className="modal-box" style={{ maxWidth: '560px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>Atur Alert Kadaluarsa</h2>
              <button onClick={() => setEditingId(null)} style={{ background: 'var(--bg-pill)', border: 'none', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>&times;</button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Tentukan tanggal notifikasi untuk batch terpilih.
            </p>
            <div className="form-field">
              <label>Tanggal Alert Notifikasi</label>
              <DatePicker
                value={tempAlertDate}
                onChange={setTempAlertDate}
                placeholder="Set Tanggal Alert"
                maxDate={batches.find((b) => b.id === editingId)?.expDate || undefined}
              />
            </div>
            <div className="modal-footer">
              <button type="button" onClick={() => setEditingId(null)} className="btn-secondary">Batal</button>
              <button type="button" onClick={() => handleSave(editingId)} className="btn-primary">Simpan</button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="modal-overlay">
          <div className="modal-box" style={{ maxWidth: '460px', padding: '2rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.35rem', fontWeight: 800 }}>Hapus batch?</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', margin: '0.75rem 0 1.5rem 0' }}>
              Konfigurasi <strong>{deleteTarget.id}</strong> akan dihapus dari daftar.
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
