import React, { useState, useEffect } from 'react';
import { User, BarChart3, Wallet, ArrowLeft, Download, DollarSign, BookOpen, HelpCircle, LogOut } from 'lucide-react';
import { signOut } from '../lib/supabase';

interface WalletPageProps {
  onNavigate: (page: 'dashboard' | 'profile' | 'usage' | 'wallet') => void;
}

interface Transaction {
  id: string;
  date: string;
  type: 'Top Up' | 'Data Purchase' | 'Bonus';
  amount: string;
  balanceAfter: string;
}

export default function WalletPage({ onNavigate }: WalletPageProps) {
  const [loading, setLoading] = useState(true);
  const [lowBalanceAlerts, setLowBalanceAlerts] = useState(true);

  const balance = 127.50;
  
  const transactions: Transaction[] = [
    { id: '1', date: '2024-01-20', type: 'Top Up', amount: '+$50.00', balanceAfter: '$127.50' },
    { id: '2', date: '2024-01-18', type: 'Data Purchase', amount: '-$25.00', balanceAfter: '$77.50' },
    { id: '3', date: '2024-01-15', type: 'Top Up', amount: '+$100.00', balanceAfter: '$102.50' },
    { id: '4', date: '2024-01-12', type: 'Bonus', amount: '+$2.50', balanceAfter: '$2.50' },
    { id: '5', date: '2024-01-10', type: 'Data Purchase', amount: '-$15.00', balanceAfter: '$0.00' }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleTopUp = () => {
    // Mock top up action
    console.log('Top up clicked');
  };

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };

  const SkeletonCard = () => (
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 animate-pulse">
      <div className="h-4 bg-gray-700 rounded w-1/3 mb-4"></div>
      <div className="h-12 bg-gray-700 rounded w-1/2 mb-4"></div>
      <div className="h-10 bg-gray-700 rounded w-full mb-4"></div>
      <div className="flex justify-between items-center">
        <div className="h-4 bg-gray-700 rounded w-1/4"></div>
        <div className="h-6 bg-gray-700 rounded w-12"></div>
      </div>
    </div>
  );

  const SkeletonTable = () => (
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 animate-pulse">
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex space-x-4">
            <div className="h-4 bg-gray-700 rounded w-24"></div>
            <div className="h-4 bg-gray-700 rounded w-32"></div>
            <div className="h-4 bg-gray-700 rounded w-20"></div>
            <div className="h-4 bg-gray-700 rounded w-24"></div>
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
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Usage"
            >
              <BarChart3 size={20} />
            </button>
            <button 
              onClick={() => onNavigate('wallet')}
              className="p-2 text-purple-400 transition-colors"
              aria-label="Wallet (current page)"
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

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Wallet</h1>
          <p className="text-gray-400">Manage your account balance and transactions</p>
        </div>

        {/* Balance Card */}
        <div className="mb-8">
          {loading ? (
            <SkeletonCard />
          ) : (
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-8">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-300 mb-4">Current Balance</h2>
                <div className="text-5xl font-bold text-green-400 mb-6">${balance.toFixed(2)}</div>
                
                <button
                  onClick={handleTopUp}
                  className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold px-8 py-3 rounded-lg hover:from-purple-700 hover:to-purple-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 mb-6"
                  aria-label="Top up wallet balance"
                >
                  Top Up
                </button>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-300">Low balance alerts</span>
                  <button
                    onClick={() => setLowBalanceAlerts(!lowBalanceAlerts)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      lowBalanceAlerts ? 'bg-purple-600' : 'bg-gray-600'
                    }`}
                    aria-label={`${lowBalanceAlerts ? 'Disable' : 'Enable'} low balance alerts`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        lowBalanceAlerts ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400">
                    Rollover on retail plans
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-400">
                    Bronze/Silver have 60–90 day caps
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Transactions Table */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Transaction History</h3>
            <button
              disabled
              className="flex items-center space-x-2 px-4 py-2 border border-gray-600 rounded-lg text-gray-500 cursor-not-allowed"
              title="Connect later"
              aria-label="Export transactions to CSV (disabled)"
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
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Date</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Type</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Amount</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Balance After</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                      <td className="py-3 px-4 text-gray-300">{transaction.date}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          transaction.type === 'Top Up' 
                            ? 'bg-green-500/20 text-green-400'
                            : transaction.type === 'Bonus'
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {transaction.type}
                        </span>
                      </td>
                      <td className={`py-3 px-4 font-semibold ${
                        transaction.amount.startsWith('+') ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {transaction.amount}
                      </td>
                      <td className="py-3 px-4 text-white font-mono">{transaction.balanceAfter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && transactions.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-400">No transactions yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}