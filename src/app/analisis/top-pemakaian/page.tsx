"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { DatePicker } from '@/components/ui/DatePicker';
import { Badge } from '@/components/ui/Badge';

export default function TopPemakaianPage() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [topLimit, setTopLimit] = useState(5);
  const [showResults, setShowResults] = useState(false);

  const usageData = [
    { name: "Asam Klorida (HCl)", category: "Asam", usage: 1250, unit: "ml" },
    { name: "Etanol Absolut", category: "Solvent", usage: 980, unit: "ml" },
    { name: "Natrium Hidroksida (NaOH)", category: "Basa", usage: 850, unit: "g" },
    { name: "Aseton", category: "Solvent", usage: 600, unit: "ml" },
    { name: "Metanol 99%", category: "Solvent", usage: 450, unit: "ml" },
    { name: "Asam Sulfat (H2SO4)", category: "Asam", usage: 400, unit: "ml" },
    { name: "Kloroform", category: "Solvent", usage: 320, unit: "ml" },
    { name: "Iodin", category: "Oksidator", usage: 210, unit: "g" },
  ];

  const sortedData = [...usageData].sort((a, b) => b.usage - a.usage).slice(0, topLimit);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Analisis Top Pemakaian</h1>
          <p>Identifikasi bahan kimia dengan tingkat konsumsi tertinggi dalam periode tertentu.</p>
        </div>
      </section>

      <Card variant="default" className="filter-card" style={{ padding: '2rem', borderRadius: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
             <h3 style={{ margin: 0, fontWeight: 700 }}>Filter Analisis Penggunaan</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="form-field">
              <label style={{ marginBottom: '0.75rem', display: 'block' }}>Rentang Tanggal</label>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <DatePicker value={startDate} onChange={setStartDate} placeholder="Dari Tanggal" />
                <span style={{ color: 'var(--text-muted)' }}>s/d</span>
                <DatePicker value={endDate} onChange={setEndDate} placeholder="Sampai Tanggal" />
              </div>
            </div>

            <div className="form-field">
              <label style={{ marginBottom: '0.75rem', display: 'block' }}>Jumlah Peringkat (Top N)</label>
              <input 
                type="number" 
                value={topLimit} 
                onChange={(e) => setTopLimit(Number(e.target.value))}
                min={1}
                max={50}
                style={{ width: '100%', padding: '0.85rem 1.25rem', borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--bg-pill)', fontSize: '1rem', fontWeight: 600 }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              className="btn-primary" 
              onClick={() => setShowResults(true)}
              style={{ borderRadius: '100px', padding: '0.75rem 2.5rem' }}
            >
              Analisis Data
            </button>
          </div>
        </div>
      </Card>

      {showResults && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Card variant="default" style={{ padding: '0' }}>
             <div className="table-wrapper">
               <table className="data-table">
                 <thead>
                   <tr>
                     <th style={{ width: '60px' }}>Rank</th>
                     <th>Nama Bahan Kimia</th>
                     <th>Kategori</th>
                     <th style={{ textAlign: 'right' }}>Total Penggunaan</th>
                     <th style={{ textAlign: 'right' }}>Presentase</th>
                   </tr>
                 </thead>
                 <tbody>
                   {sortedData.map((item, i) => (
                     <tr key={i} className="table-row-hover">
                       <td style={{ fontWeight: 800, color: 'var(--accent)' }}>#{i + 1}</td>
                       <td style={{ fontWeight: 600 }}>{item.name}</td>
                       <td><Badge variant="neutral">{item.category}</Badge></td>
                       <td style={{ textAlign: 'right', fontWeight: 700 }}>{item.usage.toLocaleString()} {item.unit}</td>
                       <td style={{ textAlign: 'right' }}>
                         <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                           {((item.usage / sortedData.reduce((acc, curr) => acc + curr.usage, 0)) * 100).toFixed(1)}%
                         </span>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
          </Card>
        </div>
      )}
    </div>
  );
}
