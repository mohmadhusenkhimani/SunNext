
import express from 'express';
import Enquiry from '../models/Enquiry.js';

const router = express.Router();

// GET All Public Pages
router.get('/pages', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Public pages fetched successfully',
        data: [
            {
                title: 'Solar Panels',
                slug: 'solar-panels'
            },
            {
                title: 'Solar Batteries',
                slug: 'solar-batteries'
            },
            {
                title: 'Smart Air-Conditioning',
                slug: 'smart-air-conditioning'
            },
            {
                title: 'Hot Water',
                slug: 'hot-water'
            },
            {
                title: 'LED Lighting',
                slug: 'led-lighting'
            },
            {
                title: 'Rebates & Eligibility',
                slug: 'rebates'
            }
        ]
    });
});

// POST Public Enquiries
router.post('/enquiries', async (req, res, next) => {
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

        // Required Field Validation
        if (
            !name ||
            !email ||
            !phone ||
            !propertyType ||
            !postcode ||
            !service
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        // Create Enquiry
        const enquiry = await Enquiry.create({
            name,
            email,
            phone,
            propertyType,
            postcode,
            service,
            message
        });

        // Success Response
        res.status(201).json({
            success: true,
            message: 'Enquiry submitted successfully',
            data: enquiry
        });

    } catch (error) {
        next(error);
    }
});

export default router;
