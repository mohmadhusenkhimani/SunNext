import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

router.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'SunNext API is running successfully!',
        server: 'Online',
        database:
            mongoose.connection.readyState === 1
                ? 'Connected'
                : 'Disconnected',
        timestamp: new Date().toISOString()
    });
});

export default router;