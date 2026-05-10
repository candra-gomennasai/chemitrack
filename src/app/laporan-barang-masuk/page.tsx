"use client";

import React, { useState } from 'react';
import { SearchableDropdown } from '@/components/ui/SearchableDropdown';
import { DatePicker } from '@/components/ui/DatePicker';

export default function LaporanBarangMasukPage() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const batchOptions = [
    { label: "Semua Batch", value: "all" },
    { label: "ASA-001-B01", value: "ASA-001-B01" },
    { label: "ETA-001-B01", value: "ETA-001-B01" },
    { label: "NAT-001-B01", value: "NAT-001-B01" },
  ];

  const petugasOptions = [
    { label: "Semua Petugas", value: "all" },
    { label: "Admin Lab", value: "admin" },
    { label: "John Doe", value: "john" },
  ];

  const data = [
    { date: "2024-05-01", time: "09:15", id: "IN-20240501", name: "Asam Klorida (HCl)", batch: "ASA-001-B01", qty: "500", unit: "ml", petugas: "Admin Lab", source: "PT. Merck Indonesia" },
    { date: "2024-05-02", time: "14:30", id: "IN-20240502", name: "Etanol Absolut", batch: "ETA-001-B01", qty: "2", unit: "L", petugas: "Supervisor", source: "Sigma Aldrich" },
    { date: "2024-05-03", time: "10:00", id: "IN-20240503", name: "Natrium Hidroksida", batch: "NAT-001-B01", qty: "1", unit: "kg", petugas: "Admin Lab", source: "Internal Transfer" },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ 
        background: 'white', 
        padding: '2rem', 
        borderRadius: '24px', 
        border: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem'
      }}>
        <div style={{ flex: '1 1 300px' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '0.5rem', lineHeight: 1.2 }}>Laporan Barang Masuk</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', margin: 0 }}>Rekapitulasi penerimaan bahan kimia masuk ke laboratorium.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', flex: '0 0 auto', flexWrap: 'wrap' }}>
          <button className="btn-secondary" style={{ borderRadius: '12px', padding: '0.75rem 1.5rem', fontWeight: 600 }}>Eksport PDF</button>
          <button className="btn-primary" style={{ borderRadius: '12px', padding: '0.75rem 1.5rem', fontWeight: 600 }}>Cetak Laporan</button>
        </div>
      </div>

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
          <div style={{ marginLeft: 'auto' }}>
            <SearchableDropdown 
              options={petugasOptions} 
              placeholder="Pilih Petugas..." 
              onSelect={(val) => console.log(val)} 
              defaultValue="all"
            />
          </div>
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
                <th>Sumber</th>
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
                  <td style={{ fontWeight: 600, color: '#22c55e' }}>{item.qty} {item.unit}</td>
                  <td>{item.petugas}</td>
                  <td>{item.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
