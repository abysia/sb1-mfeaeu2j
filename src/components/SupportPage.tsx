import React, { useState } from 'react';
import { User, BarChart3, Wallet, DollarSign, BookOpen, HelpCircle, ArrowLeft, Send, MessageCircle, Search, ExternalLink, LogOut, X, CheckCircle, AlertCircle, Clock, Globe, Server, Database } from 'lucide-react';
import { signOut } from '../lib/supabase';

interface SupportPageProps {
  onNavigate: (page: 'dashboard' | 'profile' | 'usage' | 'wallet' | 'pricing' | 'getting-started' | 'support') => void;
}

interface Ticket {
  id: string;
  subject: string;
  status: 'Open' | 'Closed' | 'Pending';
  priority: 'Low' | 'Normal' | 'High';
  created: string;
  messages: Array<{
    id: string;
    sender: 'user' | 'admin';
    message: string;
    timestamp: string;
  }>;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export default function SupportPage({ onNavigate }: SupportPageProps) {
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Technical');
  const [priority, setPriority] = useState('Normal');
  const [message, setMessage] = useState('');
  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: '1',
      subject: 'Connection timeout issues',
      status: 'Open',
      priority: 'High',
      created: '2024-01-20',
      messages: [
        { id: '1', sender: 'user', message: 'I\'m experiencing frequent timeouts when connecting to residential proxies.', timestamp: '2024-01-20 10:30' },
        { id: '2', sender: 'admin', message: 'Thanks for reaching out. We\'re investigating this issue. Can you provide your API key (last 4 digits)?', timestamp: '2024-01-20 11:15' }
      ]
    },
    {
      id: '2',
      subject: 'Billing question about plan upgrade',
      status: 'Closed',
      priority: 'Normal',
      created: '2024-01-18',
      messages: [
        { id: '1', sender: 'user', message: 'How do I upgrade from Pro to Enterprise plan?', timestamp: '2024-01-18 14:20' },
        { id: '2', sender: 'admin', message: 'You can upgrade directly from your dashboard. Go to Pricing and select your new plan.', timestamp: '2024-01-18 14:45' },
        { id: '3', sender: 'user', message: 'Perfect, thank you!', timestamp: '2024-01-18 15:00' }
      ]
    },
    {
      id: '3',
      subject: 'API key rotation help',
      status: 'Pending',
      priority: 'Low',
      created: '2024-01-15',
      messages: [
        { id: '1', sender: 'user', message: 'Need help understanding how key rotation works.', timestamp: '2024-01-15 09:00' }
      ]
    }
  ]);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal states
  const [showLiveChatModal, setShowLiveChatModal] = useState(false);
  const [showDocsModal, setShowDocsModal] = useState(false);
  const [showContactSalesModal, setShowContactSalesModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  
  // Live chat state
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: '1', sender: 'agent', message: 'Hello! How can I help you today?', timestamp: '14:30' }
  ]);
  
  // Contact sales form state
  const [salesForm, setSalesForm] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const faqs: FAQ[] = [
    { id: '1', question: 'How to use rotating vs sticky?', answer: 'Rotating proxies change IP with each request, while sticky proxies maintain the same IP for a session.' },
    { id: '2', question: 'Why was my request blocked?', answer: 'Requests may be blocked due to rate limiting, invalid credentials, or target site restrictions.' },
    { id: '3', question: 'How do I top up?', answer: 'Go to your Wallet page and click the "Top Up" button to add funds to your account.' },
    { id: '4', question: 'What are mobile vs residential proxies?', answer: 'Mobile proxies use cellular networks (higher trust), while residential proxies use home connections (more cost-effective).' },
    { id: '5', question: 'Do plans expire?', answer: 'Retail plans have limited or no expiration. Bronze/Silver plans have 60-90 day rollover caps.' }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newTicket: Ticket = {
      id: (tickets.length + 1).toString(),
      subject,
      status: 'Open',
      priority: priority as 'Low' | 'Normal' | 'High',
      created: new Date().toISOString().split('T')[0],
      messages: [
        {
          id: '1',
          sender: 'user',
          message,
          timestamp: new Date().toLocaleString()
        }
      ]
    };

    setTickets([newTicket, ...tickets]);
    
    // Reset form
    setSubject('');
    setMessage('');
    setCategory('Technical');
    setPriority('Normal');

    // Show toast
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = '<div class="flex items-center space-x-2"><div class="w-2 h-2 bg-white rounded-full"></div><span>Ticket created (UI only)</span></div>';
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 3000);
  };

  const handleSendReply = () => {
    if (!selectedTicket || !replyMessage.trim()) return;

    const updatedTicket = {
      ...selectedTicket,
      messages: [
        ...selectedTicket.messages,
        {
          id: (selectedTicket.messages.length + 1).toString(),
          sender: 'user' as const,
          message: replyMessage,
          timestamp: new Date().toLocaleString()
        }
      ]
    };

    setTickets(tickets.map(t => t.id === selectedTicket.id ? updatedTicket : t));
    setSelectedTicket(updatedTicket);
    setReplyMessage('');
  };

  const handleSignOut = () => {
    signOut().then(() => {
      // User will be automatically updated via useAuth hook
    });
  };
  
  const handleSendChatMessage = () => {
    if (!chatMessage.trim()) return;
    
    const newMessage = {
      id: (chatMessages.length + 1).toString(),
      sender: 'user' as const,
      message: chatMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setChatMessages([...chatMessages, newMessage]);
    setChatMessage('');
    
    // Mock agent response
    setTimeout(() => {
      const agentResponse = {
        id: (chatMessages.length + 2).toString(),
        sender: 'agent' as const,
        message: 'Thanks for your message! Let me help you with that.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, agentResponse]);
    }, 1000);
  };
  
  const handleContactSalesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock form submission
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    toast.innerHTML = '<div class="flex items-center space-x-2"><div class="w-2 h-2 bg-white rounded-full"></div><span>Message sent! We\'ll contact you soon.</span></div>';
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 3000);
    
    setShowContactSalesModal(false);
    setSalesForm({ name: '', email: '', company: '', message: '' });
  };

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
              className="p-2 text-purple-400 transition-colors"
              aria-label="Support (current page)"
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
          <h1 className="text-3xl font-bold text-white mb-2">Support</h1>
          <p className="text-gray-400">Get help with your Veero account and services</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Open a Ticket */}
          <div className="space-y-6">
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
              <div className="flex items-center space-x-3 mb-6">
                <MessageCircle className="text-purple-400" size={24} />
                <h2 className="text-xl font-semibold text-white">Open a Ticket</h2>
              </div>

              <form onSubmit={handleSubmitTicket} className="space-y-4">
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Subject *
                  </label>
                  <input
                    id="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-2">
                      Category
                    </label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    >
                      <option value="Billing">Billing</option>
                      <option value="Technical">Technical</option>
                      <option value="Sales">Sales</option>
                      <option value="Abuse">Abuse</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="priority" className="block text-sm font-medium text-gray-300 mb-2">
                      Priority
                    </label>
                    <select
                      id="priority"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    >
                      <option value="Low">Low</option>
                      <option value="Normal">Normal</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Attachments
                  </label>
                  <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center">
                    <p className="text-gray-400 text-sm">Choose files to upload (mock only)</p>
                    <button
                      type="button"
                      className="mt-2 px-4 py-2 border border-gray-600 rounded-lg text-gray-300 hover:border-gray-500 transition-colors"
                    >
                      Browse Files
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold py-3 rounded-lg hover:from-purple-700 hover:to-purple-600 transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-purple-500/25"
                  aria-label="Submit support ticket"
                >
                  Submit Ticket
                </button>
              </form>
            </div>
          </div>

          {/* Right Column - Messages & Self-Serve */}
          <div className="space-y-6">
            {/* My Tickets */}
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">My Tickets</h2>
              
              <div className="space-y-3">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-colors cursor-pointer"
                    onClick={() => setSelectedTicket(ticket)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-white">{ticket.subject}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        ticket.status === 'Open' 
                          ? 'bg-green-500/20 text-green-400'
                          : ticket.status === 'Pending'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {ticket.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <span>#{ticket.id}</span>
                      <span>{ticket.created}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Status */}
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">System Status</h2>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span className="text-green-400 font-medium">All systems operational</span>
              </div>
            </div>

            {/* Docs Search */}
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Documentation Search</h2>
              
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search FAQs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                />
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {filteredFaqs.map((faq) => (
                  <div key={faq.id} className="p-3 border border-gray-700 rounded-lg hover:border-gray-600 transition-colors">
                    <h4 className="font-medium text-white text-sm mb-1">{faq.question}</h4>
                    <p className="text-gray-400 text-xs">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Quick Links</h2>
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setShowStatusModal(true)}
                  className="flex items-center space-x-2 p-3 border border-gray-600 rounded-lg hover:border-gray-500 transition-colors"
                >
                  <ExternalLink size={16} className="text-gray-400" />
                  <span className="text-gray-300 text-sm">Status Page</span>
                </button>
                <button 
                  onClick={() => setShowDocsModal(true)}
                  className="flex items-center space-x-2 p-3 border border-gray-600 rounded-lg hover:border-gray-500 transition-colors"
                >
                  <ExternalLink size={16} className="text-gray-400" />
                  <span className="text-gray-300 text-sm">Docs/FAQ</span>
                </button>
                <button 
                  onClick={() => setShowContactSalesModal(true)}
                  className="flex items-center space-x-2 p-3 border border-gray-600 rounded-lg hover:border-gray-500 transition-colors"
                >
                  <ExternalLink size={16} className="text-gray-400" />
                  <span className="text-gray-300 text-sm">Contact Sales</span>
                </button>
                <button 
                  onClick={() => setShowLiveChatModal(true)}
                  className="flex items-center space-x-2 p-3 border border-gray-600 rounded-lg hover:border-gray-500 transition-colors"
                >
                  <MessageCircle size={16} className="text-gray-400" />
                  <span className="text-gray-300 text-sm">Live Chat</span>
                </button>
              </div>
            </div>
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
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-2xl border border-gray-700/50 shadow-2xl max-h-[80vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">{selectedTicket.subject}</h3>
              <button
                onClick={() => setSelectedTicket(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ×
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto mb-4">
              <div className="space-y-4">
                {selectedTicket.messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      msg.sender === 'user' 
                        ? 'bg-purple-600 text-white' 
                        : 'bg-gray-700 text-gray-100'
                    }`}>
                      <p className="text-sm">{msg.message}</p>
                      <p className="text-xs opacity-70 mt-1">{msg.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex space-x-2">
              <input
                type="text"
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                placeholder="Type your reply..."
                className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                onKeyPress={(e) => e.key === 'Enter' && handleSendReply()}
              />
              <button
                onClick={handleSendReply}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
                aria-label="Send reply"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Chat Modal */}
      {showLiveChatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowLiveChatModal(false)}
          ></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-md border border-gray-700/50 shadow-2xl max-h-[80vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <h3 className="text-xl font-bold text-white">Live Chat</h3>
              </div>
              <button
                onClick={() => setShowLiveChatModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto mb-4 space-y-3 max-h-96">
              {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.sender === 'user' 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-gray-700 text-gray-100'
                  }`}>
                    <p className="text-sm">{msg.message}</p>
                    <p className="text-xs opacity-70 mt-1">{msg.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex space-x-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                onKeyPress={(e) => e.key === 'Enter' && handleSendChatMessage()}
              />
              <button
                onClick={handleSendChatMessage}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Docs/FAQ Modal */}
      {showDocsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowDocsModal(false)}
          ></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-2xl border border-gray-700/50 shadow-2xl max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Documentation & FAQ</h3>
              <button
                onClick={() => setShowDocsModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="overflow-y-auto max-h-96">
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Quick Start Guide</h4>
                  <div className="space-y-2 text-gray-300">
                    <p>• Sign up for an account</p>
                    <p>• Copy your API key from the dashboard</p>
                    <p>• Configure your proxy settings</p>
                    <p>• Start making requests</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Frequently Asked Questions</h4>
                  <div className="space-y-4">
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <h5 className="font-medium text-white mb-2">How do I rotate my API key?</h5>
                      <p className="text-gray-300 text-sm">Go to your dashboard and click the "Rotate" button next to your API key.</p>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <h5 className="font-medium text-white mb-2">What's the difference between rotating and sticky sessions?</h5>
                      <p className="text-gray-300 text-sm">Rotating sessions change IP with each request, while sticky sessions maintain the same IP for a session.</p>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <h5 className="font-medium text-white mb-2">How do I check my usage?</h5>
                      <p className="text-gray-300 text-sm">Visit the Usage page in your dashboard to see detailed usage statistics and history.</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">API Documentation</h4>
                  <div className="bg-gray-800/50 rounded-lg p-4">
                    <p className="text-gray-300 text-sm mb-2">Base endpoint: <code className="bg-gray-700 px-2 py-1 rounded">ng.veero.com:10001</code></p>
                    <p className="text-gray-300 text-sm">Authentication: Include your API key in the proxy username field</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Sales Modal */}
      {showContactSalesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowContactSalesModal(false)}
          ></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-md border border-gray-700/50 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Contact Sales</h3>
              <button
                onClick={() => setShowContactSalesModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleContactSalesSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Name *</label>
                <input
                  type="text"
                  value={salesForm.name}
                  onChange={(e) => setSalesForm({ ...salesForm, name: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                <input
                  type="email"
                  value={salesForm.email}
                  onChange={(e) => setSalesForm({ ...salesForm, email: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Company</label>
                <input
                  type="text"
                  value={salesForm.company}
                  onChange={(e) => setSalesForm({ ...salesForm, company: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Message *</label>
                <textarea
                  value={salesForm.message}
                  onChange={(e) => setSalesForm({ ...salesForm, message: e.target.value })}
                  rows={4}
                  className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 resize-none"
                  placeholder="Tell us about your proxy needs..."
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white font-semibold py-3 rounded-lg hover:from-purple-700 hover:to-purple-600 transition-all duration-200"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Status Page Modal */}
      {showStatusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowStatusModal(false)}
          ></div>
          
          <div className="relative bg-[#1a1f2e] rounded-2xl p-6 w-full max-w-2xl border border-gray-700/50 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">System Status</h3>
              <button
                onClick={() => setShowStatusModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Overall Status */}
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-green-400" size={24} />
                  <div>
                    <h4 className="text-lg font-semibold text-green-400">All Systems Operational</h4>
                    <p className="text-gray-300 text-sm">All services are running normally</p>
                  </div>
                </div>
              </div>
              
              {/* Service Status */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white">Service Status</h4>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Globe className="text-blue-400" size={20} />
                      <span className="text-white">Proxy Network</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-400 text-sm">Operational</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Server className="text-purple-400" size={20} />
                      <span className="text-white">API Services</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-400 text-sm">Operational</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Database className="text-green-400" size={20} />
                      <span className="text-white">Database</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-400 text-sm">Operational</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <MessageCircle className="text-orange-400" size={20} />
                      <span className="text-white">Support System</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <span className="text-yellow-400 text-sm">Maintenance</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Recent Incidents */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-white">Recent Incidents</h4>
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Clock className="text-gray-400 mt-1" size={16} />
                    <div>
                      <p className="text-white text-sm font-medium">No recent incidents</p>
                      <p className="text-gray-400 text-xs">All systems have been stable for the past 30 days</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}