const express = require('express');
const router = express.Router();
const { 
  searchCars, 
  getCarById, 
  getLocations, 
  getCarTypes 
} = require('../controllers/carController');

router.get('/search', searchCars);
router.get('/locations', getLocations);
router.get('/types', getCarTypes);
router.get('/:id', getCarById);

module.exports = router;
