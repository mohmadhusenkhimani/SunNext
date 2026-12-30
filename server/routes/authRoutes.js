
import express from 'express';

import {
    loginAdmin,
    getCurrentAdmin
} from '../controllers/authController.js';

import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// Public Admin Login
router.post('/login', loginAdmin);

// Protected Current Admin Profile
router.get('/me', protect, getCurrentAdmin);

export default router;
