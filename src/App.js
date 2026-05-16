import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BookingPage from './pages/BookingPage';
import ConfirmedBooking from './pages/ConfirmedBooking';

/**
 * App Component
 * Root component providing routing for the Little Lemon Restaurant app.
 * Routes:
 *   /          → HomePage
 *   /booking   → BookingPage (table reservation form)
 *   /confirmed → ConfirmedBooking (success state)
 */
function App() {
  return (
    <Router>
      <a href="#main-content" className="skip-link" style={{
        position: 'absolute', top: '-40px', left: 0,
        background: '#495E57', color: '#fff', padding: '8px 16px',
        zIndex: 9999, borderRadius: '0 0 8px 0',
        transition: 'top 0.2s'
      }}
      onFocus={e => e.target.style.top = '0'}
      onBlur={e => e.target.style.top = '-40px'}
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/confirmed" element={<ConfirmedBooking />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
