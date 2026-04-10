import React, { useState, useEffect } from 'react';
import { useAction, useQuery } from "convex/react";
import { useConvexAuth } from "convex/react";
import { api } from "../convex/_generated/api";
import { GenerationResult } from '../types';

// Paddle.js type declaration
declare global {
    interface Window {
        Paddle?: {
            Environment: {
                set: (env: string) => void;
            };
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

interface ResultDisplayProps {
  firstResult: GenerationResult;
  onReset: () => void;
  onPaymentComplete: (finalSignature: string) => void;
  onNavigate?: (path: string) => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({
  firstResult,
  onReset,
  onPaymentComplete,
  onNavigate
}) => {
  const { isAuthenticated } = useConvexAuth();
  const planLimits = useQuery(api.userFunctions.getPlanLimits);
  const user = useQuery(api.userFunctions.me);
  const [userSignature, setUserSignature] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showLifestyle, setShowLifestyle] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<'square' | 'portrait' | 'landscape'>('square');
  const getCheckoutSettings = useAction(api.paddle.getCheckoutSettings);
  const [paddleReady, setPaddleReady] = useState(false);
  const [checkoutSettings, setCheckoutSettings] = useState<{
      clientToken: string;
      priceIds: { single: string; fresh: string; bundle: string };
      subscriptionPriceIds: { pro: string; business: string };
      upsellPriceIds: Record<string, string>;
  } | null>(null);

  const plan = planLimits?.plan ?? 'free';
  const canDownload = plan !== 'free';
  const showWatermark = planLimits?.watermark ?? true;
  const canAddName = planLimits?.canAddName ?? false;
  const canAddSignature = planLimits?.canAddSignature ?? false;

  // Print format configurations - optimized for standard print sizes
  const printFormats = {
    square: { width: 3000, height: 3000, label: 'Square (1:1)', printSize: '12×12" / 16×16" / 20×20"' },
    portrait: { width: 2400, height: 3000, label: 'Portrait (4:5)', printSize: '8×10" / 11×14" / 16×20"' },
    landscape: { width: 3000, height: 2400, label: 'Landscape (5:4)', printSize: '10×8" / 14×11" / 20×16"' }
  };

  // Initialize Paddle
  useEffect(() => {
      const initPaddle = async () => {
          try {
              const settings = await getCheckoutSettings({});
              setCheckoutSettings(settings);
              
              if (window.Paddle) {
                  window.Paddle.Initialize({ token: settings.clientToken });
                  setPaddleReady(true);
              }
          } catch (err) {
              console.error("Failed to initialize Paddle:", err);
          }
      };
      initPaddle();
  }, []);

  const bakeAndDownload = async (imageUrl: string, format: 'square' | 'portrait' | 'landscape' = 'square') => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageUrl;

    await new Promise((resolve) => { img.onload = resolve; });

    // Get format dimensions
    const { width: canvasWidth, height: canvasHeight } = printFormats[format];
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    // Fill white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Calculate image positioning to fit and center
    const imgAspect = img.width / img.height;
    const canvasAspect = canvasWidth / canvasHeight;
    
    let drawWidth, drawHeight, offsetX, offsetY;
    
    if (imgAspect > canvasAspect) {
      // Image is wider - fit to width with padding
      drawWidth = canvasWidth * 0.9; // 90% of canvas width for margins
      drawHeight = drawWidth / imgAspect;
      offsetX = (canvasWidth - drawWidth) / 2;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      // Image is taller - fit to height with padding
      drawHeight = canvasHeight * 0.85; // 85% for top margin (name) and bottom
      drawWidth = drawHeight * imgAspect;
      offsetX = (canvasWidth - drawWidth) / 2;
      offsetY = canvasHeight * 0.12; // Push down to leave room for name
    }

    // Apply multiply blend for artistic integration
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    ctx.globalCompositeOperation = 'source-over';

    // Pet Name - Top Centered (scaled based on canvas size)
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    const nameSize = Math.round(canvasWidth * 0.10); // 10% of width
    ctx.font = `${nameSize}px "Mrs Saint Delafield"`;
    ctx.fillText(firstResult.petName, canvas.width / 2, canvasHeight * 0.09);

    // Signature - Bottom Right (scaled)
    ctx.textAlign = 'right';
    const sigSize = Math.round(canvasWidth * 0.04); // 4% of width
    ctx.font = `${sigSize}px "Mrs Saint Delafield"`;
    const finalSignature = userSignature || 'Mrs Saint Delafield';
    ctx.fillText(finalSignature, canvas.width - (canvasWidth * 0.04), canvas.height - (canvasHeight * 0.04));

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png', 1.0);
    const formatSuffix = format === 'square' ? 'Square' : format === 'portrait' ? 'Portrait' : 'Landscape';
    link.download = `Pet Painting Store-${firstResult.petName.replace(/\s+/g, '-')}-${formatSuffix}.png`;
    link.click();
  };

  const downloadWithWatermark = async () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = firstResult.imageUrl;
    await new Promise((resolve) => { img.onload = resolve; });

    const size = 1500;
    canvas.width = size;
    canvas.height = size;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    const imgAspect = img.width / img.height;
    let drawWidth, drawHeight, offsetX, offsetY;
    if (imgAspect > 1) {
      drawWidth = size * 0.85;
      drawHeight = drawWidth / imgAspect;
    } else {
      drawHeight = size * 0.85;
      drawWidth = drawHeight * imgAspect;
    }
    offsetX = (size - drawWidth) / 2;
    offsetY = (size - drawHeight) / 2;

    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    ctx.globalCompositeOperation = 'source-over';

    // Pet name at top
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    ctx.font = `${Math.round(size * 0.09)}px "Mrs Saint Delafield"`;
    ctx.fillText(firstResult.petName, size / 2, size * 0.09);

    // Diagonal watermark overlay
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = '#000000';
    ctx.font = `bold ${Math.round(size * 0.05)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.translate(size / 2, size / 2);
    ctx.rotate(-Math.PI / 4);
    for (let y = -size; y < size; y += Math.round(size * 0.12)) {
      ctx.fillText('petpainting.store', 0, y);
    }
    ctx.restore();

    // Bottom watermark
    ctx.globalAlpha = 0.4;
    ctx.fillStyle = '#000000';
    ctx.font = `italic ${Math.round(size * 0.02)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Preview — petpainting.store', size / 2, size - 20);
    ctx.globalAlpha = 1;

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png', 0.9);
    link.download = `${firstResult.petName.replace(/\s+/g, '-')}-Preview-PetPaintingStore.png`;
    link.click();
  };

  const handleAllStylesCheckout = async () => {
    setIsProcessing(true);
    try {
      if (!window.Paddle || !checkoutSettings) {
        throw new Error('Payment system not ready. Please refresh and try again.');
      }

      // Save state for after payment
      localStorage.setItem('pending-signature', userSignature || 'Mrs Saint Delafield');
      localStorage.setItem('pending-result', JSON.stringify(firstResult));
      localStorage.setItem('pending-all-styles', 'true');

      const email = user?.email || '';

      window.Paddle.Checkout.open({
        items: [{ priceId: checkoutSettings.subscriptionPriceIds.pro, quantity: 1 }],
        customer: email ? { email } : undefined,
        customData: {
          planType: 'pro',
          userEmail: email,
        },
        settings: {
          successUrl: `${window.location.origin}/download?id=all-styles&type=all-styles`,
          displayMode: 'overlay',
          theme: 'dark',
        },
      });
    } catch (err: any) {
      console.error("Checkout error:", err);
      alert(err?.message || "Error. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCheckout = async () => {
    setIsProcessing(true);
    try {
      if (!window.Paddle || !checkoutSettings) {
        throw new Error('Payment system not ready. Please refresh and try again.');
      }

      localStorage.setItem('pending-signature', userSignature || 'Mrs Saint Delafield');
      localStorage.setItem('pending-result', JSON.stringify(firstResult));

      const email = user?.email || '';

      window.Paddle.Checkout.open({
        items: [{ priceId: checkoutSettings.priceIds.fresh, quantity: 1 }],
        customer: email ? { email } : undefined,
        customData: {
          purchaseType: 'fresh',
          userEmail: email,
        },
        settings: {
          successUrl: `${window.location.origin}/download?id=fresh-generation&type=fresh`,
          displayMode: 'overlay',
          theme: 'dark',
        },
      });
    } catch (err: any) {
      console.error("Failed to create checkout:", err);
      alert(err?.message || "Error. Please try again later.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 animate-in fade-in duration-700">
      {/* Toggle View Button */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex gap-2 p-1 bg-white rounded-full border border-cream-200">
          <button
            onClick={() => setShowLifestyle(false)}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
              !showLifestyle
                ? 'bg-lavender-400 text-white shadow-lg'
                : 'text-gray-500 hover:text-black'
            }`}
          >
            Studio View
          </button>
          <button
            onClick={() => setShowLifestyle(true)}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
              showLifestyle
                ? 'bg-lavender-400 text-white shadow-lg'
                : 'text-gray-500 hover:text-black'
            }`}
          >
            Room Preview
          </button>
        </div>
      </div>

      {showLifestyle ? (
        /* LIFESTYLE MOCKUP VIEW */
        <div className="max-w-3xl mx-auto mb-12 animate-in fade-in duration-500">
          <div className="relative aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border border-cream-200">
            <img src="/living-room-mockup.png" alt="Lifestyle Mockup" className="w-full h-full object-cover" />
            <div
              className="absolute"
              style={{
                top: '14.5%',
                left: '45.3%',
                width: '39.3%',
                height: '39.2%',
                perspective: '1000px'
              }}
            >
              <div className="w-full h-full bg-white shadow-inner flex items-center justify-center relative overflow-hidden rounded">
                {/* Pet image - sized to fit nicely in frame */}
                <img
                  src={firstResult.imageUrl}
                  className="max-w-[90%] max-h-[90%] object-contain mix-blend-multiply"
                  alt="Pet Portrait in Room"
                />
                {/* Pet Name - Top Centered (positioned at very top to not block head) */}
                <div className="absolute top-[2%] left-0 right-0 text-center pointer-events-none z-10">
                  <span className="font-signature text-[clamp(12px,4vw,24px)] text-black opacity-80 drop-shadow-sm">
                    {firstResult.petName}
                  </span>
                </div>
                {/* User Signature - Bottom Right (optional) */}
                {userSignature && (
                  <div className="absolute bottom-[3%] right-[4%] pointer-events-none z-10">
                    <span className="font-signature text-[clamp(8px,2vw,14px)] text-black opacity-60">
                      {userSignature}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="grid lg:grid-cols-12 gap-12 items-start">

        {/* LEFT: IMAGE PREVIEW PANEL */}
        <div className="lg:col-span-7 space-y-8">
          <div className="canvas-frame group relative shadow-2xl overflow-hidden">
            <div className="frame-bevel"></div>

            <div className="canvas-inner bg-white relative overflow-hidden aspect-square p-0">
              {/* Artwork Container - Centered with padding */}
              <div className="absolute inset-0 flex items-center justify-center p-[10%]">
                <img
                  src={firstResult.imageUrl}
                  alt="Pet Portrait Preview"
                  className="max-w-full max-h-full object-contain mix-blend-multiply"
                  onContextMenu={(e) => e.preventDefault()}
                />
              </div>

              {/* Name Overlay - Top Centered */}
              <div className="absolute top-[2%] left-0 right-0 z-20 text-center pointer-events-none">
                <span className="font-signature text-5xl md:text-7xl text-black drop-shadow-sm opacity-90">
                  {firstResult.petName}
                </span>
              </div>

              {/* Signature Overlay - Bottom Right */}
              <div className="absolute bottom-[5%] right-6 z-20 pointer-events-none">
                <span className="font-signature text-lg md:text-2xl text-black drop-shadow-sm opacity-70">
                  {userSignature}
                </span>
              </div>

              {/* Small Brand Watermark - Bottom Left (shown for free tier) */}
              {showWatermark && (
                <>
                  <div className="absolute bottom-3 left-4 z-20 pointer-events-none">
                    <span className="font-signature text-sm text-black/40 italic">Pet Painting Store</span>
                  </div>
                  <div className="absolute inset-0 z-10 pointer-events-none" style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 80px, rgba(0,0,0,0.03) 80px, rgba(0,0,0,0.03) 82px)',
                  }} />
                </>
              )}
            </div>
          </div>

          <div className="p-8 border border-cream-200 rounded-[2rem] bg-white/80">
            <h5 className="font-black text-gray-500 text-xs uppercase tracking-[0.2em] mb-6">
              {showWatermark ? 'Masterpiece Details (Low-Res Preview)' : 'Masterpiece Details (High-Res)'}
            </h5>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs border-b border-cream-200 pb-2">
                  <span className="text-gray-400 font-semibold">Quality</span>
                  <span className={`font-bold uppercase ${showWatermark ? 'text-lavender-400' : 'text-green-500'}`}>
                    {showWatermark ? 'Watermarked' : 'Full Quality'}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs border-b border-cream-200 pb-2">
                  <span className="text-gray-400 font-semibold">Plan</span>
                  <span className="text-black font-bold capitalize">{plan}</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs border-b border-cream-200 pb-2">
                  <span className="text-gray-400 font-semibold">Resolution</span>
                  <span className="text-black font-bold">{showWatermark ? 'Standard Preview' : '300 DPI Print-Ready'}</span>
                </div>
                <div className="flex justify-between items-center text-xs border-b border-cream-200 pb-2">
                  <span className="text-gray-400 font-semibold">Download</span>
                  <span className={`font-bold ${canDownload ? 'text-green-500' : 'text-red-400'}`}>
                    {canDownload ? 'Enabled' : 'Upgrade Required'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: CONVERSION PANEL */}
        <div className="lg:col-span-5 space-y-8 sticky top-24">
          {!isAuthenticated ? (
            // NOT SIGNED IN: Sign-in CTA
            <>
              <div className="space-y-2 text-center lg:text-left">
                <h3 className="text-4xl font-display font-black text-black tracking-tight leading-tight">
                  Sign In to <span className="text-lavender-400">Download</span>
                </h3>
                <p className="text-gray-500 font-medium text-lg">Your portrait is ready! Create a free account to download your artwork.</p>
              </div>

              <div className="p-8 rounded-[2.5rem] bg-cream-50/80 border border-cream-300 text-center space-y-5">
                <div className="text-5xl">🎨</div>
                <h4 className="text-xl font-display font-black text-black">Your Portrait Looks Amazing!</h4>
                <p className="text-gray-500 text-sm font-medium">Sign in or create a free account to download your pet portrait. Upgrade anytime to remove watermarks and unlock all styles.</p>
                <button
                  onClick={() => {
                    if (onNavigate) {
                      onNavigate('/auth');
                    } else {
                      window.history.pushState({}, '', '/auth');
                      window.dispatchEvent(new PopStateEvent('popstate'));
                    }
                  }}
                  className="inline-block w-full py-4 bg-lavender-400 text-white rounded-xl font-black uppercase tracking-widest text-sm text-center hover:bg-lavender-500 transition-all cursor-pointer"
                >
                  Sign In / Sign Up Free
                </button>
              </div>
            </>
          ) : plan === 'free' ? (
            // FREE TIER: Watermarked Download + Upgrade CTA
            <>
              <div className="space-y-2 text-center lg:text-left">
                <h3 className="text-4xl font-display font-black text-black tracking-tight leading-tight">
                  Your <span className="text-lavender-400">Preview</span> is Ready
                </h3>
                <p className="text-gray-500 font-medium text-lg">Download your watermarked preview free, or upgrade to unlock all 3 premium art styles.</p>
              </div>

              {/* Download Watermarked Preview */}
              <button
                disabled={isDownloading}
                onClick={async () => {
                  setIsDownloading(true);
                  await downloadWithWatermark();
                  setIsDownloading(false);
                }}
                className="w-full py-5 bg-white text-black border-2 border-cream-300 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-cream-50 transition-all active:scale-95 disabled:opacity-70 group"
              >
                <div className="flex items-center justify-center gap-3">
                  {isDownloading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      <span>Preparing Preview...</span>
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                      <span>Download Free Preview</span>
                      <span className="text-gray-400 text-[10px] normal-case tracking-normal">(with watermark)</span>
                    </>
                  )}
                </div>
              </button>

              {/* Upgrade Section */}
              <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-lavender-400/5 to-purple-100/30 border-2 border-lavender-400/30 space-y-6">
                <div className="text-center space-y-2">
                  <span className="text-lavender-400 text-xs font-black uppercase tracking-widest">✨ Unlock Premium</span>
                  <h4 className="text-2xl font-display font-black text-black">Get All 3 Art Styles</h4>
                  <p className="text-gray-500 text-sm font-medium">Your pet, reimagined in 3 stunning gallery-quality styles</p>
                </div>

                {/* Style Preview Cards */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 bg-white rounded-2xl border border-green-200 text-center space-y-2">
                    <div className="text-2xl">🎨</div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-green-600">Included</p>
                    <p className="text-xs font-bold text-black">Watercolor</p>
                  </div>
                  <div className="p-3 bg-white/50 rounded-2xl border border-lavender-400/30 text-center space-y-2 relative">
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-lavender-400 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="white" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>
                    </div>
                    <div className="text-2xl">👑</div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-lavender-400">Premium</p>
                    <p className="text-xs font-bold text-black">Royal</p>
                  </div>
                  <div className="p-3 bg-white/50 rounded-2xl border border-lavender-400/30 text-center space-y-2 relative">
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-lavender-400 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="white" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" /></svg>
                    </div>
                    <div className="text-2xl">🖼️</div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-lavender-400">Premium</p>
                    <p className="text-xs font-bold text-black">Oil Painting</p>
                  </div>
                </div>

                {/* Benefits */}
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2"><span className="text-green-500 font-bold">✓</span> 10 HD downloads per month</li>
                  <li className="flex items-center gap-2"><span className="text-green-500 font-bold">✓</span> No watermark on any style</li>
                  <li className="flex items-center gap-2"><span className="text-green-500 font-bold">✓</span> Add pet name text</li>
                  <li className="flex items-center gap-2"><span className="text-green-500 font-bold">✓</span> All 3 styles: Watercolor, Royal & Oil</li>
                  <li className="flex items-center gap-2"><span className="text-green-500 font-bold">✓</span> Faster processing</li>
                  <li className="flex items-center gap-2"><span className="text-green-500 font-bold">✓</span> Print-ready 300 DPI exports</li>
                </ul>

                {/* Price + CTA */}
                <div className="text-center space-y-3">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-gray-400 line-through text-lg">$29/mo</span>
                    <span className="text-3xl font-display font-black text-black">$19<span className="text-base font-bold text-gray-500">/mo</span></span>
                  </div>
                  <button
                    disabled={isProcessing || !paddleReady}
                    onClick={handleAllStylesCheckout}
                    className="w-full py-5 bg-lavender-400 text-white rounded-[2rem] font-black uppercase tracking-widest text-sm shadow-2xl hover:bg-lavender-500 transition-all active:scale-95 disabled:opacity-70"
                  >
                    {isProcessing ? 'Processing...' : !paddleReady ? 'Loading...' : 'Unlock All 3 Styles'}
                  </button>
                  <p className="text-[10px] text-gray-400 font-medium">Pro Plan · $19/month · Cancel anytime</p>
                </div>
              </div>
            </>
          ) : (
            // PRO / BUSINESS: Download + Customize
            <>
              <div className="space-y-2 text-center lg:text-left">
                <h3 className="text-4xl font-display font-black text-black tracking-tight leading-tight">
                  Your <span className="text-lavender-400">Masterpiece</span> is Ready
                </h3>
                <p className="text-gray-500 font-medium text-lg">Download your high-resolution portrait. Print-ready at 300 DPI.</p>
              </div>

              {canAddSignature && (
                <div className="space-y-3 p-8 bg-white rounded-[2.5rem] border border-cream-200 shadow-sm">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Your Signature (Optional)</label>
                  <input
                    type="text"
                    placeholder="E.g. Love, Sarah..."
                    value={userSignature}
                    onChange={(e) => setUserSignature(e.target.value)}
                    maxLength={20}
                    className="w-full px-6 py-4 bg-cream-50 border-2 border-cream-300 rounded-2xl focus:outline-none focus:border-lavender-400/50 font-signature text-2xl text-black placeholder:text-gray-500"
                  />
                  <p className="text-[10px] text-gray-400 font-medium leading-relaxed italic px-2">
                    Sign your masterpiece. Leave empty to skip.
                  </p>
                </div>
              )}

              <button
                disabled={isDownloading}
                onClick={async () => {
                  setIsDownloading(true);
                  await bakeAndDownload(firstResult.imageUrl, selectedFormat);
                  setIsDownloading(false);
                }}
                className="w-full py-6 bg-lavender-400 text-white rounded-[2rem] font-black uppercase tracking-widest text-lg shadow-2xl hover:bg-lavender-500 transition-all active:scale-95 disabled:opacity-70 group"
              >
                <div className="flex items-center justify-center gap-3">
                  {isDownloading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Preparing High-Res File...</span>
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 group-hover:animate-bounce">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                      Download Portrait
                    </>
                  )}
                </div>
              </button>
            </>
          )}

          <button onClick={onReset} className="w-full py-4 text-gray-400 font-bold hover:text-black uppercase tracking-widest text-xs">Cancel & Start Over</button>
        </div>
      </div>
    </div>
  );
};
