import React, { useState } from 'react';
import { useAuthActions } from "@convex-dev/auth/react";

interface AuthPageProps {
  onSuccess?: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSuccess }) => {
  const { signIn } = useAuthActions();
  const [mode, setMode] = useState<'signin' | 'signup'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signIn("password", {
        email,
        password,
        name: mode === 'signup' ? name : undefined,
        flow: mode === 'signup' ? 'signUp' : 'signIn',
      });
      onSuccess?.();
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex items-center gap-3 justify-center mb-6">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#0f172a" className="w-8 h-8">
                <path d="M12 14c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4zm-4.5-4C8.6 10 9.5 10.9 9.5 12s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-6.5-5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm4 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z" />
              </svg>
            </div>
            <span className="font-display font-extrabold text-2xl text-black tracking-tight">Pet Painting Store</span>
          </div>
          <h1 className="text-3xl font-display font-black text-black mb-2">
            {mode === 'signup' ? 'Create Your Account' : 'Welcome Back'}
          </h1>
          <p className="text-gray-500">
            {mode === 'signup' ? 'Start creating beautiful pet portraits' : 'Sign in to your studio'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 border border-cream-200 space-y-5">
          {mode === 'signup' && (
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sarah Miller"
                className="w-full px-5 py-3.5 bg-cream-50 border-2 border-cream-300 rounded-xl focus:outline-none focus:border-lavender-400/50 text-black placeholder:text-gray-400 font-medium"
                required
              />
            </div>
          )}
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-5 py-3.5 bg-cream-50 border-2 border-cream-300 rounded-xl focus:outline-none focus:border-lavender-400/50 text-black placeholder:text-gray-400 font-medium"
              required
            />
          </div>
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 8 characters"
              minLength={8}
              className="w-full px-5 py-3.5 bg-cream-50 border-2 border-cream-300 rounded-xl focus:outline-none focus:border-lavender-400/50 text-black placeholder:text-gray-400 font-medium"
              required
            />
          </div>

          {error && (
            <div className="p-3 bg-red-950/30 border border-red-900/50 rounded-xl text-red-400 text-sm font-bold">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-lavender-400 text-white rounded-xl font-black uppercase tracking-widest text-sm hover:bg-lavender-500 transition-all disabled:opacity-50"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Processing...</span>
              </div>
            ) : mode === 'signup' ? 'Create Account' : 'Sign In'}
          </button>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => { setMode(mode === 'signup' ? 'signin' : 'signup'); setError(''); }}
              className="text-sm text-gray-500 hover:text-lavender-400 transition-colors"
            >
              {mode === 'signup' ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
            </button>
          </div>
        </form>

        <p className="text-center text-[10px] text-gray-400 mt-6">
          By signing up, you agree to our <a href="/terms" className="text-gray-400 hover:text-lavender-400">Terms</a> and <a href="/privacy" className="text-gray-400 hover:text-lavender-400">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
};
