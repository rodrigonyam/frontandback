const express = require('express');
const router = express.Router();
const { 
  searchHotels, 
  getHotelById, 
  getFeaturedHotels 
} = require('../controllers/hotelController');

router.get('/search', searchHotels);
router.get('/featured', getFeaturedHotels);
router.get('/:id', getHotelById);

module.exports = router;
