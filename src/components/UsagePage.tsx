import React, { useState, useEffect } from 'react';
import { User, BarChart3, Wallet, ArrowLeft, Download, Eye, X, DollarSign, BookOpen, HelpCircle, LogOut } from 'lucide-react';
import { signOut } from '../lib/supabase';

interface UsagePageProps {
  onNavigate: (page: 'dashboard' | 'profile' | 'usage' | 'wallet') => void;
}

interface UsageRow {
  id: string;
  time: string;
  mode: 'Rotating' | 'Sticky';
  ipType: 'Residential' | 'Mobile';
  exitCountry: string;
  bytes: string;
  status: 'Success' | 'Failed';
}

export default function UsagePage({ onNavigate }: UsagePageProps) {
  const [range, setRange] = useState<'7d' | '30d'>('7d');
  const [network, setNetwork] = useState<'All' | 'Residential' | 'Mobile'>('All');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState<UsageRow | null>(null);

  // Mock data
  const usageData: UsageRow[] = [
    { id: '1', time: '2024-01-20 14:30:15', mode: 'Rotating', ipType: 'Residential', exitCountry: 'Nigeria', bytes: '2.4 MB', status: 'Success' },
    { id: '2', time: '2024-01-20 14:25:42', mode: 'Sticky', ipType: 'Mobile', exitCountry: 'Ghana', bytes: '1.8 MB', status: 'Success' },
    { id: '3', time: '2024-01-20 14:20:18', mode: 'Rotating', ipType: 'Residential', exitCountry: 'Kenya', bytes: '3.2 MB', status: 'Failed' },
    { id: '4', time: '2024-01-20 14:15:33', mode: 'Rotating', ipType: 'Mobile', exitCountry: 'South Africa', bytes: '1.1 MB', status: 'Success' },
    { id: '5', time: '2024-01-20 14:10:07', mode: 'Sticky', ipType: 'Residential', exitCountry: 'Nigeria', bytes: '4.7 MB', status: 'Success' },
    { id: '6', time: '2024-01-20 14:05:21', mode: 'Rotating', ipType: 'Mobile', exitCountry: 'Egypt', bytes: '2.9 MB', status: 'Success' },
    { id: '7', time: '2024-01-20 14:00:44', mode: 'Sticky', ipType: 'Residential', exitCountry: 'Ghana', bytes: '1.5 MB', status: 'Failed' },
    { id: '8', time: '2024-01-20 13:55:12', mode: 'Rotating', ipType: 'Mobile', exitCountry: 'Kenya', bytes: '3.8 MB', status: 'Success' },
    { id: '9', time: '2024-01-20 13:50:36', mode: 'Rotating', ipType: 'Residential', exitCountry: 'Nigeria', bytes: '2.1 MB', status: 'Success' },
    { id: '10', time: '2024-01-20 13:45:58', mode: 'Sticky', ipType: 'Mobile', exitCountry: 'South Africa', bytes: '5.3 MB', status: 'Success' }
  ];

  const remainingData = 45.2;
  const usedData = 54.8;
  const totalData = 100;

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleViewDetails = (row: UsageRow) => {
    setSelectedRow(row);
    setShowModal(true);
  };

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };

  const SkeletonCard = () => (
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 animate-pulse">
      <div className="h-4 bg-gray-700 rounded w-1/3 mb-4"></div>
      <div className="h-8 bg-gray-700 rounded w-1/2"></div>
    </div>
  );

  const SkeletonTable = () => (
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 animate-pulse">
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex space-x-4">
            <div className="h-4 bg-gray-700 rounded flex-1"></div>
            <div className="h-4 bg-gray-700 rounded w-20"></div>
            <div className="h-4 bg-gray-700 rounded w-24"></div>
            <div className="h-4 bg-gray-700 rounded w-20"></div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Back to dashboard"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="text-2xl font-bold text-white">Veero</div>
          </div>
          
          {/* Nav Icons */}
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => onNavigate('profile')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Profile"
            >
              <User size={20} />
            </button>
            <button 
              onClick={() => onNavigate('usage')}
              className="p-2 text-purple-400 transition-colors"
              aria-label="Usage (current page)"
            >
              <BarChart3 size={20} />
            </button>
            <button 
              onClick={() => onNavigate('wallet')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Wallet"
            >
              <Wallet size={20} />
            </button>
            <button 
              onClick={() => onNavigate('pricing')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Pricing"
            >
              <DollarSign size={20} />
            </button>
            <button 
              onClick={() => onNavigate('getting-started')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Getting Started"
            >
              <BookOpen size={20} />
            </button>
            <button 
              onClick={() => onNavigate('support')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Support"
            >
              <HelpCircle size={20} />
            </button>
            <button 
              onClick={handleSignOut}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Sign out"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Usage</h1>
          <p className="text-gray-400">Monitor your proxy usage and activity</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-300">Range:</label>
            <div className="flex bg-gray-800 rounded-lg p-1">
              <button
                onClick={() => setRange('7d')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  range === '7d'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                7d
              </button>
              <button
                onClick={() => setRange('30d')}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  range === '30d'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                30d
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-300">Network:</label>
            <select
              value={network}
              onChange={(e) => setNetwork(e.target.value as 'All' | 'Residential' | 'Mobile')}
              className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-1 text-white text-sm focus:outline-none focus:border-purple-500"
            >
              <option value="All">All</option>
              <option value="Residential">Residential</option>
              <option value="Mobile">Mobile</option>
            </select>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {loading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            <>
              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-sm font-medium text-gray-300 mb-2">Remaining Data</h3>
                <div className="text-3xl font-bold text-purple-400 mb-4">{remainingData} GB</div>
              </div>
              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-sm font-medium text-gray-300 mb-2">Used Data</h3>
                <div className="text-3xl font-bold text-white mb-4">{usedData} GB</div>
              </div>
            </>
          )}
        </div>

        {/* Usage Progress Bar */}
        {!loading && (
          <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 mb-8">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Used: {usedData}GB</span>
              <span>Total: {totalData}GB</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-purple-600 to-purple-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${(usedData / totalData) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Usage Table */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
            <button
              disabled
              className="flex items-center space-x-2 px-4 py-2 border border-gray-600 rounded-lg text-gray-500 cursor-not-allowed"
              title="Connect later"
            >
              <Download size={16} />
              <span>Export CSV</span>
            </button>
          </div>

          {loading ? (
            <SkeletonTable />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4 text-gray-300 font-medium cursor-pointer hover:text-white transition-colors">
                      Time
                    </th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium cursor-pointer hover:text-white transition-colors">
                      Mode
                    </th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium cursor-pointer hover:text-white transition-colors">
                      IP Type
                    </th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium cursor-pointer hover:text-white transition-colors">
                      Exit Country
                    </th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium cursor-pointer hover:text-white transition-colors">
                      Bytes
                    </th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium cursor-pointer hover:text-white transition-colors">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {usageData.map((row) => (
                    <tr key={row.id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                      <td className="py-3 px-4 text-gray-300 font-mono text-sm">{row.time}</td>
                      <td className="py-3 px-4 text-white">{row.mode}</td>
                      <td className="py-3 px-4 text-white">{row.ipType}</td>
                      <td className="py-3 px-4 text-white">{row.exitCountry}</td>
                      <td className="py-3 px-4 text-white">{row.bytes}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          row.status === 'Success' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleViewDetails(row)}
                          className="p-1 text-gray-400 hover:text-white transition-colors"
                          aria-label="View details"
                        >
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Details Modal */}
      {showModal && selectedRow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          ></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-md border border-gray-700/50 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Request Details</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Time:</span>
                <span className="text-white font-mono">{selectedRow.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Mode:</span>
                <span className="text-white">{selectedRow.mode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">IP Type:</span>
                <span className="text-white">{selectedRow.ipType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Exit Country:</span>
                <span className="text-white">{selectedRow.exitCountry}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Bytes:</span>
                <span className="text-white">{selectedRow.bytes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Status:</span>
                <span className={selectedRow.status === 'Success' ? 'text-green-400' : 'text-red-400'}>
                  {selectedRow.status}
                </span>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-700">
              <p className="text-xs text-gray-500">Sample headers and request details (mock only)</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}