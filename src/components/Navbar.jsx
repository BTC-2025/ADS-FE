import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-panel sticky top-0 z-50 transition-all border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex-shrink-0 flex items-center font-extrabold tracking-tight text-xl text-indigo-600 gap-2 hover:opacity-80 transition-opacity">
              <div className="p-1.5 bg-indigo-600 rounded-lg shadow-md shadow-indigo-600/20">
                <LayoutDashboard className="h-5 w-5 text-white" />
              </div>
              <span className="text-slate-900">AdsPlatform</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <div className="flex items-center text-slate-700 bg-slate-100/80 px-4 py-1.5 rounded-full border border-slate-200/50 shadow-sm backdrop-blur-sm">
                  <User className="h-4 w-4 mr-2 text-indigo-500" />
                  <span className="text-sm font-bold tracking-tight">{user.name} <span className="text-slate-400 font-medium ml-1">({user.role})</span></span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center text-slate-500 hover:text-red-500 hover:bg-red-50 px-3 py-2 rounded-xl text-sm font-bold transition-all"
                >
                  <LogOut className="h-4 w-4 mr-1.5" />
                  Logout
                </button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
