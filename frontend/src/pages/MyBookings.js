import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const MyBookings = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchBookings();
  }, [isAuthenticated, navigate]);

  const fetchBookings = async () => {
    try {
      const response = await api.get('/bookings');
      setBookings(response.data.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      await api.put(`/bookings/${bookingId}/cancel`);
      fetchBookings();
    } catch (error) {
      console.error('Error cancelling booking:', error);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'flight': return '✈️';
      case 'hotel': return '🏨';
      case 'car': return '🚗';
      default: return '📋';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return <span className="badge badge-success">Confirmed</span>;
      case 'cancelled':
        return <span className="badge" style={{ background: '#fee2e2', color: '#991b1b' }}>Cancelled</span>;
      case 'completed':
        return <span className="badge badge-primary">Completed</span>;
      default:
        return <span className="badge badge-warning">Pending</span>;
    }
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.bookingType === filter;
  });

  if (loading) {
    return (
      <div className="loading" style={{ minHeight: '400px' }}>
        <div className="spinner"></div>
      </div>
    );
  }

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
          <h1 style={{ fontSize: '36px', marginBottom: '8px' }}>📋 My Bookings</h1>
          <p style={{ opacity: 0.9 }}>Manage all your travel reservations in one place</p>
        </div>
      </section>

      {/* Content */}
      <section className="section">
        <div className="container">
          {/* Filter Tabs */}
          <div className="tabs" style={{ maxWidth: '500px' }}>
            <button 
              className={`tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`tab ${filter === 'flight' ? 'active' : ''}`}
              onClick={() => setFilter('flight')}
            >
              ✈️ Flights
            </button>
            <button 
              className={`tab ${filter === 'hotel' ? 'active' : ''}`}
              onClick={() => setFilter('hotel')}
            >
              🏨 Hotels
            </button>
            <button 
              className={`tab ${filter === 'car' ? 'active' : ''}`}
              onClick={() => setFilter('car')}
            >
              🚗 Cars
            </button>
          </div>

          {/* Bookings List */}
          {filteredBookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: '#64748b' }}>
              <p style={{ fontSize: '48px', marginBottom: '16px' }}>📋</p>
              <p>No bookings found</p>
              <button 
                className="btn btn-primary"
                style={{ marginTop: '20px' }}
                onClick={() => navigate('/')}
              >
                Start Booking
              </button>
            </div>
          ) : (
            <div className="grid" style={{ gap: '16px' }}>
              {filteredBookings.map((booking) => (
                <div key={booking.id} className="card" style={{ padding: '24px' }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '16px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span style={{ fontSize: '40px' }}>{getIcon(booking.bookingType)}</span>
                      <div>
                        <h3 style={{ marginBottom: '4px' }}>
                          {booking.bookingType === 'flight' && 
                            `${booking.bookingDetails.airline} - ${booking.bookingDetails.flightNumber}`}
                          {booking.bookingType === 'hotel' && booking.bookingDetails.hotelName}
                          {booking.bookingType === 'car' && 
                            `${booking.bookingDetails.carModel} (${booking.bookingDetails.carType})`}
                        </h3>
                        {getStatusBadge(booking.status)}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '24px', fontWeight: '700', color: '#2563eb' }}>
                        ${booking.totalPrice}
                      </div>
                      <small style={{ color: '#64748b' }}>
                        Booked on {new Date(booking.createdAt).toLocaleDateString()}
                      </small>
                    </div>
                  </div>

                  <div style={{ 
                    background: '#f8fafc', 
                    padding: '16px', 
                    borderRadius: '8px',
                    marginBottom: '16px'
                  }}>
                    {booking.bookingType === 'flight' && (
                      <>
                        <p><strong>Route:</strong> {booking.bookingDetails.departureCity} → {booking.bookingDetails.arrivalCity}</p>
                        <p><strong>Date:</strong> {booking.bookingDetails.departureDate}</p>
                        <p><strong>Class:</strong> {booking.bookingDetails.class}</p>
                      </>
                    )}
                    {booking.bookingType === 'hotel' && (
                      <>
                        <p><strong>Address:</strong> {booking.bookingDetails.hotelAddress}</p>
                        <p><strong>Check-in:</strong> {booking.bookingDetails.checkIn}</p>
                        <p><strong>Check-out:</strong> {booking.bookingDetails.checkOut}</p>
                      </>
                    )}
                    {booking.bookingType === 'car' && (
                      <>
                        <p><strong>Pick-up:</strong> {booking.bookingDetails.pickupDate}</p>
                        <p><strong>Drop-off:</strong> {booking.bookingDetails.dropoffDate}</p>
                      </>
                    )}
                    <p><strong>Confirmation #:</strong> {booking.confirmationNumber}</p>
                  </div>

                  {booking.status === 'confirmed' && (
                    <button 
                      className="btn btn-secondary"
                      onClick={() => handleCancel(booking.id)}
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default MyBookings;
