import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { formatDate, formatTime } from '../utils/bookingUtils';

/**
 * ConfirmedBooking Component
 * Success screen displayed after a reservation is submitted.
 * Reads booking data from router location state.
 */
function ConfirmedBooking() {
  const location = useLocation();
  const navigate = useNavigate();

  const { booking, confirmationId } = location.state || {};

  // Guard: if accessed directly without state, redirect home
  if (!booking) {
    return (
      <div className="success-page" aria-live="polite">
        <div className="success-icon" aria-hidden="true">🍋</div>
        <h2>No Booking Found</h2>
        <p>It looks like you arrived here directly. Please make a reservation first.</p>
        <button className="back-btn" onClick={() => navigate('/booking')}>
          Make a Reservation
        </button>
      </div>
    );
  }

  const seatingLabel = booking.seating === 'indoor' ? '🏠 Indoor' : '🌿 Outdoor';

  return (
    <div className="success-page" role="main" aria-labelledby="success-heading">
      <div
        className="success-icon"
        aria-hidden="true"
        role="img"
        aria-label="Celebration"
      >
        🎉
      </div>

      <h2 id="success-heading">Your table is confirmed!</h2>
      <p>
        Thank you, <strong>{booking.firstName}</strong>! We look forward to welcoming
        you to Little Lemon. A confirmation has been sent to{' '}
        <strong>{booking.email}</strong>.
      </p>

      <div className="success-details" aria-label="Booking summary">
        <h4>Booking Summary</h4>

        <div className="detail-row">
          <span className="detail-label">Confirmation ID</span>
          <span className="detail-value" aria-label={`Confirmation ID: ${confirmationId}`}>
            {confirmationId}
          </span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Name</span>
          <span className="detail-value">{booking.firstName} {booking.lastName}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Date</span>
          <span className="detail-value">{formatDate(booking.date)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Time</span>
          <span className="detail-value">{formatTime(booking.time)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Guests</span>
          <span className="detail-value">
            {booking.guests} {booking.guests === 1 ? 'person' : 'people'}
          </span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Occasion</span>
          <span className="detail-value">{booking.occasion}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Seating</span>
          <span className="detail-value">{seatingLabel}</span>
        </div>
        {booking.specialRequests && (
          <div className="detail-row">
            <span className="detail-label">Special Requests</span>
            <span className="detail-value">{booking.specialRequests}</span>
          </div>
        )}
      </div>

      <button
        className="back-btn"
        onClick={() => navigate('/')}
        aria-label="Return to Little Lemon homepage"
      >
        Back to Homepage
      </button>
    </div>
  );
}

export default ConfirmedBooking;
