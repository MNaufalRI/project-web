import React from 'react';

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h3>Judul Toko</h3>
          <p>Deskripsi singkat toko.</p>
        </div>
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Outlet Locations</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Delivery Info</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Contact Us</h3>
          <ul>
            <li><a href="#">Email</a></li>
            <li><a href="#">WhatsApp</a></li>
            <li><a href="#">Corporate</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#">FB</a>
            <a href="#">IG</a>
            <a href="#">TK</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p> </p>
      </div>
    </footer>
  );
}