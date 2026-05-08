"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { SearchableDropdown } from '@/components/ui/SearchableDropdown';
import { DatePicker } from '@/components/ui/DatePicker';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  Line
} from 'recharts';

// Mock data for batches - format sesuai dengan master-batch
const MOCK_BATCHES = [
  { label: "ASA-001-B01 — Asam Klorida (HCl)", value: "ASA-001-B01" },
  { label: "ETA-001-B01 — Etanol Absolut", value: "ETA-001-B01" },
  { label: "NAT-001-B01 — Natrium Hidroksida (NaOH)", value: "NAT-001-B01" },
];

// Mock data for the chart
const MOCK_DATA = [
  { date: '01 Mei', value: 420, ma: 420 },
  { date: '02 Mei', value: 380, ma: 400 },
  { date: '03 Mei', value: 550, ma: 450 },
  { date: '04 Mei', value: 720, ma: 517 },
  { date: '05 Mei', value: 480, ma: 510 },
  { date: '06 Mei', value: 890, ma: 573 },
  { date: '07 Mei', value: 1050, ma: 641 },
  { date: '08 Mei', value: 920, ma: 676 },
  { date: '09 Mei', value: 680, ma: 677 },
  { date: '10 Mei', value: 850, ma: 694 },
];

export default function MovingAverageAnalysis() {
  const [selectedBatch, setSelectedBatch] = useState("");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  return (
    <div className="analysis-page">
      <div className="header-section">
        <div className="greeting">
          <h1>Analisis Rata-Rata Bergerak</h1>
          <p>Visualisasi tren konsumsi bahan kimia per batch dengan perhitungan Moving Average untuk estimasi kebutuhan.</p>
        </div>
      </div>

      <div className="bento-grid">
        {/* Horizontal Filter Bar */}
        <div className="bento-col-12">
          <Card className="luxury-card filter-card">
            <div className="filter-row">
              <div className="filter-group">
                <label className="filter-label">Batch</label>
                <SearchableDropdown 
                  options={MOCK_BATCHES}
                  placeholder="Pilih Batch..."
                  onSelect={(v) => setSelectedBatch(v)}
                  className="analysis-dropdown"
                />
              </div>
              
              <div className="filter-group">
                <label className="filter-label">Rentang</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <DatePicker
                    value={startDate}
                    onChange={(date) => setStartDate(date)}
                    placeholder="Dari tanggal"
                    maxDate={endDate || undefined}
                  />
                  <span className="date-separator">—</span>
                  <DatePicker
                    value={endDate}
                    onChange={(date) => setEndDate(date)}
                    placeholder="Sampai tanggal"
                    minDate={startDate || undefined}
                  />
                </div>
              </div>

              <div className="action-group">
                <button className="btn-primary apply-filter-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  Update Analisis
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Large Chart */}
        <div className="bento-col-12">
          <Card className="luxury-card chart-card-container" style={{ padding: '2rem' }}>
            <div className="chart-header">
              <div className="chart-info">
                <h3>Visualisasi Tren Moving Average</h3>
                <p>Menampilkan konsumsi riil vs estimasi rata-rata bergerak {selectedBatch && `untuk ${MOCK_BATCHES.find(b => b.value === selectedBatch)?.label}`}</p>
              </div>
              <div className="chart-legend-custom">
                <div className="legend-item">
                  <span className="dot dot-primary"></span>
                  <span>Riil</span>
                </div>
                <div className="legend-item">
                  <span className="dot dot-secondary"></span>
                  <span>Trend MA</span>
                </div>
              </div>
            </div>

            <div className="chart-body" style={{ height: '400px', width: '100%', marginTop: '2.5rem' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.03)" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#94a3b8' }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#94a3b8' }}
                    tickFormatter={(value) => `${value}ml`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '16px', 
                      border: 'none', 
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                      padding: '1rem',
                      background: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(10px)'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="var(--accent)" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="ma" 
                    stroke="#94a3b8" 
                    strokeWidth={2} 
                    strokeDasharray="10 6"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Insight Row */}
        <div className="bento-col-4">
          <Card className="luxury-card insight-card">
            <div className="insight-icon orange">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m19 9-7 7-7-7"/></svg>
            </div>
            <div className="insight-content">
              <h4>Laju Konsumsi</h4>
              <p className="insight-value">45.2 ml/hari</p>
              <span className="insight-status positive">↑ 12% vs Bulan Lalu</span>
            </div>
          </Card>
        </div>
        
        <div className="bento-col-4">
          <Card className="luxury-card insight-card">
            <div className="insight-icon cyan">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <div className="insight-content">
              <h4>Estimasi Habis</h4>
              <p className="insight-value">14 Hari Lagi</p>
              <span className="insight-status warning">Berdasarkan Tren MA</span>
            </div>
          </Card>
        </div>

        <div className="bento-col-4">
          <Card className="luxury-card insight-card">
            <div className="insight-icon purple">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>
            </div>
            <div className="insight-content">
              <h4>Batch Aktif</h4>
              <p className="insight-value">12 Unit</p>
              <span className="insight-status info">Tersebar di 3 Lab</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
