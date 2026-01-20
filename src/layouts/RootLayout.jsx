import React from 'react';
import { Outlet, useLocation } from 'react-router';
import Header from '../pages/Shared/Header/Header';
import Navbar from '../pages/Shared/Navbar/Navbar';
import Footer from '../pages/Shared/Footer/Footer';


const RootLayout = () => {
    const location = useLocation();
    const isDashboard = location.pathname.startsWith('/dashboard');

    return (
        <div>
            {!isDashboard && <Header />}
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
};

export default RootLayout;