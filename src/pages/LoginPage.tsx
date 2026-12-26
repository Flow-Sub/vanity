import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, ArrowRight, ShieldCheck, Sparkles, Key, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { login, quickAdminLogin } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please provide both email and password.');
      return;
    }

    setSubmitting(true);
    const result = await login(email, password).catch(() => ({ success: false, error: 'Sign-in is unavailable. Try again.' }));
    setSubmitting(false);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => {
        navigate('/admin');
      }, 500);
    } else {
      setError(result.error || 'Invalid credentials. Use sample admin credentials below.');
    }
  };

  const handleFillSampleCredentials = () => {
    setEmail('admin@vanity.pk');
    setPassword('admin123');
    setError('');
  };

  const handleInstantAdminLogin = () => {
    quickAdminLogin();
    setSuccess(true);
    setTimeout(() => {
      navigate('/admin');
    }, 400);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col justify-between selection:bg-[#8B1E2F] selection:text-white relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-purple-900/20 via-violet-800/10 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[300px] bg-gradient-to-t from-[#6B011B]/20 to-transparent blur-[100px] pointer-events-none" />

      {/* Top Simple Header */}
      <header className="max-w-6xl mx-auto w-full px-6 py-6 flex items-center justify-between relative z-10">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-violet-600 via-purple-500 to-indigo-400 p-[1.5px] flex items-center justify-center">
            <div className="w-full h-full bg-[#09090b] rounded-full flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-violet-400 to-purple-600" />
            </div>
          </div>
          <span className="text-white font-semibold tracking-tight text-lg group-hover:text-purple-300 transition-colors">
            Vanity <span className="text-xs text-zinc-500 font-normal">/ Admin Portal</span>
          </span>
        </Link>

        <Link
          to="/"
          className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800"
        >
          ← Return to Vanity Storefront
        </Link>
      </header>

      {/* Main Login Box */}
      <main className="w-full max-w-md mx-auto px-6 py-8 relative z-10 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-[#121215]/90 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-8 shadow-2xl shadow-black/80 relative"
        >
          {/* Subtle Top glow border */}
          <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

          {/* Heading */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 mb-3 text-purple-400">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Vanity Admin Login</h1>
            <p className="text-xs text-zinc-400 mt-1">
              Sign in to manage catalog, orders, and store analytics
            </p>
          </div>

          {/* Sample Hardcoded Credentials Card Callout */}
          <div className="mb-6 p-3.5 rounded-xl bg-purple-950/30 border border-purple-800/40 text-xs flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-purple-200 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                Sample Hardcoded Admin
              </span>
              <span className="text-[10px] bg-purple-900/50 text-purple-300 px-2 py-0.5 rounded-full border border-purple-700/50">
                Authorized
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-zinc-300 bg-black/40 p-2 rounded-lg font-mono">
              <div>
                <span className="text-zinc-500 block text-[9px] uppercase font-sans">Email</span>
                admin@vanity.pk
              </div>
              <div>
                <span className="text-zinc-500 block text-[9px] uppercase font-sans">Password</span>
                admin123
              </div>
            </div>

            <div className="flex gap-2 mt-1">
              <button
                type="button"
                onClick={handleFillSampleCredentials}
                className="flex-1 py-1.5 px-2.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 text-[11px] font-medium transition-colors flex items-center justify-center gap-1.5 border border-zinc-700/50"
              >
                <Key className="w-3 h-3 text-purple-400" />
                Fill Credentials
              </button>
              <button
                type="button"
                onClick={handleInstantAdminLogin}
                className="flex-1 py-1.5 px-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-sm shadow-purple-900"
              >
                <CheckCircle2 className="w-3 h-3" />
                1-Click Instant Login
              </button>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-950/40 border border-red-800/50 text-red-300 text-xs">
                {error}
              </div>
            )}

            {success && (
              <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/50 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Access granted. Redirecting to Vanity Dashboard...
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@vanity.pk"
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-lg pl-9 pr-10 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || success}
              className="w-full mt-2 py-2.5 px-4 rounded-lg bg-white hover:bg-zinc-200 text-black font-semibold text-sm transition-colors flex items-center justify-center gap-2 group shadow-lg"
            >
              {submitting ? 'Signing in…' : 'Sign In to Admin'}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </form>

          {/* Security footnote */}
          <div className="mt-6 pt-5 border-t border-zinc-800/80 text-center">
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              <span>Restricted access · 256-bit encrypted administrative session</span>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Bottom Footer */}
      <footer className="max-w-6xl mx-auto w-full px-6 py-6 text-center text-xs text-zinc-600 relative z-10">
        © {new Date().getFullYear()} Vanity.pk Admin. All rights reserved.
      </footer>
    </div>
  );
};
