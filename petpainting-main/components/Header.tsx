import React, { useState, useEffect } from 'react';
import { useConvexAuth } from "convex/react";
import { useQuery } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { api } from "../convex/_generated/api";
import { UserMenu } from './UserMenu';

interface HeaderProps {
  onNavigate?: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToUpload = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
      setTimeout(() => {
        const section = document.getElementById('create-section');
        section?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const section = document.getElementById('create-section');
      section?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigate = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <header className={`py-3 px-4 sm:py-4 sm:px-8 sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-lg' : 'bg-transparent border-b border-transparent'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 sm:gap-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-lavender-400 to-lavender-200 rounded-xl flex items-center justify-center shadow-lg transform -rotate-6 transition-transform hover:rotate-0 duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-8 h-8">
              <path d="M12 14c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4zm-4.5-4C8.6 10 9.5 10.9 9.5 12s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-6.5-5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm4 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z" />
            </svg>
          </div>
          <div>
            <a href="/" className="text-xl font-display font-extrabold tracking-tight text-gray-900 block">Pet <span className="text-lavender-400">Painting</span></a>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <nav className="hidden lg:flex gap-8 text-sm font-semibold text-gray-500 uppercase tracking-wider">
            <a href="/gallery" className="hover:text-lavender-400 transition-colors">Gallery</a>
            <a href="/blog" className="hover:text-lavender-400 transition-colors">Blog</a>
            <a href="/pricing" className="hover:text-lavender-400 transition-colors">Pricing</a>
            <a href="#how-it-works" className="hover:text-lavender-400 transition-colors">How It Works</a>
          </nav>
          <div className="flex items-center gap-3">
            {isLoading ? (
              <div className="w-8 h-8 rounded-full bg-cream-50 animate-pulse" />
            ) : isAuthenticated ? (
              <>
                <div className="hidden sm:block">
                  <UserMenu onNavigate={navigate} />
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate('/auth')}
                  className="px-4 py-2 text-gray-500 hover:text-black text-sm font-bold transition-colors hidden sm:block"
                >
                  Sign In
                </button>
                <button
                  onClick={scrollToUpload}
                  className="px-4 py-2 sm:px-6 sm:py-2.5 bg-lavender-400 text-white rounded-xl font-bold text-xs sm:text-sm hover:bg-lavender-500 transition-all shadow-md active:scale-95 whitespace-nowrap hidden sm:block"
                >
                  Upload Pet Photo
                </button>
              </>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 rounded-xl hover:bg-cream-50 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-gray-700">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-gray-700">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setMobileMenuOpen(false)} />
          <div className="sm:hidden absolute left-0 right-0 top-full z-50 bg-white border-b border-cream-200 shadow-2xl animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col p-4 gap-1">
              <a href="/gallery" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-cream-50 hover:text-lavender-400 transition-colors">Gallery</a>
              <a href="/blog" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-cream-50 hover:text-lavender-400 transition-colors">Blog</a>
              <a href="/pricing" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-cream-50 hover:text-lavender-400 transition-colors">Pricing</a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-cream-50 hover:text-lavender-400 transition-colors">How It Works</a>

              <div className="border-t border-cream-200 my-2"></div>

              <MobileAuthSection navigate={navigate} onClose={() => setMobileMenuOpen(false)} scrollToUpload={scrollToUpload} />
            </nav>
          </div>
        </>
      )}
    </header>
  );
};

const MobileAuthSection: React.FC<{ navigate: (path: string) => void; onClose: () => void; scrollToUpload: () => void }> = ({ navigate, onClose, scrollToUpload }) => {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const user = useQuery(api.userFunctions.me, isAuthenticated ? undefined : "skip");
  const { signOut } = useAuthActions();

  if (isLoading) {
    return <div className="px-4 py-3"><div className="w-full h-8 bg-cream-50 animate-pulse rounded-xl" /></div>;
  }

  if (!isAuthenticated) {
    return (
      <>
        <button
          onClick={() => { onClose(); navigate('/auth'); }}
          className="px-4 py-3 rounded-xl text-sm font-bold text-lavender-400 hover:bg-lavender-100/30 transition-colors text-left"
        >
          Sign In / Sign Up
        </button>
        <button
          onClick={() => { onClose(); scrollToUpload(); }}
          className="mx-4 mt-1 py-3 bg-lavender-400 text-white rounded-xl font-bold text-sm hover:bg-lavender-500 transition-all text-center"
        >
          Upload Pet Photo
        </button>
      </>
    );
  }

  const planLabel = user?.plan === 'pro' ? 'Pro' : user?.plan === 'business' ? 'Business' : 'Free';

  return (
    <>
      {user && (
        <div className="px-4 py-2">
          <p className="font-bold text-black text-sm truncate">{user.name || 'User'}</p>
          <p className="text-xs text-gray-400 truncate">{user.email}</p>
          <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-lavender-100/50 text-lavender-400">{planLabel}</span>
        </div>
      )}
      <button
        onClick={() => { onClose(); navigate('/pricing'); }}
        className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-cream-50 transition-colors text-left flex items-center gap-2"
      >
        <span>💎</span>
        {user?.plan === 'free' ? 'Upgrade Plan' : 'Manage Plan'}
      </button>
      <button
        onClick={() => { onClose(); navigate('/my-portraits'); }}
        className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-cream-50 transition-colors text-left flex items-center gap-2"
      >
        <span>🎨</span>
        My Portraits
      </button>
      <button
        onClick={() => { onClose(); scrollToUpload(); }}
        className="px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-cream-50 transition-colors text-left flex items-center gap-2"
      >
        <span>📸</span>
        Upload Pet Photo
      </button>
      <div className="border-t border-cream-200 my-1"></div>
      <button
        onClick={async () => { onClose(); await signOut(); }}
        className="px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-colors text-left"
      >
        Sign Out
      </button>
    </>
  );
};