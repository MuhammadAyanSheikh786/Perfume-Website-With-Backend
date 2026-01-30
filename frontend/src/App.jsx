// src/App.jsx
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import BrandStory from './components/BrandStory';
import Collections from './components/Collections';
import TrustIndicators from './components/TrustIndicators';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <BrandStory />
        <Collections />
        <TrustIndicators />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;