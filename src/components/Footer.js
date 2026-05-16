import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Footer Component
 * Site-wide footer with navigation links and contact info.
 */
function Footer() {
  return (
    <footer role="contentinfo">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="nav-logo">Little <span style={{color:'#F4CE14'}}>Lemon</span></div>
          <p>A family-owned Mediterranean restaurant, focused on traditional recipes with a modern twist. Located in the heart of Chicago.</p>
        </div>

        <div className="footer-col">
          <h5>Doormat Navigation</h5>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/#about">About</Link></li>
            <li><Link to="/#menu">Menu</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
            <li><Link to="/#order">Order Online</Link></li>
            <li><Link to="/#login">Login</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Contact</h5>
          <ul>
            <li><a href="mailto:hello@littlelemon.com">hello@littlelemon.com</a></li>
            <li><a href="tel:+13125550192">(312) 555-0192</a></li>
            <li><a href="#address">123 W Randolph St<br />Chicago, IL 60601</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Social Media</h5>
          <ul>
            <li><a href="#facebook" aria-label="Little Lemon on Facebook">Facebook</a></li>
            <li><a href="#instagram" aria-label="Little Lemon on Instagram">Instagram</a></li>
            <li><a href="#twitter" aria-label="Little Lemon on Twitter">Twitter</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
