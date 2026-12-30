
import express from 'express';
import Enquiry from '../models/Enquiry.js';

const router = express.Router();

// GET All Enquiries
router.get('/enquiries', async (req, res, next) => {
    try {
        const enquiries = await Enquiry.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: enquiries.length,
            data: enquiries
        });

    } catch (error) {
        next(error);
    }
});

// GET Single Enquiry
router.get('/enquiries/:id', async (req, res, next) => {
    try {
        const enquiry = await Enquiry.findById(req.params.id);

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: 'Enquiry not found'
            });
        }

        res.status(200).json({
            success: true,
            data: enquiry
        });

    } catch (error) {
        next(error);
    }
});

// PUT Update Enquiry Details
router.put('/enquiries/:id', async (req, res, next) => {
    try {
        const {
            name,
            email,
            phone,
            propertyType,
            postcode,
            service,
            message
        } = req.body;

        // Validate required fields
        if (
            !name?.trim() ||
            !email?.trim() ||
            !phone?.trim() ||
            !propertyType ||
            !postcode ||
            !service
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required enquiry details'
            });
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address'
            });
        }

        // Validate property type
        const allowedPropertyTypes = [
            'Homeowner',
            'Renter',
            'Business'
        ];

        if (!allowedPropertyTypes.includes(propertyType)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid property type'
            });
        }

        // Validate postcode
        if (!/^[0-9]{4}$/.test(String(postcode))) {
            return res.status(400).json({
                success: false,
                message: 'Postcode must contain exactly 4 digits'
            });
        }

        const enquiry = await Enquiry.findByIdAndUpdate(
            req.params.id,
            {
                name: name.trim(),
                email: email.trim().toLowerCase(),
                phone: phone.trim(),
                propertyType,
                postcode: String(postcode),
                service,
                message: message?.trim() || ''
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: 'Enquiry not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Enquiry updated successfully',
            data: enquiry
        });

    } catch (error) {
        next(error);
    }
});

// PATCH Update Enquiry Status
router.patch('/enquiries/:id/status', async (req, res, next) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            'Pending',
            'Contacted',
            'Completed'
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid enquiry status'
            });
        }

        const enquiry = await Enquiry.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: 'Enquiry not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Enquiry status updated successfully',
            data: enquiry
        });

    } catch (error) {
        next(error);
    }
});

// DELETE Enquiry
router.delete('/enquiries/:id', async (req, res, next) => {
    try {
        const enquiry = await Enquiry.findByIdAndDelete(
            req.params.id
        );

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: 'Enquiry not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Enquiry deleted successfully',
            data: enquiry
        });

    } catch (error) {
        next(error);
    }
});

export default router;
