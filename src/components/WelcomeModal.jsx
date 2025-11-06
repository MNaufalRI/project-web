import React from 'react';

export default function WelcomeModal({ isOpen, onClose }) {

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className={`modal-overlay ${isOpen ? 'active' : ''}`} 
      onClick={handleOverlayClick}
    >
      <div className="modal-content">
        <button className="close-modal" onClick={onClose}>&times;</button>
        <img src="" alt="Joy in a Box" />
        <h2>Testing</h2>
        <p>Test</p>
        <a href="#" className="btn btn-primary" onClick={onClose}>More</a>
      </div>
    </div>
  );
}