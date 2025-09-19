import React, { useState, useEffect } from 'react';
import { 
  User, 
  BarChart3, 
  Wallet, 
  DollarSign, 
  BookOpen, 
  HelpCircle, 
  ArrowLeft, 
  Plus, 
  Key, 
  Copy, 
  Eye, 
  EyeOff, 
  MoreVertical, 
  Edit, 
  RotateCcw, 
  Ban, 
  X, 
  Calendar,
  Shield,
  Check,
  LogOut
} from 'lucide-react';
import { signOut } from '../lib/supabase';

interface SubKeysPageProps {
  onNavigate: (page: 'dashboard' | 'profile' | 'usage' | 'wallet' | 'pricing' | 'getting-started' | 'support' | 'sub-keys') => void;
}

interface SubKey {
  id: string;
  label: string;
  keyLast4: string;
  fullKey?: string;
  cap: number;
  used: number;
  expiry?: string;
  status: 'Active' | 'Disabled' | 'Expired' | 'Capped';
  ipAllowlist: string[];
  created: string;
}

export default function SubKeysPage({ onNavigate }: SubKeysPageProps) {
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showKeyReveal, setShowKeyReveal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedSubKey, setSelectedSubKey] = useState<SubKey | null>(null);
  const [newKeyGenerated, setNewKeyGenerated] = useState<string | null>(null);
  const [revealedKeys, setRevealedKeys] = useState<Set<string>>(new Set());
  
  // Create form state
  const [createForm, setCreateForm] = useState({
    label: '',
    cap: '',
    expiry: '',
    ipAllowlist: [] as string[],
    newIp: ''
  });

  // Mock data
  const parentRemaining = 45.2;
  const [subKeys, setSubKeys] = useState<SubKey[]>([
    {
      id: '1',
      label: 'Client A - Marketing Team',
      keyLast4: '8f2a',
      cap: 10,
      used: 7.3,
      expiry: '2024-03-15',
      status: 'Active',
      ipAllowlist: ['192.168.1.100', '10.0.0.50'],
      created: '2024-01-15'
    },
    {
      id: '2',
      label: 'Client B - Development',
      keyLast4: '9c4d',
      cap: 5,
      used: 5,
      status: 'Capped',
      ipAllowlist: [],
      created: '2024-01-18'
    },
    {
      id: '3',
      label: 'Client C - Testing',
      keyLast4: '1e7b',
      cap: 15,
      used: 2.1,
      expiry: '2024-02-01',
      status: 'Expired',
      ipAllowlist: ['203.0.113.10'],
      created: '2024-01-10'
    }
  ]);

  const totalAllocated = subKeys.reduce((sum, key) => sum + key.cap, 0);
  const totalUsed = subKeys.reduce((sum, key) => sum + key.used, 0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleCreateSubKey = () => {
    if (!createForm.label || !createForm.cap) return;

    const newKey = `veero_sub_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
    const newSubKey: SubKey = {
      id: (subKeys.length + 1).toString(),
      label: createForm.label,
      keyLast4: newKey.slice(-4),
      fullKey: newKey,
      cap: parseFloat(createForm.cap),
      used: 0,
      expiry: createForm.expiry || undefined,
      status: 'Active',
      ipAllowlist: createForm.ipAllowlist,
      created: new Date().toISOString().split('T')[0]
    };

    setSubKeys([...subKeys, newSubKey]);
    setNewKeyGenerated(newKey);
    setShowCreateModal(false);
    setShowKeyReveal(true);
    
    // Reset form
    setCreateForm({
      label: '',
      cap: '',
      expiry: '',
      ipAllowlist: [],
      newIp: ''
    });
  };

  const handleRevealKey = (keyId: string) => {
    setRevealedKeys(new Set([...revealedKeys, keyId]));
  };

  const handleCopyKey = (key: string, label: string) => {
    navigator.clipboard.writeText(key);
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = `<div class="flex items-center space-x-2"><div class="w-2 h-2 bg-white rounded-full"></div><span>${label} copied!</span></div>`;
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 3000);
  };

  const handleAction = (action: string, subKey: SubKey) => {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = `<div class="flex items-center space-x-2"><div class="w-2 h-2 bg-white rounded-full"></div><span>${action} for ${subKey.label} (mock)</span></div>`;
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 3000);
  };

  const handleAddIp = () => {
    if (createForm.newIp && !createForm.ipAllowlist.includes(createForm.newIp)) {
      setCreateForm({
        ...createForm,
        ipAllowlist: [...createForm.ipAllowlist, createForm.newIp],
        newIp: ''
      });
    }
  };

  const handleRemoveIp = (ip: string) => {
    setCreateForm({
      ...createForm,
      ipAllowlist: createForm.ipAllowlist.filter(item => item !== ip)
    });
  };

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-500/20 text-green-400';
      case 'Disabled': return 'bg-gray-500/20 text-gray-400';
      case 'Expired': return 'bg-red-500/20 text-red-400';
      case 'Capped': return 'bg-yellow-500/20 text-yellow-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const SkeletonCard = () => (
    <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6 animate-pulse">
      <div className="h-4 bg-gray-700 rounded w-1/3 mb-4"></div>
      <div className="h-8 bg-gray-700 rounded w-1/2"></div>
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
              onClick={() => onNavigate('sub-keys')}
              className="p-2 text-purple-400 transition-colors"
              aria-label="Sub-Keys (current page)"
            >
              <Key size={20} />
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Sub-Keys</h1>
            <p className="text-gray-400">Manage API keys for your clients with fixed data caps</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
          >
            <Plus size={18} />
            <span>Create Sub-Key</span>
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {loading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            <>
              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-sm font-medium text-gray-300 mb-2">Parent Remaining</h3>
                <div className="text-3xl font-bold text-purple-400">{parentRemaining} GB</div>
              </div>
              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-sm font-medium text-gray-300 mb-2">Allocated</h3>
                <div className="text-3xl font-bold text-blue-400">{totalAllocated} GB</div>
              </div>
              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-sm font-medium text-gray-300 mb-2">Used</h3>
                <div className="text-3xl font-bold text-green-400">{totalUsed.toFixed(1)} GB</div>
              </div>
              <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
                <h3 className="text-sm font-medium text-gray-300 mb-2">Total Sub-Keys</h3>
                <div className="text-3xl font-bold text-white">{subKeys.length}</div>
              </div>
            </>
          )}
        </div>

        {/* Sub-Keys Table */}
        {subKeys.length === 0 ? (
          <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-12 text-center">
            <Key className="mx-auto text-gray-500 mb-4" size={48} />
            <h3 className="text-xl font-semibold text-white mb-2">No sub-keys yet</h3>
            <p className="text-gray-400 mb-6">Create your first to allocate a fixed GB cap for a client.</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-purple-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 mx-auto"
            >
              <Plus size={18} />
              <span>Create Sub-Key</span>
            </button>
          </div>
        ) : (
          <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Label</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Key</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Cap (GB)</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Used / Remaining</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Expiry</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Status</th>
                    <th className="text-left py-3 px-4 text-gray-300 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subKeys.map((subKey) => (
                    <tr key={subKey.id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                      <td className="py-3 px-4 text-white font-medium">{subKey.label}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-gray-300">
                            {revealedKeys.has(subKey.id) ? `****${subKey.keyLast4}` : '••••••••'}
                          </span>
                          {!revealedKeys.has(subKey.id) ? (
                            <button
                              onClick={() => handleRevealKey(subKey.id)}
                              className="text-blue-400 hover:text-blue-300 text-sm"
                            >
                              Reveal once
                            </button>
                          ) : (
                            <button
                              onClick={() => handleCopyKey(`veero_sub_****${subKey.keyLast4}`, 'Sub-key')}
                              className="p-1 text-gray-400 hover:text-white transition-colors"
                            >
                              <Copy size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-white">{subKey.cap}</td>
                      <td className="py-3 px-4">
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">{subKey.used.toFixed(1)} / {(subKey.cap - subKey.used).toFixed(1)} GB</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-purple-600 to-purple-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${Math.min((subKey.used / subKey.cap) * 100, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-400">{subKey.expiry || '—'}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(subKey.status)}`}>
                          {subKey.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => {
                              setSelectedSubKey(subKey);
                              setShowDetailsModal(true);
                            }}
                            className="p-1 text-gray-400 hover:text-white transition-colors"
                            title="View Details"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => handleAction('Key rotated', subKey)}
                            className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                            title="Rotate Key"
                          >
                            <RotateCcw size={16} />
                          </button>
                          <button
                            onClick={() => handleAction('Key disabled', subKey)}
                            className="p-1 text-red-400 hover:text-red-300 transition-colors"
                            title="Disable Key"
                          >
                            <Ban size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Create Sub-Key Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowCreateModal(false)}
          ></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-md border border-gray-700/50 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Create Sub-Key</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Label *</label>
                <input
                  type="text"
                  value={createForm.label}
                  onChange={(e) => setCreateForm({ ...createForm, label: e.target.value })}
                  placeholder="e.g., Client A - Marketing Team"
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Cap (GB) *</label>
                <input
                  type="number"
                  value={createForm.cap}
                  onChange={(e) => setCreateForm({ ...createForm, cap: e.target.value })}
                  placeholder="10"
                  max={parentRemaining}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                />
                <p className="text-xs text-gray-400 mt-1">Max: {parentRemaining} GB (your remaining balance)</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Expiry (Optional)</label>
                <input
                  type="date"
                  value={createForm.expiry}
                  onChange={(e) => setCreateForm({ ...createForm, expiry: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">IP Allowlist (Optional)</label>
                <div className="flex space-x-2 mb-2">
                  <input
                    type="text"
                    value={createForm.newIp}
                    onChange={(e) => setCreateForm({ ...createForm, newIp: e.target.value })}
                    placeholder="192.168.1.100"
                    className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                  />
                  <button
                    onClick={handleAddIp}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
                  >
                    Add
                  </button>
                </div>
                {createForm.ipAllowlist.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {createForm.ipAllowlist.map((ip) => (
                      <span
                        key={ip}
                        className="inline-flex items-center px-2 py-1 bg-gray-700 rounded text-sm"
                      >
                        {ip}
                        <button
                          onClick={() => handleRemoveIp(ip)}
                          className="ml-2 text-gray-400 hover:text-white"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 border border-gray-600 text-gray-300 py-3 rounded-lg hover:border-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateSubKey}
                disabled={!createForm.label || !createForm.cap}
                className="flex-1 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Sub-Key
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Key Reveal Modal */}
      {showKeyReveal && newKeyGenerated && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-md border border-gray-700/50 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="text-green-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Sub-Key Created!</h3>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4 mb-4">
                <p className="text-amber-400 text-sm">
                  ⚠️ This key will only be shown once. Copy and store securely.
                </p>
              </div>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-gray-300 break-all">{newKeyGenerated}</span>
                <button
                  onClick={() => handleCopyKey(newKeyGenerated, 'Sub-key')}
                  className="ml-2 p-2 text-purple-400 hover:text-purple-300 transition-colors"
                >
                  <Copy size={16} />
                </button>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => handleCopyKey(newKeyGenerated, 'Sub-key')}
                className="flex-1 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Copy Key
              </button>
              <button
                onClick={() => {
                  setShowKeyReveal(false);
                  setNewKeyGenerated(null);
                }}
                className="flex-1 border border-gray-600 text-gray-300 py-3 rounded-lg hover:border-gray-500 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Key Details Modal */}
      {showDetailsModal && selectedSubKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowDetailsModal(false)}
          ></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-lg border border-gray-700/50 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">{selectedSubKey.label}</h3>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-400">Status:</span>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedSubKey.status)}`}>
                  {selectedSubKey.status}
                </span>
              </div>
              
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Usage:</span>
                  <span className="text-white">{selectedSubKey.used.toFixed(1)} / {selectedSubKey.cap} GB</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-purple-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((selectedSubKey.used / selectedSubKey.cap) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-400">Expiry:</span>
                <span className="text-white">{selectedSubKey.expiry || 'No expiry'}</span>
              </div>
              
              <div>
                <span className="text-gray-400 block mb-2">IP Allowlist:</span>
                {selectedSubKey.ipAllowlist.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedSubKey.ipAllowlist.map((ip) => (
                      <span key={ip} className="px-2 py-1 bg-gray-700 rounded text-sm text-white">
                        {ip}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-gray-500 text-sm">No restrictions</span>
                )}
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => handleAction('Cap edited', selectedSubKey)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-600 rounded-lg text-gray-300 hover:border-gray-500 transition-colors"
              >
                <Edit size={16} />
                <span>Edit Cap</span>
              </button>
              <button
                onClick={() => handleAction('Key rotated', selectedSubKey)}
                className="flex items-center space-x-2 px-4 py-2 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600/10 transition-colors"
              >
                <RotateCcw size={16} />
                <span>Rotate Key</span>
              </button>
              <button
                onClick={() => handleAction('Key disabled', selectedSubKey)}
                className="flex items-center space-x-2 px-4 py-2 border border-red-600 text-red-400 rounded-lg hover:bg-red-600/10 transition-colors"
              >
                <Ban size={16} />
                <span>Disable</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}