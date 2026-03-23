import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Upload, Loader2, ArrowLeft } from 'lucide-react';

const CreateAd = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    targetUrl: '',
    cta: 'Learn More',
    format: 'banner',
    budget: '',
    location: '',
    category: '',
    device: 'desktop'
  });
  const [mediaFile, setMediaFile] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setMediaFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (key === 'location' || key === 'category' || key === 'device') return;
        data.append(key, formData[key]);
      });
      
      const targeting = {
        location: formData.location,
        category: formData.category,
        device: formData.device
      };
      
      data.append('targeting', JSON.stringify(targeting));
      if (mediaFile) {
        data.append('media', mediaFile);
      } else {
        throw new Error("Media file is required");
      }

      await api.post('/ads', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/advertiser/ads');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Error creating ad');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-12">
      <div className="mb-8">
        <button onClick={() => navigate('/advertiser/ads')} className="flex items-center text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors mb-4">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Campaigns
        </button>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Create New Campaign</h1>
        <p className="mt-2 text-sm text-slate-500 font-medium">Configure your ad creatives, targeting, and budget.</p>
      </div>

      <div className="bg-white rounded-3xl premium-shadow border border-slate-100 overflow-hidden">
        <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-10">
          {error && <div className="text-rose-600 bg-rose-50 p-4 rounded-xl text-sm font-bold border border-rose-100 flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-rose-500"></div>{error}</div>}
          
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="sm:col-span-2 border-b border-slate-100 pb-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6">1. Ad Creatives</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Campaign Name</label>
                  <input type="text" name="title" required value={formData.title} onChange={handleChange} className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900" placeholder="e.g. Summer Sale 2026" />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Ad Description</label>
                  <textarea name="description" rows="3" required value={formData.description} onChange={handleChange} className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900" placeholder="Highlight your unique value proposition..."></textarea>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Destination URL</label>
                  <input type="url" name="targetUrl" required value={formData.targetUrl} onChange={handleChange} placeholder="https://..." className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Call to Action (CTA)</label>
                  <input type="text" name="cta" required value={formData.cta} onChange={handleChange} className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900" />
                </div>

                <div className="sm:col-span-2 mt-2">
                  <label className="block text-sm font-bold text-slate-700 mb-3">Media Upload (Image/Video)</label>
                  <div className="flex justify-center px-6 pt-8 pb-10 border-2 border-slate-200 border-dashed rounded-2xl hover:bg-slate-50 hover:border-indigo-300 transition-colors group cursor-pointer relative">
                    <input id="media-upload" name="media" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} accept="image/*,video/*" required />
                    <div className="space-y-2 text-center pointer-events-none">
                      <div className="w-16 h-16 bg-white shadow-sm rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <Upload className="h-8 w-8 text-indigo-500" />
                      </div>
                      <div className="flex justify-center text-sm font-bold text-slate-700">
                        <span>Click to upload or drag and drop</span>
                      </div>
                      {mediaFile && <p className="text-sm text-emerald-600 font-bold mt-2 bg-emerald-50 inline-block px-3 py-1 rounded-full">{mediaFile.name}</p>}
                      {!mediaFile && <p className="text-xs text-slate-500 font-medium">PNG, JPG, GIF, MP4 up to 10MB</p>}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="sm:col-span-2 border-b border-slate-100 pb-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6">2. Targeting & Delivery</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Location</label>
                  <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="e.g. US, Canada" className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Category Focus</label>
                  <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="e.g. Technology" className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Device Type</label>
                  <select name="device" value={formData.device} onChange={handleChange} className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900 bg-white">
                    <option value="desktop">Desktop Only</option>
                    <option value="mobile">Mobile Only</option>
                    <option value="both">All Devices</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="sm:col-span-2">
              <h2 className="text-xl font-bold text-slate-900 mb-6">3. Budget & Format</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Total Budget (USD)</label>
                  <div className="relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="text-slate-500 font-bold">$</span>
                    </div>
                    <input type="number" name="budget" required min="1" value={formData.budget} onChange={handleChange} className="appearance-none block w-full pl-8 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900" placeholder="500.00" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Ad Format</label>
                  <select name="format" value={formData.format} onChange={handleChange} className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900 bg-white">
                    <option value="banner">Banner (728x90)</option>
                    <option value="square">Square (300x250)</option>
                    <option value="popup">Pop-up Overlay</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex justify-end gap-3">
            <button type="button" onClick={() => navigate('/advertiser/ads')} className="px-6 py-3.5 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-bold text-slate-700 hover:bg-slate-50 focus:outline-none transition-all">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="inline-flex justify-center items-center px-8 py-3.5 border border-transparent shadow-lg shadow-indigo-600/20 text-sm font-bold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all active:scale-95">
              {loading && <Loader2 className="animate-spin h-5 w-5 mr-2" />}
              Launch Campaign
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAd;
