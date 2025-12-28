const express = require('express');
const router = express.Router();
const usersController = require('../controllers/userController');

router.get('/users', usersController.getUsers);
router.post('/users', usersController.postAddUser);

module.exports = router;
