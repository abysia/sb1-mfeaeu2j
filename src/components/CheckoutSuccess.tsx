import React, { useEffect, useState } from 'react';
import { CheckCircle, ArrowLeft, Home } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function CheckoutSuccess() {
  const { user } = useAuth();
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    // Get session ID from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const sessionIdParam = urlParams.get('session_id');
    setSessionId(sessionIdParam);
  }, []);

  const handleGoToDashboard = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="text-green-400" size={48} />
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-white mb-4">Payment Successful!</h1>
        <p className="text-gray-400 mb-8 leading-relaxed">
          Thank you for your purchase. Your proxy plan has been activated and you can start using it immediately.
        </p>

        {/* Session Info */}
        {sessionId && (
          <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 mb-8">
            <p className="text-sm text-gray-400 mb-2">Transaction ID</p>
            <p className="font-mono text-xs text-gray-300 break-all">{sessionId}</p>
          </div>
        )}

        {/* User Info */}
        {user && (
          <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 mb-8">
            <p className="text-sm text-gray-400 mb-2">Account</p>
            <p className="text-white">{user.email}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleGoToDashboard}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold py-4 rounded-lg hover:from-purple-700 hover:to-purple-600 transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-purple-500/25"
          >
            <div className="flex items-center justify-center space-x-2">
              <Home size={18} />
              <span>Go to Dashboard</span>
            </div>
          </button>
          
          <button
            onClick={() => window.history.back()}
            className="w-full border border-gray-600 text-gray-300 font-medium py-4 rounded-lg hover:border-gray-500 hover:text-white transition-colors"
          >
            <div className="flex items-center justify-center space-x-2">
              <ArrowLeft size={18} />
              <span>Go Back</span>
            </div>
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-sm text-gray-500">
          <p>Need help? Contact our support team at support@veero.com</p>
        </div>
      </div>
    </div>
  );
}