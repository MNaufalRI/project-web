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
          <Link to="/shop">Shop</Link>
          <Link to="/occasions">Occasions</Link>
          <Link to="/custom-cake">Custom Cake</Link>
        </div>
        <div className="logo">
          <Link to="/">
            <img src="" alt="Logo Toko" />
          </Link>
        </div>
        <div className="nav-icons">
          {!isShopPage && <a href="#">Search</a>}
          
          <a href="#">Account</a>
          <button onClick={onToggleCart} className="nav-cart-btn">
            Cart ({cartItemCount})
          </button>
        </div>
      </nav>
    </header>
  );
}