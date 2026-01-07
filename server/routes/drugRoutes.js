const express = require('express');
const router = express.Router();
const {
  getAllDrugs,
  searchDrugs,
  getDrug,
  getCategories,
  getDrugsByCategory
} = require('../controllers/drugController');

// Get drug categories
router.get('/categories', getCategories);

// Search drugs
router.get('/search', searchDrugs);

// Get drugs by category
router.get('/category/:category', getDrugsByCategory);

// Get all drugs
router.get('/', getAllDrugs);

// Get single drug
router.get('/:id', getDrug);

module.exports = router;
