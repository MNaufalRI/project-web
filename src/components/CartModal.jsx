import React from 'react';

const formatCurrency = (value) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(value);
};

export default function CartModal({ isOpen, onClose, cartItems, onRemove, onUpdateQty }) {
  
  const totalCost = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div 
      className={`modal-overlay ${isOpen ? 'active' : ''}`} 
      onClick={onClose} // Menutup jika klik overlay
    >
      {/* Hentikan propagasi klik agar modal tidak tertutup saat diklik */}
      <div className="modal-content cart-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal" onClick={onClose}>&times;</button>
        <h2>Isi Keranjang</h2>

        {cartItems.length === 0 ? (
          <p>Keranjangmu Kosong.</p>
        ) : (
          <div className="cart-items-list">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.imgUrl} alt={item.title} className="cart-item-img" />
                <div className="cart-item-details">
                  <h3>{item.title}</h3>
                  <p>{formatCurrency(item.price)}</p>
                  <div className="cart-item-qty">
                    <button onClick={() => onUpdateQty(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onUpdateQty(item.id, item.quantity + 1)}>+</button>
                  </div>
                </div>
                <button className="cart-item-remove" onClick={() => onRemove(item.id)}>
                  Hapus
                </button>
              </div>
            ))}
          </div>
        )}

        {cartItems.length > 0 && (
          <div className="cart-summary">
            <h3>Total: {formatCurrency(totalCost)}</h3>
            <button className="btn btn-primary" style={{ width: '100%' }}>
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}