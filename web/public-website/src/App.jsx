
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Header from '../../shared-ui/src/components/Header';
import Footer from '../../shared-ui/src/components/Footer';

import Services from './pages/Services';
import SolarPanels from './pages/SolarPanels';
import SolarBatteries from './pages/SolarBatteries';
import SmartAirConditioning from './pages/SmartAirConditioning';
import HotWater from './pages/HotWater';
import LEDLighting from './pages/LEDLighting';
import Rebates from './pages/Rebates';
import CheckEligibility from './pages/CheckEligibility';
import Login from './pages/Login';

import LoginGuard from './routes/LoginGuard';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';

function App() {
    const location = useLocation();

    const isAdminPage =
        location.pathname === '/admin' ||
        location.pathname.startsWith('/admin/');

    const isLoginPage = location.pathname === '/login';

    const isAdminArea = isAdminPage || isLoginPage;

    return (
        <>
            {!isAdminArea && <Header />}

            <Routes>
                {/* Public Website */}
                <Route path="/" element={<Services />} />
                <Route path="/services" element={<Services />} />
                <Route path="/solar-panels" element={<SolarPanels />} />
                <Route path="/solar-batteries" element={<SolarBatteries />} />
                <Route path="/smart-air-conditioning" element={<SmartAirConditioning />} />
                <Route path="/hot-water" element={<HotWater />} />
                <Route path="/led-lighting" element={<LEDLighting />} />
                <Route path="/rebates" element={<Rebates />} />
                <Route path="/check-eligibility" element={<CheckEligibility />} />

                {/* Admin Login */}
                <Route path="/login" element={<Login />} />

                {/* Protected Admin Dashboard */}
                <Route element={<LoginGuard />}>
                    <Route element={<AdminLayout />}>
                        <Route path="/admin" element={<AdminDashboard />} />
                    </Route>
                </Route>

                {/* 404 */}
                <Route
                    path="*"
                    element={
                        <div className="container text-center py-5">
                            <h1>404</h1>
                            <h4>Page Not Found</h4>
                        </div>
                    }
                />
            </Routes>

            {!isAdminArea && <Footer />}
        </>
    );
}

export default App;
