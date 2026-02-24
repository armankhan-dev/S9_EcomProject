import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
  const navigate = useNavigate();
  const { getTotalItems, user, logout } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="navbar" style={{
      background: 'linear-gradient(90deg, #1a1a1a 0%, #2d2d2d 100%)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
    }}>
      <div className="navbar-content">
        <Link to="/" className="logo" style={{
          fontSize: '28px',
          fontWeight: '800',
          letterSpacing: '2px',
          background: 'linear-gradient(135deg, #d4af37 0%, #f0e68c 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          <span>🍰</span>
          <span>Al-Khan Gourmet Bakery</span>
        </Link>
        
        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <ul className="nav-links">
          <li>
            <Link to="/products">Shop</Link>
          </li>
          {user ? (
            <>
              <li className="user-menu-wrapper" onMouseLeave={() => setShowUserMenu(false)}>
                <span
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  style={{ cursor: 'pointer' }}
                >
                  Hello, {user.name}
                </span>
                {showUserMenu && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    background: 'white',
                    color: 'black',
                    borderRadius: '4px',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                    zIndex: 200
                  }}>
                    <Link
                      to="/dashboard"
                      style={{ display: 'block', padding: '10px 15px' }}
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setShowUserMenu(false);
                      }}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '10px 15px',
                        border: 'none',
                        background: 'none',
                        color: 'black'
                      }}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </li>
            </>
          ) : (
            <li>
              <Link to="/auth">Sign In</Link>
            </li>
          )}
          <li>
            <Link to="/cart" className="cart-icon-wrapper">
              Cart {getTotalItems() > 0 && <span className="cart-count">{getTotalItems()}</span>}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
