import React, { useState } from 'react';
import { User, BarChart3, Wallet, DollarSign, BookOpen, HelpCircle, ArrowLeft, Copy, RotateCcw, Shield, ChevronDown, ChevronRight, Check, LogOut } from 'lucide-react';
import { signOut } from '../lib/supabase';

interface GettingStartedPageProps {
  onNavigate: (page: 'dashboard' | 'profile' | 'usage' | 'wallet' | 'pricing' | 'getting-started' | 'support') => void;
}

export default function GettingStartedPage({ onNavigate }: GettingStartedPageProps) {
  const [protocol, setProtocol] = useState<'HTTP/HTTPS' | 'SOCKS5'>('HTTP/HTTPS');
  const [mode, setMode] = useState<'Rotating' | 'Sticky'>('Rotating');
  const [network, setNetwork] = useState<'Residential' | 'Mobile'>('Residential');
  const [activeTab, setActiveTab] = useState<'curl' | 'python' | 'node'>('curl');
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyFeedback(`${label} copied!`);
      setTimeout(() => setCopyFeedback(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const getProxyString = () => {
    const apiKey = 'veero_sk_1234567890abcdef';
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

  const handleMockAction = (action: string) => {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = `<div class="flex items-center space-x-2"><div class="w-2 h-2 bg-white rounded-full"></div><span>${action} (UI only)</span></div>`;
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 3000);
  };

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };

  const faqItems = [
    {
      id: 'rotating-vs-sticky',
      question: 'Rotating vs Sticky — when to use each?',
      answer: 'Rotating = frequent IP change for scraping/ban-avoidance; Sticky = keep same IP for logins/carts.'
    },
    {
      id: 'mobile-vs-residential',
      question: 'Mobile vs Residential — what\'s the difference?',
      answer: 'Mobile (SIM) = higher trust/premium; Residential = cheaper/scalable via Jollof hosts.'
    },
    {
      id: 'plan-expiration',
      question: 'Do plans expire?',
      answer: 'Small retail plans: limited/no expiration & some have renewal fees; Bronze/Silver: 60–90 day rollover caps.'
    },
    {
      id: 'quick-test',
      question: 'How do I test quickly?',
      answer: 'Use cURL tab above against https://ip.veero.com/json. Expect your exit IP + country details.'
    },
    {
      id: 'supported-protocols',
      question: 'Supported protocols?',
      answer: 'HTTP/HTTPS and SOCKS5 (choose what your tool/library supports).'
    }
  ];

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
              className="p-2 text-purple-400 transition-colors"
              aria-label="Getting Started (current page)"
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
          <h1 className="text-3xl font-bold text-white mb-2">Getting Started</h1>
          <p className="text-gray-400">Quick setup guide to start using Veero proxies</p>
        </div>

        {/* Quick Connect Card */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-white mb-6">Quick Connect</h2>

          {/* API Key */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-300">API Key</label>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => copyToClipboard('veero_sk_1234567890abcdef', 'API Key')}
                  className="flex items-center space-x-2 px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-sm transition-colors"
                >
                  <Copy size={14} />
                  <span>Copy</span>
                </button>
                <button
                  onClick={() => handleMockAction('Key rotated')}
                  className="flex items-center space-x-2 px-3 py-1 border border-gray-600 hover:border-gray-500 rounded text-sm transition-colors"
                >
                  <RotateCcw size={14} />
                  <span>Rotate</span>
                </button>
                <button
                  onClick={() => handleMockAction('Key disabled')}
                  className="flex items-center space-x-2 px-3 py-1 border border-red-600 text-red-400 hover:bg-red-600/10 rounded text-sm transition-colors"
                >
                  <Shield size={14} />
                  <span>Disable</span>
                </button>
              </div>
            </div>
            <div className="font-mono text-gray-300 bg-gray-800 px-4 py-3 rounded-lg">
              veero_****1234
            </div>
          </div>

          {/* Configuration Selectors */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Protocol</label>
              <select
                value={protocol}
                onChange={(e) => setProtocol(e.target.value as 'HTTP/HTTPS' | 'SOCKS5')}
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
              >
                <option value="HTTP/HTTPS">HTTP/HTTPS</option>
                <option value="SOCKS5">SOCKS5</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Mode</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as 'Rotating' | 'Sticky')}
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
              >
                <option value="Rotating">Rotating</option>
                <option value="Sticky">Sticky</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Network</label>
              <select
                value={network}
                onChange={(e) => setNetwork(e.target.value as 'Residential' | 'Mobile')}
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
              >
                <option value="Residential">Residential</option>
                <option value="Mobile">Mobile</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Geo-targeting</label>
              <select
                disabled
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 py-2 text-gray-500 cursor-not-allowed"
              >
                <option>Coming soon</option>
              </select>
            </div>
          </div>

          {/* Endpoint */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Endpoint</label>
            <div className="font-mono text-gray-300 bg-gray-800 px-4 py-3 rounded-lg border border-gray-600">
              ng.veero.com:10001
            </div>
          </div>

          {/* Proxy String */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-300">Proxy String</label>
              <button
                onClick={() => copyToClipboard(getProxyString(), 'Proxy String')}
                className="flex items-center space-x-2 px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-sm transition-colors"
              >
                <Copy size={14} />
                <span>Copy</span>
              </button>
            </div>
            <div className="font-mono text-sm text-gray-300 bg-gray-800 px-4 py-3 rounded-lg border border-gray-600 break-all">
              {getProxyString()}
            </div>
          </div>

          {/* Code Tabs */}
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <h3 className="text-lg font-semibold text-white">Code Examples</h3>
              <div className="flex bg-gray-800 rounded-lg p-1">
                {['curl', 'python', 'node'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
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
            <div className="relative">
              <button
                onClick={() => copyToClipboard(getCodeSnippet(), 'Code snippet')}
                className="absolute top-4 right-4 flex items-center space-x-2 px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-sm transition-colors z-10"
              >
                <Copy size={14} />
                <span>Copy</span>
              </button>
              <pre className="bg-gray-800 border border-gray-600 rounded-lg p-4 text-sm text-gray-300 overflow-x-auto">
                <code>{getCodeSnippet()}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-white mb-6">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {faqItems.map((item) => (
              <div key={item.id} className="border-b border-gray-700 last:border-b-0 pb-4 last:pb-0">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === item.id ? null : item.id)}
                  className="flex items-center justify-between w-full text-left py-2 hover:text-purple-400 transition-colors"
                >
                  <span className="font-medium text-white">{item.question}</span>
                  {expandedFaq === item.id ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                </button>
                {expandedFaq === item.id && (
                  <div className="mt-2 text-gray-300 text-sm leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Helpful Tips */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Helpful Tips</h2>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
              <p>Sticky sessions use ?session=yourtoken to keep the same IP.</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
              <p>One API key can be used across multiple tools; treat it like a password.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Copy Feedback */}
      {copyFeedback && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2 z-50">
          <Check size={16} />
          <span>{copyFeedback}</span>
        </div>
      )}
    </div>
  );
}