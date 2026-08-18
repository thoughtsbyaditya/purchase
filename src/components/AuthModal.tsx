import React, { useState } from 'react';
import { X, LogIn, UserPlus, ShieldCheck, User as UserIcon, Lock, Mail, Sparkles, CheckCircle2 } from 'lucide-react';
import { User } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
  onRegister: (newUser: User) => void;
  availableUsers: User[];
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLogin,
  onRegister,
  availableUsers
}) => {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'customer' | 'admin'>('customer');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const found = availableUsers.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!found) {
      setError('No account found with this email. You can register a new one or click a demo account below.');
      return;
    }
    if (!found.isEnabled) {
      setError('This account has been disabled by administrator.');
      return;
    }
    onLogin(found);
    onClose();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim()) {
      setError('Please provide your full name and a valid email address.');
      return;
    }

    const existing = availableUsers.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (existing) {
      setError('An account with this email already exists.');
      return;
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      role: role,
      createdAt: new Date().toISOString().split('T')[0],
      isEnabled: true,
      avatar: role === 'admin' 
        ? 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
      addresses: [
        {
          id: `addr-${Date.now()}`,
          fullName: name.trim(),
          mobile: '9876543210',
          pincode: '110001',
          locality: 'Connaught Place',
          address: 'Flat 101, Central Boulevard',
          city: 'New Delhi',
          state: 'Delhi',
          addressType: 'HOME',
          isDefault: true
        }
      ]
    };

    onRegister(newUser);
    onClose();
  };

  const handleQuickLogin = (user: User) => {
    onLogin(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-purple-100 shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Top Header */}
        <div className="p-5 bg-purple-900 text-white flex items-center justify-between border-b border-purple-800">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-purple-800 rounded-xl">
              <UserIcon className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-black">Purchase Account Access</h2>
              <p className="text-[11px] text-purple-300">Sign in to manage zero-cost orders & saved items</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-purple-200 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 bg-purple-50 p-1.5 border-b border-purple-100 text-xs font-black">
          <button
            onClick={() => { setTab('login'); setError(''); }}
            className={`py-2 rounded-xl transition ${tab === 'login' ? 'bg-purple-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setTab('register'); setError(''); }}
            className={`py-2 rounded-xl transition ${tab === 'register' ? 'bg-purple-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Create Free Account
          </button>
        </div>

        <div className="p-6 space-y-4">
          
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xl font-medium">
              {error}
            </div>
          )}

          {tab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. piyush@purchase.store"
                    className="w-full bg-slate-50 border border-purple-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border border-purple-200 rounded-xl pl-9 pr-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-black text-xs py-3 rounded-2xl transition shadow-md flex items-center justify-center gap-1.5 pt-2.5"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In to Account</span>
              </button>

              {/* Demo Accounts Quick Pick */}
              <div className="pt-3 border-t border-purple-100 space-y-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block text-center">
                  Or Quick Sign In With 1-Click Demo Users:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {availableUsers.slice(0, 2).map((user) => (
                    <button
                      key={user.id}
                      type="button"
                      onClick={() => handleQuickLogin(user)}
                      className="p-2 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-xl text-left transition text-xs"
                    >
                      <div className="font-black text-slate-900 truncate">{user.name}</div>
                      <div className="text-[10px] text-purple-700 font-bold uppercase">{user.role}</div>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. rahul@example.com"
                  className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Account Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'customer' | 'admin')}
                  className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none"
                >
                  <option value="customer">Customer (Shopper)</option>
                  <option value="admin">Administrator (Catalog & Order Manager)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Create Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-purple-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs py-3 rounded-2xl transition shadow-md flex items-center justify-center gap-1.5"
              >
                <UserPlus className="w-4 h-4" />
                <span>Create Free Account</span>
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
