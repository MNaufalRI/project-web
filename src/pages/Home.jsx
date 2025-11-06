import React from 'react';
import HeroSlider from '../components/HeroSlider';
import ProductShowcase from '../components/ProductShowcase';

export default function Home({ onAddToCart }) {
  return (
    <>
      <HeroSlider />
      <ProductShowcase 
        onAddToCart={onAddToCart} 
      />
      {}
    </>
  );
}