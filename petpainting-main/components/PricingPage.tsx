import React, { useState, useEffect } from 'react';
import { useQuery, useAction } from "convex/react";
import { api } from "../convex/_generated/api";

declare global {
  interface Window {
    Paddle?: {
      Environment: { set: (env: string) => void };
      Initialize: (options: { token: string }) => void;
      Checkout: {
        open: (options: {
          items: Array<{ priceId: string; quantity: number }>;
          customData?: Record<string, string>;
          customer?: { email: string };
          settings?: {
            successUrl?: string;
            displayMode?: string;
            theme?: string;
          };
        }) => void;
      };
    };
  }
}

interface PricingPageProps {
  onClose?: () => void;
  userEmail?: string;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onClose, userEmail }) => {
  const user = useQuery(api.userFunctions.me);
  const getCheckoutSettings = useAction(api.paddle.getCheckoutSettings);
  const [checkoutSettings, setCheckoutSettings] = useState<any>(null);
  const [loading, setLoading] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        const settings = await getCheckoutSettings({});
        setCheckoutSettings(settings);
        if (window.Paddle) {
          window.Paddle.Initialize({ token: settings.clientToken });
        }
      } catch (err) {
        console.error("Failed to init Paddle:", err);
      }
    };
    init();
  }, []);

  const handleSubscribe = async (plan: 'pro' | 'bundle') => {
    if (!checkoutSettings || !window.Paddle) return;
    setLoading(plan);
    try {
      const priceId = checkoutSettings.subscriptionPriceIds[plan];
      const email = userEmail || user?.email || "";
      
      window.Paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        customer: email ? { email } : undefined,
        customData: {
          planType: plan,
          userEmail: email,
        },
        settings: {
          successUrl: `${window.location.origin}/?upgraded=${plan}`,
          displayMode: "overlay",
          theme: "dark",
        },
      });
    } catch (err) {
      console.error("Checkout error:", err);
    } finally {
      setLoading(null);
    }
  };

  const currentPlan = user?.plan || 'free';

  const plans = [
    {
      id: 'free' as const,
      name: 'Free',
      price: '$0',
      period: 'forever',
      color: 'green',
      badge: '🟢',
      tagline: 'Hook your heart, not your wallet',
      features: [
        '1 low-res pet portrait',
        'Watermark included',
        'Basic watercolor style only',
        '1 compressed download max',
      ],
      limitations: [
        'Slower processing (queue delay)',
        'No pet name or signature',
        'No HD download',
      ],
      cta: currentPlan === 'free' ? 'Current Plan' : 'Downgrade',
    },
    {
      id: 'pro' as const,
      name: 'Pro',
      price: '$19',
      period: '/mo',
      color: 'blue',
      badge: '🔵',
      tagline: 'Create beautiful pet portraits anytime',
      features: [
        '10 HD downloads / month',
        'No watermark',
        'Add pet name text',
        'Watercolor 🎨 + Royal Watercolor 👑 + Oil 🖼️',
        'Faster processing',
        'Print-ready exports',
      ],
      limitations: [
      ],
      cta: currentPlan === 'pro' ? 'Current Plan' : 'Upgrade to Pro',
    },
    {
      id: 'bundle' as const,
      name: 'Bundle',
      price: '$29',
      period: '/mo',
      color: 'purple',
      badge: '🟣',
      popular: true,
      tagline: 'Unlock every style. Unlimited creativity.',
      features: [
        'Everything in Pro',
        '30 downloads / month',
        'All export sizes (social + print-ready)',
        'Priority rendering',
        'Add pet name & signature',
      ],
      limitations: [],
      cta: currentPlan === 'bundle' ? 'Current Plan' : 'Go Bundle',
    },
  ];

  return (
    <div className="min-h-screen bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-lavender-400 font-black text-[10px] uppercase tracking-[0.3em]">Choose Your Plan</span>
          <h1 className="text-4xl md:text-5xl font-display font-black text-black tracking-tight">
            Create Stunning <span className="text-lavender-400">Pet Portraits</span>
          </h1>
          <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto">
            Start free with a watermarked preview. Upgrade to unlock HD downloads, premium styles, and more. <span className="font-bold text-lavender-400">Just $10 more</span> from Pro to Bundle for everything.
          </p>
          {onClose && (
            <button onClick={onClose} className="text-sm text-gray-400 hover:text-black transition-colors mt-2">
              &larr; Back to app
            </button>
          )}
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 border transition-all ${
                plan.popular
                  ? 'bg-white border-lavender-400/50 shadow-2xl shadow-lavender-400/10 scale-105'
                  : 'bg-white/80 border-cream-200 hover:border-cream-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-lavender-400 rounded-full text-white text-xs font-black uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <span className="text-2xl mr-2">{plan.badge}</span>
                <span className="text-xl font-display font-black text-black">{plan.name}</span>
                {'tagline' in plan && plan.tagline && (
                  <p className="text-xs text-gray-400 font-medium mt-1">{plan.tagline}</p>
                )}
              </div>

              <div className="mb-8">
                <span className="text-5xl font-display font-black text-black">{plan.price}</span>
                <span className="text-gray-400 font-medium">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    <span className="text-gray-600 font-medium">{f}</span>
                  </li>
                ))}
                {plan.limitations.map((l, i) => (
                  <li key={`l-${i}`} className="flex items-start gap-2 text-sm">
                    <svg className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                    <span className="text-gray-400 font-medium">{l}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => {
                  if (plan.id !== 'free' && plan.id !== currentPlan) {
                    handleSubscribe(plan.id as 'pro' | 'bundle');
                  }
                }}
                disabled={plan.id === currentPlan || plan.id === 'free' || loading === plan.id}
                className={`w-full py-4 rounded-xl font-black uppercase tracking-widest text-sm transition-all ${
                  plan.id === currentPlan
                    ? 'bg-cream-50 text-gray-400 cursor-default'
                    : plan.popular
                      ? 'bg-lavender-400 text-white hover:bg-lavender-500 shadow-lg'
                      : plan.id === 'free'
                        ? 'bg-cream-50 text-gray-500 cursor-default'
                        : 'bg-cream-50 text-black hover:bg-cream-200'
                } disabled:opacity-60`}
              >
                {loading === plan.id ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Loading...</span>
                  </div>
                ) : plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Style Preview Comparison */}
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-cream-200 mb-20">
          <h2 className="text-2xl font-display font-black text-black mb-8 text-center">Available Art Styles by Plan</h2>
          <div className="grid grid-cols-3 gap-6">
            {[
              { name: 'Watercolor', plan: 'Free+', emoji: '🎨', desc: 'Classic heritage style' },
              { name: 'Royal Watercolor', plan: 'Pro+', emoji: '👑', desc: 'Regal aristocratic portrait' },
              { name: 'Oil Painting', plan: 'Pro+', emoji: '🖼️', desc: 'Museum-quality oil' },
            ].map((style, i) => (
              <div key={i} className="text-center p-4 rounded-2xl bg-cream-50/80 border border-cream-300/50">
                <div className="text-3xl mb-2">{style.emoji}</div>
                <div className="font-bold text-black text-sm">{style.name}</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-lavender-400 mt-1">{style.plan}</div>
                <div className="text-xs text-gray-400 mt-1">{style.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
