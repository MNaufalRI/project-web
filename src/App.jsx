import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Occasions from './pages/Occasions.jsx';
import CustomCake from './pages/CustomCake.jsx';
import WelcomeModal from './components/WelcomeModal.jsx';
import CartModal from './components/CartModal.jsx';
import AboutUs from './pages/AboutUs.jsx'; 

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsModalOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []); 

  const closeModal = () => setIsModalOpen(false);
  const toggleCart = () => setIsCartOpen(prev => !prev);

  const handleAddToCart = (productToAdd) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(item => item.id === productToAdd.id);

      if (existingItem) {
        return prevItems.map(item =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...productToAdd, quantity: 1 }];
      }
    });
    setIsCartOpen(true); 
  };
  
  const handleRemoveFromCart = (productId) => {
     setCartItems(prev => prev.filter(item => item.id !== productId));
  };
  
  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveFromCart(productId);
    } else {
      setCartItems(prev => prev.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };


  return (
    <>
      <Routes>
        {}
        <Route 
          path="/" 
          element={
            <Layout 
              cartItems={cartItems} 
              toggleCart={toggleCart} 
            />
          }
        >
          {}
          {}
          <Route index element={<Home onAddToCart={handleAddToCart} />} />
          <Route path="shop" element={<Shop onAddToCart={handleAddToCart} />} />
          <Route path="occasions" element={<Occasions />} />
          <Route path="custom-cake" element={<CustomCake />} />
          {}
          <Route path="about-us" element={<AboutUs />} />
        </Route>
      </Routes>

      {}
      <WelcomeModal isOpen={isModalOpen} onClose={closeModal} />
      <CartModal 
        isOpen={isCartOpen} 
        onClose={toggleCart} 
        cartItems={cartItems}
        onRemove={handleRemoveFromCart}
        onUpdateQty={handleUpdateQuantity}
      />
    </>
  );
}

export default App;