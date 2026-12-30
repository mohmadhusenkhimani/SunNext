
import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Attach JWT token to requests
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('sunnext_token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Handle API responses and expired tokens
API.interceptors.response.use(
    (response) => response,

    (error) => {
        const isLoginRequest = error.config?.url?.includes('/auth/login');

        if (error.response?.status === 401 && !isLoginRequest) {
            localStorage.removeItem('sunnext_token');
            localStorage.removeItem('sunnext_admin');

            if (window.location.pathname !== '/login') {
                window.location.replace('/login');
            }
        }

        console.error(
            'API Error:',
            error.response?.data?.message || error.message
        );

        return Promise.reject(error);
    }
);

export default API;
