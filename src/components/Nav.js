import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Nav Component
 * Responsive navigation bar with accessible mobile toggle.
 * Uses aria-expanded and aria-label for screen reader support.
 */
function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav aria-label="Main navigation">
      <div className="nav-inner">
        <Link to="/" className="nav-logo" aria-label="Little Lemon - go to homepage">
          Little <span>Lemon</span>
        </Link>

        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? '✕' : '☰'}
        </button>

        <ul
          id="nav-menu"
          className={`nav-links${open ? ' open' : ''}`}
          role="list"
        >
          <li><Link to="/" className={isActive('/')} onClick={() => setOpen(false)}>Home</Link></li>
          <li><Link to="/#about" className="" onClick={() => setOpen(false)}>About</Link></li>
          <li><Link to="/#menu" className="" onClick={() => setOpen(false)}>Menu</Link></li>
          <li><Link to="/booking" className={`nav-cta ${isActive('/booking')}`} onClick={() => setOpen(false)}>Reserve a Table</Link></li>
          <li><Link to="/#login" className="" onClick={() => setOpen(false)}>My Account</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Nav;
