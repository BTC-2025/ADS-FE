import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex text-slate-800 bg-slate-50 font-sans">
      {/* Left side - Form */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24 bg-white z-10 shadow-[20px_0_40px_rgb(0,0,0,0.02)]">
        <div className="mx-auto w-full max-w-sm lg:w-96 animate-fade-in">
          <div className="flex items-center gap-2 mb-8">
            <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/20">
              <LayoutDashboard className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">AdsPlatform</span>
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back</h2>
          <p className="mt-2 text-sm text-slate-500 mb-8 font-medium">
            Enter your credentials to access your dashboard.
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && <div className="text-rose-500 bg-rose-50 p-3 rounded-xl text-sm font-semibold border border-rose-100 flex items-center gap-2 animate-fade-in"><div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>{error}</div>}
            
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
                {loading ? 'Signing in...' : 'Sign in'}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-slate-500 font-medium">New to AdsPlatform?</span>
                </div>
              </div>
              <div className="mt-6">
                <Link to="/register" className="w-full flex justify-center py-3 px-4 border border-slate-200 rounded-xl shadow-sm text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all focus:ring-2 focus:ring-offset-2 focus:ring-slate-500">
                  Create an account
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Right side - Visual */}
      <div className="hidden lg:flex flex-1 relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-slate-900 to-violet-900/40 z-0"></div>
        <div className="absolute transform -rotate-12 translate-x-1/3 -translate-y-1/4 scale-150 opacity-30 z-0 blur-[100px]">
          <div className="w-96 h-96 bg-indigo-500 rounded-full mix-blend-screen animate-pulse-slow"></div>
          <div className="w-96 h-96 bg-fuchsia-500 rounded-full mix-blend-screen animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="relative z-10 flex flex-col justify-center px-16 xl:px-24 w-full">
          <h2 className="text-4xl xl:text-5xl font-extrabold text-white leading-[1.1] tracking-tight animate-slide-up">
            Manage your campaigns<br/>with absolute precision.
          </h2>
          <p className="mt-6 text-lg text-slate-300 max-w-lg font-medium animate-slide-up leading-relaxed" style={{animationDelay: '100ms'}}>
            Reach your exact audience, control your budget dynamically, and scale your growth with our intelligent ad serving infrastructure.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-6 animate-slide-up" style={{animationDelay: '200ms'}}>
            <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-6 rounded-2xl text-white hover:bg-white/20 transition-all duration-300">
               <div className="text-4xl font-extrabold mb-1 tracking-tight">4.8x</div>
               <div className="text-sm text-slate-300 font-medium">Average ROAS via targeted placements</div>
            </div>
            <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-6 rounded-2xl text-white hover:bg-white/20 transition-all duration-300">
               <div className="text-4xl font-extrabold mb-1 tracking-tight">&lt;50ms</div>
               <div className="text-sm text-slate-300 font-medium">Ultra-fast global ad serving latency</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
