import React from 'react';
import { Outlet } from 'react-router';
import Sidebar from '../components/sidebar'; 

const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#F8FAFC]">
      <Sidebar />
      <main className="flex-1 w-full overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;