
import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';

function AdminLayout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('sunnext_token');
        localStorage.removeItem('sunnext_admin');

        navigate('/login', { replace: true });
    };

    const adminData = localStorage.getItem('sunnext_admin');

    let admin = null;

    try {
        admin = adminData ? JSON.parse(adminData) : null;
    } catch {
        admin = null;
    }

    return (
        <>
            <div className="container-fluid bg-dark text-white py-3">
                <div className="container d-flex justify-content-between align-items-center">
                    <div>
                        <h5 className="mb-0">SunNext Admin Panel</h5>
                        <small className="text-secondary">
                            {admin?.name || 'Administrator'}
                        </small>
                    </div>

                    <button
                        type="button"
                        className="btn btn-outline-light btn-sm"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </div>

            <Outlet />
        </>
    );
}

export default AdminLayout;
