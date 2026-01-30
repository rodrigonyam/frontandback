import React, { useState } from 'react';
import SearchForm from '../components/SearchForm';
import BookingModal from '../components/BookingModal';
import api from '../services/api';

const Cars = () => {
  const [searchParams, setSearchParams] = useState({});
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);

  const handleSearch = async () => {
    setLoading(true);
    setSearched(true);
    try {
      const params = new URLSearchParams();
      Object.entries(searchParams).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
      
      const response = await api.get(`/cars/search?${params}`);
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
        background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
        padding: '60px 0',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '36px', marginBottom: '8px' }}>🚗 Car Rental</h1>
          <p style={{ opacity: 0.9 }}>Find the perfect car for your trip</p>
        </div>
      </section>

      {/* Search Form */}
      <section className="section" style={{ marginTop: '-40px' }}>
        <div className="container">
          <div className="search-box">
            <SearchForm
              type="cars"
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
              No cars found. Try adjusting your search criteria.
            </div>
          )}

          {!loading && results.length > 0 && (
            <>
              <h2 style={{ marginBottom: '24px' }}>
                {results.length} Car{results.length !== 1 ? 's' : ''} Available
              </h2>
              <div className="grid" style={{ gap: '16px' }}>
                {results.map((car) => (
                  <div key={car.id} className="result-card">
                    <div className="result-card-image" style={{
                      background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)'
                    }}>
                      {car.image}
                    </div>
                    <div className="result-card-content">
                      <div className="result-card-header">
                        <div>
                          <h3>{car.model}</h3>
                          <span className="badge badge-primary">{car.type}</span>
                        </div>
                        <div>
                          <div className="price">
                            ${car.totalPrice || car.pricePerDay}
                          </div>
                          <small style={{ color: '#64748b' }}>
                            {car.days ? `${car.days} day${car.days > 1 ? 's' : ''} total` : 'per day'}
                          </small>
                        </div>
                      </div>
                      <div className="details">
                        <p>🏢 {car.company}</p>
                        <p>
                          👥 {car.seats} seats • 
                          ⚙️ {car.transmission} • 
                          ⛽ {car.fuelType}
                        </p>
                      </div>
                      <div className="amenities">
                        {car.features.map((feature, idx) => (
                          <span key={idx} className="amenity">{feature}</span>
                        ))}
                      </div>
                      <button 
                        className="btn btn-primary"
                        style={{ marginTop: '16px' }}
                        onClick={() => setSelectedCar(car)}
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
              <p style={{ fontSize: '48px', marginBottom: '16px' }}>🚗</p>
              <p>Enter pick-up location and dates to search for cars</p>
            </div>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={!!selectedCar}
        onClose={() => setSelectedCar(null)}
        item={selectedCar}
        type="car"
      />
    </div>
  );
};

export default Cars;
