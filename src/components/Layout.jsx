import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ cartItems, toggleCart }) {
  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <Header 
        cartItemCount={totalItemsInCart} 
        onToggleCart={toggleCart} 
      />
      
      {}
      <main>
        <Outlet />
      </main>
      
      <Footer />
    </>
  );
}