import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Trash2, Loader2, Image as ImageIcon, ExternalLink, ArrowRight } from 'lucide-react';

const AdsList = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAds();
  }, []);

  const fetchAds = async () => {
    try {
      const { data } = await api.get('/ads/user');
      setAds(data);
    } catch (error) {
      console.error('Error fetching ads', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteAd = async (id) => {
    if (window.confirm('Are you sure you want to permanently delete this ad?')) {
      try {
        await api.delete(`/ads/${id}`);
        setAds(ads.filter(ad => ad._id !== id));
      } catch (error) {
        console.error('Error deleting', error);
      }
    }
  };

  if (loading) return <div className="flex justify-center mt-20"><Loader2 className="animate-spin h-10 w-10 text-indigo-600" /></div>;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Campaigns</h1>
            <p className="text-sm font-medium text-slate-500 mt-2">Manage and monitor your active advertisements.</p>
        </div>
        <Link to="/advertiser/create" className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center gap-2 active:scale-95">
          New Campaign <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {ads.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-16 text-center premium-shadow">
          <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100">
            <ImageIcon className="h-10 w-10 text-slate-300" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">No campaigns found</h3>
          <p className="mt-2 text-slate-500 font-medium max-w-sm mx-auto">Get started by creating your first ad campaign to reach your target audience.</p>
          <div className="mt-8">
            <Link to="/advertiser/create" className="text-indigo-600 bg-indigo-50 px-6 py-3 rounded-xl font-bold shadow-sm hover:bg-indigo-100 shadow-indigo-500/10 transition-colors inline-block hover:-translate-y-0.5 transform">
              Create Campaign
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5">
            {ads.map((ad, i) => (
              <div key={ad._id} className="bg-white rounded-2xl p-6 border border-slate-100 premium-shadow flex items-center justify-between hover:border-indigo-100 hover:shadow-[0_8px_30px_rgb(79,70,229,0.06)] transition-all duration-300 animate-slide-up relative group" style={{ animationDelay: `${i * 50}ms` }}>
                <div className="flex items-center gap-6">
                  <div className="h-24 w-24 flex-shrink-0 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 shadow-sm relative group-hover:shadow-md transition-shadow">
                    {ad.mediaUrl ? (
                      <img src={ad.mediaUrl} alt={ad.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center"><ImageIcon className="h-8 w-8 text-slate-300" /></div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                        {ad.title}
                        <a href={ad.targetUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-indigo-500 transition-colors"><ExternalLink className="w-4 h-4"/></a>
                    </h3>
                    <div className="flex items-center gap-3 mt-3 text-sm font-bold">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs tracking-wider uppercase ${
                          ad.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 
                          ad.status === 'Pending Approval' ? 'bg-amber-100 text-amber-700' :
                          ad.status === 'Paused' ? 'bg-slate-100 text-slate-700' :
                          'bg-rose-100 text-rose-700'
                        }`}>
                          {ad.status}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                        <span className="text-slate-500">Budget: <span className="text-slate-900 font-extrabold">${ad.budget}</span></span>
                        <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                        <span className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase text-xs tracking-wider border border-indigo-100">{ad.format}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => deleteAd(ad._id)} className="p-3 text-slate-400 hover:text-rose-600 bg-white hover:bg-rose-50 rounded-xl transition-colors border border-slate-100 hover:border-rose-100 shadow-sm active:scale-95">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default AdsList;
