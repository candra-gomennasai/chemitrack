"use client";

import React, { useState, useEffect } from 'react';

export default function MasterPetugasPage() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showModal]);

  const [staffList, setStaffList] = useState([
    { id: "STF-001", name: "Admin Lab", role: "Administrator", status: "Aktif", email: "admin@chemitrack.com" },
    { id: "STF-002", name: "John Doe", role: "Analyst", status: "Aktif", email: "john.doe@chemitrack.com" },
    { id: "STF-003", name: "Jane Smith", role: "Supervisor", status: "Aktif", email: "jane.smith@chemitrack.com" },
  ]);


  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Master Petugas</h1>
          <p>Manajemen data personel laboratorium yang berwenang melakukan mutasi stok.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)} style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}>
          <span style={{ marginRight: '0.5rem' }}>⊕</span> Tambah Petugas Baru
        </button>
      </section>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ padding: '2rem', paddingBottom: '1rem' }}>
          <input type="text" placeholder="Cari nama atau ID petugas..." style={{ maxWidth: '400px', borderRadius: '100px' }} />
        </div>

        <div className="table-container" style={{ padding: '0 1rem 1rem 1rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Petugas</th>
                <th>Nama Lengkap</th>
                <th>Jabatan / Role</th>
                <th>Email</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {staffList.map((item) => (
                <tr key={item.id} className="table-row-hover">
                  <td>{item.id}</td>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td>{item.role}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{item.email}</td>
                  <td>
                    <span className="badge" style={{ background: 'var(--bg-pill)', color: '#22c55e', fontWeight: 600 }}>{item.status}</span>
                  </td>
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

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '600px', padding: '3rem', borderRadius: '32px' }}>
            <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 800, marginBottom: '2rem' }}>Tambah Petugas Baru</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontWeight: 600 }}>Nama Lengkap</label>
                <input type="text" placeholder="Contoh: Ahmad Subarjo" style={{ borderRadius: '100px', padding: '1rem 1.5rem' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontWeight: 600 }}>Jabatan / Role</label>
                <select style={{ borderRadius: '100px', padding: '1rem 1.5rem' }}>
                  <option>Administrator</option>
                  <option>Analyst</option>
                  <option>Supervisor</option>
                  <option>Intern</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontWeight: 600 }}>Email</label>
                <input type="email" placeholder="email@perusahaan.com" style={{ borderRadius: '100px', padding: '1rem 1.5rem' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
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
