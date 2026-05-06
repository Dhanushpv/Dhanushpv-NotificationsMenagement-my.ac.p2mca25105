const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/createUser', userController.CreateUser);
router.get('/getAllUsers', userController.getAllUsers);

module.exports = router;
