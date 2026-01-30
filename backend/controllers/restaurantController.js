// Mock restaurant data for demonstration
const mockRestaurants = [
  {
    id: 'RS001',
    name: 'The Golden Fork',
    cuisine: 'American',
    city: 'New York',
    address: '245 Park Avenue, New York, NY',
    rating: 4.7,
    priceLevel: '$$$',
    reviewCount: 892,
    openHours: '11:00 AM - 11:00 PM',
    phone: '(212) 555-0123',
    features: ['Outdoor Seating', 'Reservations', 'Full Bar', 'Private Dining'],
    image: '🍽️',
    description: 'Upscale American cuisine with a modern twist in a elegant setting.'
  },
  {
    id: 'RS002',
    name: 'Sakura Japanese Restaurant',
    cuisine: 'Japanese',
    city: 'New York',
    address: '123 East 47th Street, New York, NY',
    rating: 4.8,
    priceLevel: '$$$$',
    reviewCount: 567,
    openHours: '12:00 PM - 10:00 PM',
    phone: '(212) 555-0456',
    features: ['Sushi Bar', 'Reservations', 'Private Rooms', 'Sake Selection'],
    image: '🍣',
    description: 'Authentic Japanese cuisine with fresh daily seafood imports.'
  },
  {
    id: 'RS003',
    name: 'Bella Italia',
    cuisine: 'Italian',
    city: 'Los Angeles',
    address: '789 Sunset Boulevard, Los Angeles, CA',
    rating: 4.5,
    priceLevel: '$$',
    reviewCount: 1234,
    openHours: '5:00 PM - 10:00 PM',
    phone: '(310) 555-0789',
    features: ['Wood-fired Pizza', 'Wine List', 'Outdoor Patio', 'Family Friendly'],
    image: '🍝',
    description: 'Traditional Italian recipes passed down through generations.'
  },
  {
    id: 'RS004',
    name: 'Ocean View Seafood',
    cuisine: 'Seafood',
    city: 'Miami',
    address: '500 Ocean Drive, Miami Beach, FL',
    rating: 4.6,
    priceLevel: '$$$',
    reviewCount: 756,
    openHours: '11:00 AM - 11:00 PM',
    phone: '(305) 555-0321',
    features: ['Ocean View', 'Fresh Catch Daily', 'Full Bar', 'Live Music'],
    image: '🦞',
    description: 'Fresh seafood with stunning oceanfront views.'
  },
  {
    id: 'RS005',
    name: 'Taco Fiesta',
    cuisine: 'Mexican',
    city: 'Los Angeles',
    address: '456 Main Street, Los Angeles, CA',
    rating: 4.4,
    priceLevel: '$',
    reviewCount: 2345,
    openHours: '10:00 AM - 12:00 AM',
    phone: '(310) 555-0654',
    features: ['Casual Dining', 'Takeout', 'Margaritas', 'Vegetarian Options'],
    image: '🌮',
    description: 'Authentic street tacos and Mexican favorites.'
  },
  {
    id: 'RS006',
    name: 'The Steakhouse',
    cuisine: 'Steakhouse',
    city: 'Chicago',
    address: '100 Michigan Avenue, Chicago, IL',
    rating: 4.9,
    priceLevel: '$$$$',
    reviewCount: 445,
    openHours: '5:00 PM - 11:00 PM',
    phone: '(312) 555-0987',
    features: ['Prime Cuts', 'Wine Cellar', 'Valet Parking', 'Business Dining'],
    image: '🥩',
    description: 'Premium steaks dry-aged to perfection.'
  },
  {
    id: 'RS007',
    name: 'Spice Garden',
    cuisine: 'Indian',
    city: 'Chicago',
    address: '200 Devon Avenue, Chicago, IL',
    rating: 4.3,
    priceLevel: '$$',
    reviewCount: 678,
    openHours: '11:30 AM - 10:00 PM',
    phone: '(312) 555-0111',
    features: ['Lunch Buffet', 'Vegetarian Friendly', 'Catering', 'Delivery'],
    image: '🍛',
    description: 'Authentic Indian cuisine with traditional spices.'
  },
  {
    id: 'RS008',
    name: 'Le Petit Bistro',
    cuisine: 'French',
    city: 'Boston',
    address: '55 Newbury Street, Boston, MA',
    rating: 4.6,
    priceLevel: '$$$',
    reviewCount: 334,
    openHours: '6:00 PM - 10:00 PM',
    phone: '(617) 555-0222',
    features: ['Romantic', 'Wine Pairing', 'Tasting Menu', 'Reservations Required'],
    image: '🥐',
    description: 'Classic French bistro cuisine in an intimate setting.'
  }
];

// @desc    Search restaurants
// @route   GET /api/restaurants/search
// @access  Public
exports.searchRestaurants = async (req, res) => {
  try {
    const { city, cuisine, priceLevel, rating, query } = req.query;

    let results = [...mockRestaurants];

    // Filter by city
    if (city) {
      results = results.filter(r => 
        r.city.toLowerCase().includes(city.toLowerCase())
      );
    }

    // Filter by cuisine
    if (cuisine) {
      results = results.filter(r => 
        r.cuisine.toLowerCase().includes(cuisine.toLowerCase())
      );
    }

    // Filter by price level
    if (priceLevel) {
      results = results.filter(r => r.priceLevel === priceLevel);
    }

    // Filter by minimum rating
    if (rating) {
      results = results.filter(r => r.rating >= parseFloat(rating));
    }

    // General search query
    if (query) {
      const q = query.toLowerCase();
      results = results.filter(r => 
        r.name.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
      );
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

// @desc    Get restaurant by ID
// @route   GET /api/restaurants/:id
// @access  Public
exports.getRestaurantById = async (req, res) => {
  try {
    const restaurant = mockRestaurants.find(r => r.id === req.params.id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    res.json({
      success: true,
      data: restaurant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get restaurants by city
// @route   GET /api/restaurants/city/:city
// @access  Public
exports.getRestaurantsByCity = async (req, res) => {
  try {
    const results = mockRestaurants.filter(r => 
      r.city.toLowerCase() === req.params.city.toLowerCase()
    );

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

// @desc    Get cuisine types
// @route   GET /api/restaurants/cuisines
// @access  Public
exports.getCuisineTypes = async (req, res) => {
  try {
    const cuisines = [...new Set(mockRestaurants.map(r => r.cuisine))];
    
    res.json({
      success: true,
      data: cuisines
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get top rated restaurants
// @route   GET /api/restaurants/top-rated
// @access  Public
exports.getTopRated = async (req, res) => {
  try {
    const topRated = mockRestaurants
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5);

    res.json({
      success: true,
      data: topRated
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
