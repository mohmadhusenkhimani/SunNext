import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },
        phone: {
            type: String,
            required: true,
            trim: true
        },
        propertyType: {
            type: String,
            enum: ['Homeowner', 'Renter', 'Business'],
            required: true
        },
        postcode: {
            type: String,
            required: true,
            match: /^[0-9]{4}$/
        },
        service: {
            type: String,
            required: true
        },
        message: {
            type: String,
            default: ''
        },
        status: {
            type: String,
            enum: ['Pending', 'Contacted', 'Completed'],
            default: 'Pending'
        }
    },
    { timestamps: true }
);

const Enquiry = mongoose.model('Enquiry', enquirySchema);

export default Enquiry;