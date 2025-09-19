import React, { useState, useEffect } from 'react';
import { User, Upload, Save, ArrowLeft, BarChart3, Wallet, DollarSign, BookOpen, HelpCircle, LogOut } from 'lucide-react';
import { signOut } from '../lib/supabase';

interface ProfilePageProps {
  onNavigate: (page: 'dashboard' | 'profile' | 'usage' | 'wallet') => void;
  distributorMode: boolean;
  setDistributorMode: (enabled: boolean) => void;
}

export default function ProfilePage({ onNavigate, distributorMode, setDistributorMode }: ProfilePageProps) {
  const [displayName, setDisplayName] = useState('John Doe');
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const [country, setCountry] = useState('United States');
  const [timezone, setTimezone] = useState('America/New_York');
  const [hasChanges, setHasChanges] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);

  // Track initial values to detect changes
  const [initialValues] = useState({
    displayName: 'John Doe',
    phone: '',
    countryCode: '+1',
    country: 'United States',
    timezone: 'America/New_York'
  });

  useEffect(() => {
    const changed = 
      displayName !== initialValues.displayName ||
      phone !== initialValues.phone ||
      countryCode !== initialValues.countryCode ||
      country !== initialValues.country ||
      timezone !== initialValues.timezone;
    
    setHasChanges(changed);
  }, [displayName, phone, countryCode, country, timezone, initialValues]);

  const handleSave = () => {
    // Mock save - just show toast
    setShowSaveToast(true);
    setTimeout(() => setShowSaveToast(false), 3000);
    
    // Reset change tracking
    setHasChanges(false);
  };

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };

  const countries = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 
    'Nigeria', 'South Africa', 'Kenya', 'Ghana', 'Egypt'
  ];

  const timezones = [
    'America/New_York', 'America/Los_Angeles', 'America/Chicago', 'America/Denver',
    'Europe/London', 'Europe/Berlin', 'Europe/Paris', 'Africa/Lagos', 
    'Africa/Johannesburg', 'Africa/Nairobi', 'Africa/Accra', 'Africa/Cairo'
  ];

  const countryCodes = [
    '+1', '+44', '+49', '+33', '+234', '+27', '+254', '+233', '+20'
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
              className="p-2 text-purple-400 transition-colors"
              aria-label="Profile (current page)"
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
              onClick={handleSignOut}
              className="p-2 text-gray-400 hover:text-white transition-colors"
              aria-label="Sign out"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Profile</h1>
          <p className="text-gray-400">Manage your account information and preferences</p>
        </div>

        {/* Profile Form Card */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-8">
          <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-6">
            {/* Avatar Section */}
            <div className="flex items-center space-x-6 pb-6 border-b border-gray-700">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                JD
              </div>
              <button
                type="button"
                className="flex items-center space-x-2 px-4 py-2 border border-gray-600 rounded-lg text-gray-300 hover:text-white hover:border-gray-500 transition-colors"
                aria-label="Upload new avatar"
              >
                <Upload size={16} />
                <span>Upload</span>
              </button>
            </div>

            {/* Display Name */}
            <div>
              <label htmlFor="displayName" className="block text-sm font-medium text-gray-300 mb-2">
                Display Name *
              </label>
              <input
                id="displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                required
              />
            </div>

            {/* Email (Read-only) */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value="john.doe@example.com"
                readOnly
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-gray-400 cursor-not-allowed"
              />
              <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                Phone
              </label>
              <div className="flex space-x-3">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                  aria-label="Country code"
                >
                  {countryCodes.map(code => (
                    <option key={code} value={code}>{code}</option>
                  ))}
                </select>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="555-0123"
                  className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                />
              </div>
            </div>

            {/* Country */}
            <div>
              <label htmlFor="country" className="block text-sm font-medium text-gray-300 mb-2">
                Country
              </label>
              <select
                id="country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
              >
                {countries.map(countryName => (
                  <option key={countryName} value={countryName}>{countryName}</option>
                ))}
              </select>
            </div>

            {/* Timezone */}
            <div>
              <label htmlFor="timezone" className="block text-sm font-medium text-gray-300 mb-2">
                Timezone
              </label>
              <select
                id="timezone"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
              >
                {timezones.map(tz => (
                  <option key={tz} value={tz}>{tz}</option>
                ))}
              </select>
            </div>

            {/* Save Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={!hasChanges}
                className={`w-full font-semibold py-3 rounded-lg transition-all duration-200 ${
                  hasChanges
                    ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white hover:from-purple-700 hover:to-purple-600 transform hover:scale-[1.02] shadow-lg hover:shadow-purple-500/25'
                    : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                }`}
                aria-label="Save profile changes"
              >
                <div className="flex items-center justify-center space-x-2">
                  <Save size={16} />
                  <span>Save Changes</span>
                </div>
              </button>
            </div>
          </form>
        </div>

        {/* Modes Section */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-8 mt-6">
          <h2 className="text-xl font-semibold text-white mb-6">Modes</h2>
          
          <div className="space-y-6">
            {/* Distributor Mode */}
            <div className="flex items-start justify-between">
              <div className="flex-1 mr-6">
                <h3 className="text-lg font-medium text-white mb-2">Distributor Mode</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Turn on Distributor Mode to create sub-API keys with fixed data caps for your clients. 
                  Usage is deducted from your balance.
                </p>
              </div>
              <button
                onClick={() => setDistributorMode(!distributorMode)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  distributorMode ? 'bg-purple-600' : 'bg-gray-600'
                }`}
                aria-label={`${distributorMode ? 'Disable' : 'Enable'} distributor mode`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    distributorMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            
            {distributorMode && (
              <div className="mt-4 p-4 bg-purple-600/10 border border-purple-500/20 rounded-lg">
                <p className="text-purple-400 text-sm">
                  ✨ Distributor Mode is now active! You can create sub-keys from the Sub-Keys tab.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Save Toast */}
      {showSaveToast && (
        <div className="fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 animate-fade-in">
          <div className="w-2 h-2 bg-white rounded-full"></div>
          <span>Saved (UI only)</span>
        </div>
      )}
    </div>
  );
}