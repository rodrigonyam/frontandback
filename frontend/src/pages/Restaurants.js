import React, { useState, useEffect } from 'react';
import SearchForm from '../components/SearchForm';
import api from '../services/api';

const Restaurants = () => {
  const [searchParams, setSearchParams] = useState({});
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [topRated, setTopRated] = useState([]);

  useEffect(() => {
    fetchTopRated();
  }, []);

  const fetchTopRated = async () => {
    try {
      const response = await api.get('/restaurants/top-rated');
      setTopRated(response.data.data);
    } catch (error) {
      console.error('Error fetching top rated:', error);
    }
  };

  const handleSearch = async () => {
    setLoading(true);
    setSearched(true);
    try {
      const params = new URLSearchParams();
      Object.entries(searchParams).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
      
      const response = await api.get(`/restaurants/search?${params}`);
      setResults(response.data.data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const RestaurantCard = ({ restaurant }) => (
    <div className="result-card">
      <div className="result-card-image" style={{
        background: 'linear-gradient(135deg, #dc2626 0%, #f97316 100%)'
      }}>
        {restaurant.image}
      </div>
      <div className="result-card-content">
        <div className="result-card-header">
          <div>
            <h3>{restaurant.name}</h3>
            <span className="badge badge-primary">{restaurant.cuisine}</span>
          </div>
          <div>
            <span className="rating" style={{ fontSize: '18px' }}>
              ⭐ {restaurant.rating}
            </span>
            <div style={{ fontSize: '14px', color: '#64748b' }}>
              {restaurant.reviewCount} reviews
            </div>
          </div>
        </div>
        <div className="details">
          <p>📍 {restaurant.address}</p>
          <p>🕐 {restaurant.openHours}</p>
          <p>📞 {restaurant.phone}</p>
          <p style={{ marginTop: '8px' }}>{restaurant.description}</p>
        </div>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginTop: '16px'
        }}>
          <span style={{ 
            fontSize: '20px', 
            fontWeight: '700',
            color: '#059669'
          }}>
            {restaurant.priceLevel}
          </span>
          <div className="amenities">
            {restaurant.features.slice(0, 3).map((feature, idx) => (
              <span key={idx} className="amenity">{feature}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <section style={{ 
        background: 'linear-gradient(135deg, #dc2626 0%, #f97316 100%)',
        padding: '60px 0',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '36px', marginBottom: '8px' }}>🍽️ Find Restaurants</h1>
          <p style={{ opacity: 0.9 }}>Discover amazing local dining experiences</p>
        </div>
      </section>

      {/* Search Form */}
      <section className="section" style={{ marginTop: '-40px' }}>
        <div className="container">
          <div className="search-box">
            <SearchForm
              type="restaurants"
              searchParams={searchParams}
              setSearchParams={setSearchParams}
              onSearch={handleSearch}
              loading={loading}
            />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {loading && (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          )}

          {!loading && searched && results.length === 0 && (
            <div className="alert alert-info">
              No restaurants found. Try adjusting your search criteria.
            </div>
          )}

          {!loading && results.length > 0 && (
            <>
              <h2 style={{ marginBottom: '24px' }}>
                {results.length} Restaurant{results.length !== 1 ? 's' : ''} Found
              </h2>
              <div className="grid" style={{ gap: '16px' }}>
                {results.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            </>
          )}

          {!searched && (
            <>
              <h2 style={{ marginBottom: '24px' }}>Top Rated Restaurants</h2>
              <div className="grid" style={{ gap: '16px' }}>
                {topRated.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Restaurants;
