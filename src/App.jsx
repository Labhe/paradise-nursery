import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AboutUs from './pages/AboutUs';
import ProductList from './pages/ProductList';
import CartItem from './pages/CartItem';
import './App.css';

function App() {
  const [showLanding, setShowLanding] = useState(true);

  const handleGetStarted = () => {
    setShowLanding(false);
  };

  return (
    <Router>
      <div className="App">
        {showLanding ? (
          <div className="home-page">
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <span className="hero-badge">🌱 Welcome to</span>
              <h1 className="hero-title">Welcome to Paradise Nursery</h1>
              <p className="hero-subtitle">
                Where Green Meets Serenity
              </p>
              <p className="hero-description">
                Discover our curated collection of beautiful houseplants that bring life,
                color, and fresh air into your home. From lush indoor foliage to vibrant
                outdoor blooms — find the perfect green companion for every corner of your space.
              </p>
              <button className="hero-btn" onClick={handleGetStarted}>
                Get Started
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<ProductList />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/plants" element={<ProductList />} />
                <Route path="/cart" element={<CartItem />} />
              </Routes>
            </main>
          </>
        )}
      </div>
    </Router>
  );
}

export default App;
