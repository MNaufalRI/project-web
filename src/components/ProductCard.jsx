import React from 'react';

export default function ProductCard({ product, onAddToCart }) {
  
  const handleAddToCartClick = () => {
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.imgUrl} alt={product.title} />
      </div>
      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="price">{product.priceDisplay}</p>
        
        {}
        {onAddToCart ? (
          <button 
            onClick={handleAddToCartClick} 
            className="btn btn-primary"
          >
            Tambahkan ke Keranjang
          </button>
        ) : (
          <a href="#" className="btn btn-secondary">
            Lihat Detail
          </a>
        )}
        
      </div>
    </div>
  );
}