import React from 'react'; 
import { Link, useLocation } from 'react-router-dom';

export default function Header({ cartItemCount, onToggleCart }) {
  
  const location = useLocation();
  const isShopPage = location.pathname === '/shop';

  const headerClass = "main-header";

  return (
    <header className={headerClass}>
      <nav className="navbar">
        <div className="nav-links">
          <Link to="/shop">Toko</Link>
          <Link to="/custom-cake">Kustom Kue</Link>
        </div>
        <div className="logo">
          <Link to="/">
            <img src="" alt="Logo Toko" />
          </Link>
        </div>
        <div className="nav-icons">
          
          <a href="#">Akun</a>
          <button onClick={onToggleCart} className="nav-cart-btn">
            Keranjang ({cartItemCount})
          </button>
        </div>
      </nav>
    </header>
  );
}