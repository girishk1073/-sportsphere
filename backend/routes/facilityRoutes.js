const express = require('express');
const router = express.Router();
const { getFacilities, createFacility } = require('../controllers/facilityController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', getFacilities);
router.post('/', protect, adminOnly, createFacility);

module.exports = router;