import React from 'react';

export default function MSDSPage() {
  return (
    <>
      <section className="header-section">
        <div className="greeting">
          <h1>Database MSDS</h1>
          <p>Lembar Data Keselamatan Bahan (Material Safety Data Sheet) untuk kepatuhan K3.</p>
        </div>
        <button className="btn-secondary">Unduh Semua (ZIP)</button>
      </section>

      <div className="bento-grid">
        {[
          { name: 'Asam Klorida (HCl)', code: 'MSDS-001', size: '1.2 MB' },
          { name: 'Natrium Hidroksida (NaOH)', code: 'MSDS-002', size: '0.9 MB' },
          { name: 'Aseton', code: 'MSDS-003', size: '1.5 MB' },
          { name: 'Benzena', code: 'MSDS-004', size: '1.1 MB' },
        ].map((doc, i) => (
          <div key={i} className="card" style={{ gridColumn: 'span 3', textAlign: 'center', cursor: 'pointer' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
            <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{doc.name}</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{doc.code} • {doc.size}</p>
            <button style={{ marginTop: '1rem', width: '100%', padding: '0.6rem', borderRadius: '100px', border: '1px solid var(--border)', background: 'transparent', fontWeight: 600, cursor: 'pointer' }}>Lihat PDF</button>
          </div>
        ))}
      </div>
    </>
  );
}
