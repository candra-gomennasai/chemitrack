import React from 'react';

export default function BantuanPage() {
  const categories = [
    { title: 'Dasar-Dasar', icon: '🚀', count: 12 },
    { title: 'Keamanan', icon: '🛡️', count: 8 },
    { title: 'Inventaris', icon: '📦', count: 15 },
    { title: 'Laporan', icon: '📊', count: 6 },
  ];

  const faqs = [
    { 
      question: 'Bagaimana cara menambah bahan kimia baru?', 
      answer: 'Klik tombol "⊕ Tambah Bahan" di dashboard atau halaman Inventaris. Isi formulir dengan detail bahan, kategori, dan lokasi penyimpanan, lalu klik simpan.',
      category: 'Inventaris'
    },
    { 
      question: 'Di mana saya bisa melihat dokumen MSDS?', 
      answer: 'Setiap bahan kimia memiliki tab MSDS khusus. Cari bahan kimia tersebut di daftar inventaris, klik barisnya, dan pilih tab "Dokumen MSDS".',
      category: 'Keamanan'
    },
    { 
      question: 'Bagaimana sistem peringatan stok bekerja?', 
      answer: 'Sistem akan memantau jumlah stok secara real-time. Jika stok turun di bawah "Ambang Batas" yang Anda tentukan, notifikasi akan dikirim ke semua Admin.',
      category: 'Dasar-Dasar'
    },
    { 
      question: 'Cara ekspor laporan bulanan ke Excel?', 
      answer: 'Buka menu Laporan, pilih rentang waktu yang diinginkan, lalu klik tombol "Ekspor" di pojok kanan atas dan pilih format .xlsx atau .csv.',
      category: 'Laporan'
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', paddingBottom: '4rem' }}>
      {/* Hero Section */}
      <section style={{ 
        textAlign: 'center', 
        padding: '3rem 1rem', 
        background: 'var(--accent-soft)', 
        borderRadius: '32px',
        border: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>
        <div className="greeting">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Ada yang bisa kami bantu?</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>Cari jawaban dari ribuan dokumentasi dan panduan ChemiTrack.</p>
        </div>
        <div style={{ position: 'relative', width: '100%', maxWidth: '600px', margin: '0.5rem auto' }}>
          <input 
            type="text" 
            placeholder="Cari fitur, error, atau panduan..." 
            style={{ 
              width: '100%', 
              padding: '1.25rem 3.5rem', 
              fontSize: '1rem',
              borderRadius: '16px',
              boxShadow: 'var(--shadow-md)'
            }} 
          />
          <div style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        {categories.map((cat, i) => (
          <div key={i} className="card" style={{ 
            textAlign: 'center', 
            cursor: 'pointer',
            transition: 'transform 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '2rem'
          }}>
            <span style={{ fontSize: '2.5rem' }}>{cat.icon}</span>
            <h4 style={{ margin: 0 }}>{cat.title}</h4>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{cat.count} Artikel</span>
          </div>
        ))}
      </div>

      <div className="bento-grid">
        {/* FAQ Section */}
        <div className="card bento-col-8">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3 style={{ margin: 0 }}>F.A.Q Terpopuler</h3>
            <span style={{ color: 'var(--accent)', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' }}>Lihat Semua →</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {faqs.map((faq, i) => (
              <details key={i} style={{ 
                padding: '1.25rem', 
                borderRadius: '16px', 
                background: 'var(--bg-pill)',
                border: '1px solid var(--border)',
                cursor: 'pointer'
              }}>
                <summary style={{ 
                  fontWeight: 600, 
                  fontSize: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  listStyle: 'none'
                }}>
                  <span>{faq.question}</span>
                  <span style={{ fontSize: '0.7rem', background: 'var(--accent-soft)', color: 'var(--accent)', padding: '0.2rem 0.6rem', borderRadius: '20px' }}>{faq.category}</span>
                </summary>
                <div style={{ marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Support Sidebar */}
        <div className="bento-col-4" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" style={{ 
            background: 'linear-gradient(135deg, var(--accent), #4f46e5)', 
            color: 'white',
            border: 'none'
          }}>
            <h3 style={{ color: 'white', marginBottom: '1rem' }}>Butuh Respon Cepat?</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '2rem' }}>Hubungi tim dukungan kami melalui obrolan langsung untuk bantuan instan.</p>
            
            <button style={{ 
              width: '100%',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: 'white',
              padding: '0.8rem',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              marginBottom: '0.75rem',
              backdropFilter: 'blur(10px)',
              fontWeight: 600
            }}>
              <span>💬</span> Live Chat WhatsApp
            </button>
            <button style={{ 
              width: '100%',
              background: 'white',
              color: 'var(--accent)',
              padding: '0.8rem',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontWeight: 700
            }}>
              <span>✉️</span> Kirim Tiket
            </button>
          </div>

          <div className="card">
            <h4 style={{ marginBottom: '1rem' }}>Status Sistem</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '10px', height: '10px', background: '#10b981', borderRadius: '50%', boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)' }}></div>
              <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Semua Sistem Normal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
