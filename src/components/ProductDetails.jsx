import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return <div className="container" style={{ marginTop: '50px' }}>Product not found</div>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(Math.floor(rating));
  };

  return (
    <div className="container" style={{ marginTop: '30px', marginBottom: '40px' }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          background: 'none',
          color: '#FF9900',
          fontSize: '14px',
          marginBottom: '20px',
          cursor: 'pointer'
        }}
      >
        ← Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', background: 'white', padding: '30px', borderRadius: '8px' }}>
        <div>
          <img
            src={product.image}
            alt={product.title}
            style={{ width: '100%', borderRadius: '8px' }}
          />
        </div>

        <div>
          <h1 style={{ marginBottom: '15px' }}>{product.title}</h1>
          
          <div className="product-rating" style={{ marginBottom: '20px' }}>
            <span className="stars">{renderStars(product.rating)}</span>
            <span>{product.rating} ({product.reviews} reviews)</span>
          </div>

          <div style={{ marginBottom: '20px', padding: '20px', background: '#f5f5f5', borderRadius: '8px' }}>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#B12704' }}>
                ₹{product.price}
              </span>
              <span style={{ textDecoration: 'line-through', color: '#666' }}>
                ₹{product.originalPrice}
              </span>
              <span style={{ background: '#E74C3C', color: 'white', padding: '5px 10px', borderRadius: '4px', fontWeight: 'bold' }}>
                Save {product.discount}%
              </span>
            </div>
            <p style={{ color: '#B12704', fontWeight: 'bold' }}>
              You save: ₹{(product.originalPrice - product.price).toFixed(0)}
            </p>
          </div>

          <p style={{ marginBottom: '20px', lineHeight: '1.6' }}>
            {product.description}
          </p>

          <div style={{ marginBottom: '20px' }}>
            <p style={{ marginBottom: '10px', fontWeight: 'bold' }}>Category: {product.category}</p>
            <p style={{ color: product.inStock ? '#28a745' : '#E74C3C', fontWeight: 'bold' }}>
              {product.inStock ? '✓ In Stock' : 'Out of Stock'}
            </p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
              Quantity:
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{
                  width: '40px',
                  height: '40px',
                  background: '#f0f0f0',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                −
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                style={{
                  width: '60px',
                  padding: '8px',
                  textAlign: 'center',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={{
                  width: '40px',
                  height: '40px',
                  background: '#f0f0f0',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            style={{
              width: '100%',
              background: '#FF9900',
              color: 'white',
              padding: '15px',
              fontSize: '16px',
              fontWeight: 'bold',
              borderRadius: '4px',
              marginBottom: '10px',
              cursor: 'pointer'
            }}
            disabled={!product.inStock}
          >
            {addedToCart ? '✓ Added to Cart' : 'Add to Cart'}
          </button>

          <button
            onClick={() => navigate('/cart')}
            style={{
              width: '100%',
              background: '#e6d9a8',
              color: '#131921',
              padding: '15px',
              fontSize: '16px',
              fontWeight: 'bold',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
