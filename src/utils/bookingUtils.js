/**
 * bookingUtils.js
 * Utility functions for the table booking feature.
 * Separated from components for clean unit testing.
 */

/**
 * Generates available time slots for a given date.
 * Simulates an API response — some slots are marked unavailable
 * based on the day of the week to demonstrate realistic behaviour.
 *
 * @param {string} date - ISO date string (YYYY-MM-DD)
 * @returns {Array<{time: string, available: boolean}>}
 */
export function getAvailableTimes(date) {
  if (!date) return [];

  const allSlots = [
    '17:00', '17:30', '18:00', '18:30',
    '19:00', '19:30', '20:00', '20:30',
    '21:00', '21:30',
  ];

  const day = new Date(date).getDay(); // 0=Sun, 6=Sat

  // Weekends are busier — more slots taken
  const unavailableWeekend = ['18:00', '19:00', '19:30', '20:00'];
  const unavailableWeekday = ['19:30'];

  const unavailable = (day === 0 || day === 6)
    ? unavailableWeekend
    : unavailableWeekday;

  return allSlots.map(time => ({
    time,
    available: !unavailable.includes(time),
  }));
}

/**
 * Formats a 24h time string to 12h AM/PM format.
 * @param {string} time - "HH:MM"
 * @returns {string} e.g. "7:30 PM"
 */
export function formatTime(time) {
  if (!time) return '';
  const [h, m] = time.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, '0')} ${suffix}`;
}

/**
 * Formats a date string for display.
 * @param {string} date - "YYYY-MM-DD"
 * @returns {string} e.g. "Saturday, 3 May 2025"
 */
export function formatDate(date) {
  if (!date) return '';
  return new Date(date + 'T00:00:00').toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Validates the booking form fields.
 * @param {Object} form - form state object
 * @returns {Object} errors - keyed by field name, values are error strings
 */
export function validateBookingForm(form) {
  const errors = {};

  if (!form.date) {
    errors.date = 'Please select a date.';
  } else {
    const selected = new Date(form.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) {
      errors.date = 'Date must be today or in the future.';
    }
  }

  if (!form.time) {
    errors.time = 'Please select a time slot.';
  }

  if (form.guests < 1 || form.guests > 10) {
    errors.guests = 'Party size must be between 1 and 10.';
  }

  if (!form.occasion) {
    errors.occasion = 'Please select an occasion.';
  }

  if (!form.seating) {
    errors.seating = 'Please select a seating preference.';
  }

  if (!form.firstName.trim()) {
    errors.firstName = 'First name is required.';
  } else if (form.firstName.trim().length < 2) {
    errors.firstName = 'First name must be at least 2 characters.';
  }

  if (!form.lastName.trim()) {
    errors.lastName = 'Last name is required.';
  }

  if (!form.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!form.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!/^[\d\s\+\-\(\)]{7,15}$/.test(form.phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  return errors;
}

/**
 * Simulates submitting a booking to an API.
 * Returns a promise that resolves with a confirmation number.
 * @param {Object} formData - validated form data
 * @returns {Promise<{success: boolean, confirmationId: string}>}
 */
export function submitBooking(formData) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const id = `LL-${Date.now().toString(36).toUpperCase()}`;
      resolve({ success: true, confirmationId: id });
    }, 800);
  });
}
