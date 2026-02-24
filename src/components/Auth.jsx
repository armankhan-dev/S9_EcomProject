import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Auth = () => {
  const navigate = useNavigate();
  const { login, user } = useCart();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  if (user) {
    navigate('/');
    return null;
  }

  const validateForm = () => {
    const newErrors = {};
    
    if (isLogin) {
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      if (!formData.password.trim()) newErrors.password = 'Password is required';
    } else {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      if (!formData.password.trim()) newErrors.password = 'Password is required';
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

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

    const userData = {
      name: isLogin ? formData.email.split('@')[0] : formData.name,
      email: formData.email
    };

    login(userData);
    setSuccessMessage(isLogin ? 'Login successful!' : 'Sign up successful!');
    setTimeout(() => {
      navigate('/');
    }, 1500);
  };

  const handleToggle = () => {
    setIsLogin(!isLogin);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    setErrors({});
    setSuccessMessage('');
  };

  return (
    <div className="auth-container">
      {successMessage && (
        <div className="success-message">{successMessage}</div>
      )}

      <h1>{isLogin ? 'Sign In' : 'Sign Up'}</h1>

      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              style={{ borderColor: errors.name ? '#e74c3c' : '#ddd' }}
            />
            {errors.name && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.name}</span>}
          </div>
        )}

        <div className="form-group">
          <label>Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@mail.com"
            style={{ borderColor: errors.email ? '#e74c3c' : '#ddd' }}
          />
          {errors.email && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Password *</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            style={{ borderColor: errors.password ? '#e74c3c' : '#ddd' }}
          />
          {errors.password && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.password}</span>}
        </div>

        {!isLogin && (
          <div className="form-group">
            <label>Confirm Password *</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              style={{ borderColor: errors.confirmPassword ? '#e74c3c' : '#ddd' }}
            />
            {errors.confirmPassword && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.confirmPassword}</span>}
          </div>
        )}

        <button
          type="submit"
          style={{
            width: '100%',
            background: '#FF9900',
            color: 'white',
            padding: '12px',
            borderRadius: '4px',
            fontWeight: 'bold',
            marginTop: '20px',
            cursor: 'pointer'
          }}
        >
          {isLogin ? 'Sign In' : 'Sign Up'}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '20px' }}>
        {isLogin ? "Don't have an account? " : 'Already have an account? '}
        <button
          onClick={handleToggle}
          style={{
            background: 'none',
            color: '#FF9900',
            cursor: 'pointer',
            fontWeight: 'bold',
            textDecoration: 'underline'
          }}
        >
          {isLogin ? 'Sign Up' : 'Sign In'}
        </button>
      </p>
    </div>
  );
};

export default Auth;
