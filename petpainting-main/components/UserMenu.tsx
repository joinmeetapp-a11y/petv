import React, { useState } from 'react';
import { useQuery, useAction } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { api } from "../convex/_generated/api";

interface UserMenuProps {
  onNavigate: (path: string) => void;
}

export const UserMenu: React.FC<UserMenuProps> = ({ onNavigate }) => {
  const { signOut } = useAuthActions();
  const user = useQuery(api.userFunctions.me);
  const cancelSubscription = useAction(api.paddle.cancelSubscription);
  const [open, setOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  if (!user) return null;

  const planBadge = {
    free: { label: 'Free', color: 'text-green-400 bg-green-500/10' },
    pro: { label: 'Pro', color: 'text-lavender-200 bg-blue-500/10' },
    business: { label: 'Business', color: 'text-purple-400 bg-purple-500/10' },
  }[user.plan || 'free'];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-cream-50 transition-colors"
      >
        <div className="w-8 h-8 bg-lavender-400 rounded-full flex items-center justify-center text-white font-black text-sm">
          {(user.name || user.email || 'U').charAt(0).toUpperCase()}
        </div>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${planBadge.color}`}>
          {planBadge.label}
        </span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl border border-cream-200 shadow-2xl z-50 overflow-hidden">
            <div className="p-4 border-b border-cream-200">
              <p className="font-bold text-black text-sm truncate">{user.name || 'User'}</p>
              <p className="text-xs text-gray-400 truncate">{user.email}</p>
            </div>

            <div className="p-2">
              <button
                onClick={() => { setOpen(false); onNavigate('/pricing'); }}
                className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-cream-50 text-sm text-gray-600 font-medium transition-colors flex items-center gap-2"
              >
                <span>💎</span>
                {user.plan === 'free' ? 'Upgrade Plan' : 'Manage Plan'}
              </button>
              <button
                onClick={() => { setOpen(false); onNavigate('/my-portraits'); }}
                className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-cream-50 text-sm text-gray-600 font-medium transition-colors flex items-center gap-2"
              >
                <span>🎨</span>
                My Portraits
              </button>
              {user.plan !== 'free' && (
                <button
                  disabled={isCancelling}
                  onClick={async () => {
                    if (!confirm('Are you sure you want to cancel your subscription? You will lose access to premium features at the end of your billing period.')) return;
                    setIsCancelling(true);
                    try {
                      await cancelSubscription({});
                      alert('Your subscription has been cancelled. You will retain access until the end of your current billing period.');
                      setOpen(false);
                    } catch (err: any) {
                      alert(err?.message || 'Failed to cancel subscription. Please try again.');
                    } finally {
                      setIsCancelling(false);
                    }
                  }}
                  className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-red-500/10 text-sm text-red-400 font-medium transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  <span>✕</span>
                  {isCancelling ? 'Cancelling...' : 'Cancel Subscription'}
                </button>
              )}
            </div>

            <div className="p-2 border-t border-cream-200">
              <button
                onClick={async () => {
                  setOpen(false);
                  await signOut();
                }}
                className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-red-500/10 text-sm text-red-400 font-bold transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
