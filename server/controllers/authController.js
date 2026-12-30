
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

// Admin Login
export const loginAdmin = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required.'
            });
        }

        const admin = await Admin.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        const isPasswordValid = await admin.comparePassword(password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is not configured.');
        }

        const token = jwt.sign(
            {
                sub: admin._id.toString(),
                role: admin.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        return res.status(200).json({
            success: true,
            message: 'Admin login successful.',
            token,
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });

    } catch (error) {
        next(error);
    }
};

// Get Current Admin
export const getCurrentAdmin = async (req, res, next) => {
    try {
        const admin = await Admin.findById(req.admin.id);

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: 'Admin account not found.'
            });
        }

        return res.status(200).json({
            success: true,
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });

    } catch (error) {
        next(error);
    }
};
