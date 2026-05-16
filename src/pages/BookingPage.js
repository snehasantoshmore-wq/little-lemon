import React, { useState, useReducer, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getAvailableTimes,
  formatTime,
  validateBookingForm,
  submitBooking,
} from '../utils/bookingUtils';

/**
 * Reducer for managing available time slots.
 * Keeps slot state separate from form state for clarity.
 */
function timesReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return action.payload;
    default:
      return state;
  }
}

const OCCASIONS = ['Birthday', 'Anniversary', 'Date Night', 'Business', 'Family', 'Other'];
const SEATING   = [
  { id: 'indoor',  label: '🏠 Indoor', desc: 'Climate-controlled dining room' },
  { id: 'outdoor', label: '🌿 Outdoor', desc: 'Garden terrace (weather dependent)' },
];

const INITIAL_FORM = {
  date: '',
  time: '',
  guests: 2,
  occasion: '',
  seating: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  specialRequests: '',
};

/**
 * BookingPage Component
 * Main table reservation form with full validation and accessibility support.
 * Uses useReducer for time slots and useState for form fields + errors.
 */
function BookingPage() {
  const navigate = useNavigate();

  const [form, setForm]         = useState(INITIAL_FORM);
  const [errors, setErrors]     = useState({});
  const [touched, setTouched]   = useState({});
  const [loading, setLoading]   = useState(false);
  const [availableTimes, dispatch] = useReducer(timesReducer, []);

  // Update available times whenever date changes
  useEffect(() => {
    if (form.date) {
      const slots = getAvailableTimes(form.date);
      dispatch({ type: 'UPDATE_TIMES', payload: slots });
      // Reset time if date changes
      setForm(f => ({ ...f, time: '' }));
    }
  }, [form.date]);

  // Today's date in YYYY-MM-DD for the min attribute
  const today = new Date().toISOString().split('T')[0];
  // Max 3 months ahead
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3);
  const max = maxDate.toISOString().split('T')[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setTouched(t => ({ ...t, [name]: true }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(t => ({ ...t, [name]: true }));
    // Validate on blur
    const errs = validateBookingForm({ ...form, [name]: e.target.value });
    setErrors(prev => ({ ...prev, [name]: errs[name] }));
  };

  const setField = (name, value) => {
    setForm(f => ({ ...f, [name]: value }));
    setTouched(t => ({ ...t, [name]: true }));
    const errs = validateBookingForm({ ...form, [name]: value });
    setErrors(prev => ({ ...prev, [name]: errs[name] }));
  };

  const fieldClass = (name) => {
    if (!touched[name]) return '';
    return errors[name] ? 'error' : 'valid';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched = Object.keys(INITIAL_FORM).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);

    const errs = validateBookingForm(form);
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      // Focus the first error field for accessibility
      const firstErrField = document.querySelector('[aria-invalid="true"]');
      if (firstErrField) firstErrField.focus();
      return;
    }

    setLoading(true);
    try {
      const result = await submitBooking(form);
      if (result.success) {
        navigate('/confirmed', { state: { booking: form, confirmationId: result.confirmationId } });
      }
    } catch {
      setErrors({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-page">
      <h1>Reserve a Table</h1>
      <p className="subtitle">Book your perfect dining experience at Little Lemon</p>

      <div className="booking-form-wrap">
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-label="Table reservation form"
        >
          {/* ── Date ── */}
          <div className="form-group">
            <label htmlFor="date">
              Date <span className="required" aria-hidden="true">*</span>
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              onBlur={handleBlur}
              min={today}
              max={max}
              className={fieldClass('date')}
              aria-required="true"
              aria-invalid={!!errors.date}
              aria-describedby={errors.date ? 'date-error' : undefined}
            />
            {errors.date && touched.date && (
              <p className="error-msg" id="date-error" role="alert">⚠ {errors.date}</p>
            )}
          </div>

          {/* ── Time Slots ── */}
          <div className="form-group">
            <label id="time-label">
              Time <span className="required" aria-hidden="true">*</span>
            </label>
            {form.date ? (
              <div
                className="time-slots"
                role="group"
                aria-labelledby="time-label"
                aria-required="true"
              >
                {availableTimes.map(({ time, available }) => (
                  <button
                    key={time}
                    type="button"
                    className={`time-slot${form.time === time ? ' selected' : ''}`}
                    disabled={!available}
                    onClick={() => setField('time', time)}
                    aria-pressed={form.time === time}
                    aria-label={`${formatTime(time)}${!available ? ' — unavailable' : ''}`}
                  >
                    {formatTime(time)}
                  </button>
                ))}
              </div>
            ) : (
              <p style={{ color: '#999', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                Please select a date first to see available times.
              </p>
            )}
            {errors.time && touched.time && (
              <p className="error-msg" role="alert">⚠ {errors.time}</p>
            )}
          </div>

          {/* ── Guests ── */}
          <div className="form-group">
            <label id="guests-label">
              Number of Guests <span className="required" aria-hidden="true">*</span>
            </label>
            <div className="guests-control" role="group" aria-labelledby="guests-label">
              <button
                type="button"
                onClick={() => setField('guests', Math.max(1, form.guests - 1))}
                disabled={form.guests <= 1}
                aria-label="Decrease guest count"
              >
                −
              </button>
              <span
                className="guests-count"
                aria-live="polite"
                aria-atomic="true"
                aria-label={`${form.guests} guest${form.guests !== 1 ? 's' : ''}`}
              >
                {form.guests}
              </span>
              <button
                type="button"
                onClick={() => setField('guests', Math.min(10, form.guests + 1))}
                disabled={form.guests >= 10}
                aria-label="Increase guest count"
              >
                +
              </button>
              <span style={{ color: '#999', fontSize: '0.85rem' }}>
                (max 10 — for larger groups, please call us)
              </span>
            </div>
            {errors.guests && (
              <p className="error-msg" role="alert">⚠ {errors.guests}</p>
            )}
          </div>

          {/* ── Occasion ── */}
          <div className="form-group">
            <label id="occasion-label">
              Occasion <span className="required" aria-hidden="true">*</span>
            </label>
            <div
              className="occasion-grid"
              role="group"
              aria-labelledby="occasion-label"
            >
              {OCCASIONS.map(occ => (
                <button
                  key={occ}
                  type="button"
                  className={`occasion-btn${form.occasion === occ ? ' selected' : ''}`}
                  onClick={() => setField('occasion', occ)}
                  aria-pressed={form.occasion === occ}
                >
                  {occ}
                </button>
              ))}
            </div>
            {errors.occasion && touched.occasion && (
              <p className="error-msg" role="alert">⚠ {errors.occasion}</p>
            )}
          </div>

          {/* ── Seating ── */}
          <div className="form-group">
            <label id="seating-label">
              Seating Preference <span className="required" aria-hidden="true">*</span>
            </label>
            <div
              className="seating-options"
              role="group"
              aria-labelledby="seating-label"
            >
              {SEATING.map(s => (
                <button
                  key={s.id}
                  type="button"
                  className={`seating-option${form.seating === s.id ? ' selected' : ''}`}
                  onClick={() => setField('seating', s.id)}
                  aria-pressed={form.seating === s.id}
                  aria-describedby={`seating-desc-${s.id}`}
                >
                  <span>{s.label}</span>
                  <span
                    id={`seating-desc-${s.id}`}
                    style={{ fontSize: '0.75rem', opacity: 0.8, display: 'block' }}
                  >
                    {s.desc}
                  </span>
                </button>
              ))}
            </div>
            {errors.seating && touched.seating && (
              <p className="error-msg" role="alert">⚠ {errors.seating}</p>
            )}
          </div>

          {/* ── Divider ── */}
          <hr style={{ border: 'none', borderTop: '1px solid #e9ecef', margin: '1.5rem 0' }} aria-hidden="true" />
          <p style={{ fontWeight: 700, marginBottom: '1rem', color: '#495E57' }}>
            Your Contact Details
          </p>

          {/* ── Name Row ── */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">
                First Name <span className="required" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Mario"
                className={fieldClass('firstName')}
                aria-required="true"
                aria-invalid={!!errors.firstName}
                aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                autoComplete="given-name"
              />
              {errors.firstName && touched.firstName && (
                <p className="error-msg" id="firstName-error" role="alert">⚠ {errors.firstName}</p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="lastName">
                Last Name <span className="required" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Rossi"
                className={fieldClass('lastName')}
                aria-required="true"
                aria-invalid={!!errors.lastName}
                autoComplete="family-name"
              />
              {errors.lastName && touched.lastName && (
                <p className="error-msg" role="alert">⚠ {errors.lastName}</p>
              )}
            </div>
          </div>

          {/* ── Email ── */}
          <div className="form-group">
            <label htmlFor="email">
              Email Address <span className="required" aria-hidden="true">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="mario@example.com"
              className={fieldClass('email')}
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : 'email-hint'}
              autoComplete="email"
            />
            <p id="email-hint" style={{ fontSize: '0.8rem', color: '#999', marginTop: '0.2rem' }}>
              Your confirmation will be sent here.
            </p>
            {errors.email && touched.email && (
              <p className="error-msg" id="email-error" role="alert">⚠ {errors.email}</p>
            )}
          </div>

          {/* ── Phone ── */}
          <div className="form-group">
            <label htmlFor="phone">
              Phone Number <span className="required" aria-hidden="true">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="+1 (312) 555-0192"
              className={fieldClass('phone')}
              aria-required="true"
              aria-invalid={!!errors.phone}
              autoComplete="tel"
            />
            {errors.phone && touched.phone && (
              <p className="error-msg" role="alert">⚠ {errors.phone}</p>
            )}
          </div>

          {/* ── Special Requests ── */}
          <div className="form-group">
            <label htmlFor="specialRequests">
              Special Requests <span style={{ color: '#999', fontWeight: 400 }}>(optional)</span>
            </label>
            <textarea
              id="specialRequests"
              name="specialRequests"
              value={form.specialRequests}
              onChange={handleChange}
              placeholder="Dietary requirements, allergies, accessibility needs, high chair, etc."
              rows={3}
              style={{ resize: 'vertical' }}
              aria-describedby="requests-hint"
            />
            <p id="requests-hint" style={{ fontSize: '0.8rem', color: '#999', marginTop: '0.2rem' }}>
              We'll do our best to accommodate your needs.
            </p>
          </div>

          {/* ── Submit Error ── */}
          {errors.submit && (
            <p className="error-msg" role="alert" style={{ marginBottom: '1rem' }}>
              ⚠ {errors.submit}
            </p>
          )}

          {/* ── Submit Button ── */}
          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? (
              <>
                <span aria-hidden="true">⏳</span> Confirming your reservation…
              </>
            ) : (
              <>
                <span aria-hidden="true">🍋</span> Confirm Reservation
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookingPage;
