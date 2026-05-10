"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function CekKadaluarsaPage() {
  const [statusType, setStatusType] = useState<'soon' | 'already'>('soon');
  const [daysThreshold, setDaysThreshold] = useState(30);
  const [showResults, setShowResults] = useState(false);

  const expiryData = [
    { id: "ASA-001-B01", name: "Asam Klorida (HCl)", lot: "LOT-A12", expDate: "2024-05-10", daysLeft: -2 },
    { id: "NAT-001-B01", name: "Natrium Hidroksida (NaOH)", lot: "LOT-C78", expDate: "2026-05-08", daysLeft: 730 },
    { id: "ETA-001-B01", name: "Etanol Absolut", lot: "LOT-B45", expDate: "2024-05-25", daysLeft: 17 },
    { id: "KLO-002-B03", name: "Kloroform", lot: "LOT-K03", expDate: "2024-06-15", daysLeft: 38 },
    { id: "MET-005-B01", name: "Metanol 99%", lot: "LOT-M11", expDate: "2024-04-20", daysLeft: -18 },
    { id: "SUL-001-B02", name: "Asam Sulfat (H2SO4)", lot: "LOT-S02", expDate: "2024-05-20", daysLeft: 12 },
  ];

  const filteredData = expiryData.filter(item => {
    if (statusType === 'already') {
      return item.daysLeft < 0;
    } else {
      return item.daysLeft >= 0 && item.daysLeft <= daysThreshold;
    }
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Analisis Kadaluwarsa Item</h1>
          <p>Cek status kadaluwarsa bahan kimia berdasarkan periode.</p>
        </div>
      </section>

      <Card variant="default" style={{ padding: '2rem', borderRadius: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
             <h3 style={{ margin: 0, fontWeight: 700 }}>Filter Kadaluwarsa</h3>
          </div>

          <div className="form-field">
            <label style={{ marginBottom: '0.75rem', display: 'block' }}>Status Kadaluwarsa</label>
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                <input 
                  type="radio" 
                  name="status" 
                  checked={statusType === 'soon'} 
                  onChange={() => { setStatusType('soon'); setShowResults(false); }}
                  style={{ width: '18px', height: '18px', accentColor: 'var(--accent)' }}
                />
                Segera Kadaluwarsa
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                <input 
                  type="radio" 
                  name="status" 
                  checked={statusType === 'already'} 
                  onChange={() => { setStatusType('already'); setShowResults(false); }}
                  style={{ width: '18px', height: '18px', accentColor: 'var(--accent)' }}
                />
                Sudah Kadaluwarsa
              </label>
            </div>
          </div>

          <div className="form-field">
            <label style={{ marginBottom: '0.75rem', display: 'block' }}>Kadaluwarsa Dalam (Hari)</label>
            <input 
              type="number" 
              value={daysThreshold} 
              onChange={(e) => { setDaysThreshold(Number(e.target.value)); setShowResults(false); }}
              placeholder="30"
              style={{ width: '100%', padding: '0.85rem 1.25rem', borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--bg-pill)', fontSize: '1rem', fontWeight: 600 }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              className="btn-primary" 
              onClick={() => setShowResults(true)}
              style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}
            >
              Tampilkan Hasil
            </button>
          </div>
        </div>
      </Card>

      {showResults && (
        <div className="card master-card-container">
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID Batch</th>
                  <th>Nama Bahan</th>
                  <th>No. Lot</th>
                  <th>Tanggal EXP</th>
                  <th>Sisa Hari</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length > 0 ? (
                  filteredData.map((item, i) => (
                    <tr key={i} className="table-row-hover">
                      <td style={{ fontWeight: 600 }}>{item.id}</td>
                      <td style={{ fontWeight: 600 }}>{item.name}</td>
                      <td><Badge variant="neutral">{item.lot}</Badge></td>
                      <td style={{ fontWeight: 700, color: item.daysLeft < 0 ? '#ef4444' : '#f59e0b' }}>{item.expDate}</td>
                      <td style={{ fontWeight: 600 }}>
                         {item.daysLeft < 0 ? `Lewat ${Math.abs(item.daysLeft)} hari` : `${item.daysLeft} hari lagi`}
                      </td>
                      <td>
                        <Badge variant={item.daysLeft < 0 ? 'danger' : 'warning'}>
                          {item.daysLeft < 0 ? 'Kadaluarsa' : 'Akan Kadaluarsa'}
                        </Badge>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                      Tidak ada data yang sesuai dengan kriteria filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
