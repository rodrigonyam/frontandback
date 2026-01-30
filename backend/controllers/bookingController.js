// In-memory bookings store
const bookings = [];

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res) => {
  try {
    const { bookingType, bookingDetails, totalPrice, guestEmail } = req.body;

    const booking = {
      id: `BK${Date.now()}`,
      user: req.user ? req.user.id : null,
      guestEmail: guestEmail || null,
      bookingType,
      bookingDetails,
      totalPrice,
      currency: 'USD',
      status: 'confirmed',
      paymentStatus: 'paid',
      createdAt: new Date(),
      confirmationNumber: `CONF${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    };

    bookings.push(booking);

    res.status(201).json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get user's bookings
// @route   GET /api/bookings
// @access  Private
exports.getMyBookings = async (req, res) => {
  try {
    const userBookings = bookings.filter(b => 
      b.user === req.user.id || 
      (req.user.isGuest && b.guestEmail === req.user.email)
    );

    res.json({
      success: true,
      count: userBookings.length,
      data: userBookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
exports.getBookingById = async (req, res) => {
  try {
    const booking = bookings.find(b => b.id === req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check ownership
    if (booking.user !== req.user.id && booking.guestEmail !== req.user.email) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this booking'
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res) => {
  try {
    const bookingIndex = bookings.findIndex(b => b.id === req.params.id);

    if (bookingIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    const booking = bookings[bookingIndex];

    // Check ownership
    if (booking.user !== req.user.id && booking.guestEmail !== req.user.email) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this booking'
      });
    }

    // Update status
    bookings[bookingIndex] = {
      ...booking,
      status: 'cancelled',
      paymentStatus: 'refunded',
      cancelledAt: new Date()
    };

    res.json({
      success: true,
      data: bookings[bookingIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
