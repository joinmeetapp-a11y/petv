import React, { useState, useEffect } from 'react';
import { useMutation, useAction } from "convex/react";
import { api } from "../convex/_generated/api";
import { Id } from "../convex/_generated/dataModel";

declare global {
  interface Window {
    Paddle?: {
      Environment: { set: (env: string) => void };
      Initialize: (options: { token: string }) => void;
      Checkout: {
        open: (options: {
          items: Array<{ priceId: string; quantity: number }>;
          customData?: Record<string, string>;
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

interface UpsellFlowProps {
  generationId?: Id<"generations">;
  onClose: () => void;
  onComplete: (purchasedUpsells: string[]) => void;
}

interface Upsell {
  id: string;
  type: string;
  emoji: string;
  title: string;
  subtitle: string;
  price: string;
  originalPrice: string;
  features: string[];
  tag?: string;
}

export const UpsellFlow: React.FC<UpsellFlowProps> = ({ generationId, onClose, onComplete }) => {
  const getCheckoutSettings = useAction(api.paddle.getCheckoutSettings);
  const purchaseUpsell = useMutation(api.userFunctions.purchaseUpsell);
  const [checkoutSettings, setCheckoutSettings] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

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

  const upsells: Upsell[] = [
    {
      id: 'remove_watermark',
      type: 'remove_watermark',
      emoji: '✨',
      title: 'Remove Watermark + HD Upgrade',
      subtitle: 'Get a clean, high-resolution version of your portrait',
      price: '$7',
      originalPrice: '$15',
      tag: 'Order Bump',
      features: [
        'Remove watermark completely',
        'HD resolution upgrade',
        'Clean, print-ready file',
        'Instant download',
      ],
    },
    {
      id: 'all_styles',
      type: 'all_styles',
      emoji: '🎨',
      title: 'All 3 Styles for This Pet',
      subtitle: 'Get Watercolor + Royal Watercolor + Oil versions',
      price: '$15',
      originalPrice: '$29',
      features: [
        'Watercolor 🎨 classic heritage style',
        'Royal Watercolor 👑 aristocratic portrait',
        'Oil Painting 🖼️ museum-quality',
        'All 3 in high resolution',
        'No watermark on any',
      ],
    },
    {
      id: 'royal_portrait',
      type: 'royal_portrait',
      emoji: '👑',
      title: 'Royal Pet Portrait',
      subtitle: 'Turn Your Pet Into a Regal Masterpiece',
      price: '$9',
      originalPrice: '$19',
      features: [
        'Royal costume & crown overlay',
        'Renaissance-style background',
        'Museum-quality rendering',
        'Perfect for large canvas prints',
        'Unique conversation piece',
      ],
    },
    {
      id: 'print_hd',
      type: 'print_hd',
      emoji: '🖼️',
      title: 'Print-Ready 4K Version',
      subtitle: 'Ultra-High Resolution for Canvas Printing',
      price: '$7',
      originalPrice: '$15',
      features: [
        '4K resolution (4096x4096px)',
        '300 DPI print-ready file',
        'Ready for 36"x36" canvas',
        'Archival-quality color profile',
        'Includes bleed margins',
      ],
    },
    {
      id: 'extra_portraits',
      type: 'extra_portraits',
      emoji: '🎁',
      title: 'Get 10 More Portraits',
      subtitle: 'Stock up on portrait credits',
      price: '$9',
      originalPrice: '$19',
      tag: 'Best Value',
      features: [
        '10 additional portrait generations',
        'Use any style available on your plan',
        'Never expires',
        'Perfect for multiple pets',
        'Great holiday gift idea',
      ],
    },
  ];

  const currentUpsell = upsells[currentStep];

  const handleBuy = async (upsell: Upsell) => {
    setLoading(true);
    try {
      // TESTING MODE: Skip Paddle, simulate purchase
      if (generationId) {
        await purchaseUpsell({
          generationId,
          upsellType: upsell.type,
        });
      }

      setSelected(prev => new Set(prev).add(upsell.type));
    } catch (err) {
      console.error("Upsell checkout error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    if (currentStep < upsells.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(Array.from(selected));
    }
  };

  const handleBuyAndNext = async (upsell: Upsell) => {
    await handleBuy(upsell);
    // After checkout opens overlay, advance for when they come back
    if (currentStep < upsells.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  if (!currentUpsell) {
    onComplete(Array.from(selected));
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-cream-200 overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Progress */}
        <div className="flex gap-1 p-4">
          {upsells.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all ${
                i <= currentStep ? 'bg-lavender-400' : 'bg-cream-50'
              }`}
            />
          ))}
        </div>

        <div className="p-8 space-y-6">
          {/* Tag */}
          {currentUpsell.tag && (
            <span className="inline-block px-3 py-1 bg-lavender-400/20 text-lavender-200 rounded-full text-[10px] font-black uppercase tracking-widest">
              {currentUpsell.tag}
            </span>
          )}

          {/* Title */}
          <div className="space-y-2">
            <div className="text-4xl">{currentUpsell.emoji}</div>
            <h2 className="text-2xl font-display font-black text-black">{currentUpsell.title}</h2>
            <p className="text-gray-500 font-medium">{currentUpsell.subtitle}</p>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-display font-black text-black">{currentUpsell.price}</span>
            <span className="text-lg text-gray-400 line-through font-bold">{currentUpsell.originalPrice}</span>
            <span className="px-2 py-0.5 bg-green-500/20 text-green-400 rounded text-xs font-black">
              {Math.round((1 - parseFloat(currentUpsell.price.replace('$', '')) / parseFloat(currentUpsell.originalPrice.replace('$', ''))) * 100)}% OFF
            </span>
          </div>

          {/* Features */}
          <ul className="space-y-2">
            {currentUpsell.features.map((f, i) => (
              <li key={i} className="flex items-center gap-2 text-sm">
                <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                <span className="text-gray-600">{f}</span>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="space-y-3 pt-4">
            <button
              onClick={() => handleBuyAndNext(currentUpsell)}
              disabled={loading}
              className="w-full py-4 bg-lavender-400 text-white rounded-xl font-black uppercase tracking-widest text-sm hover:bg-lavender-500 transition-all disabled:opacity-50"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                `Yes, Add for ${currentUpsell.price}`
              )}
            </button>

            <button
              onClick={handleSkip}
              className="w-full py-3 text-gray-400 hover:text-gray-600 text-sm font-bold transition-colors"
            >
              No thanks, skip this
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
