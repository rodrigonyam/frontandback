import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Home = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('flights');
  const [popularDestinations, setPopularDestinations] = useState([]);
  const [featuredHotels, setFeaturedHotels] = useState([]);

  useEffect(() => {
    fetchPopularData();
  }, []);

  const fetchPopularData = async () => {
    try {
      const [destResponse, hotelResponse] = await Promise.all([
        api.get('/flights/popular'),
        api.get('/hotels/featured')
      ]);
      setPopularDestinations(destResponse.data.data);
      setFeaturedHotels(hotelResponse.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSearch = (type) => {
    navigate(`/${type}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <h1>Your Journey Starts Here</h1>
          <p>
            Discover amazing destinations, book flights, hotels, rent cars, 
            and find the best local restaurants - all in one place.
          </p>

          {/* Search Box */}
          <div className="search-box">
            <div className="search-tabs">
              <button 
                className={`search-tab ${activeTab === 'flights' ? 'active' : ''}`}
                onClick={() => setActiveTab('flights')}
              >
                ✈️ Flights
              </button>
              <button 
                className={`search-tab ${activeTab === 'hotels' ? 'active' : ''}`}
                onClick={() => setActiveTab('hotels')}
              >
                🏨 Hotels
              </button>
              <button 
                className={`search-tab ${activeTab === 'cars' ? 'active' : ''}`}
                onClick={() => setActiveTab('cars')}
              >
                🚗 Car Rental
              </button>
              <button 
                className={`search-tab ${activeTab === 'restaurants' ? 'active' : ''}`}
                onClick={() => setActiveTab('restaurants')}
              >
                🍽️ Restaurants
              </button>
            </div>

            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <p style={{ color: '#64748b', marginBottom: '16px' }}>
                Start your search on our dedicated {activeTab} page
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => handleSearch(activeTab)}
              >
                Search {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <h2 className="section-title">Why Choose TravelEase?</h2>
          <div className="grid grid-4">
            <div className="card feature-card">
              <div className="feature-icon">💰</div>
              <h3>Best Prices</h3>
              <p>We guarantee the best prices on flights, hotels, and car rentals.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Booking</h3>
              <p>Your payments and personal data are always protected.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🌍</div>
              <h3>Global Coverage</h3>
              <p>Book services anywhere in the world with our global partners.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">📱</div>
              <h3>24/7 Support</h3>
              <p>Our support team is available round the clock to help you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Popular Destinations</h2>
          <div className="grid grid-3">
            {popularDestinations.map((dest, index) => (
              <div 
                key={index} 
                className="destination-card card"
                onClick={() => navigate('/flights')}
              >
                <div className="destination-card-bg">
                  {dest.image}
                </div>
                <div className="destination-card-content">
                  <h3>{dest.city}</h3>
                  <p>{dest.country}</p>
                  <p className="price">From ${dest.fromPrice}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <h2 className="section-title">Featured Hotels</h2>
          <div className="grid grid-4">
            {featuredHotels.map((hotel) => (
              <div 
                key={hotel.id} 
                className="card"
                style={{ cursor: 'pointer' }}
                onClick={() => navigate('/hotels')}
              >
                <div style={{ 
                  height: '150px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '48px'
                }}>
                  {hotel.image}
                </div>
                <div style={{ padding: '16px' }}>
                  <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>{hotel.name}</h3>
                  <p style={{ color: '#64748b', fontSize: '14px' }}>{hotel.city}</p>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginTop: '12px'
                  }}>
                    <span className="rating">⭐ {hotel.rating}</span>
                    <span style={{ fontWeight: '700', color: '#2563eb' }}>
                      ${hotel.pricePerNight}/night
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ 
        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{ fontSize: '36px', marginBottom: '16px' }}>
            Ready to Start Your Adventure?
          </h2>
          <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '32px' }}>
            Join thousands of happy travelers who have booked with TravelEase
          </p>
          <button 
            className="btn btn-outline"
            onClick={() => navigate('/register')}
          >
            Create Free Account
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
