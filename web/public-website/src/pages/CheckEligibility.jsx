
import React, { useState } from 'react';
import API from '../services/api';

function CheckEligibility() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: '',
    postcode: '',
    service: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: '',
    message: ''
  });

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Submit Enquiry
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({
      type: '',
      message: ''
    });

    try {
      const response = await API.post('/public/enquiries', {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        propertyType: formData.propertyType,
        postcode: formData.postcode.trim(),
        service: formData.service,
        message: formData.message.trim()
      });

      setStatus({
        type: 'success',
        message: response.data.message ||
          'Enquiry submitted successfully!'
      });

      // Reset Form
      setFormData({
        name: '',
        email: '',
        phone: '',
        propertyType: '',
        postcode: '',
        service: '',
        message: ''
      });

    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error.response?.data?.message ||
          'Unable to submit your enquiry. Please try again.'
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-light py-5">
        <div className="container text-center py-4">
          <span className="badge bg-success mb-3">
            SUNNEXT ELIGIBILITY CHECK
          </span>

          <h1 className="display-5 fw-bold">
            Check Your{' '}
            <span className="text-success">Eligibility</span>
          </h1>

          <p className="lead text-secondary mt-3 mx-auto"
            style={{ maxWidth: '700px' }}>
            Tell us about your property and energy requirements.
            Our team will help you understand available energy
            solutions and the next steps.
          </p>
        </div>
      </section>

      {/* Eligibility Form */}
      <section className="container py-5">
        <div
          className="card border-0 shadow-sm p-4 p-md-5 mx-auto"
          style={{ maxWidth: '750px' }}
        >
          <div className="mb-4">
            <h3 className="fw-bold">
              Eligibility Enquiry Form
            </h3>

            <p className="text-secondary">
              Please provide your details below.
            </p>
          </div>

          {/* Success / Error Message */}
          {status.message && (
            <div
              className={`alert ${
                status.type === 'success'
                  ? 'alert-success'
                  : 'alert-danger'
              }`}
              role="alert"
            >
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Full Name *
              </label>

              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                maxLength={100}
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Email Address *
              </label>

              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
                maxLength={254}
              />
            </div>

            {/* Phone */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Phone Number *
              </label>

              <input
                type="tel"
                name="phone"
                className="form-control"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
                maxLength={20}
              />
            </div>

            {/* Property Type */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Property Type *
              </label>

              <select
                name="propertyType"
                className="form-select"
                value={formData.propertyType}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select property type
                </option>

                <option value="Homeowner">
                  Homeowner
                </option>

                <option value="Renter">
                  Renter
                </option>

                <option value="Business">
                  Business
                </option>
              </select>
            </div>

            {/* Postcode */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Victorian Postcode *
              </label>

              <input
                type="text"
                name="postcode"
                className="form-control"
                placeholder="Enter your 4-digit postcode"
                value={formData.postcode}
                onChange={handleChange}
                pattern="[0-9]{4}"
                title="Please enter a 4-digit postcode"
                maxLength={4}
                required
              />
            </div>

            {/* Interested Service */}
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Interested Service *
              </label>

              <select
                name="service"
                className="form-select"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select a service
                </option>

                <option value="Solar Panels">
                  Solar Panels
                </option>

                <option value="Solar Batteries">
                  Solar Batteries
                </option>

                <option value="Smart Air-Conditioning">
                  Smart Air-Conditioning
                </option>

                <option value="Hot Water">
                  Hot Water
                </option>

                <option value="LED Lighting">
                  LED Lighting
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </div>

            {/* Additional Message */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Additional Message
              </label>

              <textarea
                name="message"
                className="form-control"
                rows="4"
                placeholder="Tell us about your requirements..."
                value={formData.message}
                onChange={handleChange}
                maxLength={1000}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-success btn-lg w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  />
                  Submitting...
                </>
              ) : (
                'Submit Enquiry'
              )}
            </button>

            <p className="text-secondary small text-center mt-3 mb-0">
              Submitting this form does not guarantee government
              rebate approval. Final eligibility depends on the
              relevant program requirements.
            </p>

          </form>
        </div>
      </section>
    </>
  );
}

export default CheckEligibility;
