const express = require('express');
const router = express.Router();
const { getTimetable, addSlot, checkLiveStatus } = require('../controllers/timetableController');

// Saara timetable dekhne ke liye
router.get('/', getTimetable);

// Naya slot add karne ke liye
router.post('/add', addSlot);

// Live availability aur Faculty tracking ke liye (Yeh miss tha)
router.get('/availability', checkLiveStatus);

module.exports = router;