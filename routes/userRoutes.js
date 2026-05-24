const express = require('express');

const router = express.Router();

const userController = require('../controllers/userController');

const authMiddleware = require('../middleware/authMiddleware');

// REGISTER
router.post('/register', userController.register);

// LOGIN
router.post('/login', userController.login);

// GET USERS
router.get('/users', authMiddleware, userController.getUsers);

// UPDATE USER
router.put('/users/:id', authMiddleware, userController.updateUser);

// DELETE USER
router.delete('/users/:id', authMiddleware, userController.deleteUser);

module.exports = router;