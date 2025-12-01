import React from 'react';

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Bloom Heaven</h1>
          <p>Your one-stop flower shop for every occasion.</p>
        </div>
      </section>

      <section className="featured">
        <h2>Featured Flowers</h2>
        <div className="featured-item">
          <img src="/pink.jpg" alt="Beautiful Flower Bouquet" style={{ width: '100%', maxWidth: '420px', height: 'auto', borderRadius: '10px' }} />
          <h3>Elegant Pink Rose Bouquet</h3>
          <p>Perfect for birthdays, anniversaries, or any special occasion.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
