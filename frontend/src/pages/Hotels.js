import React, { useState } from 'react';
import SearchForm from '../components/SearchForm';
import BookingModal from '../components/BookingModal';
import api from '../services/api';

const Hotels = () => {
  const [searchParams, setSearchParams] = useState({});
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);

  const handleSearch = async () => {
    setLoading(true);
    setSearched(true);
    try {
      const params = new URLSearchParams();
      Object.entries(searchParams).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
      
      const response = await api.get(`/hotels/search?${params}`);
      setResults(response.data.data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section style={{ 
        background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
        padding: '60px 0',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '36px', marginBottom: '8px' }}>🏨 Search Hotels</h1>
          <p style={{ opacity: 0.9 }}>Find your perfect stay from thousands of hotels</p>
        </div>
      </section>

      {/* Search Form */}
      <section className="section" style={{ marginTop: '-40px' }}>
        <div className="container">
          <div className="search-box">
            <SearchForm
              type="hotels"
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
              No hotels found. Try adjusting your search criteria.
            </div>
          )}

          {!loading && results.length > 0 && (
            <>
              <h2 style={{ marginBottom: '24px' }}>
                {results.length} Hotel{results.length !== 1 ? 's' : ''} Found
              </h2>
              <div className="grid" style={{ gap: '16px' }}>
                {results.map((hotel) => (
                  <div key={hotel.id} className="result-card">
                    <div className="result-card-image" style={{
                      background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)'
                    }}>
                      {hotel.image}
                    </div>
                    <div className="result-card-content">
                      <div className="result-card-header">
                        <div>
                          <h3>{hotel.name}</h3>
                          <span className="rating">
                            ⭐ {hotel.rating} ({hotel.reviewCount} reviews)
                          </span>
                        </div>
                        <div>
                          <div className="price">
                            ${hotel.totalPrice || hotel.pricePerNight}
                          </div>
                          <small style={{ color: '#64748b' }}>
                            {hotel.nights ? `${hotel.nights} night${hotel.nights > 1 ? 's' : ''}` : 'per night'}
                          </small>
                        </div>
                      </div>
                      <div className="details">
                        <p>📍 {hotel.address}</p>
                        <p>{hotel.description}</p>
                      </div>
                      <div className="amenities">
                        {hotel.amenities.slice(0, 4).map((amenity, idx) => (
                          <span key={idx} className="amenity">{amenity}</span>
                        ))}
                        {hotel.amenities.length > 4 && (
                          <span className="amenity">+{hotel.amenities.length - 4} more</span>
                        )}
                      </div>
                      <button 
                        className="btn btn-primary"
                        style={{ marginTop: '16px' }}
                        onClick={() => setSelectedHotel(hotel)}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {!searched && (
            <div style={{ textAlign: 'center', color: '#64748b', padding: '40px' }}>
              <p style={{ fontSize: '48px', marginBottom: '16px' }}>🏨</p>
              <p>Enter your destination and dates to search for hotels</p>
            </div>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={!!selectedHotel}
        onClose={() => setSelectedHotel(null)}
        item={selectedHotel}
        type="hotel"
      />
    </div>
  );
};

export default Hotels;
