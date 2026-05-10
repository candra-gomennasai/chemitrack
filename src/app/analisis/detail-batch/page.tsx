"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { DatePicker } from '@/components/ui/DatePicker';
import { SearchableDropdown } from '@/components/ui/SearchableDropdown';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { subDays } from 'date-fns';

// Mock Data for specific batches
const BATCH_DATA_MOCK: Record<string, any[]> = {
  "LOT-A12": [
    { day: '01 Mei', stok: 100, keluar: 0 },
    { day: '02 Mei', stok: 95, keluar: 5 },
    { day: '03 Mei', stok: 80, keluar: 15 },
    { day: '04 Mei', stok: 80, keluar: 0 },
    { day: '05 Mei', stok: 72, keluar: 8 },
    { day: '06 Mei', stok: 60, keluar: 12 },
    { day: '07 Mei', stok: 55, keluar: 5 },
  ],
  "LOT-B45": [
    { day: '01 Mei', stok: 50, keluar: 0 },
    { day: '02 Mei', stok: 50, keluar: 0 },
    { day: '03 Mei', stok: 48, keluar: 2 },
    { day: '04 Mei', stok: 42, keluar: 6 },
    { day: '05 Mei', stok: 30, keluar: 12 },
    { day: '06 Mei', stok: 25, keluar: 5 },
    { day: '07 Mei', stok: 10, keluar: 15 },
  ]
};

export default function DetailBatchAnalysis() {
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null);
  const [startDate, setStartDate] = useState<Date | null>(subDays(new Date(), 30));
  const [endDate, setEndDate] = useState<Date | null>(new Date());

  const chartData = selectedBatch ? BATCH_DATA_MOCK[selectedBatch] || [] : [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <section className="header-section">
        <div className="greeting">
          <h1>Analisis Performa Batch</h1>
          <p>Pantau laju degradasi stok dan pola pengambilan eceran untuk batch spesifik.</p>
        </div>
      </section>

      <Card variant="default" className="filter-card" style={{ padding: '2rem', overflow: 'visible' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr auto', gap: '1.5rem', alignItems: 'flex-end' }}>
          <div className="form-field">
            <label style={{ marginBottom: '0.75rem', display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>PILIH BATCH (LOT NUMBER)</label>
            <SearchableDropdown 
              options={[
                { id: 'LOT-A12', label: 'LOT-A12 | Asam Klorida' },
                { id: 'LOT-B45', label: 'LOT-B45 | Etanol Absolut' },
                { id: 'LOT-C78', label: 'LOT-C78 | NaOH' },
              ]}
              value={selectedBatch}
              onChange={setSelectedBatch}
              placeholder="Cari No. Lot..."
            />
          </div>
          
          <div className="form-field">
            <label style={{ marginBottom: '0.75rem', display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>DARI TANGGAL</label>
            <DatePicker value={startDate} onChange={setStartDate} />
          </div>

          <div className="form-field">
            <label style={{ marginBottom: '0.75rem', display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)' }}>SAMPAI TANGGAL</label>
            <DatePicker value={endDate} onChange={setEndDate} />
          </div>

          <button className="apply-filter-btn" style={{ marginBottom: '2px' }}>
            Tampilkan Analisis
          </button>
        </div>
      </Card>

      {selectedBatch ? (
        <div className="bento-grid">
          <div className="bento-col-12">
            <Card variant="default" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                    <h2 style={{ margin: 0 }}>Kurva Depletion: {selectedBatch}</h2>
                    <Badge variant="info">Batch Active</Badge>
                  </div>
                  <p style={{ margin: 0, color: 'var(--text-muted)' }}>Visualisasi sisa volume terhadap laju pengambilan eceran harian.</p>
                </div>
                
                <div style={{ display: 'flex', gap: '2rem' }}>
                   <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>SISA STOK</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent)' }}>{chartData[chartData.length-1]?.stok || 0} Unit</div>
                   </div>
                   <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>RATA-RATA KELUAR</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>8.4 Unit/hari</div>
                   </div>
                </div>
              </div>

              <div style={{ height: '400px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorStokBatch" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorKeluarBatch" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.15)', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)' }} 
                    />
                    <Area type="monotone" dataKey="stok" name="Level Stok" stroke="var(--accent)" strokeWidth={4} fillOpacity={1} fill="url(#colorStokBatch)" />
                    <Area type="monotone" dataKey="keluar" name="Volume Keluar" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorKeluarBatch)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '3rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', fontWeight: 600 }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--accent)' }}></div> Sisa Stok (Volume Kumulatif)
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', fontWeight: 600 }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#06b6d4' }}></div> Volume Keluar (Eceran Harian)
                  </div>
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <Card variant="glass" style={{ padding: '4rem', textAlign: 'center' }}>
           <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
           <h3>Silakan Pilih Batch</h3>
           <p style={{ color: 'var(--text-muted)' }}>Pilih nomor batch/lot di atas untuk melihat kurva detail performanya.</p>
        </Card>
      )}
    </div>
  );
}
