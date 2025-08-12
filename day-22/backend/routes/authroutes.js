const express = require('express');
const router = express.Router();
const { register, login, getAllUsers, getProfile } = require('../controllers/authController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/admin/users', authenticate, authorize(['admin']), getAllUsers);
router.get('/profile', authenticate, getProfile);

module.exports = router;
