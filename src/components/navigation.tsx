import React from 'react';

export interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  title: string;
}

export interface NavGroup {
  id: string;
  items: NavItem[];
}

export const NAVIGATION_CONFIG: NavGroup[] = [
  {
    id: 'brand',
    items: [
      {
        href: "/",
        label: "Dashboard",
        title: "Dashboard",
        icon: (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect width="7" height="7" x="3" y="3" rx="1"/>
            <rect width="7" height="7" x="14" y="3" rx="1"/>
            <rect width="7" height="7" x="14" y="14" rx="1"/>
            <rect width="7" height="7" x="3" y="14" rx="1"/>
          </svg>
        )
      }
    ]
  },
  {
    id: 'inventory',
    items: [
      {
        href: "/master-bahan",
        label: "Master Bahan",
        title: "Master Bahan",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>
      },
      {
        href: "/master-satuan",
        label: "Master Satuan",
        title: "Master Satuan",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 2h10"/><path d="M5 22h14"/><path d="M12 2v20"/><path d="M9 7h6"/><path d="M9 12h6"/><path d="M9 17h6"/></svg>
      },
      {
        href: "/master-batch",
        label: "Master Batch",
        title: "Master Batch",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>
      },
      {
        href: "/stok-minimum",
        label: "Master Stok Minimum",
        title: "Master Stok Minimum",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="m4.93 4.93 14.14 14.14"/><path d="M12 3a9 9 0 1 0 9 9"/></svg>
      },
      {
        href: "/master-petugas",
        label: "Master Petugas",
        title: "Master Petugas",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
      }
    ]
  },
  {
    id: 'stock-main',
    items: [
      {
        href: "/inventaris",
        label: "Stok Inventaris",
        title: "Stok Inventaris",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/></svg>
      }
    ]
  },
  {
    id: 'mutasi',
    items: [
      {
        href: "/barang-masuk",
        label: "Barang Masuk",
        title: "Barang Masuk",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="m5 9 7-7 7 7"/></svg>
      },
      {
        href: "/barang-keluar",
        label: "Barang Keluar",
        title: "Barang Keluar",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22V2"/><path d="m5 15 7 7 7-7"/></svg>
      }
    ]
  },
  {
    id: 'laporan',
    items: [
      {
        href: "/laporan-barang-masuk",
        label: "Laporan Barang Masuk",
        title: "Laporan Barang Masuk",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 12 15 15"/></svg>
      },
      {
        href: "/laporan-barang-keluar",
        label: "Laporan Barang Keluar",
        title: "Laporan Barang Keluar",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="12" x2="12" y2="18"/><polyline points="15 15 12 18 9 15"/></svg>
      },
      {
        href: "/laporan-stok",
        label: "Laporan Stok",
        title: "Laporan Stok",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M9 12h6"/><path d="M9 16h6"/></svg>
      }
    ]
  },
  {
    id: 'analisis',
    items: [
      {
        href: "/analisis/rata-rata-bergerak",
        label: "Rata-Rata Bergerak",
        title: "Analisis Rata-Rata Bergerak",
        icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M7 12l5 5 8-8"/></svg>
      }
    ]
  }
];
