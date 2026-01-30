const express = require('express');
const router = express.Router();
const { 
  searchFlights, 
  getFlightById, 
  getPopularDestinations 
} = require('../controllers/flightController');

router.get('/search', searchFlights);
router.get('/popular', getPopularDestinations);
router.get('/:id', getFlightById);

module.exports = router;
