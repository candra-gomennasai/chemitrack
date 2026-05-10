"use client";

import React, { useState, useEffect } from 'react';
import { SearchableDropdown } from '@/components/ui/SearchableDropdown';
import QRCode from 'react-qr-code';
import html2canvas from 'html2canvas';

export default function RegistrasiBatchPage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedBahan, setSelectedBahan] = useState("Pilih Bahan Kimia...");
  const [selectedSatuan, setSelectedSatuan] = useState("ml");
  const [catalogNo, setCatalogNo] = useState("");
  const [lotNumber, setLotNumber] = useState("");
  const [unitSizeValue, setUnitSizeValue] = useState("");
  const [storageTemp, setStorageTemp] = useState("");
  const [location, setLocation] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [notes, setNotes] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showModal]);

  const materialToCode = {
    "Asam Klorida (HCl)": "ASA-001",
    "Natrium Hidroksida (NaOH)": "NAT-001",
    "Etanol Absolut": "ETA-001"
  };

  const [batchList, setBatchList] = useState([
    { id: "ASA-001-B01", material: "Asam Klorida (HCl)", lotNumber: "LOT-A12", catalogNo: "CAT-10293", unitSize: "500 ml", storageTemp: "2-8°C", location: "Rak A-01", mfgDate: "2024-01-10", expDate: "2026-01-10", manufacturer: "Merck KGaA", notes: "Segel utuh", qrCode: "QR-ASA001B01-A12-9F3K1X" },
    { id: "ETA-001-B01", material: "Etanol Absolut", lotNumber: "LOT-B45", catalogNo: "CAT-20456", unitSize: "1 L", storageTemp: "Suhu Ruang", location: "Lemari P-02", mfgDate: "2023-11-15", expDate: "2025-11-15", manufacturer: "Sigma-Aldrich", notes: "-", qrCode: "QR-ETA001B01-B45-5D7Q2M" },
    { id: "NAT-001-B01", material: "Natrium Hidroksida (NaOH)", lotNumber: "LOT-C78", catalogNo: "CAT-30789", unitSize: "1 kg", storageTemp: "Kering", location: "Rak B-05", mfgDate: "2024-02-01", expDate: "2027-02-01", manufacturer: "IndoLab", notes: "Hati-hati korosif", qrCode: "QR-NAT001B01-C78-8R4P6T" },
  ]);

  const generateBatchId = (materialName: string) => {
    const matCode = materialToCode[materialName as keyof typeof materialToCode] || "UNKNOWN";
    if (matCode === "UNKNOWN") return "---";

    const regex = new RegExp(`^${matCode.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}-B(\\d+)$`, "i");
    const existingNumbers = batchList
      .map((batch) => {
        const match = batch.id.match(regex);
        return match ? Number(match[1]) : 0;
      })
      .filter((num) => num > 0);

    const nextNumber = (existingNumbers.length ? Math.max(...existingNumbers) : 0) + 1;
    return `${matCode}-B${nextNumber.toString().padStart(2, '0')}`;
  };

  const generateQrCodeValue = (batchId: string, lot: string, isPreview = false) => {
    const compactBatch = batchId.replace(/[^A-Z0-9]/gi, "").toUpperCase();
    const compactLot = lot.replace(/[^A-Z0-9]/gi, "").toUpperCase().slice(-4) || "NA00";
    const suffix = isPreview ? "PREV00" : Math.random().toString(36).slice(2, 8).toUpperCase();
    return `QR-${compactBatch}-${compactLot}-${suffix}`;
  };

  const downloadQR = (id: string, fileName: string, textToPrint: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    
    html2canvas(element, { scale: 15, backgroundColor: '#ffffff' }).then(qrCanvas => {
      const finalCanvas = document.createElement("canvas");
      const ctx = finalCanvas.getContext("2d");
      if (!ctx) return;

      const padding = 60;
      const textHeight = 100;
      
      finalCanvas.width = qrCanvas.width + (padding * 2);
      finalCanvas.height = qrCanvas.height + textHeight + (padding * 2) - 20;
      
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, finalCanvas.width, finalCanvas.height);
      
      ctx.drawImage(qrCanvas, padding, padding);
      
      ctx.fillStyle = "black";
      ctx.font = "bold 42px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(textToPrint, finalCanvas.width / 2, qrCanvas.height + padding + (textHeight / 2));
      
      const pngFile = finalCanvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `${fileName}.png`;
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    });
  };

  const resetForm = () => {
    setSelectedBahan("Pilih Bahan Kimia...");
    setSelectedSatuan("ml");
    setCatalogNo("");
    setLotNumber("");
    setUnitSizeValue("");
    setStorageTemp("");
    setLocation("");
    setManufacturer("");
    setNotes("");
    setQuantity(1);
  };

  const handleSaveBatch = () => {
    if (selectedBahan === "Pilih Bahan Kimia..." || !lotNumber.trim()) return;
    const batchId = generateBatchId(selectedBahan);
    if (batchId === "---") return;
    
    const newEntries: any[] = [];
    const numUnits = Math.max(1, quantity);

    for (let i = 1; i <= numUnits; i++) {
      const unitSuffix = numUnits > 1 ? `-${i.toString().padStart(2, '0')}` : "";
      const qrCode = generateQrCodeValue(batchId, lotNumber);
      
      newEntries.push({
        id: `${batchId}${unitSuffix}`,
        material: selectedBahan,
        lotNumber: lotNumber.trim(),
        catalogNo: catalogNo.trim() || "-",
        unitSize: `${unitSizeValue.trim() || "1"} ${selectedSatuan}`,
        storageTemp: storageTemp.trim() || "-",
        location: location.trim() || "-",
        mfgDate: "-",
        expDate: "-",
        manufacturer: manufacturer.trim() || "-",
        notes: notes.trim() || "-",
        qrCode,
      });
    }

    setBatchList((prev) => [...newEntries, ...prev]);
    setShowModal(false);
    resetForm();
  };

  const bahanOptions = [
    { label: "Asam Klorida (HCl)", value: "Asam Klorida (HCl)" },
    { label: "Natrium Hidroksida (NaOH)", value: "Natrium Hidroksida (NaOH)" },
    { label: "Etanol Absolut", value: "Etanol Absolut" },
  ];

  const satuanOptions = [
    { label: "ml", value: "ml" },
    { label: "L", value: "L" },
    { label: "g", value: "g" },
    { label: "kg", value: "kg" },
    { label: "kit", value: "kit" },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1 style={{ fontWeight: 800 }}>Registrasi Lot & Batch</h1>
          <p>Catat setiap penerimaan lot baru untuk memastikan ketertelusuran bahan kimia yang masuk.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)} style={{ borderRadius: '100px', padding: '0.75rem 2rem' }}>
          <span style={{ marginRight: '0.5rem' }}>⊕</span> Registrasi Batch Baru
        </button>
      </section>

      <div className="card master-card-container">
        <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ position: 'relative', maxWidth: '400px' }}>
            <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }}>🔍</span>
            <input type="text" placeholder="Cari ID Batch atau No. Lot..." style={{ paddingLeft: '2.5rem', borderRadius: '100px', fontSize: '0.9rem', width: '100%' }} />
          </div>
        </div>

        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Batch</th>
                <th>Bahan Kimia</th>
                <th>No. Lot</th>
                <th>Katalog</th>
                <th>Unit</th>
                <th>Suhu</th>
                <th>Lokasi</th>
                <th>MFG</th>
                <th>EXP</th>
                <th>Produsen</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {batchList.map((item, i) => (
                <tr key={i} className="table-row-hover">
                  <td style={{ whiteSpace: 'nowrap' }}>{item.id}</td>
                  <td style={{ fontWeight: 600, minWidth: '150px' }}>{item.material}</td>
                  <td><span className="badge badge-pill">{item.lotNumber}</span></td>
                  <td>{item.catalogNo}</td>
                  <td>{item.unitSize}</td>
                  <td>{item.storageTemp}</td>
                  <td>{item.location}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{item.mfgDate}</td>
                   <td style={{ fontWeight: 500 }}>{item.expDate}</td>
                  <td>{item.manufacturer}</td>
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

      {/* Modal Registrasi Batch */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box" style={{ maxWidth: '900px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 800 }}>Registrasi Batch Baru</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'var(--bg-pill)', border: 'none', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>&times;</button>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>Masukkan detail batch untuk pelacakan *compliance* dan kualitas.</p>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="form-grid-2">
                <div className="form-field">
                  <label>Pilih Bahan Kimia</label>
                  <SearchableDropdown 
                    options={bahanOptions}
                    placeholder="Pilih Bahan Kimia..."
                    onSelect={setSelectedBahan}
                    defaultValue={selectedBahan}
                  />
                </div>
                <div className="form-field">
                  <label>ID Batch (Otomatis)</label>
                  <input 
                    type="text" 
                    disabled 
                    value={generateBatchId(selectedBahan)} 
                    style={{ background: 'var(--bg-page)', color: 'var(--accent)', fontWeight: 700, border: 'none' }} 
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label>Satuan Dasar</label>
                  <SearchableDropdown 
                    options={satuanOptions}
                    placeholder="Pilih Satuan..."
                    onSelect={setSelectedSatuan}
                    defaultValue={selectedSatuan}
                  />
                </div>
                <div className="form-field">
                  <label>Nomor Katalog</label>
                  <input type="text" placeholder="Contoh: CAT-10293" value={catalogNo} onChange={(e) => setCatalogNo(e.target.value)} />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label>Nomor Lot (Produksi)</label>
                  <input type="text" placeholder="Contoh: LOT-Z99" value={lotNumber} onChange={(e) => setLotNumber(e.target.value)} />
                </div>
                <div className="form-field">
                  <label>Ukuran Unit</label>
                  <input type="text" placeholder="Contoh: 500" value={unitSizeValue} onChange={(e) => setUnitSizeValue(e.target.value)} />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label>Jumlah Unit (Botol/Kemasan)</label>
                  <input 
                    type="number" 
                    min="1" 
                    value={quantity} 
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} 
                    style={{ border: '2px solid var(--accent)', fontWeight: 700 }}
                  />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Setiap unit akan mendapatkan QR Code unik sendiri.</p>
                </div>

              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
                <div className="form-field">
                  <label>Suhu Penyimpanan</label>
                  <input type="text" placeholder="Contoh: 2-8°C" value={storageTemp} onChange={(e) => setStorageTemp(e.target.value)} />
                </div>
                <div className="form-field">
                  <label>Lokasi Penyimpanan</label>
                  <input type="text" placeholder="Contoh: Rak A-01" value={location} onChange={(e) => setLocation(e.target.value)} />
                </div>
                <div className="form-field">
                  <label>Produsen / Suplier</label>
                  <input type="text" placeholder="Contoh: Merck, Sigma, dll." value={manufacturer} onChange={(e) => setManufacturer(e.target.value)} />
                </div>
              </div>



              <div className="form-field">
                <label>Catatan Tambahan</label>
                <textarea placeholder="Masukkan catatan atau keterangan khusus mengenai batch ini..." value={notes} onChange={(e) => setNotes(e.target.value)} style={{ minHeight: '80px', resize: 'none', borderRadius: '16px' }} />
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Batal</button>
                <button type="button" onClick={handleSaveBatch} className="btn-primary">Simpan Batch</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
