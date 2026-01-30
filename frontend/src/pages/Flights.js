import React, { useState } from 'react';
import SearchForm from '../components/SearchForm';
import BookingModal from '../components/BookingModal';
import api from '../services/api';

const Flights = () => {
  const [searchParams, setSearchParams] = useState({});
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);

  const handleSearch = async () => {
    setLoading(true);
    setSearched(true);
    try {
      const params = new URLSearchParams();
      Object.entries(searchParams).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
      
      const response = await api.get(`/flights/search?${params}`);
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
        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
        padding: '60px 0',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '36px', marginBottom: '8px' }}>✈️ Search Flights</h1>
          <p style={{ opacity: 0.9 }}>Find the best deals on flights worldwide</p>
        </div>
      </section>

      {/* Search Form */}
      <section className="section" style={{ marginTop: '-40px' }}>
        <div className="container">
          <div className="search-box">
            <SearchForm
              type="flights"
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
              No flights found. Try adjusting your search criteria.
            </div>
          )}

          {!loading && results.length > 0 && (
            <>
              <h2 style={{ marginBottom: '24px' }}>
                {results.length} Flight{results.length !== 1 ? 's' : ''} Found
              </h2>
              <div className="grid" style={{ gap: '16px' }}>
                {results.map((flight) => (
                  <div key={flight.id} className="result-card">
                    <div className="result-card-image">
                      ✈️
                    </div>
                    <div className="result-card-content">
                      <div className="result-card-header">
                        <div>
                          <h3>{flight.airline}</h3>
                          <span className="badge badge-primary">{flight.flightNumber}</span>
                        </div>
                        <div className="price">${flight.price}</div>
                      </div>
                      <div className="details">
                        <p>
                          <strong>{flight.departureCity} ({flight.departureAirport})</strong>
                          {' → '}
                          <strong>{flight.arrivalCity} ({flight.arrivalAirport})</strong>
                        </p>
                        <p>
                          🕐 {flight.departureTime} - {flight.arrivalTime} • 
                          Duration: {flight.duration} • 
                          {flight.class}
                        </p>
                        <p>💺 {flight.seatsAvailable} seats available</p>
                      </div>
                      <button 
                        className="btn btn-primary"
                        onClick={() => setSelectedFlight(flight)}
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
              <p style={{ fontSize: '48px', marginBottom: '16px' }}>✈️</p>
              <p>Enter your travel details above to search for flights</p>
            </div>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={!!selectedFlight}
        onClose={() => setSelectedFlight(null)}
        item={selectedFlight}
        type="flight"
      />
    </div>
  );
};

export default Flights;
