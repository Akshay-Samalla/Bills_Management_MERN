import express from 'express';
import * as userController from '../controllers/userController.js';

const router = express.Router();

router.post('/register', userController.registerUser);
router.post('/login', userController.loginUser);
router.get('/profile/:id', userController.getUserProfile);
router.get('/', userController.getAllUsers);
router.put('/:id', userController.updateUserProfile);

export default router;
