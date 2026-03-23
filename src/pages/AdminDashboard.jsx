import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Users, LayoutTemplate, Loader2, CheckCircle, ShieldAlert } from 'lucide-react';

const AdminDashboard = () => {
  const [overview, setOverview] = useState({});
  const [ads, setAds] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const location = useLocation();
  const navigate = useNavigate();

  const activeTab = location.pathname.includes('/users') ? 'users' : 
                    location.pathname.includes('/ads') ? 'ads' : 'overview';

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [overviewRes, adsRes, usersRes] = await Promise.all([
        api.get('/admin/overview'),
        api.get('/admin/ads'),
        api.get('/admin/users')
      ]);
      setOverview(overviewRes.data);
      setAds(adsRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      console.error('Error fetching admin data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (adId, status) => {
    try {
      await api.put(`/admin/ads/${adId}/status`, { status });
      setAds(ads.map(ad => ad._id === adId ? { ...ad, status } : ad));
      const { data } = await api.get('/admin/overview');
      setOverview(data);
    } catch (error) {
      console.error('Error updating status', error);
    }
  };

  if (loading) return <div className="flex justify-center mt-20"><Loader2 className="animate-spin h-10 w-10 text-indigo-600" /></div>;

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Admin Console</h1>
        <p className="mt-2 text-sm text-slate-500 font-medium">Manage platform health, users, and ad verification.</p>
      </div>

      <div className="flex space-x-2 mb-6 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/60 inline-flex shadow-sm">
        <button onClick={() => navigate('/admin')} className={`px-5 py-2.5 font-bold text-sm rounded-xl transition-all ${activeTab === 'overview' ? 'bg-white text-indigo-600 shadow-sm premium-shadow' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}>System Overview</button>
        <button onClick={() => navigate('/admin/ads')} className={`px-5 py-2.5 font-bold text-sm rounded-xl transition-all ${activeTab === 'ads' ? 'bg-white text-indigo-600 shadow-sm premium-shadow' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}>Content Moderation</button>
        <button onClick={() => navigate('/admin/users')} className={`px-5 py-2.5 font-bold text-sm rounded-xl transition-all ${activeTab === 'users' ? 'bg-white text-indigo-600 shadow-sm premium-shadow' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'}`}>User Directory</button>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white rounded-2xl p-6 border border-slate-100 premium-shadow animate-slide-up" style={{ animationDelay: '0ms' }}>
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-indigo-100 shadow-lg shadow-indigo-500/20"><Users className="h-6 w-6 text-indigo-600" /></div>
                <div>
                  <p className="text-sm font-bold text-slate-400">Total Users</p>
                  <div className="mt-1 text-3xl font-extrabold text-slate-900 tracking-tight">{overview.totalUsers}</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-slate-100 premium-shadow animate-slide-up" style={{ animationDelay: '100ms' }}>
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-blue-100 shadow-lg shadow-blue-500/20"><LayoutTemplate className="h-6 w-6 text-blue-600" /></div>
                <div>
                  <p className="text-sm font-bold text-slate-400">Total Ads</p>
                  <div className="mt-1 text-3xl font-extrabold text-slate-900 tracking-tight">{overview.totalAds}</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-slate-100 premium-shadow animate-slide-up" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-emerald-100 shadow-lg shadow-emerald-500/20"><CheckCircle className="h-6 w-6 text-emerald-600" /></div>
                <div>
                  <p className="text-sm font-bold text-slate-400">Active Ads</p>
                  <div className="mt-1 text-3xl font-extrabold text-slate-900 tracking-tight">{overview.activeAds}</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-slate-100 premium-shadow animate-slide-up" style={{ animationDelay: '300ms' }}>
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-amber-100 shadow-lg shadow-amber-500/20"><ShieldAlert className="h-6 w-6 text-amber-600" /></div>
                <div>
                  <p className="text-sm font-bold text-slate-400">Pending Review</p>
                  <div className="mt-1 text-3xl font-extrabold text-slate-900 tracking-tight">{overview.pendingAds}</div>
                </div>
              </div>
            </div>
        </div>
      )}

      {activeTab === 'ads' && (
        <div className="bg-white rounded-3xl border border-slate-100 premium-shadow overflow-hidden animate-slide-up">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
                <thead className="bg-slate-50/80">
                <tr>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Ad Details</th>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Financials</th>
                    <th className="px-8 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-widest">Moderation</th>
                </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                {ads.map((ad) => (
                    <tr key={ad._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-8 py-6 whitespace-nowrap">
                        <div className="flex items-center">
                        {ad.mediaUrl ? (
                            <img className="h-14 w-14 rounded-xl object-cover mr-5 shadow-sm border border-slate-100" src={ad.mediaUrl} alt="" />
                        ) : (
                            <div className="h-14 w-14 rounded-xl bg-slate-100 mr-5 border border-slate-200"></div>
                        )}
                        <div>
                            <div className="text-sm font-extrabold text-slate-900 tracking-tight">{ad.title}</div>
                            <div className="text-sm font-medium text-slate-500">{ad.userId?.email}</div>
                        </div>
                        </div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap">
                        <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase ${
                        ad.status === 'Active' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200/50' :
                        ad.status === 'Pending Approval' ? 'bg-amber-100 text-amber-700 border border-amber-200/50' :
                        ad.status === 'Rejected' ? 'bg-rose-100 text-rose-700 border border-rose-200/50' : 'bg-slate-100 text-slate-700 border border-slate-200/50'
                        }`}>
                        {ad.status}
                        </span>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap text-sm font-extrabold text-slate-700">
                        ${ad.remainingBudget.toFixed(2)} <span className="text-slate-400 font-medium">/ ${ad.budget.toFixed(2)}</span>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap text-right text-sm font-bold space-x-3">
                        {ad.status !== 'Active' && ad.remainingBudget > 0 && (
                        <button onClick={() => handleStatusChange(ad._id, 'Active')} className="text-emerald-700 hover:text-white hover:bg-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 transition-colors shadow-sm active:scale-95">Approve</button>
                        )}
                        {ad.status !== 'Rejected' && (
                        <button onClick={() => handleStatusChange(ad._id, 'Rejected')} className="text-rose-700 hover:text-white hover:bg-rose-600 bg-rose-50 px-4 py-2 rounded-xl border border-rose-200 transition-colors shadow-sm active:scale-95">Reject</button>
                        )}
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white rounded-3xl border border-slate-100 premium-shadow overflow-hidden animate-slide-up">
           <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
                <thead className="bg-slate-50/80">
                <tr>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Identity</th>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Clearance Level</th>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Ledger Dashboard</th>
                    <th className="px-8 py-5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Onboard Date</th>
                </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                {users.map((u) => (
                    <tr key={u._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-8 py-6 whitespace-nowrap">
                        <div className="text-sm font-extrabold text-slate-900 tracking-tight">{u.name}</div>
                        <div className="text-sm font-medium text-slate-500">{u.email}</div>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap">
                        <span className={`px-3 py-1.5 inline-flex text-xs font-bold rounded-lg uppercase tracking-wider ${u.role === 'Admin' ? 'bg-indigo-100 text-indigo-700 border border-indigo-200/50' : 'bg-slate-100 text-slate-700 border border-slate-200/50'}`}>
                        {u.role}
                        </span>
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap text-sm font-extrabold text-slate-900">
                        ${u.balance.toFixed(2)}
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap text-sm font-bold text-slate-500">
                        {new Date(u.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
           </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
