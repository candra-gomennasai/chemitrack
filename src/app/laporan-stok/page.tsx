"use client";

import React, { useState } from 'react';
import { SearchableDropdown } from '@/components/ui/SearchableDropdown';
import QRCode from 'react-qr-code';
import html2canvas from 'html2canvas';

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

  const [expandedRows, setExpandedRows] = useState<string[]>([]);

  const toggleRow = (id: string) => {
    setExpandedRows(prev => prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]);
  };

  const downloadQR = (id: string, fileName: string, textToPrint: string, expDate: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    
    // Use html2canvas to capture ONLY the QR code div, scaled up for HD
    html2canvas(element, { scale: 15, backgroundColor: '#ffffff' }).then(qrCanvas => {
      const finalCanvas = document.createElement("canvas");
      const ctx = finalCanvas.getContext("2d");
      if (!ctx) return;

      const padding = 60;
      const textHeight = 150; // Increased to fit two lines of text
      
      finalCanvas.width = qrCanvas.width + (padding * 2);
      finalCanvas.height = qrCanvas.height + textHeight + (padding * 2) - 20;
      
      // Draw white background
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, finalCanvas.width, finalCanvas.height);
      
      // Draw QR code in the center
      ctx.drawImage(qrCanvas, padding, padding);
      
      // Draw text underneath (ID)
      ctx.fillStyle = "black";
      ctx.font = "bold 42px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(textToPrint, finalCanvas.width / 2, qrCanvas.height + padding + 40);
      
      // Draw EXP Date
      ctx.font = "bold 32px monospace";
      ctx.fillStyle = "#ef4444"; // Red to highlight expiry
      ctx.fillText(`EXP: ${expDate}`, finalCanvas.width / 2, qrCanvas.height + padding + 100);
      
      const pngFile = finalCanvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `${fileName}.png`;
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    });
  };

  const data = [
    { 
      id: "ASA-001-B01", name: "Asam Klorida (HCl)", catalogNo: "1.00317.2500", lotNumber: "LOT-8812A", expDate: "2027-10-15", category: "Asam Kuat", totalUnits: 2, stock: "650", unit: "ml", status: "Aman",
      units: [
        { id: "ASA-001-B01-01", sisa: "500 ml", status: "Utuh", qr: "QR-ASA001B01-01-A1B2" },
        { id: "ASA-001-B01-02", sisa: "150 ml", status: "Terpakai", qr: "QR-ASA001B01-02-C3D4" },
      ]
    },
    { 
      id: "ASA-001-B02", name: "Asam Klorida (HCl)", catalogNo: "1.00317.2500", lotNumber: "LOT-9900B", expDate: "2028-02-20", category: "Asam Kuat", totalUnits: 1, stock: "500", unit: "ml", status: "Aman",
      units: [
        { id: "ASA-001-B02-01", sisa: "500 ml", status: "Utuh", qr: "QR-ASA001B02-01-E5F6" },
      ]
    },
    { 
      id: "ETA-001-B01", name: "Etanol Absolut", catalogNo: "1.00983.1000", lotNumber: "ET-441-X", expDate: "2026-12-01", category: "Solvent", totalUnits: 1, stock: "500", unit: "ml", status: "Hampir Habis",
      units: [
        { id: "ETA-001-B01-01", sisa: "500 ml", status: "Utuh", qr: "QR-ETA001B01-01-X9Y8" }
      ]
    },
    { 
      id: "NAT-001-B01", name: "Natrium Hidroksida", catalogNo: "1.06498.1000", lotNumber: "NA-0092", expDate: "2029-01-10", category: "Basa", totalUnits: 3, stock: "2.4", unit: "kg", status: "Aman",
      units: [
        { id: "NAT-001-B01-01", sisa: "1 kg", status: "Utuh", qr: "QR-NAT001B01-01-P7Q6" },
        { id: "NAT-001-B01-02", sisa: "1 kg", status: "Utuh", qr: "QR-NAT001B01-02-M4N5" },
        { id: "NAT-001-B01-03", sisa: "400 g", status: "Terpakai", qr: "QR-NAT001B01-03-K2L3" },
      ]
    }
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
          <h1 style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--text-main)', marginBottom: '0.5rem', lineHeight: 1.2 }}>Laporan Stok Inventaris</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', margin: 0 }}>Status ketersediaan stok bahan kimia real-time dan nilai aset.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', flex: '0 0 auto', flexWrap: 'wrap' }}>
          <button className="btn-secondary" style={{ borderRadius: '12px', padding: '0.75rem 1.5rem', fontWeight: 600 }}>Download Excel</button>
          <button className="btn-primary" style={{ borderRadius: '12px', padding: '0.75rem 1.5rem', fontWeight: 600 }}>Cetak Laporan</button>
        </div>
      </div>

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
                <th style={{ width: '40px' }}></th>
                <th>ID Batch</th>
                <th>Nama Bahan</th>
                <th>No. Katalog</th>
                <th>No. Lot</th>
                <th>Kategori</th>
                <th style={{ textAlign: 'center' }}>Total Unit</th>
                <th>Stok Batch</th>
                <th>EXP Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <React.Fragment key={item.id}>
                  <tr className="table-row-hover" onClick={() => toggleRow(item.id)} style={{ cursor: 'pointer' }}>
                    <td style={{ width: '40px', textAlign: 'center' }}>
                      <svg 
                        width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                        style={{ 
                          transform: expandedRows.includes(item.id) ? 'rotate(90deg)' : 'none', 
                          transition: 'transform 0.2s',
                          color: 'var(--text-muted)'
                        }}
                      >
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </td>
                    <td>
                      <span style={{ fontWeight: 700, color: 'var(--text-main)', letterSpacing: '0.5px' }}>{item.id}</span>
                    </td>
                    <td style={{ fontWeight: 500 }}>{item.name}</td>
                    <td><code style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600 }}>{item.catalogNo}</code></td>
                    <td><span className="badge badge-pill">{item.lotNumber}</span></td>
                    <td><span style={{ fontSize: '0.8rem', background: '#f3f4f6', padding: '0.25rem 0.5rem', borderRadius: '4px', fontWeight: 500, color: 'var(--text-main)' }}>{item.category}</span></td>
                    <td style={{ textAlign: 'center', fontWeight: 600 }}>{item.totalUnits}</td>
                    <td style={{ fontWeight: 800, color: 'var(--text-main)' }}>{item.stock} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.unit}</span></td>
                    <td style={{ color: 'var(--text-muted)' }}>{item.expDate}</td>
                    <td>
                      <span className="badge" style={{ 
                        background: 'var(--bg-pill)',
                        color: item.status === 'Habis' ? '#ef4444' : item.status === 'Hampir Habis' ? '#f59e0b' : '#22c55e',
                        fontWeight: 600
                      }}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                  
                  {/* Expanded Sub-table */}
                  {expandedRows.includes(item.id) && item.units && item.units.length > 0 && (
                    <tr>
                      <td colSpan={10} style={{ padding: 0, borderBottom: 'none' }}>
                        <div style={{ 
                          background: 'rgba(0,0,0,0.015)', 
                          padding: '1.5rem 2rem', 
                          borderTop: '1px solid var(--border)',
                          boxShadow: 'inset 0 4px 6px -6px rgba(0,0,0,0.05)'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem', gap: '0.5rem' }}>
                            <div style={{ width: '4px', height: '16px', background: 'var(--accent)', borderRadius: '2px' }}></div>
                            <h4 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 700 }}>Rincian Stok per Unit</h4>
                          </div>
                          
                          <div style={{ background: 'white', borderRadius: '12px', border: '1px solid var(--border)', overflow: 'hidden' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                              <thead style={{ background: 'var(--bg-pill)', borderBottom: '1px solid var(--border)' }}>
                                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                  <th style={{ width: '35%', padding: '0.75rem 1.25rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>ID UNIT</th>
                                  <th style={{ width: '35%', padding: '0.75rem 1.25rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>SISA STOK</th>
                                  <th style={{ width: '30%', padding: '0.75rem 1.25rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>IDENTITAS QR</th>
                                </tr>
                              </thead>
                              <tbody>
                                {item.units.map((unit, idx) => (
                                  <tr key={unit.id} style={{ borderBottom: idx === item.units.length - 1 ? 'none' : '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, color: 'var(--text-main)', fontFamily: 'monospace' }}>{unit.id}</td>
                                    <td style={{ padding: '1rem 1.25rem' }}>
                                      {(() => {
                                        const isPartiallyUsed = !['500 ml', '1 L', '1 kg'].includes(unit.sisa);
                                        return (
                                          <span style={{ 
                                            fontWeight: 800, 
                                            background: isPartiallyUsed ? 'rgba(245, 158, 11, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                                            color: isPartiallyUsed ? '#d97706' : '#16a34a',
                                            padding: '0.35rem 0.75rem',
                                            borderRadius: '6px'
                                          }}>
                                            {unit.sisa}
                                          </span>
                                        );
                                      })()}
                                    </td>
                                    <td style={{ padding: '0.75rem 1.25rem' }}>
                                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div id={`qr-box-${unit.qr}`} style={{ background: 'white', padding: '0.25rem', borderRadius: '4px', border: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                          <QRCode value={unit.qr} size={42} />
                                        </div>
                                        <button 
                                          onClick={(e) => { e.stopPropagation(); downloadQR(`qr-box-${unit.qr}`, unit.id, unit.id, item.expDate); }}
                                          style={{ 
                                            fontSize: '0.7rem', color: 'var(--accent)', background: 'rgba(255, 107, 44, 0.1)', 
                                            border: 'none', padding: '0.35rem 0.6rem', borderRadius: '6px', cursor: 'pointer', 
                                            display: 'flex', alignItems: 'center', gap: '0.35rem', width: 'fit-content', fontWeight: 600,
                                            transition: 'all 0.2s'
                                          }}
                                          title="Unduh QR Code (HD)"
                                        >
                                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                                          Unduh QR
                                        </button>
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
