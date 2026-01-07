const express = require('express');
const router = express.Router();
const {
  checkInteractions,
  getInteraction,
  getInteractionsForDrug,
  getStats,
  getSeverityLevels
} = require('../controllers/interactionController');

// Get interaction statistics
router.get('/stats', getStats);

// Get severity levels info
router.get('/severity-levels', getSeverityLevels);

// Check interactions between multiple drugs
router.post('/check', checkInteractions);

// Get all interactions for a specific drug
router.get('/drug/:drugName', getInteractionsForDrug);

// Get interaction between two specific drugs
router.get('/:drug1/:drug2', getInteraction);

module.exports = router;
