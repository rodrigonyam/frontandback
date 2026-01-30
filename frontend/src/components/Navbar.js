import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-logo">
          ✈️ TravelEase
        </Link>

        <ul className="navbar-nav">
          <li><Link to="/flights">Flights</Link></li>
          <li><Link to="/hotels">Hotels</Link></li>
          <li><Link to="/cars">Car Rental</Link></li>
          <li><Link to="/restaurants">Restaurants</Link></li>
        </ul>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <>
              <Link to="/my-bookings" className="btn btn-secondary">
                My Bookings
              </Link>
              <span style={{ color: '#64748b' }}>
                Hi, {user?.firstName || 'Guest'}
              </span>
              <button onClick={handleLogout} className="btn btn-primary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
