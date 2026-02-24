import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container" style={{ marginTop: '40px' }}>
        <div className="empty-state">
          <h2>Your Cart is Empty</h2>
          <p>Add items to your cart to get started!</p>
          <Link
            to="/products"
            style={{
              display: 'inline-block',
              background: '#FF9900',
              color: 'white',
              padding: '12px 30px',
              borderRadius: '4px',
              fontWeight: 'bold'
            }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ marginTop: '30px', marginBottom: '40px' }}>
      <h1 style={{ marginBottom: '30px' }}>Shopping Cart</h1>

      <div className="cart-container">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img
                src={item.image}
                alt={item.title}
                className="cart-item-image"
              />
              <div className="cart-item-details">
                <h3>{item.title}</h3>
                <p>Price: ₹{item.price}</p>
                <div className="quantity-selector">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                  />
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
              <div className="cart-price">
                <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>
                  ₹{(item.price * item.quantity).toFixed(0)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3 style={{ marginBottom: '15px' }}>Summary</h3>

          <div className="summary-row">
            <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items):</span>
            <span>₹{getTotalPrice().toFixed(0)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping:</span>
            <span style={{ color: '#28a745' }}>FREE</span>
          </div>

          <div className="summary-row">
            <span>Tax:</span>
            <span>₹{(getTotalPrice() * 0.1).toFixed(0)}</span>
          </div>

          <div className="summary-row total">
            <span>Total:</span>
            <span>₹{(getTotalPrice() * 1.1).toFixed(0)}</span>
          </div>

          <button
            className="checkout-btn"
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </button>

          <Link
            to="/products"
            style={{
              display: 'block',
              textAlign: 'center',
              marginTop: '15px',
              color: '#FF9900',
              textDecoration: 'underline'
            }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
