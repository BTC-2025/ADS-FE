import React, { useContext } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { AuthContext } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

const DashboardLayout = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50"><Loader2 className="animate-spin h-8 w-8 text-indigo-500" /></div>;
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50/80 font-sans text-slate-800">
      <div className="fixed w-full z-50">
        <Navbar />
      </div>
      <div className="flex flex-1 pt-16 h-full overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 md:p-10 relative">
          <div className="absolute top-0 left-0 w-full h-64 bg-indigo-600/5 -z-10 rounded-b-3xl"></div>
          <div className="max-w-7xl mx-auto animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
