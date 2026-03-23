import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, PlusCircle, List, PieChart, Users, CheckSquare } from 'lucide-react';

const Sidebar = () => {
  const { user } = useContext(AuthContext);

  const advertiserLinks = [
    { name: 'Overview', to: '/advertiser', icon: LayoutDashboard },
    { name: 'Campaigns', to: '/advertiser/ads', icon: List },
    { name: 'Analytics', to: '/advertiser/analytics', icon: PieChart },
    { name: 'Create Ad', to: '/advertiser/create', icon: PlusCircle },
  ];

  const adminLinks = [
    { name: 'Overview', to: '/admin', icon: LayoutDashboard },
    { name: 'Manage Users', to: '/admin/users', icon: Users },
    { name: 'Review Ads', to: '/admin/ads', icon: CheckSquare },
  ];

  const links = user?.role === 'Admin' ? adminLinks : advertiserLinks;

  return (
    <div className="w-64 bg-slate-50/50 backdrop-blur-xl border-r border-slate-200/60 hidden md:flex flex-col h-full z-40">
      <div className="flex-1 px-4 py-8 space-y-2 overflow-y-auto mt-16">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 px-4">
          Menu
        </div>
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.to}
            end={link.to === '/advertiser' || link.to === '/admin'}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-bold rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-white text-indigo-600 shadow-sm border border-slate-100 premium-shadow scale-[1.02]'
                  : 'text-slate-500 hover:bg-slate-100/80 hover:text-slate-900 border border-transparent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <link.icon className={`h-5 w-5 mr-3 transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                {link.name}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
