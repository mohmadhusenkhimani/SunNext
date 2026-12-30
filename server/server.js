
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import connectDB from './config/db.js';
import healthRoutes from './routes/healthRoutes.js';
import publicRoutes from './routes/publicRoutes.js';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

import protect from './middleware/authMiddleware.js';
import errorHandler from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174'
    ]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Public API Routes
app.use('/api', healthRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/auth', authRoutes);

// Protected Admin API Routes
app.use('/api/admin', protect, adminRoutes);

// 404 Handler
app.use((req, res, next) => {
    const error = new Error(`Route Not Found: ${req.originalUrl}`);
    res.status(404);
    next(error);
});

// Global Error Handler
app.use(errorHandler);

// Start Server
const startServer = async () => {
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is missing from .env');
        }

        await connectDB();

        app.listen(PORT, () => {
            console.log(`SunNext Server running on port ${PORT}`);
            console.log(`Health API: http://localhost:${PORT}/api/health`);
            console.log(`Public Pages API: http://localhost:${PORT}/api/public/pages`);
            console.log(`Admin Login API: http://localhost:${PORT}/api/auth/login`);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
