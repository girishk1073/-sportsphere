const express = require('express');
const router = express.Router();
const { submitScore, getLeaderboard, getPersonalBests } = require('../controllers/performanceController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, submitScore);
router.get('/leaderboard/:taskId', getLeaderboard);
router.get('/mypersonal', protect, getPersonalBests);

module.exports = router;