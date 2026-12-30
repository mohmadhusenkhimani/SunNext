
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError('');

        try {
            const response = await API.post('/auth/login', formData);

            const { token, admin } = response.data;

            localStorage.setItem('sunnext_token', token);
            localStorage.setItem('sunnext_admin', JSON.stringify(admin));

            navigate('/admin', { replace: true });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Login failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center align-items-center"
                style={{ minHeight: '70vh' }}>

                <div className="col-md-6 col-lg-5">
                    <div className="card border-0 shadow-lg rounded-4">
                        <div className="card-body p-4 p-md-5">

                            <div className="text-center mb-4">
                                <h2 className="fw-bold text-success">
                                    SunNext
                                </h2>

                                <h4 className="fw-bold mt-3">
                                    Admin Login
                                </h4>

                                <p className="text-muted">
                                    Sign in to manage your dashboard.
                                </p>
                            </div>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control form-control-lg"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="username"
                                        required
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-semibold">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control form-control-lg"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="current-password"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-success btn-lg w-100"
                                    disabled={loading}
                                >
                                    {loading ? 'Signing In...' : 'Sign In'}
                                </button>

                            </form>

                            <div className="text-center mt-4">
                                <Link to="/" className="text-decoration-none">
                                    Back to Website
                                </Link>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Login;
