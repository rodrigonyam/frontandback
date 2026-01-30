// Mock hotel data for demonstration
const mockHotels = [
  {
    id: 'HT001',
    name: 'Grand Plaza Hotel',
    address: '123 Main Street, New York, NY 10001',
    city: 'New York',
    rating: 4.5,
    reviewCount: 1250,
    pricePerNight: 189,
    amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant', 'Room Service', 'Parking'],
    roomTypes: ['Standard', 'Deluxe', 'Suite'],
    image: '🏨',
    description: 'Luxury hotel in the heart of Manhattan with stunning city views.'
  },
  {
    id: 'HT002',
    name: 'Seaside Resort & Spa',
    address: '500 Ocean Drive, Miami Beach, FL 33139',
    city: 'Miami',
    rating: 4.8,
    reviewCount: 890,
    pricePerNight: 299,
    amenities: ['WiFi', 'Beach Access', 'Pool', 'Spa', 'Restaurant', 'Bar'],
    roomTypes: ['Ocean View', 'Beachfront Suite', 'Penthouse'],
    image: '🏖️',
    description: 'Beachfront paradise with world-class spa and dining.'
  },
  {
    id: 'HT003',
    name: 'Mountain Lodge',
    address: '789 Alpine Road, Denver, CO 80202',
    city: 'Denver',
    rating: 4.3,
    reviewCount: 567,
    pricePerNight: 149,
    amenities: ['WiFi', 'Fireplace', 'Restaurant', 'Ski Storage', 'Hot Tub'],
    roomTypes: ['Cabin', 'Lodge Room', 'Family Suite'],
    image: '🏔️',
    description: 'Cozy mountain retreat perfect for ski enthusiasts.'
  },
  {
    id: 'HT004',
    name: 'Urban Boutique Hotel',
    address: '456 Fashion Ave, Los Angeles, CA 90028',
    city: 'Los Angeles',
    rating: 4.6,
    reviewCount: 723,
    pricePerNight: 219,
    amenities: ['WiFi', 'Pool', 'Gym', 'Rooftop Bar', 'Concierge'],
    roomTypes: ['Standard', 'Premium', 'Executive Suite'],
    image: '🌆',
    description: 'Stylish boutique hotel in the heart of Hollywood.'
  },
  {
    id: 'HT005',
    name: 'Historic Inn',
    address: '321 Heritage Lane, Boston, MA 02108',
    city: 'Boston',
    rating: 4.4,
    reviewCount: 445,
    pricePerNight: 169,
    amenities: ['WiFi', 'Breakfast', 'Library', 'Garden', 'Parking'],
    roomTypes: ['Classic Room', 'Heritage Suite'],
    image: '🏛️',
    description: 'Charming historic inn with modern amenities.'
  },
  {
    id: 'HT006',
    name: 'Downtown Business Hotel',
    address: '100 Corporate Plaza, Chicago, IL 60601',
    city: 'Chicago',
    rating: 4.2,
    reviewCount: 998,
    pricePerNight: 159,
    amenities: ['WiFi', 'Business Center', 'Gym', 'Restaurant', 'Meeting Rooms'],
    roomTypes: ['Standard', 'Business Class', 'Executive'],
    image: '🏢',
    description: 'Perfect for business travelers with excellent amenities.'
  }
];

// @desc    Search hotels
// @route   GET /api/hotels/search
// @access  Public
exports.searchHotels = async (req, res) => {
  try {
    const { city, checkIn, checkOut, guests, rooms, minPrice, maxPrice, rating } = req.query;

    let results = [...mockHotels];

    // Filter by city
    if (city) {
      results = results.filter(h => 
        h.city.toLowerCase().includes(city.toLowerCase()) ||
        h.address.toLowerCase().includes(city.toLowerCase())
      );
    }

    // Filter by price range
    if (minPrice) {
      results = results.filter(h => h.pricePerNight >= parseInt(minPrice));
    }
    if (maxPrice) {
      results = results.filter(h => h.pricePerNight <= parseInt(maxPrice));
    }

    // Filter by rating
    if (rating) {
      results = results.filter(h => h.rating >= parseFloat(rating));
    }

    // Add dates to results
    if (checkIn && checkOut) {
      const nights = Math.ceil(
        (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
      );
      results = results.map(h => ({
        ...h,
        checkIn,
        checkOut,
        nights,
        totalPrice: h.pricePerNight * nights * (parseInt(rooms) || 1)
      }));
    }

    res.json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get hotel by ID
// @route   GET /api/hotels/:id
// @access  Public
exports.getHotelById = async (req, res) => {
  try {
    const hotel = mockHotels.find(h => h.id === req.params.id);

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found'
      });
    }

    res.json({
      success: true,
      data: hotel
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get featured hotels
// @route   GET /api/hotels/featured
// @access  Public
exports.getFeaturedHotels = async (req, res) => {
  try {
    const featured = mockHotels
      .filter(h => h.rating >= 4.4)
      .slice(0, 4);

    res.json({
      success: true,
      data: featured
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
