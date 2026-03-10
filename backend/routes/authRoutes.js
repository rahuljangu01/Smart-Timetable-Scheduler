const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const User = require('../models/User'); // User model import karein

router.post('/register', register);
router.post('/login', login);

// Yeh naya endpoint hai jo 404 error de raha tha
router.get('/users', async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});

module.exports = router;