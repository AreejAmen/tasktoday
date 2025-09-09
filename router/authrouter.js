const express = require('express'); 
const { login } = require('../controllers/loginController');
const { register } = require('../controllers/registerController');
const { logout } = require('../controllers/logoutController');
const { checkAuth } = require('../middleware/checkAuth');

const router = express.Router();

router.post('/login', login);
router.post('/register', register);

router.get('/profile', checkAuth, (req, res) => {
    res.json({ message: "Welcome to profile", user: req.user });
});

router.post('/logout', checkAuth, logout);

module.exports = router;