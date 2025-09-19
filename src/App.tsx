import React, { useState, useEffect } from 'react';
import { ChevronRight, User, X, Mail, Lock, Eye, EyeOff, UserPlus, Check } from 'lucide-react';
import { signUp, signIn, signOut } from './lib/supabase';
import { useAuth } from './hooks/useAuth';
import { stripeProducts, getRegularPlans } from './stripe-config';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import CheckoutSuccess from './components/CheckoutSuccess';

function App() {
  const { user, loading } = useAuth();
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [pricingVisible, setPricingVisible] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'residential' | 'mobile'>('residential');
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [showCreateAccountModal, setShowCreateAccountModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Check if we're on the success page
  const isSuccessPage = window.location.pathname === '/success';

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      // Show "What is Veero?" section when user scrolls down
      if (window.scrollY > 200) {
        setIsVisible(true);
      }
      // Show pricing section when user scrolls further
      if (window.scrollY > 600) {
        setPricingVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);
    
    signIn(email, password)
      .then(({ data, error }) => {
        if (error) {
          setAuthError(error.message);
        } else {
          // Success - close modal and reset form
          setShowSignInModal(false);
          setEmail('');
          setPassword('');
        }
      })
      .finally(() => {
        setAuthLoading(false);
      });
  };

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match');
      return;
    }
    
    setAuthLoading(true);
    setAuthError(null);
    
    signUp(email, password, firstName, lastName)
      .then(({ data, error }) => {
        if (error) {
          setAuthError(error.message);
        } else {
          // Success - close modal and reset form
          setShowCreateAccountModal(false);
          setEmail('');
          setPassword('');
          setFirstName('');
          setLastName('');
          setConfirmPassword('');
          // Show success message or redirect
          alert('Account created successfully! Please check your email to verify your account.');
        }
      })
      .finally(() => {
        setAuthLoading(false);
      });
  };

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };

  // Show success page if on success route
  if (isSuccessPage) {
    return <CheckoutSuccess />;
  }

  // Show dashboard for authenticated users
  if (user) {
    // Check if user is admin
    if (user.email === 'abysiacgl@gmail.com') {
      return <AdminDashboard />;
    }
    return <Dashboard />;
  }

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const switchToSignIn = () => {
    setShowCreateAccountModal(false);
    setShowSignInModal(true);
    setAuthError(null);
  };

  const switchToCreateAccount = () => {
    setShowSignInModal(false);
    setShowCreateAccountModal(true);
    setAuthError(null);
  };

  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Get plans from stripe config
  const getPlansForDisplay = (type: 'residential' | 'mobile') => {
    // Get regular plans (starter, pro, growth, enterprise) - exclude distributor plans
    const regularPlans = getRegularPlans(type);
    
    return regularPlans.map(product => ({
      name: product.name.replace(` ${type === 'residential' ? 'Residential' : 'Mobile'} Proxy Plan`, ''),
      data: product.data,
      price: product.price > 0 ? `$${product.price}` : 'Contact Sales',
      perGb: `$${product.perGBPrice.toFixed(2)}/GB`,
      billing: product.mode === 'subscription' ? 'Monthly' : 'One-time',
      category: product.category,
      priceId: product.priceId,
      bonusGB: product.bonusGB || 0
    }));
  };

  const residentialPlans = getPlansForDisplay('residential');
  const mobilePlans = getPlansForDisplay('mobile');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden">
      {/* Purple gradient background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gradient-to-tl from-purple-600/20 via-purple-500/10 to-transparent rounded-full blur-3xl transform translate-x-1/3 translate-y-1/3"></div>
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-violet-500/15 to-transparent rounded-full blur-2xl transform translate-x-1/4"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold text-white">
            Veero
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors duration-200">
              Features
            </a>
            <a href="#acceptable-use" className="text-gray-300 hover:text-white transition-colors duration-200">
              Acceptable Use
            </a>
            <button onClick={scrollToPricing} className="text-gray-300 hover:text-white transition-colors duration-200">
              Pricing
            </button>
          </div>

          {/* Sign In Button */}
          {user ? (
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">
                Welcome, {user.user_metadata?.first_name || user.email}
              </span>
              <button 
                onClick={handleSignOut}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-600 rounded-full text-gray-300 hover:text-white hover:border-gray-400 transition-all duration-200"
              >
                <span>Sign out</span>
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setShowSignInModal(true)}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-600 rounded-full text-gray-300 hover:text-white hover:border-gray-400 transition-all duration-200"
            >
              <User size={16} />
              <span>Sign in</span>
            </button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 px-6 pt-16 pb-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            <span className="text-white">Africa's Largest</span>
            <br />
            <span className="text-white">Residential & Mobile Proxy</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              Network
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-300 mb-6 leading-relaxed max-w-3xl mx-auto">
            Fast, clean Nigerian & African IPs. Plug-and-play access with one copy-paste API key.
          </p>

          {/* Pricing Line */}
          <p className="text-lg text-gray-400 mb-12">
            Simple pricing — for as low as, <span className="text-purple-400 font-semibold">$0.99/GB</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button onClick={scrollToPricing} className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 rounded-full text-white font-semibold hover:from-purple-700 hover:to-purple-600 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
              <span>See Pricing</span>
              <ChevronRight size={18} />
            </button>
            {!user && (
              <button 
                onClick={() => setShowSignInModal(true)}
                className="px-8 py-4 border border-gray-600 rounded-full text-gray-300 hover:text-white hover:border-gray-400 transition-all duration-200 transform hover:scale-105"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </main>

      {/* What is Veero Section */}
      <section className={`relative z-10 px-6 py-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            What is Veero?
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-16 max-w-3xl mx-auto">
            Veero is Africa's largest residential proxy network. We provide fast, clean Nigerian & African IPs, 
            giving you unique access to the continent's biggest proxy edge. Our system is built to be simple — 
            one copy-paste API key, instant setup.
          </p>

          {/* How It Works */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-white mb-8">How It Works</h3>
            
            <div className="space-y-6 max-w-2xl mx-auto">
              <div className="flex items-start space-x-4 text-left">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  1
                </div>
                <p className="text-gray-300 text-lg">Sign up for an account.</p>
              </div>
              
              <div className="flex items-start space-x-4 text-left">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  2
                </div>
                <p className="text-gray-300 text-lg">Copy your proxy API key from the dashboard.</p>
              </div>
              
              <div className="flex items-start space-x-4 text-left">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  3
                </div>
                <p className="text-gray-300 text-lg">Paste it into your app, bot, or tool — you're online.</p>
              </div>
            </div>
          </div>

          {/* Callout Line */}
          <p className="text-sm text-gray-400 max-w-4xl mx-auto leading-relaxed">
            Stay subscribed and enjoy exclusive monthly data bonuses. ✨ Starter plans are one-time purchases with no expiration. Monthly subscriptions auto-renew. 
            Need 1TB+? <button className="text-purple-400 hover:text-purple-300 underline">Contact sales</button> for Gold tier pricing.
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className={`relative z-10 px-6 py-20 transition-all duration-1000 ${pricingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Simple Pricing
            </h2>
            <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto">
              Choose the perfect plan for your needs. All plans include premium proxy access with no hidden fees.
            </p>

            {/* Plan Type Toggle */}
            <div className="inline-flex bg-gray-800/50 rounded-full p-1 border border-gray-700">
              <button
                onClick={() => setSelectedPlan('residential')}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  selectedPlan === 'residential'
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Residential
              </button>
              <button
                onClick={() => setSelectedPlan('mobile')}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  selectedPlan === 'mobile'
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Mobile
              </button>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {(selectedPlan === 'residential' ? residentialPlans : mobilePlans).map((plan, index) => (
              <div
                key={plan.name}
                className={`bg-gray-900/50 border rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-200 transform hover:scale-105 ${
                  plan.category === 'pro' ? 'border-purple-500/50 bg-gradient-to-b from-purple-600/10 to-purple-500/5' : 'border-gray-700/50'
                }`}
              >
                {plan.category === 'pro' && (
                  <div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-white mb-1">{plan.price}</div>
                  <div className="text-gray-400 mb-2">{plan.data}</div>
                  <div className="text-sm text-purple-400">{plan.perGb} • {plan.billing}</div>
                  {plan.bonusGB > 0 && (
                    <div className="text-sm text-green-400 mt-1">+{plan.bonusGB}GB bonus</div>
                  )}
                </div>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center space-x-3">
                    <Check size={16} className="text-purple-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">Premium {selectedPlan} proxies</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check size={16} className="text-purple-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">99.9% uptime guarantee</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check size={16} className="text-purple-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">24/7 support</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check size={16} className="text-purple-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">
                      {plan.bonusGB > 0 ? `+${plan.bonusGB}GB bonus included` : 'Instant activation'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setShowSignInModal(true)}
                  className={`w-full font-semibold py-3 rounded-full transition-all duration-200 transform hover:scale-105 ${
                    plan.category === 'pro'
                      ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white hover:from-purple-700 hover:to-purple-600 shadow-lg hover:shadow-purple-500/25'
                      : 'border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="text-center">
            <p className="text-sm text-gray-400 max-w-4xl mx-auto leading-relaxed">
              ✨ Starter plans are one-time purchases with no expiration. Monthly subscriptions include bonus data. 
              Need 1TB+? <button className="text-purple-400 hover:text-purple-300 underline">Contact sales</button> for distributor pricing.
            </p>
          </div>
        </div>
      </section>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-6 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center space-x-4 bg-gray-900/90 backdrop-blur-lg rounded-full px-6 py-3 border border-gray-700">
          <a href="#features" className="text-gray-300 hover:text-white transition-colors">
            Features
          </a>
          <span className="text-gray-600">|</span>
          <button onClick={scrollToPricing} className="text-gray-300 hover:text-white transition-colors">
            Pricing
          </button>
        </div>
      </div>

      {/* Sign In Modal */}
      {showSignInModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowSignInModal(false)}
          ></div>
          
          {/* Modal */}
          <div className="relative bg-[#1a1f2e] rounded-2xl p-8 w-full max-w-md border border-gray-700/50 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setShowSignInModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Welcome back</h2>
              <p className="text-gray-400">Sign in to your Veero account</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSignIn} className="space-y-6">
              {/* Error Message */}
              {authError && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                  <p className="text-red-400 text-sm">{authError}</p>
                </div>
              )}

              {/* Email Field */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#2a3441] border border-gray-600 rounded-lg pl-12 pr-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <Lock size={18} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#2a3441] border border-gray-600 rounded-lg pl-12 pr-12 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <button
                  type="button"
                  className="text-sm text-gray-400 hover:text-purple-400 transition-colors"
                >
                  Forgot password?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold py-4 rounded-lg hover:from-purple-700 hover:to-purple-600 transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-purple-500/25"
              >
                {authLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>

            {/* Create Account Link */}
            <div className="mt-8 text-center">
              <p className="text-gray-400 mb-2">Don't have an account?</p>
              <button
                type="button"
                onClick={switchToCreateAccount}
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                Create account
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Create Account Modal */}
      {showCreateAccountModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowCreateAccountModal(false)}
          ></div>
          
          {/* Modal */}
          <div className="relative bg-[#1a1f2e] rounded-2xl p-8 w-full max-w-md border border-gray-700/50 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setShowCreateAccountModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Create account</h2>
              <p className="text-gray-400">Get started with Veero proxies</p>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateAccount} className="space-y-6">
              {/* Error Message */}
              {authError && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                  <p className="text-red-400 text-sm">{authError}</p>
                </div>
              )}

              {/* Name Fields Row */}
              <div className="grid grid-cols-2 gap-4">
                {/* First Name Field */}
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <User size={18} />
                  </div>
                  <input
                    type="text"
                    placeholder="First name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-[#2a3441] border border-gray-600 rounded-lg pl-12 pr-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    required
                  />
                </div>

                {/* Last Name Field */}
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <User size={18} />
                  </div>
                  <input
                    type="text"
                    placeholder="Last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-[#2a3441] border border-gray-600 rounded-lg pl-12 pr-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#2a3441] border border-gray-600 rounded-lg pl-12 pr-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <Lock size={18} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#2a3441] border border-gray-600 rounded-lg pl-12 pr-12 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Confirm Password Field */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <Lock size={18} />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-[#2a3441] border border-gray-600 rounded-lg pl-12 pr-12 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Create Account Button */}
              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold py-4 rounded-lg hover:from-purple-700 hover:to-purple-600 transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-purple-500/25"
              >
                {authLoading ? 'Creating account...' : 'Create account'}
              </button>
            </form>

            {/* Terms and Privacy */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-400">
                By creating an account, you agree to our{' '}
                <button className="text-purple-400 hover:text-purple-300 transition-colors">
                  Terms of Service
                </button>
                {' '}and{' '}
                <button className="text-purple-400 hover:text-purple-300 transition-colors">
                  Privacy Policy
                </button>
              </p>
            </div>

            {/* Sign In Link */}
            <div className="mt-8 text-center">
              <p className="text-gray-400 mb-2">Already have an account?</p>
              <button
                type="button"
                onClick={switchToSignIn}
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                Sign in
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;