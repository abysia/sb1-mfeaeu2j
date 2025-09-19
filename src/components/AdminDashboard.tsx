import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Database, 
  DollarSign, 
  Server, 
  TrendingUp, 
  Activity,
  ExternalLink,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  LogOut,
  Shield,
  MessageCircle
} from 'lucide-react';
import { signOut } from '../lib/supabase';
import AdminUsersPage from './AdminUsersPage';
import AdminSupportPage from './AdminSupportPage';

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'users' | 'support'>('dashboard');

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };

  const handleStripeLink = () => {
    // Mock Stripe dashboard link
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = '<div class="flex items-center space-x-2"><div class="w-2 h-2 bg-white rounded-full"></div><span>Opening Stripe Dashboard (mock)</span></div>';
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 3000);
  };

  const handleRotateBrokers = () => {
    // Mock broker rotation
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = '<div class="flex items-center space-x-2"><div class="w-2 h-2 bg-white rounded-full"></div><span>Broker rotation initiated (mock)</span></div>';
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 3000);
  };

  // Show users page if selected
  if (currentPage === 'users') {
    return <AdminUsersPage onBack={() => setCurrentPage('dashboard')} />;
  }

  // Show support page if selected
  if (currentPage === 'support') {
    return <AdminSupportPage onBack={() => setCurrentPage('dashboard')} />;
  }

  const SkeletonCard = () => (
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="h-4 bg-gray-700 rounded w-1/3"></div>
        <div className="h-8 w-8 bg-gray-700 rounded"></div>
      </div>
      <div className="h-8 bg-gray-700 rounded w-1/2 mb-2"></div>
      <div className="h-4 bg-gray-700 rounded w-2/3"></div>
    </div>
  );

  // Mock data
  const activeUsers24h = 1247;
  const dataSold7d = 2840; // GB
  const dataConsumed7d = 2156; // GB
  const revenue7d = 18750; // USD
  const onlineNodes = 342;
  const totalNodes = 389;
  const lastRotateTime = '2024-01-20 14:30:15';

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold text-white">Veero</div>
            <div className="px-3 py-1 bg-purple-600/20 border border-purple-500/30 rounded-full text-purple-400 text-sm font-medium">
              Admin
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setCurrentPage('users')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Users & Security"
              title="Users & Security"
            >
              <Shield size={20} />
            </button>
            <button 
              onClick={() => setCurrentPage('support')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Support Management"
              title="Support Management"
            >
              <MessageCircle size={20} />
            </button>
            <button 
              onClick={handleSignOut}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Admin Overview</h1>
          <p className="text-gray-400">System metrics and operational status</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Active Users (24h) */}
          {loading ? (
            <SkeletonCard />
          ) : (
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-300">Active Users (24h)</h3>
                <Users className="text-blue-400" size={20} />
              </div>
              <div className="text-3xl font-bold text-white mb-2">{activeUsers24h.toLocaleString()}</div>
              <div className="flex items-center space-x-2">
                <TrendingUp size={14} className="text-green-400" />
                <span className="text-green-400 text-sm">+12.5% vs yesterday</span>
              </div>
            </div>
          )}

          {/* Data Sold vs Consumed (7d) */}
          {loading ? (
            <SkeletonCard />
          ) : (
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-300">Data (7d)</h3>
                <Database className="text-purple-400" size={20} />
              </div>
              <div className="space-y-2 mb-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Sold:</span>
                  <span className="text-white font-semibold">{dataSold7d.toLocaleString()} GB</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Used:</span>
                  <span className="text-white font-semibold">{dataConsumed7d.toLocaleString()} GB</span>
                </div>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-600 to-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(dataConsumed7d / dataSold7d) * 100}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-400 mt-2">
                {((dataConsumed7d / dataSold7d) * 100).toFixed(1)}% utilization
              </div>
            </div>
          )}

          {/* Revenue (7d) */}
          {loading ? (
            <SkeletonCard />
          ) : (
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-300">Revenue (7d)</h3>
                <DollarSign className="text-green-400" size={20} />
              </div>
              <div className="text-3xl font-bold text-white mb-2">${revenue7d.toLocaleString()}</div>
              <button
                onClick={handleStripeLink}
                className="flex items-center space-x-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                <ExternalLink size={14} />
                <span>View in Stripe</span>
              </button>
            </div>
          )}

          {/* Broker Status */}
          {loading ? (
            <SkeletonCard />
          ) : (
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-gray-300">Broker Status</h3>
                <Server className="text-orange-400" size={20} />
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Online:</span>
                  <div className="flex items-center space-x-2">
                    <CheckCircle size={14} className="text-green-400" />
                    <span className="text-white font-semibold">{onlineNodes}/{totalNodes}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Last Rotate:</span>
                  <span className="text-white text-sm font-mono">{lastRotateTime}</span>
                </div>
              </div>
              <button
                onClick={handleRotateBrokers}
                className="flex items-center space-x-2 w-full px-3 py-2 bg-orange-600/20 border border-orange-500/30 rounded-lg text-orange-400 hover:bg-orange-600/30 transition-colors text-sm"
              >
                <RefreshCw size={14} />
                <span>Rotate Brokers</span>
              </button>
            </div>
          )}
        </div>

        {/* Additional Admin Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* System Health */}
          <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">System Health</h3>
              <Activity className="text-green-400" size={20} />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">API Response Time</span>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={16} className="text-green-400" />
                  <span className="text-white">142ms</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Database Status</span>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={16} className="text-green-400" />
                  <span className="text-white">Healthy</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Proxy Pool</span>
                <div className="flex items-center space-x-2">
                  <AlertCircle size={16} className="text-yellow-400" />
                  <span className="text-white">87% capacity</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Payment Gateway</span>
                <div className="flex items-center space-x-2">
                  <CheckCircle size={16} className="text-green-400" />
                  <span className="text-white">Operational</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
              <Activity className="text-purple-400" size={20} />
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="text-white text-sm">New user registration spike</p>
                  <p className="text-gray-400 text-xs">2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="text-white text-sm">Broker pool expanded (+15 nodes)</p>
                  <p className="text-gray-400 text-xs">15 minutes ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="text-white text-sm">High traffic alert resolved</p>
                  <p className="text-gray-400 text-xs">1 hour ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="text-white text-sm">Revenue milestone reached</p>
                  <p className="text-gray-400 text-xs">3 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}