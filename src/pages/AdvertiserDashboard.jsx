import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Eye, MousePointerClick, TrendingUp, Target, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const AdvertiserDashboard = () => {
  const { user } = useContext(AuthContext);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const { data } = await api.get('/analytics/advertiser');
      setAnalytics(data.summary);
    } catch (error) {
      console.error('Error fetching analytics', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = analytics ? [
    { label: 'Total Impressions', value: analytics.totalImpressions.toLocaleString(), icon: Eye, color: 'text-indigo-600', bg: 'bg-indigo-100', glow: 'shadow-indigo-500/20' },
    { label: 'Total Clicks', value: analytics.totalClicks.toLocaleString(), icon: MousePointerClick, color: 'text-emerald-600', bg: 'bg-emerald-100', glow: 'shadow-emerald-500/20' },
    { label: 'Average CTR', value: analytics.ctr, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-100', glow: 'shadow-blue-500/20' },
    { label: 'Estimated Reach', value: analytics.estimatedReach.toLocaleString(), icon: Target, color: 'text-purple-600', bg: 'bg-purple-100', glow: 'shadow-purple-500/20' },
  ] : [];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Overview</h1>
          <p className="mt-2 text-sm text-slate-500 font-medium">Here's what's happening with your ad campaigns today.</p>
        </div>
        <Link to="/advertiser/create" className="hidden sm:flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all active:scale-95 gap-2">
          New Campaign <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center p-12"><Loader2 className="h-8 w-8 text-indigo-600 animate-spin" /></div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="bg-white rounded-2xl p-6 border border-slate-100 premium-shadow hover:-translate-y-1 transition-transform duration-300 animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="flex items-center gap-4">
                <div className={`p-3.5 rounded-xl ${stat.bg} shadow-lg ${stat.glow}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400">{stat.label}</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <p className="text-2xl font-extrabold text-slate-900 tracking-tight">{stat.value}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white rounded-2xl p-8 border border-slate-100 premium-shadow flex items-center justify-between animate-slide-up" style={{ animationDelay: '400ms' }}>
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Ready to grow?</h2>
          <p className="text-slate-500 font-medium mt-1">Launch your first highly-targeted ad campaign in just a few clicks.</p>
        </div>
        <Link to="/advertiser/create" className="px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all active:scale-95">
          Get Started
        </Link>
      </div>
    </div>
  );
};

export default AdvertiserDashboard;
