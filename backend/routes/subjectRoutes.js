const express = require('express');
const router = express.Router();
const { addSubject, getSubjects } = require('../controllers/subjectController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, addSubject);
router.get('/', auth, getSubjects);

module.exports = router;