import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [addedToCart, setAddedToCart] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleImageError = () => {
    console.error(`Image failed to load: ${product.image}`);
    setImageError(true);
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(Math.floor(rating));
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
          onError={handleImageError}
          style={imageError ? {backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center'} : {}}
        />
        {imageError && <div style={{color: '#999', fontSize: '12px', textAlign: 'center', padding: '100px 10px'}}>Image not available</div>}
      </Link>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <div className="product-rating">
          <span className="stars">{renderStars(product.rating)}</span>
          <span>({product.reviews})</span>
        </div>
        <div className="price-section">
          <span className="current-price">₹{product.price}</span>
          <span className="original-price">₹{product.originalPrice}</span>
          <span className="discount-badge">-{product.discount}%</span>
        </div>
        {product.inStock && (
          <p style={{ fontSize: '12px', color: '#28a745', marginBottom: '10px' }}>
            In Stock
          </p>
        )}
        <button
          className="add-to-cart-btn"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          {addedToCart ? '✓ Added' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
