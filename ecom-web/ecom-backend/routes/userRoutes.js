const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controller/userController');

// Route for registration
router.post('/register', registerUser); //endpoint for api 

// Route for login
router.post('/login', loginUser);

module.exports = router;
