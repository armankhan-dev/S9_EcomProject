import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, orders } = useCart();

  if (!user) {
    navigate('/auth');
    return null;
  }

  return (
    <div className="container" style={{ marginTop: '30px', marginBottom: '40px' }}>
      <div className="dashboard-header">
        <h1 style={{ marginBottom: '10px', color: '#d4af37', fontSize: '28px', letterSpacing: '1px' }}>
          🍰 Welcome, {user.name}! 🍰
        </h1>
        <p style={{ color: '#666', fontSize: '16px' }}>Your Al-Khan Gourmet Bakery Account</p>
        <p style={{ color: '#666' }}>Email: {user.email}</p>
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ marginBottom: '20px' }}>Your Orders ({orders.length})</h2>
        
        {orders.length === 0 ? (
          <div className="empty-state">
            <p>You haven't placed any orders yet.</p>
            <button
              onClick={() => navigate('/products')}
              style={{
                display: 'inline-block',
                background: '#FF9900',
                color: 'white',
                padding: '12px 30px',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <h3>Order #{order.id}</h3>
                <div className="order-details">
                  <p><strong>Date:</strong> {order.date}</p>
                  <p><strong>Items:</strong> {order.items.length}</p>
                  <p><strong>Total:</strong> ₹{order.total.toFixed(0)}</p>
                  <p style={{ marginTop: '10px' }}>
                    <span className={`order-status ${order.status.toLowerCase().replace(' ', '-')}`}>
                      {order.status}
                    </span>
                  </p>
                </div>
                <button
                  onClick={() => navigate(`/order/${order.id}`)}
                  style={{
                    width: '100%',
                    background: '#FF9900',
                    color: 'white',
                    padding: '10px',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    marginTop: '15px',
                    cursor: 'pointer'
                  }}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px'
      }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '10px', color: '#666' }}>Total Orders</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#FF9900' }}>{orders.length}</p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '10px', color: '#666' }}>Total Spent</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#FF9900' }}>
            ₹{orders.reduce((sum, order) => sum + order.total, 0).toFixed(0)}
          </p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '10px', color: '#666' }}>Delivered</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#28a745' }}>
            {orders.filter(o => o.status === 'Order Placed').length}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
