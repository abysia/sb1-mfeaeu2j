import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Minus, 
  RotateCcw, 
  Ban, 
  Eye, 
  Shield,
  ArrowLeft,
  Filter,
  MoreVertical,
  Key,
  Clock,
  Activity,
  AlertTriangle,
  CheckCircle,
  X,
  LogOut
} from 'lucide-react';
import { signOut } from '../lib/supabase';

interface User {
  id: string;
  email: string;
  remainingGB: number;
  planTier: string;
  keysCount: number;
  status: 'Active' | 'Suspended';
  lastSeen: string;
}

interface ApiKey {
  id: string;
  userId: string;
  userEmail: string;
  keyLast4: string;
  status: 'Active' | 'Disabled';
  created: string;
  lastUsed: string;
}

interface UsageSession {
  id: string;
  timestamp: string;
  mode: 'Rotating' | 'Sticky';
  network: 'Residential' | 'Mobile';
  country: string;
  bytes: string;
  status: 'Success' | 'Failed';
}

export default function AdminUsersPage({ onBack }: { onBack: () => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState<'users' | 'keys'>('users');
  const [loading, setLoading] = useState(true);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showUsageModal, setShowUsageModal] = useState(false);
  const [showCreditModal, setShowCreditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [creditAmount, setCreditAmount] = useState('');
  const [creditType, setCreditType] = useState<'credit' | 'debit'>('credit');

  // Mock data
  const [users] = useState<User[]>([
    { id: '1', email: 'john.doe@example.com', remainingGB: 45.2, planTier: 'Pro', keysCount: 2, status: 'Active', lastSeen: '2024-01-20 14:30' },
    { id: '2', email: 'jane.smith@company.com', remainingGB: 12.8, planTier: 'Enterprise', keysCount: 1, status: 'Active', lastSeen: '2024-01-20 13:45' },
    { id: '3', email: 'mike.wilson@startup.io', remainingGB: 0.0, planTier: 'Starter', keysCount: 1, status: 'Suspended', lastSeen: '2024-01-19 16:20' },
    { id: '4', email: 'sarah.johnson@corp.com', remainingGB: 156.7, planTier: 'Silver', keysCount: 2, status: 'Active', lastSeen: '2024-01-20 15:10' },
    { id: '5', email: 'alex.brown@agency.com', remainingGB: 89.3, planTier: 'Growth', keysCount: 1, status: 'Active', lastSeen: '2024-01-20 12:15' }
  ]);

  const [apiKeys] = useState<ApiKey[]>([
    { id: '1', userId: '1', userEmail: 'john.doe@example.com', keyLast4: '1234', status: 'Active', created: '2024-01-15', lastUsed: '2024-01-20 14:30' },
    { id: '2', userId: '1', userEmail: 'john.doe@example.com', keyLast4: '5678', status: 'Active', created: '2024-01-18', lastUsed: '2024-01-20 13:45' },
    { id: '3', userId: '2', userEmail: 'jane.smith@company.com', keyLast4: '9012', status: 'Active', created: '2024-01-10', lastUsed: '2024-01-20 13:45' },
    { id: '4', userId: '3', userEmail: 'mike.wilson@startup.io', keyLast4: '3456', status: 'Disabled', created: '2024-01-05', lastUsed: '2024-01-19 16:20' },
    { id: '5', userId: '4', userEmail: 'sarah.johnson@corp.com', keyLast4: '7890', status: 'Active', created: '2024-01-12', lastUsed: '2024-01-20 15:10' },
    { id: '6', userId: '4', userEmail: 'sarah.johnson@corp.com', keyLast4: '2468', status: 'Active', created: '2024-01-16', lastUsed: '2024-01-20 14:55' }
  ]);

  const [usageSessions] = useState<UsageSession[]>([
    { id: '1', timestamp: '2024-01-20 14:30:15', mode: 'Rotating', network: 'Residential', country: 'Nigeria', bytes: '2.4 MB', status: 'Success' },
    { id: '2', timestamp: '2024-01-20 14:25:42', mode: 'Sticky', network: 'Mobile', country: 'Ghana', bytes: '1.8 MB', status: 'Success' },
    { id: '3', timestamp: '2024-01-20 14:20:18', mode: 'Rotating', network: 'Residential', country: 'Kenya', bytes: '3.2 MB', status: 'Failed' },
    { id: '4', timestamp: '2024-01-20 14:15:33', mode: 'Rotating', network: 'Mobile', country: 'South Africa', bytes: '1.1 MB', status: 'Success' },
    { id: '5', timestamp: '2024-01-20 14:10:07', mode: 'Sticky', network: 'Residential', country: 'Nigeria', bytes: '4.7 MB', status: 'Success' }
  ]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const filteredUsers = users.filter(user => 
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.id.includes(searchQuery) ||
    user.planTier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredKeys = apiKeys.filter(key => 
    key.userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
    key.keyLast4.includes(searchQuery) ||
    key.userId.includes(searchQuery)
  );

  const handleCreditDebit = () => {
    if (!selectedUser || !creditAmount) return;
    
    const action = creditType === 'credit' ? 'credited' : 'debited';
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = `<div class="flex items-center space-x-2"><div class="w-2 h-2 bg-white rounded-full"></div><span>User ${action} ${creditAmount}GB (mock)</span></div>`;
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 3000);
    
    setShowCreditModal(false);
    setCreditAmount('');
  };

  const handleAction = (action: string, user?: User, key?: ApiKey) => {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = `<div class="flex items-center space-x-2"><div class="w-2 h-2 bg-white rounded-full"></div><span>${action} (mock)</span></div>`;
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 3000);
  };

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };

  const SkeletonRow = () => (
    <tr className="animate-pulse">
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-48"></div></td>
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-16"></div></td>
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-20"></div></td>
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-12"></div></td>
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-16"></div></td>
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-32"></div></td>
      <td className="py-3 px-4"><div className="h-8 bg-gray-700 rounded w-24"></div></td>
    </tr>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Back to admin dashboard"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="text-2xl font-bold text-white">Veero</div>
            <div className="px-3 py-1 bg-purple-600/20 border border-purple-500/30 rounded-full text-purple-400 text-sm font-medium">
              Admin
            </div>
          </div>
          
          <button 
            onClick={handleSignOut}
            className="p-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Sign out"
          >
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Users & Security</h1>
          <p className="text-gray-400">Manage users, API keys, and security settings</p>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => setSelectedTab('users')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedTab === 'users'
                ? 'bg-purple-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Users size={16} />
            <span>Users</span>
          </button>
          <button
            onClick={() => setSelectedTab('keys')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedTab === 'keys'
                ? 'bg-purple-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Key size={16} />
            <span>API Keys</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder={selectedTab === 'users' ? "Search by email, user ID, or plan..." : "Search by email, user ID, or key last 4..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 border border-gray-600 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
          />
        </div>

        {/* Users Table */}
        {selectedTab === 'users' && (
          <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Users ({filteredUsers.length})</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Email</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Remaining GB</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Plan Tier</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Keys</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Status</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Last Seen</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <>
                      <SkeletonRow />
                      <SkeletonRow />
                      <SkeletonRow />
                    </>
                  ) : (
                    filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                        <td className="py-3 px-4 text-white">{user.email}</td>
                        <td className="py-3 px-4 text-white">{user.remainingGB.toFixed(1)} GB</td>
                        <td className="py-3 px-4 text-white">{user.planTier}</td>
                        <td className="py-3 px-4 text-white">{user.keysCount}</td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            user.status === 'Active' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-red-500/20 text-red-400'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-400 font-mono text-sm">{user.lastSeen}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => {
                                setSelectedUser(user);
                                setShowCreditModal(true);
                              }}
                              className="p-1 text-green-400 hover:text-green-300 transition-colors"
                              title="Credit/Debit GB"
                            >
                              <Plus size={16} />
                            </button>
                            <button
                              onClick={() => handleAction('API key rotated for user')}
                              className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                              title="Rotate API Key"
                            >
                              <RotateCcw size={16} />
                            </button>
                            <button
                              onClick={() => handleAction(`User ${user.status === 'Active' ? 'suspended' : 'activated'}`)}
                              className="p-1 text-red-400 hover:text-red-300 transition-colors"
                              title={user.status === 'Active' ? 'Suspend User' : 'Activate User'}
                            >
                              <Ban size={16} />
                            </button>
                            <button
                              onClick={() => {
                                setSelectedUser(user);
                                setShowUsageModal(true);
                              }}
                              className="p-1 text-gray-400 hover:text-white transition-colors"
                              title="View Usage"
                            >
                              <Eye size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* API Keys Table */}
        {selectedTab === 'keys' && (
          <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">API Keys ({filteredKeys.length})</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">User</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Key Last 4</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Status</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Created</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Last Used</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <>
                      <SkeletonRow />
                      <SkeletonRow />
                      <SkeletonRow />
                    </>
                  ) : (
                    filteredKeys.map((key) => (
                      <tr key={key.id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                        <td className="py-3 px-4 text-white">{key.userEmail}</td>
                        <td className="py-3 px-4 font-mono text-gray-300">****{key.keyLast4}</td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            key.status === 'Active' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-gray-500/20 text-gray-400'
                          }`}>
                            {key.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-400">{key.created}</td>
                        <td className="py-3 px-4 text-gray-400 font-mono text-sm">{key.lastUsed}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleAction('API key disabled', undefined, key)}
                              className="p-1 text-red-400 hover:text-red-300 transition-colors"
                              title="Disable Key"
                            >
                              <Ban size={16} />
                            </button>
                            <button
                              onClick={() => handleAction('API key rotated', undefined, key)}
                              className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                              title="Rotate Key"
                            >
                              <RotateCcw size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Credit/Debit Modal */}
      {showCreditModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowCreditModal(false)}
          ></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-md border border-gray-700/50 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Adjust Balance</h3>
              <button
                onClick={() => setShowCreditModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">User</label>
                <div className="text-white">{selectedUser.email}</div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Action</label>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setCreditType('credit')}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      creditType === 'credit' ? 'bg-green-600 text-white' : 'border border-gray-600 text-gray-300'
                    }`}
                  >
                    <Plus size={16} />
                    <span>Credit</span>
                  </button>
                  <button
                    onClick={() => setCreditType('debit')}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      creditType === 'debit' ? 'bg-red-600 text-white' : 'border border-gray-600 text-gray-300'
                    }`}
                  >
                    <Minus size={16} />
                    <span>Debit</span>
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Amount (GB)</label>
                <input
                  type="number"
                  value={creditAmount}
                  onChange={(e) => setCreditAmount(e.target.value)}
                  placeholder="Enter GB amount"
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => setShowCreditModal(false)}
                className="flex-1 border border-gray-600 text-gray-300 py-3 rounded-lg hover:border-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreditDebit}
                disabled={!creditAmount}
                className="flex-1 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {creditType === 'credit' ? 'Credit' : 'Debit'} GB
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Usage Modal */}
      {showUsageModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowUsageModal(false)}
          ></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-4xl border border-gray-700/50 shadow-2xl max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Usage Sessions - {selectedUser.email}</h3>
              <button
                onClick={() => setShowUsageModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="overflow-y-auto max-h-96">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Time</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Mode</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Network</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Country</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Bytes</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {usageSessions.map((session) => (
                    <tr key={session.id} className="border-b border-gray-800">
                      <td className="py-3 px-4 text-gray-300 font-mono text-sm">{session.timestamp}</td>
                      <td className="py-3 px-4 text-white">{session.mode}</td>
                      <td className="py-3 px-4 text-white">{session.network}</td>
                      <td className="py-3 px-4 text-white">{session.country}</td>
                      <td className="py-3 px-4 text-white">{session.bytes}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          session.status === 'Success' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {session.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}