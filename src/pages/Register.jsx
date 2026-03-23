import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, UserPlus } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(name, email, password, 'Advertiser');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex text-slate-800 bg-slate-50 font-sans">
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24 bg-white z-10 shadow-[20px_0_40px_rgb(0,0,0,0.02)]">
        <div className="mx-auto w-full max-w-sm lg:w-96 animate-fade-in">
          <div className="flex items-center gap-2 mb-8">
            <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/20">
              <LayoutDashboard className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">AdsPlatform</span>
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Create an account</h2>
          <p className="mt-2 text-sm text-slate-500 mb-8 font-medium">
            Join thousands of advertisers scaling their growth.
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && <div className="text-rose-500 bg-rose-50 p-3 rounded-xl text-sm font-semibold border border-rose-100 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>{error}</div>}
            
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 font-medium text-slate-900"
                placeholder="John Doe"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 font-medium text-slate-900"
                placeholder="hello@example.com"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 font-medium text-slate-900"
                placeholder="••••••••"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-indigo-600/20 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all active:scale-[0.98] disabled:opacity-70 gap-2"
              >
                {loading ? 'Creating account...' : 'Create Account'}
                {!loading && <UserPlus className="w-4 h-4 ml-1" />}
              </button>
            </div>
            <div className="mt-6 text-center">
              <span className="text-slate-500 text-sm font-medium">Already have an account? </span>
              <Link to="/login" className="font-bold text-indigo-600 hover:text-indigo-500 transition-colors">
                Sign in
              </Link>
            </div>
          </form>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 via-slate-900 to-indigo-900/40 z-0"></div>
        <div className="absolute transform -rotate-12 translate-x-1/2 -translate-y-1/2 scale-150 opacity-30 z-0 blur-[100px]">
          <div className="w-96 h-96 bg-blue-500 rounded-full mix-blend-screen animate-pulse-slow"></div>
          <div className="w-96 h-96 bg-indigo-500 rounded-full mix-blend-screen animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="relative z-10 flex flex-col justify-center items-center text-center px-16 xl:px-24 w-full h-full">
            <div className="glass-card p-12 rounded-3xl border-white/10 max-w-lg w-full text-left animate-slide-up">
              <div className="flex gap-1 text-yellow-400 mb-6">
                {"★★★★★".split('').map((star, i) => <span key={i} className="text-xl">{star}</span>)}
              </div>
              <p className="text-2xl text-white font-semibold leading-relaxed tracking-tight mb-8">
                "We migrated our client budgets to AdsPlatform and instantly saw a 40% reduction in wasted ad spend due to their hyper-accurate targeting."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-lg border-2 border-white/20">
                  SM
                </div>
                <div>
                  <h4 className="text-white font-bold tracking-tight">Sarah Mitchell</h4>
                  <p className="text-slate-400 text-sm font-medium">CMO at TechGrowth</p>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
