import React from 'react';

function AboutUs() {
  return (
    <div className="about-us-container">
      <div className="about-hero">
        <h1>About Paradise Nursery</h1>
        <p className="about-tagline">Growing happiness, one plant at a time 🌿</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <div className="about-card">
            <span className="about-icon">🌱</span>
            <h2>Our Story</h2>
            <p>
              Paradise Nursery was founded with a simple yet powerful vision — to make the
              world a greener, healthier, and more beautiful place. What started as a small
              family garden has now blossomed into a thriving nursery, offering a wide
              variety of houseplants, outdoor plants, and gardening essentials to plant
              lovers everywhere.
            </p>
          </div>
        </section>

        <section className="about-section">
          <div className="about-card">
            <span className="about-icon">🎯</span>
            <h2>Our Mission</h2>
            <p>
              Our mission is to inspire people to reconnect with nature by bringing the beauty
              of plants into their homes and workspaces. We believe that every space deserves
              a touch of green, and every person deserves the joy that comes from nurturing
              a living thing. We are committed to providing the highest quality plants,
              expert advice, and exceptional customer service.
            </p>
          </div>
        </section>

        <section className="about-section">
          <div className="about-card">
            <span className="about-icon">🌿</span>
            <h2>Our Products</h2>
            <p>
              We offer a diverse selection of plants suited for every lifestyle and space.
              Whether you're looking for low-maintenance succulents, air-purifying indoor
              plants, beautiful flowering varieties, or hardy outdoor species — we have
              something for everyone. Each plant is carefully nurtured and hand-selected to
              ensure it arrives at your doorstep healthy, vibrant, and ready to thrive.
            </p>
          </div>
        </section>

        <section className="about-section">
          <div className="about-card">
            <span className="about-icon">💚</span>
            <h2>Why Choose Us?</h2>
            <ul className="about-features">
              <li>✅ Premium quality, hand-picked plants</li>
              <li>✅ Expert plant care guidance & support</li>
              <li>✅ Eco-friendly & sustainable packaging</li>
              <li>✅ Wide variety for indoor & outdoor spaces</li>
              <li>✅ Hassle-free returns & replacements</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AboutUs;
