const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  guestEmail: {
    type: String
  },
  bookingType: {
    type: String,
    enum: ['flight', 'hotel', 'car'],
    required: true
  },
  bookingDetails: {
    // For flights
    flightNumber: String,
    airline: String,
    departureCity: String,
    arrivalCity: String,
    departureDate: Date,
    returnDate: Date,
    passengers: Number,
    class: String,
    
    // For hotels
    hotelName: String,
    hotelAddress: String,
    checkIn: Date,
    checkOut: Date,
    rooms: Number,
    guests: Number,
    roomType: String,
    
    // For cars
    carType: String,
    carModel: String,
    pickupLocation: String,
    dropoffLocation: String,
    pickupDate: Date,
    dropoffDate: Date,
    driverAge: Number
  },
  totalPrice: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'USD'
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Booking', bookingSchema);
