import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './components/DashboardLayout';
import AdvertiserDashboard from './pages/AdvertiserDashboard';
import CreateAd from './pages/CreateAd';
import AdsList from './pages/AdsList';
import Analytics from './pages/Analytics';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

const RouteDirector = () => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'Admin') return <Navigate to="/admin" replace />;
  return <Navigate to="/advertiser" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/" element={<RouteDirector />} />
          
          {/* Advertiser Routes */}
          <Route element={<ProtectedRoute role="Advertiser" />}>
            <Route element={<DashboardLayout />}>
              <Route path="/advertiser" element={<AdvertiserDashboard />} />
              <Route path="/advertiser/create" element={<CreateAd />} />
              <Route path="/advertiser/ads" element={<AdsList />} />
              <Route path="/advertiser/analytics" element={<Analytics />} />
            </Route>
          </Route>

          {/* Admin Routes */}
          <Route element={<ProtectedRoute role="Admin" />}>
            <Route element={<DashboardLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/ads" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<AdminDashboard />} />
            </Route>
          </Route>
          
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
