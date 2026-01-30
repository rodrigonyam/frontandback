const express = require('express');
const router = express.Router();
const { 
  searchRestaurants, 
  getRestaurantById, 
  getRestaurantsByCity,
  getCuisineTypes,
  getTopRated
} = require('../controllers/restaurantController');

router.get('/search', searchRestaurants);
router.get('/cuisines', getCuisineTypes);
router.get('/top-rated', getTopRated);
router.get('/city/:city', getRestaurantsByCity);
router.get('/:id', getRestaurantById);

module.exports = router;
