import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from './ProductCard';

const Products = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  
  const [filters, setFilters] = useState({
    category: '',
    minPrice: 0,
    maxPrice: 5000,
    rating: 0
  });
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery) {
      result = result.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (filters.category) {
      result = result.filter(product => product.category === filters.category);
    }

    // Price filter
    result = result.filter(product =>
      product.price >= filters.minPrice && product.price <= filters.maxPrice
    );

    // Rating filter
    if (filters.rating > 0) {
      result = result.filter(product => product.rating >= filters.rating);
    }

    // Stock filter
    result = result.filter(product => product.inStock);

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => b.id - a.id);
        break;
      case 'discount':
        result.sort((a, b) => b.discount - a.discount);
        break;
      default:
        result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [searchQuery, filters, sortBy]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: name === 'category' ? value : parseFloat(value)
    }));
  };

  return (
    <div className="container" style={{ marginTop: '30px', marginBottom: '40px' }}>
      <h1 style={{ 
        marginBottom: '30px',
        color: '#d4af37',
        fontSize: '36px',
        letterSpacing: '2px',
        textTransform: 'uppercase'
      }}>
        {searchQuery ? `Results for "${searchQuery}"` : '🍰 Al-Khan Gourmet Bakery Collection 🍰'}
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '30px' }}>
        {/* Sidebar Filters */}
        <aside>
          <div className="sidebar">
            <h3>Filters</h3>

            {/* Category Filter */}
            <div className="filter-group">
              <label style={{ fontWeight: 'bold', marginBottom: '15px', display: 'block' }}>
                Category
              </label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ddd'
                }}
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="filter-group">
              <label style={{ fontWeight: 'bold', marginBottom: '15px', display: 'block' }}>
                Price Range
              </label>
              <div style={{ marginBottom: '10px' }}>
                <label>Min: ₹{filters.minPrice}</label>
                <input
                  type="range"
                  name="minPrice"
                  min="0"
                  max="1000"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  style={{ width: '100%' }}
                />
              </div>
              <div>
                <label>Max: ₹{filters.maxPrice}</label>
                <input
                  type="range"
                  name="maxPrice"
                  min="0"
                  max="1000"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            {/* Rating Filter */}
            <div className="filter-group">
              <label style={{ fontWeight: 'bold', marginBottom: '15px', display: 'block' }}>
                Min Rating
              </label>
              <select
                name="rating"
                value={filters.rating}
                onChange={handleFilterChange}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ddd'
                }}
              >
                <option value="0">All Ratings</option>
                <option value="4">⭐ 4+ Stars</option>
                <option value="4.5">⭐⭐ 4.5+ Stars</option>
              </select>
            </div>

            {/* Active Filters */}
            {(filters.category || filters.minPrice > 0 || filters.maxPrice < 1000 || filters.rating > 0) && (
              <button
                onClick={() => setFilters({ category: '', minPrice: 0, maxPrice: 1000, rating: 0 })}
                style={{
                  width: '100%',
                  padding: '10px',
                  background: '#FF9900',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  marginTop: '20px'
                }}
              >
                Clear Filters
              </button>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main>
          {/* Sorting */}
          <div className="filters-container">
            <span>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Best Rating</option>
              <option value="discount">Best Discount</option>
              <option value="newest">Newest</option>
            </select>
            <span style={{ marginLeft: 'auto' }}>
              {filteredProducts.length} products found
            </span>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No Products Found</h2>
              <p>Try adjusting your filters or search terms</p>
              <button
                onClick={() => {
                  setFilters({ category: '', minPrice: 0, maxPrice: 1000, rating: 0 });
                  setSortBy('featured');
                }}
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
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;
