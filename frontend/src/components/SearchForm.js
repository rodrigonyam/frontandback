import React from 'react';

const SearchForm = ({ 
  type, 
  searchParams, 
  setSearchParams, 
  onSearch, 
  loading 
}) => {
  const handleChange = (e) => {
    setSearchParams({
      ...searchParams,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  if (type === 'flights') {
    return (
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>From</label>
          <input
            type="text"
            name="from"
            className="form-control"
            placeholder="City or Airport"
            value={searchParams.from || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>To</label>
          <input
            type="text"
            name="to"
            className="form-control"
            placeholder="City or Airport"
            value={searchParams.to || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Departure Date</label>
          <input
            type="date"
            name="departureDate"
            className="form-control"
            value={searchParams.departureDate || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Return Date</label>
          <input
            type="date"
            name="returnDate"
            className="form-control"
            value={searchParams.returnDate || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Passengers</label>
          <select
            name="passengers"
            className="form-control"
            value={searchParams.passengers || '1'}
            onChange={handleChange}
          >
            {[1, 2, 3, 4, 5, 6].map(n => (
              <option key={n} value={n}>{n} Passenger{n > 1 ? 's' : ''}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>&nbsp;</label>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching...' : '🔍 Search Flights'}
          </button>
        </div>
      </form>
    );
  }

  if (type === 'hotels') {
    return (
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Destination</label>
          <input
            type="text"
            name="city"
            className="form-control"
            placeholder="City or Hotel Name"
            value={searchParams.city || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Check-in</label>
          <input
            type="date"
            name="checkIn"
            className="form-control"
            value={searchParams.checkIn || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Check-out</label>
          <input
            type="date"
            name="checkOut"
            className="form-control"
            value={searchParams.checkOut || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Rooms</label>
          <select
            name="rooms"
            className="form-control"
            value={searchParams.rooms || '1'}
            onChange={handleChange}
          >
            {[1, 2, 3, 4, 5].map(n => (
              <option key={n} value={n}>{n} Room{n > 1 ? 's' : ''}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Guests</label>
          <select
            name="guests"
            className="form-control"
            value={searchParams.guests || '2'}
            onChange={handleChange}
          >
            {[1, 2, 3, 4, 5, 6].map(n => (
              <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>&nbsp;</label>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching...' : '🔍 Search Hotels'}
          </button>
        </div>
      </form>
    );
  }

  if (type === 'cars') {
    return (
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Pick-up Location</label>
          <input
            type="text"
            name="pickupLocation"
            className="form-control"
            placeholder="Airport or City"
            value={searchParams.pickupLocation || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Drop-off Location</label>
          <input
            type="text"
            name="dropoffLocation"
            className="form-control"
            placeholder="Same as pick-up"
            value={searchParams.dropoffLocation || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Pick-up Date</label>
          <input
            type="date"
            name="pickupDate"
            className="form-control"
            value={searchParams.pickupDate || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Drop-off Date</label>
          <input
            type="date"
            name="dropoffDate"
            className="form-control"
            value={searchParams.dropoffDate || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Car Type</label>
          <select
            name="carType"
            className="form-control"
            value={searchParams.carType || ''}
            onChange={handleChange}
          >
            <option value="">All Types</option>
            <option value="Economy">Economy</option>
            <option value="Compact">Compact</option>
            <option value="SUV">SUV</option>
            <option value="Luxury">Luxury</option>
            <option value="Van">Van</option>
            <option value="Electric">Electric</option>
          </select>
        </div>
        <div className="form-group">
          <label>&nbsp;</label>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching...' : '🔍 Search Cars'}
          </button>
        </div>
      </form>
    );
  }

  if (type === 'restaurants') {
    return (
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>City</label>
          <input
            type="text"
            name="city"
            className="form-control"
            placeholder="Enter city"
            value={searchParams.city || ''}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Cuisine</label>
          <select
            name="cuisine"
            className="form-control"
            value={searchParams.cuisine || ''}
            onChange={handleChange}
          >
            <option value="">All Cuisines</option>
            <option value="American">American</option>
            <option value="Italian">Italian</option>
            <option value="Japanese">Japanese</option>
            <option value="Mexican">Mexican</option>
            <option value="Indian">Indian</option>
            <option value="French">French</option>
            <option value="Seafood">Seafood</option>
            <option value="Steakhouse">Steakhouse</option>
          </select>
        </div>
        <div className="form-group">
          <label>Price Level</label>
          <select
            name="priceLevel"
            className="form-control"
            value={searchParams.priceLevel || ''}
            onChange={handleChange}
          >
            <option value="">Any Price</option>
            <option value="$">$ - Budget</option>
            <option value="$$">$$ - Moderate</option>
            <option value="$$$">$$$ - Upscale</option>
            <option value="$$$$">$$$$ - Fine Dining</option>
          </select>
        </div>
        <div className="form-group">
          <label>Min Rating</label>
          <select
            name="rating"
            className="form-control"
            value={searchParams.rating || ''}
            onChange={handleChange}
          >
            <option value="">Any Rating</option>
            <option value="4.5">4.5+ Excellent</option>
            <option value="4.0">4.0+ Very Good</option>
            <option value="3.5">3.5+ Good</option>
          </select>
        </div>
        <div className="form-group">
          <label>&nbsp;</label>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching...' : '🔍 Find Restaurants'}
          </button>
        </div>
      </form>
    );
  }

  return null;
};

export default SearchForm;
