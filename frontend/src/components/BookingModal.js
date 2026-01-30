import React, { useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const BookingModal = ({ isOpen, onClose, item, type }) => {
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [guestEmail, setGuestEmail] = useState('');

  if (!isOpen) return null;

  const handleBooking = async () => {
    if (!isAuthenticated && !guestEmail) {
      setError('Please enter your email for guest booking');
      return;
    }

    setLoading(true);
    setError('');

    try {
      let bookingDetails = {};
      let totalPrice = 0;

      if (type === 'flight') {
        bookingDetails = {
          flightNumber: item.flightNumber,
          airline: item.airline,
          departureCity: item.departureCity,
          arrivalCity: item.arrivalCity,
          departureDate: item.departureDate,
          class: item.class
        };
        totalPrice = item.price;
      } else if (type === 'hotel') {
        bookingDetails = {
          hotelName: item.name,
          hotelAddress: item.address,
          checkIn: item.checkIn,
          checkOut: item.checkOut,
          roomType: item.roomTypes?.[0] || 'Standard'
        };
        totalPrice = item.totalPrice || item.pricePerNight;
      } else if (type === 'car') {
        bookingDetails = {
          carType: item.type,
          carModel: item.model,
          pickupDate: item.pickupDate,
          dropoffDate: item.dropoffDate
        };
        totalPrice = item.totalPrice || item.pricePerDay;
      }

      await api.post('/bookings', {
        bookingType: type,
        bookingDetails,
        totalPrice,
        guestEmail: !isAuthenticated ? guestEmail : undefined
      });

      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getTitle = () => {
    switch (type) {
      case 'flight':
        return `${item.airline} - ${item.flightNumber}`;
      case 'hotel':
        return item.name;
      case 'car':
        return `${item.model} (${item.type})`;
      default:
        return 'Booking';
    }
  };

  const getPrice = () => {
    switch (type) {
      case 'flight':
        return `$${item.price}`;
      case 'hotel':
        return `$${item.totalPrice || item.pricePerNight}`;
      case 'car':
        return `$${item.totalPrice || item.pricePerDay}`;
      default:
        return '';
    }
  };

  if (success) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h2>Booking Confirmed! 🎉</h2>
            <button className="modal-close" onClick={onClose}>&times;</button>
          </div>
          <div className="modal-body">
            <div className="alert alert-success">
              Your booking has been confirmed! A confirmation email will be sent shortly.
            </div>
            <p style={{ textAlign: 'center', marginTop: '20px' }}>
              <strong>{getTitle()}</strong><br />
              Total: {getPrice()}
            </p>
          </div>
          <div className="modal-footer">
            <button className="btn btn-primary" onClick={onClose}>
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Complete Booking</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          {error && <div className="alert alert-error">{error}</div>}
          
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px' }}>{getTitle()}</h3>
            
            {type === 'flight' && (
              <div className="details">
                <p>✈️ {item.departureCity} → {item.arrivalCity}</p>
                <p>📅 {item.departureDate}</p>
                <p>⏱️ Duration: {item.duration}</p>
                <p>💺 Class: {item.class}</p>
              </div>
            )}

            {type === 'hotel' && (
              <div className="details">
                <p>📍 {item.address}</p>
                <p>📅 {item.checkIn} - {item.checkOut}</p>
                <p>⭐ {item.rating} ({item.reviewCount} reviews)</p>
              </div>
            )}

            {type === 'car' && (
              <div className="details">
                <p>🚗 {item.company}</p>
                <p>📅 {item.pickupDate} - {item.dropoffDate}</p>
                <p>👥 {item.seats} seats • {item.transmission}</p>
              </div>
            )}

            <div style={{ 
              fontSize: '28px', 
              fontWeight: '700', 
              color: '#2563eb',
              marginTop: '16px'
            }}>
              {getPrice()}
            </div>
          </div>

          {!isAuthenticated && (
            <div className="form-group">
              <label>Email Address (for guest booking)</label>
              <input
                type="email"
                className="form-control"
                placeholder="your@email.com"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
              />
              <small style={{ color: '#64748b', marginTop: '8px', display: 'block' }}>
                Your booking confirmation will be sent to this email
              </small>
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button 
            className="btn btn-primary" 
            onClick={handleBooking}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Confirm Booking'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
