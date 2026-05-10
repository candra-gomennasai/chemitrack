"use client";

import React, { useState } from 'react';
import { SearchableDropdown } from '@/components/ui/SearchableDropdown';
import { DatePicker } from '@/components/ui/DatePicker';

export default function LaporanBarangKeluarPage() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const batchOptions = [
    { label: "Semua Batch", value: "all" },
    { label: "ASA-001-B01", value: "ASA-001-B01" },
    { label: "ETA-001-B01", value: "ETA-001-B01" },
    { label: "NAT-001-B01", value: "NAT-001-B01" },
  ];

  const data = [
    { date: "2024-05-01", time: "10:45", id: "OUT-20240501", name: "Asam Klorida (HCl)", batch: "ASA-001-B01", qty: "50", unit: "ml", petugas: "John Doe", target: "Proyek Analisis A" },
    { date: "2024-05-02", time: "16:00", id: "OUT-20240502", name: "Etanol Absolut", batch: "ETA-001-B01", qty: "200", unit: "ml", petugas: "Jane Smith", target: "Lab Micro 01" },
    { date: "2024-05-03", time: "11:20", id: "OUT-20240503", name: "Natrium Hidroksida", batch: "NAT-001-B01", qty: "20", unit: "g", petugas: "John Doe", target: "Uji Sampling" },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section" style={{ background: 'white', padding: '2.5rem', borderRadius: '24px', border: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Laporan Barang Keluar</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Rekapitulasi pemakaian dan pengeluaran bahan kimia dari laboratorium.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-secondary" style={{ borderRadius: '12px', padding: '0.75rem 1.5rem' }}>Eksport PDF</button>
            <button className="btn-primary" style={{ borderRadius: '12px', padding: '0.75rem 1.5rem', background: '#ef4444' }}>Cetak Laporan</button>
          </div>
        </div>

      </section>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ padding: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Periode:</label>
            <DatePicker 
              value={startDate} 
              onChange={setStartDate} 
              placeholder="Dari" 
            />
            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>s/d</span>
            <DatePicker 
              value={endDate} 
              onChange={setEndDate} 
              placeholder="Sampai" 
            />
          </div>
          <SearchableDropdown 
            options={batchOptions} 
            placeholder="Cari Batch..." 
            onSelect={(val) => console.log(val)} 
            defaultValue="all"
          />
          <input type="text" placeholder="Cari proyek atau tujuan..." style={{ borderRadius: '10px', padding: '0.6rem 1.25rem', border: '1px solid var(--border)', maxWidth: '300px', marginLeft: 'auto' }} />
        </div>

        <div className="table-container" style={{ padding: '1rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>ID Transaksi</th>
                <th>Nama Bahan</th>
                <th>Batch</th>
                <th>Jumlah</th>
                <th>Petugas</th>
                <th>Tujuan / Proyek</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, i) => (
                <tr key={i} className="table-row-hover">
                  <td>
                    <div style={{ fontWeight: 600 }}>{item.date}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.time}</div>
                  </td>
                  <td>{item.id}</td>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td>{item.batch}</td>
                  <td style={{ fontWeight: 600, color: '#ef4444' }}>- {item.qty} {item.unit}</td>
                  <td>{item.petugas}</td>
                  <td>{item.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
