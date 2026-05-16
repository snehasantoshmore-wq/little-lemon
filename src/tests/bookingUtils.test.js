import {
  getAvailableTimes,
  formatTime,
  formatDate,
  validateBookingForm,
} from '../utils/bookingUtils';

// ── getAvailableTimes ──────────────────────────────────────────────────────

describe('getAvailableTimes', () => {
  test('returns an empty array when no date is provided', () => {
    expect(getAvailableTimes('')).toEqual([]);
    expect(getAvailableTimes(null)).toEqual([]);
    expect(getAvailableTimes(undefined)).toEqual([]);
  });

  test('returns an array of time slot objects for a valid date', () => {
    const slots = getAvailableTimes('2025-08-15'); // Friday
    expect(Array.isArray(slots)).toBe(true);
    expect(slots.length).toBeGreaterThan(0);
  });

  test('each slot has a time string and available boolean', () => {
    const slots = getAvailableTimes('2025-08-15');
    slots.forEach(slot => {
      expect(slot).toHaveProperty('time');
      expect(slot).toHaveProperty('available');
      expect(typeof slot.time).toBe('string');
      expect(typeof slot.available).toBe('boolean');
    });
  });

  test('weekday has fewer unavailable slots than weekend', () => {
    const weekday = getAvailableTimes('2025-08-18'); // Monday
    const weekend = getAvailableTimes('2025-08-16'); // Saturday

    const weekdayUnavailable = weekday.filter(s => !s.available).length;
    const weekendUnavailable = weekend.filter(s => !s.available).length;

    expect(weekendUnavailable).toBeGreaterThan(weekdayUnavailable);
  });

  test('returns times within restaurant hours (17:00–21:30)', () => {
    const slots = getAvailableTimes('2025-08-15');
    slots.forEach(slot => {
      const [h] = slot.time.split(':').map(Number);
      expect(h).toBeGreaterThanOrEqual(17);
      expect(h).toBeLessThanOrEqual(21);
    });
  });
});

// ── formatTime ─────────────────────────────────────────────────────────────

describe('formatTime', () => {
  test('converts 17:00 to 5:00 PM', () => {
    expect(formatTime('17:00')).toBe('5:00 PM');
  });

  test('converts 12:00 to 12:00 PM', () => {
    expect(formatTime('12:00')).toBe('12:00 PM');
  });

  test('converts 00:00 to 12:00 AM', () => {
    expect(formatTime('00:00')).toBe('12:00 AM');
  });

  test('converts 09:30 to 9:30 AM', () => {
    expect(formatTime('09:30')).toBe('9:30 AM');
  });

  test('converts 21:30 to 9:30 PM', () => {
    expect(formatTime('21:30')).toBe('9:30 PM');
  });

  test('returns empty string for falsy input', () => {
    expect(formatTime('')).toBe('');
    expect(formatTime(null)).toBe('');
    expect(formatTime(undefined)).toBe('');
  });
});

// ── formatDate ─────────────────────────────────────────────────────────────

describe('formatDate', () => {
  test('formats a date string into a readable format', () => {
    const result = formatDate('2025-12-25');
    expect(result).toContain('2025');
    expect(result).toContain('December');
    expect(result).toContain('25');
  });

  test('returns empty string for falsy input', () => {
    expect(formatDate('')).toBe('');
    expect(formatDate(null)).toBe('');
  });
});

// ── validateBookingForm ────────────────────────────────────────────────────

const VALID_FORM = {
  date: '2099-12-31', // Far future to always pass
  time: '19:00',
  guests: 2,
  occasion: 'Birthday',
  seating: 'indoor',
  firstName: 'Mario',
  lastName: 'Rossi',
  email: 'mario@example.com',
  phone: '+1 312 555 0192',
  specialRequests: '',
};

describe('validateBookingForm', () => {
  test('returns no errors for a valid form', () => {
    const errors = validateBookingForm(VALID_FORM);
    expect(Object.keys(errors)).toHaveLength(0);
  });

  test('returns error when date is missing', () => {
    const errors = validateBookingForm({ ...VALID_FORM, date: '' });
    expect(errors.date).toBeDefined();
  });

  test('returns error when date is in the past', () => {
    const errors = validateBookingForm({ ...VALID_FORM, date: '2000-01-01' });
    expect(errors.date).toBeDefined();
  });

  test('returns error when time is missing', () => {
    const errors = validateBookingForm({ ...VALID_FORM, time: '' });
    expect(errors.time).toBeDefined();
  });

  test('returns error when guests is 0', () => {
    const errors = validateBookingForm({ ...VALID_FORM, guests: 0 });
    expect(errors.guests).toBeDefined();
  });

  test('returns error when guests exceeds 10', () => {
    const errors = validateBookingForm({ ...VALID_FORM, guests: 11 });
    expect(errors.guests).toBeDefined();
  });

  test('does not return guest error for valid range (1-10)', () => {
    [1, 5, 10].forEach(n => {
      const errors = validateBookingForm({ ...VALID_FORM, guests: n });
      expect(errors.guests).toBeUndefined();
    });
  });

  test('returns error when occasion is missing', () => {
    const errors = validateBookingForm({ ...VALID_FORM, occasion: '' });
    expect(errors.occasion).toBeDefined();
  });

  test('returns error when seating is missing', () => {
    const errors = validateBookingForm({ ...VALID_FORM, seating: '' });
    expect(errors.seating).toBeDefined();
  });

  test('returns error when firstName is empty', () => {
    const errors = validateBookingForm({ ...VALID_FORM, firstName: '' });
    expect(errors.firstName).toBeDefined();
  });

  test('returns error when firstName is too short', () => {
    const errors = validateBookingForm({ ...VALID_FORM, firstName: 'A' });
    expect(errors.firstName).toBeDefined();
  });

  test('returns error when lastName is empty', () => {
    const errors = validateBookingForm({ ...VALID_FORM, lastName: '' });
    expect(errors.lastName).toBeDefined();
  });

  test('returns error for invalid email', () => {
    const invalids = ['notanemail', 'missing@', '@nodomain.com', ''];
    invalids.forEach(email => {
      const errors = validateBookingForm({ ...VALID_FORM, email });
      expect(errors.email).toBeDefined();
    });
  });

  test('does not return email error for valid email', () => {
    const errors = validateBookingForm({ ...VALID_FORM, email: 'test@test.co.uk' });
    expect(errors.email).toBeUndefined();
  });

  test('returns error for invalid phone', () => {
    const errors = validateBookingForm({ ...VALID_FORM, phone: '123' });
    expect(errors.phone).toBeDefined();
  });

  test('does not return phone error for valid phone', () => {
    ['+1 312 555 0192', '07911123456', '(312) 555-0192'].forEach(phone => {
      const errors = validateBookingForm({ ...VALID_FORM, phone });
      expect(errors.phone).toBeUndefined();
    });
  });

  test('can return multiple errors at once', () => {
    const errors = validateBookingForm({
      ...VALID_FORM,
      date: '',
      time: '',
      firstName: '',
    });
    expect(errors.date).toBeDefined();
    expect(errors.time).toBeDefined();
    expect(errors.firstName).toBeDefined();
  });
});
