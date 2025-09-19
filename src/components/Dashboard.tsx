import React, { useState, useEffect } from 'react';
import PricingPage from './PricingPage';
import GettingStartedPage from './GettingStartedPage';
import SupportPage from './SupportPage';
import { 
  Copy, 
  RotateCcw, 
  Shield, 
  Plus, 
  Eye, 
  EyeOff, 
  User, 
  BarChart3, 
  Wallet, 
  DollarSign, 
  BookOpen, 
  HelpCircle,
  LogOut,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  Check,
  X,
  Key
} from 'lucide-react';
import ProfilePage from './ProfilePage';
import UsagePage from './UsagePage';
import WalletPage from './WalletPage';
import SubKeysPage from './SubKeysPage';
import { signOut } from '../lib/supabase';
import { getProductByPriceId } from '../stripe-config';

interface ApiKey {
  id: string;
  name: string;
  lastFour: string;
  status: 'Active' | 'Disabled';
  createdAt: string;
  lastUsedAt: string;
}

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'profile' | 'usage' | 'wallet' | 'pricing' | 'getting-started' | 'support' | 'sub-keys'>('dashboard');
  // State for selectors
  const [protocol, setProtocol] = useState<'HTTP/HTTPS' | 'SOCKS5'>('HTTP/HTTPS');
  const [mode, setMode] = useState<'Rotating' | 'Sticky'>('Rotating');
  const [network, setNetwork] = useState<'Residential' | 'Mobile'>('Residential');
  const [activeTab, setActiveTab] = useState<'curl' | 'python' | 'node'>('curl');
  const [showIpAllowlist, setShowIpAllowlist] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const [lowBalanceAlert, setLowBalanceAlert] = useState(true);
  const [distributorMode, setDistributorMode] = useState(false);

  // Mock data
  const [apiKeys] = useState<ApiKey[]>([
    {
      id: '1',
      name: 'Primary',
      lastFour: '1234',
      status: 'Active',
      createdAt: '2024-01-15',
      lastUsedAt: '2024-01-20 14:30'
    }
  ]);

  const primaryKey = apiKeys.find(key => key.name === 'Primary');
  const remainingData = 45.2; // GB
  const totalData = 100; // GB
  const walletBalance = 127.50; // USD

  // Mock user subscription data - in real app this would come from Supabase
  const userSubscription = {
    priceId: 'price_1S8WUQ3JrXAkLy3vcNloscyz', // Pro Residential Proxy Plan 20GB+ Bonus 10GB
    status: 'active'
  };

  const currentPlan = userSubscription ? getProductByPriceId(userSubscription.priceId) : null;

  // Generate proxy strings
  const getProxyString = () => {
    const apiKey = 'veero_sk_1234567890abcdef'; // This would be the real key
    const endpoint = 'ng.veero.com:10001';
    
    if (protocol === 'HTTP/HTTPS') {
      if (mode === 'Sticky') {
        return `http://${apiKey}@${endpoint}?session=mysession1`;
      }
      return `http://${apiKey}@${endpoint}`;
    } else {
      if (mode === 'Sticky') {
        return `socks5://${apiKey}@${endpoint}?session=mysession1`;
      }
      return `socks5://${apiKey}@${endpoint}`;
    }
  };

  const getCodeSnippet = () => {
    const apiKey = 'veero_sk_1234567890abcdef';
    const endpoint = 'ng.veero.com:10001';
    const sessionParam = mode === 'Sticky' ? '?session=mysession1' : '';

    switch (activeTab) {
      case 'curl':
        return `curl -U "${apiKey}" -x "${endpoint}${sessionParam}" https://ip.veero.com/json`;
      case 'python':
        return `import requests

proxies = {
    'http': 'http://${apiKey}@${endpoint}${sessionParam}',
    'https': 'http://${apiKey}@${endpoint}${sessionParam}'
}

response = requests.get('https://ip.veero.com/json', proxies=proxies)
print(response.json())`;
      case 'node':
        return `const fetch = require('node-fetch');
const HttpsProxyAgent = require('https-proxy-agent');

const agent = new HttpsProxyAgent('http://${apiKey}@${endpoint}${sessionParam}');

fetch('https://ip.veero.com/json', { agent })
  .then(res => res.json())
  .then(data => console.log(data));`;
      default:
        return '';
    }
  };

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyFeedback(`${label} copied!`);
      setTimeout(() => setCopyFeedback(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleRotateKey = () => {
    // This would call the API to rotate the key
    console.log('Rotating key...');
  };

  const handleDisableKey = () => {
    // This would call the API to disable the key
    console.log('Disabling key...');
  };

  const handleCreateNewKey = () => {
    // This would call the API to create a new key
    console.log('Creating new key...');
  };

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };

  // Handle page navigation
  const handleNavigate = (page: 'dashboard' | 'profile' | 'usage' | 'wallet' | 'pricing' | 'getting-started' | 'support' | 'sub-keys') => {
    setCurrentPage(page);
  };

  // Render different pages based on current page
  if (currentPage === 'profile') {
    return <ProfilePage onNavigate={handleNavigate} distributorMode={distributorMode} setDistributorMode={setDistributorMode} />;
  }

  if (currentPage === 'usage') {
    return <UsagePage onNavigate={handleNavigate} />;
  }

  if (currentPage === 'wallet') {
    return <WalletPage onNavigate={handleNavigate} />;
  }

  if (currentPage === 'pricing') {
    return <PricingPage onNavigate={handleNavigate} />;
  }

  if (currentPage === 'getting-started') {
    return <GettingStartedPage onNavigate={handleNavigate} />;
  }

  if (currentPage === 'support') {
    return <SupportPage onNavigate={handleNavigate} />;
  }

  if (currentPage === 'sub-keys') {
    return <SubKeysPage onNavigate={handleNavigate} />;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold text-white">Veero</div>
          
          {/* Current Plan Display */}
          {currentPlan && (
            <div className="hidden md:flex items-center space-x-2">
              <span className="text-sm text-gray-400">Current Plan:</span>
              <span className="px-3 py-1 bg-purple-600/20 border border-purple-500/30 rounded-full text-purple-400 text-sm font-medium">
                {currentPlan.name.replace(' Residential Proxy Plan', '').replace(' Mobile Proxy Plan', '').replace(' Proxy Plan', '').replace('+ Bonus 10GB', '')}
              </span>
            </div>
          )}

          {/* Nav Icons */}
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => handleNavigate('profile')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Profile"
            >
              <User size={20} />
            </button>
            <button 
              onClick={() => handleNavigate('usage')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Usage"
            >
              <BarChart3 size={20} />
            </button>
            <button 
              onClick={() => handleNavigate('wallet')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Wallet"
            >
              <Wallet size={20} />
            </button>
            <button 
              onClick={() => handleNavigate('pricing')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Pricing"
            >
              <DollarSign size={20} />
            </button>
            <button 
              onClick={() => handleNavigate('getting-started')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Getting Started"
            >
              <BookOpen size={20} />
            </button>
            <button 
              onClick={() => handleNavigate('support')}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Support"
            >
              <HelpCircle size={20} />
            </button>
            {distributorMode && (
              <button 
                onClick={() => handleNavigate('sub-keys')}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                aria-label="Sub-Keys"
                title="Sub-Keys"
              >
                <Key size={20} />
              </button>
            )}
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
        {/* Quick Connect - Minimal Layout */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-white">Quick Connect</h1>
              <p className="text-gray-400 text-sm">Copy your proxy configuration and start using Veero instantly</p>
            </div>
          </div>

          {/* Compact Configuration */}
          <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
            {/* API Key Row */}
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-700">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-300 mb-2">API Key</label>
                <div className="font-mono text-gray-300 bg-gray-800 px-4 py-2 rounded-lg text-sm">
                  veero_****{primaryKey?.lastFour || '1234'}
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-6">
                <button
                  onClick={() => copyToClipboard('veero_sk_1234567890abcdef', 'API Key')}
                  className="flex items-center space-x-2 px-3 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors text-sm"
                >
                  <Copy size={14} />
                  <span>Copy</span>
                </button>
                <button
                  onClick={handleRotateKey}
                  className="flex items-center space-x-2 px-3 py-2 border border-gray-600 hover:border-gray-500 rounded-lg transition-colors text-sm"
                >
                  <RotateCcw size={14} />
                  <span>Rotate</span>
                </button>
                <button
                  onClick={handleDisableKey}
                  className="flex items-center space-x-2 px-3 py-2 border border-red-600 text-red-400 hover:bg-red-600/10 rounded-lg transition-colors text-sm"
                >
                  <Shield size={14} />
                  <span>Disable</span>
                </button>
              </div>
            </div>

            {/* Configuration Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Protocol</label>
                <select
                  value={protocol}
                  onChange={(e) => setProtocol(e.target.value as 'HTTP/HTTPS' | 'SOCKS5')}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500"
                >
                  <option value="HTTP/HTTPS">HTTP/HTTPS</option>
                  <option value="SOCKS5">SOCKS5</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Mode</label>
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value as 'Rotating' | 'Sticky')}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500"
                >
                  <option value="Rotating">Rotating</option>
                  <option value="Sticky">Sticky</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Network</label>
                <select
                  value={network}
                  onChange={(e) => setNetwork(e.target.value as 'Residential' | 'Mobile')}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500"
                >
                  <option value="Residential">Residential</option>
                  <option value="Mobile">Mobile</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Geo-targeting</label>
                <select
                  disabled
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-gray-500 cursor-not-allowed text-sm"
                >
                  <option>Coming soon</option>
                </select>
              </div>
            </div>

            {/* Endpoint & Proxy String Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Endpoint</label>
                <div className="font-mono text-gray-300 bg-gray-800 px-3 py-2 rounded-lg border border-gray-600 text-sm">
                  ng.veero.com:10001{mode === 'Sticky' ? '?session=YOURSESSION' : ''}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-gray-400">Proxy String</label>
                  <button
                    onClick={() => copyToClipboard(getProxyString(), 'Proxy String')}
                    className="flex items-center space-x-1 px-2 py-1 bg-purple-600 hover:bg-purple-700 rounded text-xs transition-colors"
                  >
                    <Copy size={12} />
                    <span>Copy</span>
                  </button>
                </div>
                <div className="font-mono text-xs text-gray-300 bg-gray-800 px-3 py-2 rounded-lg border border-gray-600 break-all">
                  {getProxyString()}
                </div>
              </div>
            </div>

            {/* Code Examples */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <label className="text-xs font-medium text-gray-400">Code Examples</label>
                  <div className="flex bg-gray-800 rounded-lg p-1">
                    {['curl', 'python', 'node'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                          activeTab === tab
                            ? 'bg-purple-600 text-white'
                            : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {tab === 'curl' ? 'cURL' : tab === 'python' ? 'Python' : 'Node.js'}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(getCodeSnippet(), 'Code snippet')}
                  className="flex items-center space-x-1 px-2 py-1 bg-purple-600 hover:bg-purple-700 rounded text-xs transition-colors"
                >
                  <Copy size={12} />
                  <span>Copy</span>
                </button>
              </div>
              <pre className="bg-gray-800 border border-gray-600 rounded-lg p-3 text-xs text-gray-300 overflow-x-auto">
                <code>{getCodeSnippet()}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Usage & Balance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Remaining Data */}
          <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Remaining Data</h3>
              <span className="text-2xl font-bold text-purple-400">{remainingData}GB</span>
            </div>
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Used: {(totalData - remainingData).toFixed(1)}GB</span>
                <span>Total: {totalData}GB</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-600 to-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((totalData - remainingData) / totalData) * 100}%` }}
                ></div>
              </div>
            </div>
            {remainingData < 10 && (
              <div className="flex items-center space-x-2 text-amber-400 text-sm">
                <AlertTriangle size={16} />
                <span>Low data remaining</span>
              </div>
            )}
          </div>

          {/* Wallet Balance */}
          <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Wallet Balance</h3>
              <span className="text-2xl font-bold text-green-400">${walletBalance}</span>
            </div>
            <div className="space-y-3">
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg transition-colors">
                Top Up
              </button>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Low balance alerts</span>
                <button
                  onClick={() => setLowBalanceAlert(!lowBalanceAlert)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    lowBalanceAlert ? 'bg-purple-600' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      lowBalanceAlert ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* API Keys Management */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">API Keys</h3>
            <button
              onClick={handleCreateNewKey}
              className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
              disabled={apiKeys.filter(key => key.status === 'Active').length >= 2}
            >
              <Plus size={16} />
              <span>Create New Key</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Name</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Key</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Status</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Created</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Last Used</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {apiKeys.map((key) => (
                  <tr key={key.id} className="border-b border-gray-800">
                    <td className="py-3 px-4 text-white">{key.name}</td>
                    <td className="py-3 px-4 font-mono text-gray-300">****{key.lastFour}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        key.status === 'Active' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {key.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-400">{key.createdAt}</td>
                    <td className="py-3 px-4 text-gray-400">{key.lastUsedAt}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => copyToClipboard('veero_sk_1234567890abcdef', 'API Key')}
                          className="p-1 text-gray-400 hover:text-white transition-colors"
                        >
                          <Copy size={16} />
                        </button>
                        <button
                          onClick={handleRotateKey}
                          className="p-1 text-gray-400 hover:text-white transition-colors"
                        >
                          <RotateCcw size={16} />
                        </button>
                        <button
                          onClick={handleDisableKey}
                          className="p-1 text-red-400 hover:text-red-300 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {apiKeys.filter(key => key.status === 'Active').length >= 2 && (
            <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <p className="text-amber-400 text-sm">
                Maximum of 2 active API keys allowed. Disable an existing key to create a new one.
              </p>
            </div>
          )}
        </div>

        {/* IP Allowlist (Collapsed) */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
          <button
            onClick={() => setShowIpAllowlist(!showIpAllowlist)}
            className="flex items-center justify-between w-full text-left"
          >
            <h3 className="text-lg font-semibold text-white">IP Allowlist (Optional)</h3>
            {showIpAllowlist ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
          </button>
          
          {showIpAllowlist && (
            <div className="mt-6">
              <p className="text-gray-400 text-sm mb-4">
                Restrict API key usage to specific IP addresses. Leave empty to allow all IPs.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <input
                    type="text"
                    placeholder="192.168.1.1"
                    className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                  />
                  <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors">
                    Add
                  </button>
                </div>
                <p className="text-gray-500 text-xs">No IP addresses configured</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Copy Feedback */}
      {copyFeedback && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2">
          <Check size={16} />
          <span>{copyFeedback}</span>
        </div>
      )}
    </div>
  );
}