import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <span className="hero-badge">🌱 Welcome to</span>
        <h1 className="hero-title">Paradise Nursery</h1>
        <p className="hero-subtitle">
          Where Green Meets Serenity
        </p>
        <p className="hero-description">
          Discover our curated collection of beautiful houseplants that bring life,
          color, and fresh air into your home. From lush indoor foliage to vibrant
          outdoor blooms — find the perfect green companion for every corner of your space.
        </p>
        <button className="hero-btn" onClick={() => navigate('/plants')}>
          Get Started
          <span className="btn-arrow">→</span>
        </button>
      </div>
    </div>
  );
}

export default Home;
