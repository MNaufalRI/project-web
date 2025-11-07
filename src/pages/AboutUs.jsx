import React from 'react';

export default function AboutUs() {
  return (
    <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center', minHeight: '60vh' }}>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', marginBottom: '2rem' }}>
        Tentang Kami
      </h1>
      <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', maxWidth: '600px', margin: '0 auto' }}>
        Halaman ini sedang dalam pengembangan.
      </p>
      <p style={{ marginTop: '1rem', color: 'var(--text-light)', maxWidth: '600px', margin: '1rem auto 0 auto' }}>
        Di sinilah Anda dapat menceritakan kisah di balik toko kue Anda, nilai-nilai Anda, dan tim Anda.
      </p>
    </div>
  );
}