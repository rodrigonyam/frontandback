// Mock car rental data for demonstration
const mockCars = [
  {
    id: 'CR001',
    type: 'Economy',
    model: 'Toyota Corolla',
    company: 'Budget Rent-a-Car',
    pricePerDay: 35,
    seats: 5,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    features: ['AC', 'Bluetooth', 'USB', 'Backup Camera'],
    image: '🚗',
    available: true
  },
  {
    id: 'CR002',
    type: 'Compact',
    model: 'Honda Civic',
    company: 'Enterprise',
    pricePerDay: 42,
    seats: 5,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    features: ['AC', 'Bluetooth', 'USB', 'Apple CarPlay'],
    image: '🚙',
    available: true
  },
  {
    id: 'CR003',
    type: 'SUV',
    model: 'Ford Explorer',
    company: 'Hertz',
    pricePerDay: 75,
    seats: 7,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    features: ['AC', 'Bluetooth', '4WD', 'Navigation', 'Leather Seats'],
    image: '🚙',
    available: true
  },
  {
    id: 'CR004',
    type: 'Luxury',
    model: 'BMW 5 Series',
    company: 'Avis',
    pricePerDay: 120,
    seats: 5,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    features: ['AC', 'Premium Sound', 'Navigation', 'Leather Seats', 'Sunroof'],
    image: '🚘',
    available: true
  },
  {
    id: 'CR005',
    type: 'Van',
    model: 'Chrysler Pacifica',
    company: 'National',
    pricePerDay: 85,
    seats: 8,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    features: ['AC', 'Bluetooth', 'DVD Player', 'Rear AC'],
    image: '🚐',
    available: true
  },
  {
    id: 'CR006',
    type: 'Electric',
    model: 'Tesla Model 3',
    company: 'Hertz',
    pricePerDay: 95,
    seats: 5,
    transmission: 'Automatic',
    fuelType: 'Electric',
    features: ['AC', 'Autopilot', 'Premium Sound', 'Navigation'],
    image: '⚡',
    available: true
  },
  {
    id: 'CR007',
    type: 'Convertible',
    model: 'Ford Mustang',
    company: 'Enterprise',
    pricePerDay: 110,
    seats: 4,
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    features: ['AC', 'Bluetooth', 'Premium Sound', 'Convertible Top'],
    image: '🏎️',
    available: true
  }
];

const locations = [
  { id: 'LOC001', name: 'JFK Airport', city: 'New York', address: 'JFK Airport Terminal 4' },
  { id: 'LOC002', name: 'LAX Airport', city: 'Los Angeles', address: 'LAX Airport' },
  { id: 'LOC003', name: 'Miami Downtown', city: 'Miami', address: '100 Biscayne Blvd' },
  { id: 'LOC004', name: 'Chicago O\'Hare', city: 'Chicago', address: 'O\'Hare Airport' },
  { id: 'LOC005', name: 'Denver Airport', city: 'Denver', address: 'Denver International Airport' }
];

// @desc    Search available cars
// @route   GET /api/cars/search
// @access  Public
exports.searchCars = async (req, res) => {
  try {
    const { pickupLocation, dropoffLocation, pickupDate, dropoffDate, carType } = req.query;

    let results = [...mockCars];

    // Filter by car type
    if (carType) {
      results = results.filter(c => 
        c.type.toLowerCase() === carType.toLowerCase()
      );
    }

    // Only show available cars
    results = results.filter(c => c.available);

    // Calculate total price if dates provided
    if (pickupDate && dropoffDate) {
      const days = Math.ceil(
        (new Date(dropoffDate) - new Date(pickupDate)) / (1000 * 60 * 60 * 24)
      );
      results = results.map(c => ({
        ...c,
        pickupDate,
        dropoffDate,
        days: days || 1,
        totalPrice: c.pricePerDay * (days || 1)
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

// @desc    Get car by ID
// @route   GET /api/cars/:id
// @access  Public
exports.getCarById = async (req, res) => {
  try {
    const car = mockCars.find(c => c.id === req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found'
      });
    }

    res.json({
      success: true,
      data: car
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get pickup/dropoff locations
// @route   GET /api/cars/locations
// @access  Public
exports.getLocations = async (req, res) => {
  try {
    const { city } = req.query;

    let results = [...locations];

    if (city) {
      results = results.filter(l => 
        l.city.toLowerCase().includes(city.toLowerCase())
      );
    }

    res.json({
      success: true,
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get car types
// @route   GET /api/cars/types
// @access  Public
exports.getCarTypes = async (req, res) => {
  try {
    const types = [...new Set(mockCars.map(c => c.type))];
    
    res.json({
      success: true,
      data: types
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
