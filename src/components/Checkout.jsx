import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, user, getTotalPrice, placeOrder } = useCart();
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [errors, setErrors] = useState({});

  if (cart.length === 0) {
    return (
      <div className="container" style={{ marginTop: '40px' }}>
        <div className="empty-state">
          <h2>Your Cart is Empty</h2>
          <p>Add items before checkout</p>
        </div>
      </div>
    );
  }

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.zipCode.trim()) newErrors.zipCode = 'Zip code is required';
    if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
    if (!formData.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required';
    if (!formData.cvv.trim()) newErrors.cvv = 'CVV is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const totalWithTax = getTotalPrice() * 1.1;
    const order = placeOrder({ total: totalWithTax, shippingAddress: formData });
    
    setOrderPlaced(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="container" style={{ marginTop: '50px' }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '8px',
          textAlign: 'center',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          <h2 style={{ color: '#28a745', marginBottom: '15px' }}>✓ Order Placed Successfully!</h2>
          <p style={{ marginBottom: '20px' }}>Thank you for your purchase. You will be redirected to your dashboard.</p>
          <p style={{ color: '#666', fontSize: '14px' }}>Order confirmation has been sent to your email.</p>
        </div>
      </div>
    );
  }

  const totalWithTax = getTotalPrice() * 1.1;

  return (
    <div className="container" style={{ marginTop: '30px', marginBottom: '40px' }}>
      <h1 style={{ marginBottom: '30px' }}>Checkout</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '30px' }}>
        <form onSubmit={handleSubmit} className="checkout-form">
          {/* Shipping Information */}
          <div className="form-section">
            <h2>Shipping Address</h2>
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  style={{ borderColor: errors.firstName ? '#e74c3c' : '#ddd' }}
                />
                {errors.firstName && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.firstName}</span>}
              </div>
              <div className="form-group">
                <label>Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  style={{ borderColor: errors.lastName ? '#e74c3c' : '#ddd' }}
                />
                {errors.lastName && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.lastName}</span>}
              </div>
            </div>

            <div className="form-row full">
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ borderColor: errors.email ? '#e74c3c' : '#ddd' }}
                />
                {errors.email && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.email}</span>}
              </div>
            </div>

            <div className="form-row full">
              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{ borderColor: errors.phone ? '#e74c3c' : '#ddd' }}
                />
                {errors.phone && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.phone}</span>}
              </div>
            </div>

            <div className="form-row full">
              <div className="form-group">
                <label>Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  style={{ borderColor: errors.address ? '#e74c3c' : '#ddd' }}
                />
                {errors.address && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.address}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  style={{ borderColor: errors.city ? '#e74c3c' : '#ddd' }}
                />
                {errors.city && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.city}</span>}
              </div>
              <div className="form-group">
                <label>State *</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  style={{ borderColor: errors.state ? '#e74c3c' : '#ddd' }}
                />
                {errors.state && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.state}</span>}
              </div>
            </div>

            <div className="form-row full">
              <div className="form-group">
                <label>Zip Code *</label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  style={{ borderColor: errors.zipCode ? '#e74c3c' : '#ddd' }}
                />
                {errors.zipCode && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.zipCode}</span>}
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="form-section">
            <h2>Payment Details</h2>
            <div className="form-row full">
              <div className="form-group">
                <label>Card Number *</label>
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  style={{ borderColor: errors.cardNumber ? '#e74c3c' : '#ddd' }}
                />
                {errors.cardNumber && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.cardNumber}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date *</label>
                <input
                  type="text"
                  name="expiryDate"
                  placeholder="MM/YY"
                  value={formData.expiryDate}
                  onChange={handleChange}
                  style={{ borderColor: errors.expiryDate ? '#e74c3c' : '#ddd' }}
                />
                {errors.expiryDate && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.expiryDate}</span>}
              </div>
              <div className="form-group">
                <label>CVV *</label>
                <input
                  type="text"
                  name="cvv"
                  placeholder="123"
                  value={formData.cvv}
                  onChange={handleChange}
                  style={{ borderColor: errors.cvv ? '#e74c3c' : '#ddd' }}
                />
                {errors.cvv && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.cvv}</span>}
              </div>
            </div>
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              background: '#FF9900',
              color: 'white',
              padding: '15px',
              fontSize: '16px',
              fontWeight: 'bold',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '20px'
            }}
          >
            Place Order
          </button>
        </form>

        {/* Order Summary */}
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          height: 'fit-content',
          position: 'sticky',
          top: '100px'
        }}>
          <h3 style={{ marginBottom: '20px' }}>Order Summary</h3>
          {cart.map(item => (
            <div key={item.id} style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #eee' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                <span>{item.title}</span>
                <span>x{item.quantity}</span>
              </div>
              <div style={{ textAlign: 'right', fontWeight: 'bold' }}>
                ₹{(item.price * item.quantity).toFixed(0)}
              </div>
            </div>
          ))}

          <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '2px solid #ddd' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>Subtotal:</span>
              <span>₹{getTotalPrice().toFixed(0)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span>Tax (10%):</span>
              <span>₹{(getTotalPrice() * 0.1).toFixed(0)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#28a745' }}>
              <span>Shipping:</span>
              <span>FREE</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold', color: '#B12704' }}>
              <span>Total:</span>
              <span>₹{totalWithTax.toFixed(0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
