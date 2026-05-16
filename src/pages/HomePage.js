import React from 'react';
import { Link } from 'react-router-dom';

/**
 * HomePage Component
 * Landing page with Hero, Specials, Testimonials, and About sections.
 */

const specials = [
  {
    id: 1,
    name: 'Greek Salad',
    price: '$12.99',
    description: 'The famous Greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    emoji: '🥗',
  },
  {
    id: 2,
    name: 'Bruschetta',
    price: '$5.99',
    description: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil. Topped with fresh vegetables.',
    emoji: '🍞',
  },
  {
    id: 3,
    name: 'Lemon Dessert',
    price: '$5.00',
    description: "Everyone's favorite! Bring your friends and share our creamy lemon cheesecake with a delicious almond-oat crust.",
    emoji: '🍋',
  },
];

const testimonials = [
  { id: 1, rating: 5, text: 'Absolutely incredible food and atmosphere. The Greek salad is unlike anything I\'ve had before. Will definitely be back!', name: 'Maria K.', initial: 'M' },
  { id: 2, rating: 5, text: 'Booked online in seconds — the reservation system is so smooth. The lemon dessert is heavenly.', name: 'James T.', initial: 'J' },
  { id: 3, rating: 4, text: 'Wonderful Mediterranean flavors and very welcoming staff. A true gem in Chicago.', name: 'Priya S.', initial: 'P' },
  { id: 4, rating: 5, text: 'The bruschetta and fresh bread basket could be a meal in themselves. Generous portions, great price.', name: 'Carlos R.', initial: 'C' },
];

function StarRating({ count }) {
  return (
    <div className="stars" aria-label={`${count} out of 5 stars`}>
      {'★'.repeat(count)}{'☆'.repeat(5 - count)}
    </div>
  );
}

function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-inner container">
          <div className="hero-text">
            <p className="hero-subtitle">Little Lemon</p>
            <h1 id="hero-heading">Chicago</h1>
            <p>
              We are a family-owned Mediterranean restaurant, focused on traditional recipes
              served with a modern twist. Every dish tells a story — come taste ours.
            </p>
            <Link to="/booking" className="hero-btn" aria-label="Reserve a table at Little Lemon">
              Reserve a Table
            </Link>
          </div>
          <div className="hero-img" aria-hidden="true" role="img">
            🍋
          </div>
        </div>
      </section>

      {/* ── Specials ── */}
      <section className="specials" id="menu" aria-labelledby="specials-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="specials-heading">This Week's Specials</h2>
            <Link to="/#menu" className="link-btn">Online Menu</Link>
          </div>

          <div className="cards-grid" role="list">
            {specials.map(item => (
              <article key={item.id} className="card" role="listitem" aria-label={`${item.name} — ${item.price}`}>
                <div className="card-img" aria-hidden="true">{item.emoji}</div>
                <div className="card-body">
                  <div className="card-top">
                    <h4>{item.name}</h4>
                    <span className="card-price">{item.price}</span>
                  </div>
                  <p>{item.description}</p>
                  <Link to="/#menu" className="card-link" aria-label={`Order ${item.name} online`}>
                    Order a delivery <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="testimonials" aria-labelledby="testimonials-heading">
        <div className="container">
          <h2 id="testimonials-heading">What Our Customers Say</h2>
          <div className="testimonials-grid" role="list">
            {testimonials.map(t => (
              <div key={t.id} className="testimonial-card" role="listitem">
                <StarRating count={t.rating} />
                <p>"{t.text}"</p>
                <div className="reviewer">
                  <div className="reviewer-avatar" aria-hidden="true">{t.initial}</div>
                  <span className="reviewer-name">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section className="about" id="about" aria-labelledby="about-heading">
        <div className="about-inner container">
          <div className="about-imgs" aria-hidden="true">
            <div className="about-img">👨‍🍳</div>
            <div className="about-img" style={{marginTop: '0', marginBottom: '2rem', background: '#FBDABB'}}>🌿</div>
          </div>
          <div className="about-text">
            <h2 id="about-heading">Little Lemon</h2>
            <p className="about-sub">Chicago</p>
            <p>
              Little Lemon was founded in 2001 by two brothers, Mario and Adrian, who moved
              from Italy with a singular vision — to share the flavours of the Mediterranean
              with the great city of Chicago. Over two decades later, we're still a family
              restaurant at heart, preparing every dish with the same love and attention as
              the very first day.
            </p>
            <br />
            <p>
              Our menu changes with the seasons. We work closely with local farmers and
              suppliers to ensure every ingredient is as fresh as possible. Whether you're
              joining us for a quiet dinner or a special celebration, we can't wait to
              welcome you to our table.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
