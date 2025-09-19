import React, { useState } from 'react';
import { User, BarChart3, Wallet, DollarSign, BookOpen, HelpCircle, ArrowLeft, Check, X, LogOut } from 'lucide-react';
import { signOut } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { stripeProducts, getProductsByType, getProductsByCategory, getRegularPlans, getDistributorPlans, StripeProduct } from '../stripe-config';
import { createCheckoutSession } from '../lib/stripe';

interface PricingPageProps {
  onNavigate: (page: 'dashboard' | 'profile' | 'usage' | 'wallet' | 'pricing' | 'getting-started' | 'support') => void;
}

export default function PricingPage({ onNavigate }: PricingPageProps) {
  const { user } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<'residential' | 'mobile'>('residential');
  const [planType, setPlanType] = useState<'regular' | 'distributor'>('regular');
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<StripeProduct | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  // Get products based on current selection
  const getFilteredProducts = () => {
    if (planType === 'distributor') {
      return getDistributorPlans(selectedPlan);
    } else {
      // Regular plans
      return getRegularPlans(selectedPlan);
    }
  };

  const handleGetStarted = (product: StripeProduct) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleCheckout = async (product: StripeProduct) => {
    setCheckoutLoading(true);
    setShowModal(false);
    
    try {
      const { sessionId, url } = await createCheckoutSession({
        price_id: product.priceId,
        success_url: `${window.location.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: window.location.href,
        mode: product.mode,
      });

      // Redirect to Stripe Checkout
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      const toast = document.createElement('div');
      toast.className = 'fixed bottom-4 right-4 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
      toast.innerHTML = `<div class="flex items-center space-x-2"><div class="w-2 h-2 bg-white rounded-full"></div><span>Checkout failed. Please try again.</span></div>`;
      document.body.appendChild(toast);
      setTimeout(() => document.body.removeChild(toast), 3000);
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };

  const currentProducts = getFilteredProducts();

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
              className="p-2 text-purple-400 transition-colors"
              aria-label="Pricing (current page)"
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

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Pricing</h1>
          <p className="text-gray-400">Choose the perfect plan for your proxy needs</p>
        </div>

        {/* Bundle Type Toggle */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex bg-gray-800/50 rounded-full p-1 border border-gray-700">
            <button
              onClick={() => setPlanType('regular')}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-200 text-sm ${
                planType === 'regular'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Regular Plans
            </button>
            <button
              onClick={() => setPlanType('distributor')}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-200 text-sm ${
                planType === 'distributor'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Distributor
            </button>
          </div>
        </div>

        {/* Network Type Toggle */}
        <div className="flex justify-center mb-8">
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

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {currentProducts.map((product) => (
            <div
              key={product.id}
              className={`bg-gray-900/50 border rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-200 transform hover:scale-105 ${
                product.category === 'pro' || product.tier === 'silver' ? 'border-purple-500/50 bg-gradient-to-b from-purple-600/10 to-purple-500/5' : 'border-gray-700/50'
              }`}
            >
              {(product.category === 'pro' || product.tier === 'silver') && (
                <div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4">
                  {product.category === 'pro' ? 'Most Popular' : 'Best Value'}
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {product.name.replace(` ${product.type === 'residential' ? 'Residential' : 'Mobile'} Proxy Plan`, '')}
                </h3>
                <div className="text-3xl font-bold text-white mb-1">
                  {product.price > 0 ? `$${product.price}` : 'Contact Sales'}
                </div>
                <div className="text-gray-400 mb-2">
                  {product.data}
                  {product.bonusGB && <span className="text-green-400 ml-2">+{product.bonusGB}GB bonus</span>}
                </div>
                <div className="text-sm text-purple-400">
                  ${product.perGBPrice.toFixed(product.perGBPrice < 1 ? 3 : 2)}/GB • {product.mode === 'subscription' ? 'Monthly' : 'One-time'}
                </div>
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
                    {product.bonusGB ? `${product.bonusGB}GB bonus included` : 'Instant activation'}
                  </span>
                </div>
                {planType === 'distributor' && ['bronze', 'silver', 'gold'].includes(product.category) && (
                  <div className="flex items-center space-x-3">
                    <Check size={16} className="text-purple-400 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">Bulk distributor pricing</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleGetStarted(product)}
                disabled={checkoutLoading}
                className={`w-full font-semibold py-3 rounded-full transition-all duration-200 transform hover:scale-105 ${
                  product.category === 'pro' || product.tier === 'silver'
                    ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white hover:from-purple-700 hover:to-purple-600 shadow-lg hover:shadow-purple-500/25'
                    : 'bg-gray-800 border border-gray-600 text-white hover:border-gray-500'
                } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
                aria-label={`Get started with ${product.name} plan`}
              >
                {checkoutLoading ? 'Processing...' : (product.price > 0 ? (user ? 'Buy Now' : 'Get Started') : 'Contact Sales')}
              </button>
            </div>
          ))}
        </div>

        {/* Contact Sales for 1TB */}
        <div className="text-center mb-8">
          <button className="text-purple-400 hover:text-purple-300 transition-colors">
            Need 1TB+? Contact sales for Gold distributor pricing
          </button>
        </div>

        {/* Footnote */}
        <div className="text-center">
          {user && (
            <p className="text-lg text-purple-400 mb-4 font-medium">
              Stay subscribed and enjoy exclusive monthly data bonuses.
            </p>
          )}
          <p className="text-sm text-gray-400 max-w-4xl mx-auto leading-relaxed">
            {planType === 'regular' 
              ? "✨ Starter plans are one-time purchases with no expiration. Monthly subscriptions auto-renew."
              : "✨ Distributor tiers offer bulk pricing for resellers and high-volume users with great rates."
            }
          </p>
        </div>
      </div>

      {/* Get Started Modal */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          ></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-8 w-full max-w-md border border-gray-700/50 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Plan Summary</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Plan:</span>
                <span className="text-white font-semibold">{selectedProduct.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Data:</span>
                <span className="text-white">
                  {selectedProduct.data}
                  {selectedProduct.bonusGB && <span className="text-green-400 ml-2">+{selectedProduct.bonusGB}GB</span>}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Network:</span>
                <span className="text-white capitalize">{selectedProduct.type}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Price:</span>
                <span className="text-white font-bold text-xl flex flex-col items-end">
                  {selectedProduct.price > 0 ? `$${selectedProduct.price}` : 'Contact Sales'}
                  <span className="text-sm text-purple-400 font-normal">
                    ${selectedProduct.perGBPrice.toFixed(selectedProduct.perGBPrice < 1 ? 3 : 2)}/GB
                  </span>
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Billing:</span>
                <span className="text-purple-400">
                  {selectedProduct.mode === 'subscription' ? 'Monthly' : 'One-time'}
                </span>
              </div>
            </div>
            
            <button
              onClick={() => handleCheckout(selectedProduct)}
              disabled={checkoutLoading || selectedProduct.price === 0}
              className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold py-4 rounded-lg hover:from-purple-700 hover:to-purple-600 transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {checkoutLoading ? 'Processing...' : (selectedProduct.price > 0 ? 'Proceed to Checkout' : 'Contact Sales')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}