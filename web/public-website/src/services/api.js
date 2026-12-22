import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request Interceptor
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('sunnext_token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
API.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.error(
            'API Error:',
            error.response?.data?.message || error.message
        );

        return Promise.reject(error);
    }
);

export default API;
