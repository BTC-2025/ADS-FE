import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Loader2, TrendingUp, MousePointerClick, Eye, DollarSign } from 'lucide-react';

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get('/analytics/advertiser');
      setData(res.data);
    } catch (error) {
      console.error('Error fetching analytics', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center mt-20"><Loader2 className="animate-spin h-10 w-10 text-indigo-600" /></div>;
  if (!data) return <div className="text-center mt-20 text-slate-500 font-bold">No performance data available</div>;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="pb-2">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Analytics</h1>
        <p className="mt-2 text-sm text-slate-500 font-medium">Deep dive into your campaign performance metrics.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white rounded-2xl p-6 border border-slate-100 premium-shadow animate-slide-up" style={{ animationDelay: '0ms' }}>
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-xl bg-blue-100 shadow-lg shadow-blue-500/20"><Eye className="h-6 w-6 text-blue-600" /></div>
            <div>
              <p className="text-sm font-bold text-slate-400">Impressions</p>
              <div className="mt-1 text-3xl font-extrabold text-slate-900 tracking-tight">{data.summary.totalImpressions}</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-100 premium-shadow animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-xl bg-emerald-100 shadow-lg shadow-emerald-500/20"><MousePointerClick className="h-6 w-6 text-emerald-600" /></div>
            <div>
              <p className="text-sm font-bold text-slate-400">Total Clicks</p>
              <div className="mt-1 text-3xl font-extrabold text-slate-900 tracking-tight">{data.summary.totalClicks}</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-100 premium-shadow animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-xl bg-purple-100 shadow-lg shadow-purple-500/20"><TrendingUp className="h-6 w-6 text-purple-600" /></div>
            <div>
              <p className="text-sm font-bold text-slate-400">Average CTR</p>
              <div className="mt-1 text-3xl font-extrabold text-slate-900 tracking-tight">{data.summary.ctr}</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-100 premium-shadow animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-xl bg-rose-100 shadow-lg shadow-rose-500/20"><DollarSign className="h-6 w-6 text-rose-600" /></div>
            <div>
              <p className="text-sm font-bold text-slate-400">Total Spend</p>
              <div className="mt-1 text-3xl font-extrabold text-slate-900 tracking-tight">${data.summary.totalSpend.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 premium-shadow overflow-hidden mt-8 animate-slide-up" style={{ animationDelay: '400ms' }}>
        <div className="px-6 py-5 border-b border-slate-100 bg-slate-50">
          <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Campaign Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-white">
                <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Ad Title</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Format</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Impressions</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Clicks</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-widest">Spend</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
                {data.adStats.length === 0 && (
                <tr><td colSpan="6" className="px-6 py-8 text-center text-sm font-medium text-slate-500">No active campaigns data found.</td></tr>
                )}
                {data.adStats.map((stat) => (
                <tr key={stat._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-5 whitespace-nowrap">
                    <div className="text-sm font-bold text-slate-900">{stat.adId?.title || 'Unknown'}</div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-sm font-bold text-slate-500 capitalize">{stat.adId?.format || 'Unknown'}</td>
                    <td className="px-6 py-5 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold tracking-wider uppercase ${
                        stat.adId?.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                        {stat.adId?.status || 'Unknown'}
                    </span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-sm font-extrabold text-slate-900">{stat.impressions.toLocaleString()}</td>
                    <td className="px-6 py-5 whitespace-nowrap text-sm font-extrabold text-slate-900">{stat.clicks.toLocaleString()}</td>
                    <td className="px-6 py-5 whitespace-nowrap text-sm font-extrabold text-slate-900">${stat.spend.toFixed(2)}</td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
