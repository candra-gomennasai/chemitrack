"use client";

import { SearchableDropdown } from '@/components/ui/SearchableDropdown';

export default function LaporanStokPage() {

  const categoryOptions = [
    { label: "Semua Kategori", value: "all" },
    { label: "Asam", value: "asam" },
    { label: "Basa", value: "basa" },
    { label: "Solvent", value: "solvent" },
  ];

  const statusOptions = [
    { label: "Semua Status", value: "all" },
    { label: "Aman", value: "aman" },
    { label: "Hampir Habis", value: "warning" },
    { label: "Habis", value: "danger" },
  ];

  const batchOptions = [
    { label: "Semua Batch", value: "all" },
    { label: "ASA-001-B01", value: "ASA-001-B01" },
    { label: "ETA-001-B01", value: "ETA-001-B01" },
    { label: "NAT-001-B01", value: "NAT-001-B01" },
  ];

  const data = [
    { id: "ASA-001", name: "Asam Klorida (HCl)", category: "Asam Kuat", totalBatches: 2, stock: "1.5", unit: "L", status: "Aman", value: "Rp 450.000" },
    { id: "ETA-001", name: "Etanol Absolut", category: "Solvent", totalBatches: 3, stock: "500", unit: "ml", status: "Hampir Habis", value: "Rp 120.000" },
    { id: "NAT-001", name: "Natrium Hidroksida", category: "Basa", totalBatches: 1, stock: "2.4", unit: "kg", status: "Aman", value: "Rp 380.000" },
    { id: "MET-002", name: "Metanol 99%", category: "Solvent", totalBatches: 1, stock: "0", unit: "L", status: "Habis", value: "Rp 0" },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section" style={{ background: 'white', padding: '2.5rem', borderRadius: '24px', border: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '2.25rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '0.5rem' }}>Laporan Stok Inventaris</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Status ketersediaan stok bahan kimia real-time dan nilai aset.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-secondary" style={{ borderRadius: '12px', padding: '0.75rem 1.5rem' }}>Download Excel</button>
            <button className="btn-primary" style={{ borderRadius: '12px', padding: '0.75rem 1.5rem' }}>Cetak Laporan</button>
          </div>
        </div>

      </section>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ padding: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
          <SearchableDropdown 
            options={categoryOptions} 
            placeholder="Pilih Kategori..." 
            onSelect={(val) => console.log(val)} 
            defaultValue="all"
          />
          <SearchableDropdown 
            options={statusOptions} 
            placeholder="Pilih Status..." 
            onSelect={(val) => console.log(val)} 
            defaultValue="all"
          />
          <SearchableDropdown 
            options={batchOptions} 
            placeholder="Cari Batch..." 
            onSelect={(val) => console.log(val)} 
            defaultValue="all"
          />
        </div>

        <div className="table-container" style={{ padding: '1rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Bahan</th>
                <th>Nama Bahan</th>
                <th>Kategori</th>
                <th>Total Batch</th>
                <th>Stok Saat Ini</th>
                <th>Status</th>
                <th>Estimasi Nilai</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, i) => (
                <tr key={i} className="table-row-hover">
                  <td>{item.id}</td>
                  <td style={{ fontWeight: 600 }}>{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.totalBatches} Batch</td>
                  <td style={{ fontWeight: 600 }}>{item.stock} {item.unit}</td>
                  <td>
                    <span className="badge" style={{ 
                      background: 'var(--bg-pill)',
                      color: item.status === 'Habis' ? '#ef4444' : item.status === 'Hampir Habis' ? '#f59e0b' : '#22c55e',
                      fontWeight: 600
                    }}>
                      {item.status}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
