import React, { useState } from 'react'; 
import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import FadeInOnScroll from '../components/FadeInOnScroll.jsx';

export default function Shop({ onAddToCart }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <h1 style={{ textAlign: 'center', fontFamily: 'var(--font-heading)', fontSize: '3rem', marginBottom: '1rem' }}>
        Semua Product
      </h1>

      {}
      <div className="search-bar-container">
        <input
          type="search"
          placeholder="Cari kue favoritmu..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)} 
        />
      </div>

      {}
      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <FadeInOnScroll key={product.id}>
              <ProductCard 
                product={product} 
                onAddToCart={onAddToCart}
              />
            </FadeInOnScroll>
          ))}
        </div>
      ) : (
        <p className="no-results-message">
          Oops! Kue dengan nama "{searchQuery}" tidak ditemukan.
        </p>
      )}
    </div>
  );
}