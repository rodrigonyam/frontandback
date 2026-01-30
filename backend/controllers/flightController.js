// Mock flight data for demonstration
const mockFlights = [
  {
    id: 'FL001',
    airline: 'SkyWay Airlines',
    flightNumber: 'SW101',
    departureCity: 'New York',
    departureAirport: 'JFK',
    arrivalCity: 'Los Angeles',
    arrivalAirport: 'LAX',
    departureTime: '08:00',
    arrivalTime: '11:30',
    duration: '5h 30m',
    price: 299,
    class: 'Economy',
    seatsAvailable: 45
  },
  {
    id: 'FL002',
    airline: 'SkyWay Airlines',
    flightNumber: 'SW102',
    departureCity: 'New York',
    departureAirport: 'JFK',
    arrivalCity: 'Los Angeles',
    arrivalAirport: 'LAX',
    departureTime: '14:00',
    arrivalTime: '17:30',
    duration: '5h 30m',
    price: 349,
    class: 'Economy',
    seatsAvailable: 32
  },
  {
    id: 'FL003',
    airline: 'Ocean Air',
    flightNumber: 'OA205',
    departureCity: 'Los Angeles',
    departureAirport: 'LAX',
    arrivalCity: 'Miami',
    arrivalAirport: 'MIA',
    departureTime: '09:00',
    arrivalTime: '17:00',
    duration: '5h 00m',
    price: 259,
    class: 'Economy',
    seatsAvailable: 58
  },
  {
    id: 'FL004',
    airline: 'Mountain Express',
    flightNumber: 'ME330',
    departureCity: 'Chicago',
    departureAirport: 'ORD',
    arrivalCity: 'Denver',
    arrivalAirport: 'DEN',
    departureTime: '10:30',
    arrivalTime: '12:00',
    duration: '2h 30m',
    price: 189,
    class: 'Economy',
    seatsAvailable: 67
  },
  {
    id: 'FL005',
    airline: 'Atlantic Wings',
    flightNumber: 'AW450',
    departureCity: 'Boston',
    departureAirport: 'BOS',
    arrivalCity: 'London',
    arrivalAirport: 'LHR',
    departureTime: '19:00',
    arrivalTime: '07:00',
    duration: '7h 00m',
    price: 599,
    class: 'Economy',
    seatsAvailable: 23
  },
  {
    id: 'FL006',
    airline: 'Pacific Airlines',
    flightNumber: 'PA789',
    departureCity: 'San Francisco',
    departureAirport: 'SFO',
    arrivalCity: 'Tokyo',
    arrivalAirport: 'NRT',
    departureTime: '13:00',
    arrivalTime: '17:00',
    duration: '11h 00m',
    price: 899,
    class: 'Economy',
    seatsAvailable: 41
  }
];

// @desc    Search flights
// @route   GET /api/flights/search
// @access  Public
exports.searchFlights = async (req, res) => {
  try {
    const { from, to, departureDate, returnDate, passengers, classType } = req.query;

    let results = [...mockFlights];

    // Filter by departure city
    if (from) {
      results = results.filter(f => 
        f.departureCity.toLowerCase().includes(from.toLowerCase()) ||
        f.departureAirport.toLowerCase().includes(from.toLowerCase())
      );
    }

    // Filter by arrival city
    if (to) {
      results = results.filter(f => 
        f.arrivalCity.toLowerCase().includes(to.toLowerCase()) ||
        f.arrivalAirport.toLowerCase().includes(to.toLowerCase())
      );
    }

    // Filter by class
    if (classType) {
      results = results.filter(f => 
        f.class.toLowerCase() === classType.toLowerCase()
      );
    }

    // Add date to results (for demonstration)
    if (departureDate) {
      results = results.map(f => ({
        ...f,
        departureDate: departureDate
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

// @desc    Get flight by ID
// @route   GET /api/flights/:id
// @access  Public
exports.getFlightById = async (req, res) => {
  try {
    const flight = mockFlights.find(f => f.id === req.params.id);

    if (!flight) {
      return res.status(404).json({
        success: false,
        message: 'Flight not found'
      });
    }

    res.json({
      success: true,
      data: flight
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get popular destinations
// @route   GET /api/flights/popular
// @access  Public
exports.getPopularDestinations = async (req, res) => {
  try {
    const destinations = [
      { city: 'Los Angeles', country: 'USA', image: '🌴', fromPrice: 199 },
      { city: 'Miami', country: 'USA', image: '🏖️', fromPrice: 179 },
      { city: 'London', country: 'UK', image: '🇬🇧', fromPrice: 499 },
      { city: 'Tokyo', country: 'Japan', image: '🗼', fromPrice: 799 },
      { city: 'Paris', country: 'France', image: '🗼', fromPrice: 549 },
      { city: 'Dubai', country: 'UAE', image: '🏙️', fromPrice: 699 }
    ];

    res.json({
      success: true,
      data: destinations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
