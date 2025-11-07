import React from 'react';
// Path impor diperbaiki: Hapus ekstensi .js/.jsx
import ProductCard from './ProductCard';
import FadeInOnScroll from './FadeInOnScroll';
// Path impor diperbaiki: Hapus ekstensi .js, path relatif ke folder data
import { products } from '../data/products'; 

// Ini adalah komponen "Menu Favorit" Anda (3 item kue)
export default function FeaturedProducts({ onAddToCart }) {
  
  // Ambil 3 produk pertama sebagai "unggulan"
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="container">
      {/* Kita gunakan kembali kelas 'product-showcase' untuk styling yang konsisten */}
      <section className="product-showcase">
        <h2>Menu Favorit</h2>
        <p className="section-subtitle">Pilihan terbaik yang paling disukai pelanggan kami</p>
        
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <FadeInOnScroll key={product.id}>
              <ProductCard 
                product={product} 
                onAddToCart={onAddToCart} // Teruskan fungsi ke ProductCard
              />
            </FadeInOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
}