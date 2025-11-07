import React from 'react';
import ProductCard from './ProductCard';
import FadeInOnScroll from './FadeInOnScroll';
import { products } from '../data/products.js'; 

export default function ProductShowcase({ onAddToCart }) {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="container">
      <section className="product-showcase">
        <h2>Menu Populer</h2>
        <p className="section-subtitle">Contoh Teks</p>
        
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <FadeInOnScroll key={product.id}>
              <ProductCard 
                product={product} 
                onAddToCart={onAddToCart} 
              />
            </FadeInOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
}