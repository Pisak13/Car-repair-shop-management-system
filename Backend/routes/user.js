const express = require('express');
const router = express.Router();
const usersController = require('../controllers/userController');

router.get('/users', usersController.getUsers);
router.post('/users', usersController.postAddUser);
router.get('/users/mechanics', usersController.getMechanics);
router.delete('/users/:id', usersController.deleteUser);
router.put('/users/:id', usersController.putUpdateUser);



module.exports = router;
