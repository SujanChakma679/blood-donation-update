import { Outlet } from 'react-router';
import DashboardAside from '../pages/Shared/Aside/DashboardAside';
import Header from '../pages/Shared/Header/Header';
import Navbar from '../pages/Shared/Navbar/Navbar';


const DashboardLayout = () => {
    return (
         <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
            <Header />
            <Navbar />
            <div className="flex">
      
      {/* Aside */}
      <DashboardAside />

      {/* Main content */}
      <main className="flex-1 p-6 min-h-screen">
        <Outlet />
      </main>
    </div>
         </div>
    );
};

export default DashboardLayout;