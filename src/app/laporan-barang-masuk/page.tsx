"use client";

import { SearchableDropdown } from '@/components/ui/SearchableDropdown';

export default function LaporanBarangMasukPage() {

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
      <section className="header-section" style={{ background: 'white', padding: '2.5rem', borderRadius: '24px', border: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Laporan Barang Masuk</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Rekapitulasi penerimaan bahan kimia masuk ke laboratorium.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-secondary" style={{ borderRadius: '12px', padding: '0.75rem 1.5rem' }}>Eksport PDF</button>
            <button className="btn-primary" style={{ borderRadius: '12px', padding: '0.75rem 1.5rem' }}>Cetak Laporan</button>
          </div>
        </div>

      </section>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ padding: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Periode:</label>
            <input type="date" style={{ borderRadius: '10px', padding: '0.6rem 1rem', border: '1px solid var(--border)' }} />
            <span>s/d</span>
            <input type="date" style={{ borderRadius: '10px', padding: '0.6rem 1rem', border: '1px solid var(--border)' }} />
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
