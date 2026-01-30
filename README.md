# TravelEase - Full-Stack Travel Booking Website

A comprehensive travel booking website built with React (frontend) and Node.js/Express (backend). Book flights, hotels, rent cars, and discover local restaurants.

## Features

- 🔐 **User Authentication** - Register, login, or continue as guest
- ✈️ **Flight Booking** - Search and book flights worldwide
- 🏨 **Hotel Reservations** - Find and book hotels
- 🚗 **Car Rental** - Rent cars for your trips
- 🍽️ **Restaurant Discovery** - Find local dining options
- 📋 **Booking Management** - View and cancel bookings
- 📱 **Responsive Design** - Works on desktop and mobile

## Tech Stack

### Frontend
- React 18
- React Router v6
- Axios for API calls
- CSS3 with modern design

### Backend
- Node.js
- Express.js
- JWT Authentication
- In-memory data store (can be upgraded to MongoDB)

## Project Structure

```
frontandback/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── flightController.js
│   │   ├── hotelController.js
│   │   ├── carController.js
│   │   ├── restaurantController.js
│   │   └── bookingController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── flights.js
│   │   ├── hotels.js
│   │   ├── cars.js
│   │   ├── restaurants.js
│   │   └── bookings.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   ├── SearchForm.js
│   │   │   └── BookingModal.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Flights.js
│   │   │   ├── Hotels.js
│   │   │   ├── Cars.js
│   │   │   ├── Restaurants.js
│   │   │   ├── MyBookings.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd frontandback
   ```

2. **Install all dependencies** (root, backend, and frontend)
   ```bash
   npm run install:all
   ```

   Or install them separately:
   ```bash
   # Root dependencies
   npm install

   # Backend dependencies
   cd backend
   npm install

   # Frontend dependencies
   cd ../frontend
   npm install
   ```

### Running the Application

**Option 1: Run both frontend and backend together**
```bash
npm run dev
```

**Option 2: Run separately**

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm start
```

### Accessing the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/guest` | Create guest session |
| GET | `/api/auth/me` | Get current user (protected) |

### Flights
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/flights/search` | Search flights |
| GET | `/api/flights/popular` | Get popular destinations |
| GET | `/api/flights/:id` | Get flight by ID |

### Hotels
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/hotels/search` | Search hotels |
| GET | `/api/hotels/featured` | Get featured hotels |
| GET | `/api/hotels/:id` | Get hotel by ID |

### Car Rental
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cars/search` | Search available cars |
| GET | `/api/cars/locations` | Get pickup/dropoff locations |
| GET | `/api/cars/types` | Get car types |
| GET | `/api/cars/:id` | Get car by ID |

### Restaurants
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/restaurants/search` | Search restaurants |
| GET | `/api/restaurants/cuisines` | Get cuisine types |
| GET | `/api/restaurants/top-rated` | Get top-rated restaurants |
| GET | `/api/restaurants/city/:city` | Get restaurants by city |
| GET | `/api/restaurants/:id` | Get restaurant by ID |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create new booking |
| GET | `/api/bookings` | Get user's bookings (protected) |
| GET | `/api/bookings/:id` | Get booking by ID (protected) |
| PUT | `/api/bookings/:id/cancel` | Cancel booking (protected) |

## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/travel_booking
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

## Features by Page

### Home Page
- Search tabs for flights, hotels, cars, and restaurants
- Popular destinations showcase
- Featured hotels section
- Feature highlights

### Flights Page
- Search by origin, destination, dates
- Filter by class and passengers
- View flight details and pricing
- Book directly from results

### Hotels Page
- Search by city, dates, guests
- Filter by price range and rating
- View amenities and reviews
- Book rooms instantly

### Car Rental Page
- Search by location and dates
- Filter by car type
- View features and pricing
- Reserve vehicles

### Restaurants Page
- Search by city and cuisine
- Filter by price level and rating
- View top-rated options
- See hours, location, and features

### My Bookings
- View all reservations
- Filter by booking type
- Cancel active bookings
- See confirmation details

## Upgrading to Production

### Database
Replace in-memory storage with MongoDB:
1. Install MongoDB locally or use MongoDB Atlas
2. Update `MONGODB_URI` in `.env`
3. The models are already set up for MongoDB

### Authentication
- Add email verification
- Implement password reset
- Add OAuth providers (Google, Facebook)

### Payments
- Integrate Stripe or PayPal
- Add payment processing flow
- Handle refunds for cancellations

### Real Data
- Connect to travel APIs:
  - Amadeus for flights
  - Booking.com for hotels
  - RapidAPI for car rentals
  - Yelp or Google Places for restaurants

## License

MIT License - feel free to use this project for learning or commercial purposes.

---

Built with ❤️ for travelers everywhere
