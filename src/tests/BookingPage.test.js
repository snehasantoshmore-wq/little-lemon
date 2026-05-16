import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import BookingPage from '../pages/BookingPage';

// Wrap component in router context for testing
const renderBookingPage = () =>
  render(
    <MemoryRouter>
      <BookingPage />
    </MemoryRouter>
  );

describe('BookingPage — Rendering', () => {
  test('renders the page heading', () => {
    renderBookingPage();
    expect(screen.getByRole('heading', { name: /reserve a table/i })).toBeInTheDocument();
  });

  test('renders the reservation form', () => {
    renderBookingPage();
    expect(screen.getByRole('form', { name: /table reservation form/i })).toBeInTheDocument();
  });

  test('renders all required fields', () => {
    renderBookingPage();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
  });

  test('renders the submit button', () => {
    renderBookingPage();
    expect(screen.getByRole('button', { name: /confirm reservation/i })).toBeInTheDocument();
  });

  test('submit button is initially enabled', () => {
    renderBookingPage();
    const btn = screen.getByRole('button', { name: /confirm reservation/i });
    expect(btn).not.toBeDisabled();
  });
});

describe('BookingPage — Validation', () => {
  test('shows validation errors on submit with empty form', async () => {
    renderBookingPage();
    const submitBtn = screen.getByRole('button', { name: /confirm reservation/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/please select a date/i)).toBeInTheDocument();
    });
  });

  test('shows error for invalid email on blur', async () => {
    renderBookingPage();
    const emailInput = screen.getByLabelText(/email address/i);
    await userEvent.type(emailInput, 'notanemail');
    fireEvent.blur(emailInput);

    await waitFor(() => {
      expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    });
  });

  test('clears email error when valid email is entered', async () => {
    renderBookingPage();
    const emailInput = screen.getByLabelText(/email address/i);
    await userEvent.type(emailInput, 'notanemail');
    fireEvent.blur(emailInput);

    await waitFor(() => {
      expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    });

    await userEvent.clear(emailInput);
    await userEvent.type(emailInput, 'mario@example.com');
    fireEvent.blur(emailInput);

    await waitFor(() => {
      expect(screen.queryByText(/valid email/i)).not.toBeInTheDocument();
    });
  });

  test('shows error for first name less than 2 characters', async () => {
    renderBookingPage();
    const input = screen.getByLabelText(/first name/i);
    await userEvent.type(input, 'A');
    fireEvent.blur(input);

    await waitFor(() => {
      expect(screen.getByText(/at least 2 characters/i)).toBeInTheDocument();
    });
  });
});

describe('BookingPage — Guest Counter', () => {
  test('starts at 2 guests', () => {
    renderBookingPage();
    expect(screen.getByLabelText(/2 guests/i)).toBeInTheDocument();
  });

  test('increases guest count when + is clicked', async () => {
    renderBookingPage();
    const increaseBtn = screen.getByRole('button', { name: /increase guest count/i });
    fireEvent.click(increaseBtn);
    await waitFor(() => {
      expect(screen.getByLabelText(/3 guests/i)).toBeInTheDocument();
    });
  });

  test('decreases guest count when - is clicked', async () => {
    renderBookingPage();
    const decreaseBtn = screen.getByRole('button', { name: /decrease guest count/i });
    fireEvent.click(decreaseBtn);
    await waitFor(() => {
      expect(screen.getByLabelText(/1 guest/i)).toBeInTheDocument();
    });
  });

  test('- button is disabled when guests = 1', async () => {
    renderBookingPage();
    const decreaseBtn = screen.getByRole('button', { name: /decrease guest count/i });
    fireEvent.click(decreaseBtn); // 2 → 1
    await waitFor(() => {
      expect(decreaseBtn).toBeDisabled();
    });
  });

  test('+ button is disabled when guests = 10', async () => {
    renderBookingPage();
    const increaseBtn = screen.getByRole('button', { name: /increase guest count/i });
    for (let i = 0; i < 8; i++) fireEvent.click(increaseBtn); // 2 → 10
    await waitFor(() => {
      expect(increaseBtn).toBeDisabled();
    });
  });
});

describe('BookingPage — Accessibility', () => {
  test('all required inputs have aria-required="true"', () => {
    renderBookingPage();
    const dateInput = screen.getByLabelText(/date/i);
    expect(dateInput).toHaveAttribute('aria-required', 'true');
  });

  test('form has accessible name', () => {
    renderBookingPage();
    expect(screen.getByRole('form', { name: /table reservation form/i })).toBeInTheDocument();
  });

  test('error messages have role="alert"', async () => {
    renderBookingPage();
    fireEvent.click(screen.getByRole('button', { name: /confirm reservation/i }));
    await waitFor(() => {
      const alerts = screen.getAllByRole('alert');
      expect(alerts.length).toBeGreaterThan(0);
    });
  });

  test('date input has min and max attributes set', () => {
    renderBookingPage();
    const dateInput = screen.getByLabelText(/date/i);
    expect(dateInput).toHaveAttribute('min');
    expect(dateInput).toHaveAttribute('max');
  });
});
