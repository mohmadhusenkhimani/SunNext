
import 'dotenv/config';

import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Admin from '../models/Admin.js';

const createAdmin = async () => {
    try {
        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error(
                'ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD must be configured in .env'
            );
        }

        if (ADMIN_PASSWORD.length < 8) {
            throw new Error('Admin password must be at least 8 characters.');
        }

        await connectDB();

        const existingAdmin = await Admin.findOne({
            email: ADMIN_EMAIL.trim().toLowerCase()
        });

        if (existingAdmin) {
            console.log('An admin account with this email already exists.');
            return;
        }

        const admin = await Admin.create({
            name: ADMIN_NAME.trim(),
            email: ADMIN_EMAIL.trim().toLowerCase(),
            password: ADMIN_PASSWORD
        });

        console.log('Admin account created successfully.');
        console.log(`Admin email: ${admin.email}`);

    } catch (error) {
        console.error('Admin creation failed:', error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
