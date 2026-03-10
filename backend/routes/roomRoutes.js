const express = require('express');
const router = express.Router();
const { addRoom, getRooms } = require('../controllers/roomController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, addRoom);
router.get('/', auth, getRooms);

module.exports = router;