# 🍋 Little Lemon Restaurant — Table Booking Web App

A React web application for the **Little Lemon** Mediterranean restaurant, built as the Front-End Developer Capstone Project for the Meta Front-End Developer Professional Certificate on Coursera.

---

## 📋 Project Overview

This app allows customers to:
- Browse the restaurant's homepage, specials, and about section
- **Reserve a table** using a fully validated booking form
- Receive a booking confirmation with a unique reference number

---

## ✅ Grading Criteria Checklist

| Criteria | Status |
|---|---|
| UX/UI Design implemented | ✅ |
| Accessibility (ARIA) tags applied | ✅ |
| Unit tests written | ✅ |
| Booking form with validation | ✅ |
| Semantic HTML & responsive design | ✅ |
| Code committed to Git repository | ✅ |
| Clear code structure with comments | ✅ |
| Edge cases handled with error messages | ✅ |
| README with setup instructions | ✅ |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or later
- npm v8 or later

Check your versions:
```bash
node --version
npm --version
```

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/YOUR_USERNAME/little-lemon.git
cd little-lemon
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

---

## 🧪 Running Tests

```bash
npm test
```

To run tests with coverage:
```bash
npm test -- --coverage --watchAll=false
```

### Test Coverage

Tests are located in `src/tests/` and cover:

**`bookingUtils.test.js`** — Unit tests for utility functions:
- `getAvailableTimes()` — slot generation, weekday vs weekend availability
- `formatTime()` — 24h to 12h conversion
- `formatDate()` — date string formatting
- `validateBookingForm()` — all validation rules and edge cases

**`BookingPage.test.js`** — Integration tests for the booking form:
- Rendering of all form elements
- Validation error display
- Guest counter behaviour (min/max limits)
- Accessibility attributes (aria-required, aria-invalid, role="alert")

---

## 📁 Project Structure

```
little-lemon/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── Nav.js              # Responsive navigation bar
│   │   └── Footer.js           # Site footer
│   ├── pages/
│   │   ├── HomePage.js         # Landing page (Hero, Specials, Testimonials, About)
│   │   ├── BookingPage.js      # Table reservation form
│   │   └── ConfirmedBooking.js # Booking confirmation screen
│   ├── utils/
│   │   └── bookingUtils.js     # Pure utility functions (testable, no UI)
│   ├── tests/
│   │   ├── bookingUtils.test.js  # Unit tests for utilities
│   │   └── BookingPage.test.js   # Integration tests for the form
│   ├── App.js                  # Root component with React Router
│   ├── index.js                # App entry point
│   └── styles.css              # Global CSS styles
├── package.json
└── README.md
```

---

## 🎨 Design Decisions

### Colours
Following the Little Lemon brand guidelines:
- **Primary Green:** `#495E57`
- **Primary Yellow:** `#F4CE14`
- **Secondary Salmon:** `#EE9972`
- **Secondary Peach:** `#FBDABB`

### Typography
- **Display font:** Markazi Text (for headings)
- **Body font:** Karla (for body copy and UI)

Both served via Google Fonts.

### Responsiveness
The layout is fully responsive using CSS Grid and Flexbox, with breakpoints at 768px and 480px. The navigation collapses to a hamburger menu on mobile.

---

## ♿ Accessibility Features

- **Skip to content** link at the top of every page
- All form inputs have associated `<label>` elements
- `aria-required`, `aria-invalid`, `aria-describedby` on all form fields
- Error messages use `role="alert"` for screen reader announcements
- Guest counter uses `aria-live="polite"` and `aria-label`
- Interactive elements (occasion, seating, time slots) use `aria-pressed`
- Navigation uses `aria-expanded` for the mobile menu toggle
- Colour contrast meets WCAG AA standards throughout

---

## 🔧 Key Technical Features

### `useReducer` for Time Slots
Available times are managed with `useReducer` (as required by the Coursera brief), allowing time slots to update reactively when the date changes.

### Form Validation
- Client-side validation on blur and on submit
- All edge cases handled: empty fields, invalid email format, past dates, phone format
- First error field receives focus on failed submit (keyboard accessibility)

### Simulated API
`submitBooking()` in `bookingUtils.js` simulates an API call with an 800ms delay, returning a unique confirmation ID. This can be swapped for a real API endpoint.

---

## 🏗️ Building for Production

```bash
npm run build
```

This creates an optimised production build in the `build/` folder.

---

## 📝 License

This project was created for educational purposes as part of the Meta Front-End Developer Certificate program on Coursera.
