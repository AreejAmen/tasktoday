// router/adminRouter.js
const express = require('express');
const { deleteUser } = require('../controllers/adminController');
const { checkAuth, isAdmin } = require('../middleware/checkAuth');

const router = express.Router();


router.delete('/user/:id', checkAuth, isAdmin, deleteUser);

module.exports = router;