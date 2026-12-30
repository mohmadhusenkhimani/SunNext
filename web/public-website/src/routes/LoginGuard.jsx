
import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import API from '../services/api';

function LoginGuard() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const verifyAdmin = async () => {
            const token = localStorage.getItem('sunnext_token');

            if (!token) {
                if (isMounted) {
                    setIsChecking(false);
                }
                return;
            }

            try {
                const response = await API.get('/auth/me');

                if (isMounted && response.data.success) {
                    localStorage.setItem(
                        'sunnext_admin',
                        JSON.stringify(response.data.admin)
                    );

                    setIsAuthenticated(true);
                }
            } catch (error) {
                localStorage.removeItem('sunnext_token');
                localStorage.removeItem('sunnext_admin');

                if (isMounted) {
                    setIsAuthenticated(false);
                }
            } finally {
                if (isMounted) {
                    setIsChecking(false);
                }
            }
        };

        verifyAdmin();

        return () => {
            isMounted = false;
        };
    }, []);

    if (isChecking) {
        return (
            <div className="container text-center py-5">
                <div
                    className="spinner-border text-success"
                    role="status"
                />
                <p className="mt-3 text-muted">
                    Verifying admin authentication...
                </p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default LoginGuard;
