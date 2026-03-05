const express = require('express');
const router = express.Router();
const { getTasksByFacility, createTask } = require('../controllers/taskController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/facility/:facilityId', getTasksByFacility);
router.post('/', protect, adminOnly, createTask);

module.exports = router;