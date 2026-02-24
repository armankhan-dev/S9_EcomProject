import React from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from './ProductCard';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="container" style={{ marginTop: '30px', marginBottom: '40px' }}>
      {/* Hero Section */}
      <div className="hero" style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        color: '#d4af37',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        border: '2px solid #d4af37',
        paddingTop: '80px',
        paddingBottom: '80px'
      }}>
        <h1 style={{ fontSize: '48px', letterSpacing: '3px', marginBottom: '15px' }}>
          🍰 Al-Khan Gourmet Bakery 🍰
        </h1>
        <p style={{ fontSize: '24px', fontStyle: 'italic', marginBottom: '25px', color: '#f0e68c' }}>
          Artisan Baked Goods & Premium Pastries - Fresh Daily
        </p>
        <button
          onClick={() => navigate('/products')}
          style={{
            background: 'white',
            color: '#667eea',
            padding: '12px 30px',
            border: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          Shop Now
        </button>
      </div>

      {/* Featured Products */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ 
          marginBottom: '25px', 
          fontSize: '32px',
          color: '#1a1a1a',
          textAlign: 'center',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          borderBottom: '3px solid #d4af37',
          paddingBottom: '15px',
          background: 'linear-gradient(90deg, #d4af37 0%, #f0e68c 50%, #d4af37 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>Freshly Baked Collection</h2>
        <div className="products-grid">
          {products.slice(0, 8).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        <div style={{ 
          background: 'linear-gradient(135deg, #f9f3f0 0%, #fef5f1 100%)',
          padding: '20px', 
          borderRadius: '8px', 
          textAlign: 'center',
          border: '2px solid #d4af37',
          boxShadow: '0 4px 15px rgba(212, 175, 55, 0.2)'
        }}>
          <h3 style={{ marginBottom: '10px', color: '#1a1a1a' }}>🚚 Fresh Daily Delivery</h3>
          <p style={{ color: '#666' }}>Baked fresh every morning, delivered warm to your door with premium packaging.</p>
        </div>
        <div style={{ 
          background: 'linear-gradient(135deg, #f9f3f0 0%, #fef5f1 100%)',
          padding: '20px', 
          borderRadius: '8px', 
          textAlign: 'center',
          border: '2px solid #d4af37',
          boxShadow: '0 4px 15px rgba(212, 175, 55, 0.2)'
        }}>
          <h3 style={{ marginBottom: '10px', color: '#1a1a1a' }}>✨ Premium Ingredients</h3>
          <p style={{ color: '#666' }}>100% organic and imported ingredients for superior taste and quality.</p>
        </div>
        <div style={{ 
          background: 'linear-gradient(135deg, #f9f3f0 0%, #fef5f1 100%)',
          padding: '20px', 
          borderRadius: '8px', 
          textAlign: 'center',
          border: '2px solid #d4af37',
          boxShadow: '0 4px 15px rgba(212, 175, 55, 0.2)'
        }}>
          <h3 style={{ marginBottom: '10px', color: '#1a1a1a' }}>♻️ Artisan Crafted</h3>
          <p style={{ color: '#666' }}>Hand-crafted by master bakers using time-honored traditional techniques.</p>
        </div>
        <div style={{ 
          background: 'linear-gradient(135deg, #f9f3f0 0%, #fef5f1 100%)',
          padding: '20px', 
          borderRadius: '8px', 
          textAlign: 'center',
          border: '2px solid #d4af37',
          boxShadow: '0 4px 15px rgba(212, 175, 55, 0.2)'
        }}>
          <h3 style={{ marginBottom: '10px', color: '#1a1a1a' }}>💎 Satisfaction Guaranteed</h3>
          <p style={{ color: '#666' }}>100% satisfaction guarantee on all our pastries and baked goods.</p>
        </div>
      </div>

      {/* Call to Action */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        borderTop: '3px solid #d4af37',
        borderBottom: '3px solid #d4af37',
        color: 'white',
        padding: '60px 40px',
        borderRadius: '8px',
        textAlign: 'center',
        boxShadow: '0 8px 30px rgba(212, 175, 55, 0.3)'
      }}>
        <h2 style={{ marginBottom: '15px', fontSize: '36px', color: '#d4af37', letterSpacing: '2px' }}>
          🍰 Taste Perfection 🍰
        </h2>
        <p style={{ marginBottom: '20px', fontSize: '18px', color: '#f0e68c', fontStyle: 'italic' }}>
          Browse our complete collection of freshly baked pastries, breads, and gourmet treats
        </p>
        <button
          onClick={() => navigate('/products')}
          style={{
            background: 'white',
            color: '#667eea',
            padding: '12px 30px',
            border: 'none',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          View All Products
        </button>
      </div>
    </div>
  );
};

export default Home;
