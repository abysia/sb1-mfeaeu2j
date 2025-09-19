import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  Search, 
  ArrowLeft,
  Eye,
  Clock,
  User,
  Tag,
  AlertCircle,
  CheckCircle,
  X,
  Send,
  LogOut
} from 'lucide-react';
import { signOut } from '../lib/supabase';

interface Ticket {
  id: string;
  subject: string;
  user: string;
  category: 'Technical' | 'Billing' | 'Sales' | 'Abuse';
  status: 'Open' | 'Pending' | 'Closed';
  created: string;
  lastReply: string;
  messages: Array<{
    id: string;
    sender: 'user' | 'admin';
    message: string;
    timestamp: string;
  }>;
}

export default function AdminSupportPage({ onBack }: { onBack: () => void }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [replyMessage, setReplyMessage] = useState('');

  // Mock tickets data (last 7 days)
  const [tickets] = useState<Ticket[]>([
    {
      id: 'T-001',
      subject: 'Connection timeout issues with residential proxies',
      user: 'john.doe@example.com',
      category: 'Technical',
      status: 'Open',
      created: '2024-01-20',
      lastReply: '2024-01-20 11:15',
      messages: [
        { id: '1', sender: 'user', message: 'I\'m experiencing frequent timeouts when connecting to residential proxies. The connection drops after 30 seconds consistently.', timestamp: '2024-01-20 10:30' },
        { id: '2', sender: 'admin', message: 'Thanks for reaching out. We\'re investigating this issue. Can you provide your API key (last 4 digits) and the specific endpoints you\'re trying to reach?', timestamp: '2024-01-20 11:15' }
      ]
    },
    {
      id: 'T-002',
      subject: 'Billing question about plan upgrade',
      user: 'jane.smith@company.com',
      category: 'Billing',
      status: 'Closed',
      created: '2024-01-19',
      lastReply: '2024-01-19 15:00',
      messages: [
        { id: '1', sender: 'user', message: 'How do I upgrade from Pro to Enterprise plan? Will I lose my remaining data?', timestamp: '2024-01-19 14:20' },
        { id: '2', sender: 'admin', message: 'You can upgrade directly from your dashboard. Go to Pricing and select your new plan. Your remaining data will carry over.', timestamp: '2024-01-19 14:45' },
        { id: '3', sender: 'user', message: 'Perfect, thank you! Upgraded successfully.', timestamp: '2024-01-19 15:00' }
      ]
    },
    {
      id: 'T-003',
      subject: 'API key rotation help needed',
      user: 'mike.wilson@startup.io',
      category: 'Technical',
      status: 'Pending',
      created: '2024-01-18',
      lastReply: '2024-01-18 09:00',
      messages: [
        { id: '1', sender: 'user', message: 'Need help understanding how key rotation works. Do I need to update my applications immediately?', timestamp: '2024-01-18 09:00' }
      ]
    },
    {
      id: 'T-004',
      subject: 'Request for enterprise pricing',
      user: 'sarah.johnson@corp.com',
      category: 'Sales',
      status: 'Open',
      created: '2024-01-17',
      lastReply: '2024-01-17 16:30',
      messages: [
        { id: '1', sender: 'user', message: 'We need 2TB+ monthly. Can you provide custom enterprise pricing?', timestamp: '2024-01-17 16:30' }
      ]
    },
    {
      id: 'T-005',
      subject: 'Suspicious activity report',
      user: 'alex.brown@agency.com',
      category: 'Abuse',
      status: 'Open',
      created: '2024-01-16',
      lastReply: '2024-01-16 13:45',
      messages: [
        { id: '1', sender: 'user', message: 'I noticed unusual traffic patterns on my account. Can you help investigate?', timestamp: '2024-01-16 13:45' }
      ]
    },
    {
      id: 'T-006',
      subject: 'Mobile proxy performance issues',
      user: 'lisa.davis@marketing.com',
      category: 'Technical',
      status: 'Pending',
      created: '2024-01-15',
      lastReply: '2024-01-15 10:20',
      messages: [
        { id: '1', sender: 'user', message: 'Mobile proxies are significantly slower than residential. Is this expected?', timestamp: '2024-01-15 10:20' }
      ]
    }
  ]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const filteredTickets = tickets.filter(ticket => 
    ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ticket.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ticket.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendReply = () => {
    if (!selectedTicket || !replyMessage.trim()) return;

    // Mock sending reply
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = '<div class="flex items-center space-x-2"><div class="w-2 h-2 bg-white rounded-full"></div><span>Reply sent (mock)</span></div>';
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 3000);

    setReplyMessage('');
  };

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-green-500/20 text-green-400';
      case 'Pending': return 'bg-yellow-500/20 text-yellow-400';
      case 'Closed': return 'bg-gray-500/20 text-gray-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Technical': return 'bg-blue-500/20 text-blue-400';
      case 'Billing': return 'bg-green-500/20 text-green-400';
      case 'Sales': return 'bg-purple-500/20 text-purple-400';
      case 'Abuse': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const SkeletonRow = () => (
    <tr className="animate-pulse">
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-12"></div></td>
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-64"></div></td>
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-48"></div></td>
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-20"></div></td>
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-16"></div></td>
      <td className="py-3 px-4"><div className="h-4 bg-gray-700 rounded w-24"></div></td>
      <td className="py-3 px-4"><div className="h-8 bg-gray-700 rounded w-16"></div></td>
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
          <h1 className="text-3xl font-bold text-white mb-2">Support Management</h1>
          <p className="text-gray-400">Manage customer support tickets and inquiries</p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by ticket ID, subject, user, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 border border-gray-600 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
          />
        </div>

        {/* Tickets Table */}
        <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">
              Recent Tickets ({filteredTickets.length})
            </h3>
            <div className="text-sm text-gray-400">Last 7 days</div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">ID</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Subject</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">User</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Category</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Status</th>
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Created</th>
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
                  filteredTickets.map((ticket) => (
                    <tr key={ticket.id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                      <td className="py-3 px-4 font-mono text-purple-400">{ticket.id}</td>
                      <td className="py-3 px-4 text-white max-w-xs truncate">{ticket.subject}</td>
                      <td className="py-3 px-4 text-gray-300">{ticket.user}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(ticket.category)}`}>
                          {ticket.category}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-400">{ticket.created}</td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => setSelectedTicket(ticket)}
                          className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                          title="View Ticket"
                        >
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedTicket(null)}
          ></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-4xl border border-gray-700/50 shadow-2xl max-h-[80vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{selectedTicket.subject}</h3>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-gray-400">
                    <User size={14} className="inline mr-1" />
                    {selectedTicket.user}
                  </span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(selectedTicket.category)}`}>
                    <Tag size={12} className="mr-1" />
                    {selectedTicket.category}
                  </span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedTicket.status)}`}>
                    {selectedTicket.status}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedTicket(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto mb-4">
              <div className="space-y-4">
                {selectedTicket.messages.map((message) => (
                  <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                      message.sender === 'user' 
                        ? 'bg-gray-700 text-gray-100' 
                        : 'bg-purple-600 text-white'
                    }`}>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-xs font-medium">
                          {message.sender === 'user' ? 'Customer' : 'Admin'}
                        </span>
                        <span className="text-xs opacity-70">{message.timestamp}</span>
                      </div>
                      <p className="text-sm">{message.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="border-t border-gray-700 pt-4">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Type your reply..."
                  className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendReply()}
                />
                <button
                  onClick={handleSendReply}
                  disabled={!replyMessage.trim()}
                  className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
                  aria-label="Send reply"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}