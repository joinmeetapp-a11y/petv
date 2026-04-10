import React, { useState, useEffect } from 'react';
import { useQuery, useAction } from 'convex/react';
import { api } from '../convex/_generated/api';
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

interface DownloadPageProps {
  results: GenerationResult[]; // Array of results
  onReset: () => void;
}

export const DownloadPage: React.FC<DownloadPageProps> = ({ results, onReset }) => {
  // Backwards compatibility if single result is used (though we'll update App.tsx to always pass array)
  // But for now, let's treat results[0] as the "hero" if we need one, or render a list.

  // If we have just one result, we can keep the "hero" layout.
  // If we have multiple, we might want a different top-level message.

  const mainResult = results[0];
  const isBundle = results.length > 1;
  const [showSparkles, setShowSparkles] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadingFormat, setDownloadingFormat] = useState<string | null>(null);
  const getCheckoutSettings = useAction(api.paddle.getCheckoutSettings);
  const [paddleReady, setPaddleReady] = useState(false);
  const [checkoutSettings, setCheckoutSettings] = useState<{
      clientToken: string;
      priceIds: { single: string; fresh: string; bundle: string };
  } | null>(null);
  const bundles = useQuery(api.bundles.get) || [];

  // Print format configurations - optimized for standard print sizes
  const printFormats = {
    square: { width: 3000, height: 3000, label: 'Square (1:1)', printSize: '12×12" / 16×16" / 20×20"', icon: '⬜' },
    portrait: { width: 2400, height: 3000, label: 'Portrait (4:5)', printSize: '8×10" / 11×14" / 16×20"', icon: '📱' },
    landscape: { width: 3000, height: 2400, label: 'Landscape (5:4)', printSize: '10×8" / 14×11" / 20×16"', icon: '🖼️' }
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

  useEffect(() => {
    const timer = setTimeout(() => setShowSparkles(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleDownload = async (item: GenerationResult, format: 'square' | 'portrait' | 'landscape' = 'square') => {
    setDownloadingFormat(`${item.petName}-${format}`);
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setDownloadingFormat(null);
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = item.imageUrl;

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
    
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    ctx.globalCompositeOperation = 'source-over';

    // Pet Name - Top Centered (scaled based on canvas size)
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    const nameSize = Math.round(canvasWidth * 0.08);
    ctx.font = `${nameSize}px "Mrs Saint Delafield"`;
    ctx.fillText(item.petName, canvas.width / 2, canvasHeight * 0.08);

    // Signature - Bottom Right (scaled)
    ctx.textAlign = 'right';
    const sigSize = Math.round(canvasWidth * 0.04);
    ctx.font = `${sigSize}px "Mrs Saint Delafield"`;
    ctx.fillText(item.customSignature || 'Pet Painting Store', canvas.width - (canvasWidth * 0.04), canvas.height - (canvasHeight * 0.04));

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png', 1.0);
    const formatSuffix = format === 'square' ? 'Square' : format === 'portrait' ? 'Portrait' : 'Landscape';
    link.download = `Pet Painting Store-${item.petName.replace(/\s+/g, '-')}${item.styleName ? '-' + item.styleName.replace(/\s+/g, '-') : ''}-${formatSuffix}.png`;
    link.click();
    
    setDownloadingFormat(null);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 py-12 px-4 relative overflow-hidden">
      {/* Background celebration effect */}
      {showSparkles && (
        <div className="absolute inset-0 pointer-events-none z-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-lavender-400 rounded-full animate-ping opacity-20"
              style={{
                width: `${Math.random() * 10 + 5}px`,
                height: `${Math.random() * 10 + 5}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 3 + 2}s`
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-6xl mx-auto relative z-10 space-y-24">
        {/* Main Success Area */}
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-3 px-6 py-2 bg-green-500/20 text-green-400 rounded-full border border-green-500/30 text-sm font-black uppercase tracking-widest animate-pulse">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 0 1 1.04-.208Z" clipRule="evenodd" />
              </svg>
              Masterpiece Delivered Successfully
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-black text-black tracking-tight leading-tight">
              {isBundle ? "Collection Unlocked." : "A Legacy Immortalized."}
            </h1>
            <p className="text-gray-500 text-xl font-medium max-w-2xl mx-auto">
              {isBundle
                ? "Your complete studio bundle is ready for your physical walls."
                : <span>Your high-resolution heritage portrait for <strong>{mainResult.petName}</strong> is ready for your physical walls.</span>
              }
            </p>
          </div>

          <div className="space-y-16">
            {results.map((item, idx) => (
              <div key={idx} className="grid lg:grid-cols-2 gap-12 items-center border-b border-cream-200 pb-16 last:border-0">
                <div className="canvas-frame shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] transition-transform hover:scale-[1.02] duration-700">
                  <div className="frame-bevel"></div>
                  <div className="canvas-inner bg-white aspect-square relative overflow-hidden">
                    <div className="absolute inset-0 p-0 flex items-center justify-center">
                      <img
                        src={item.imageUrl}
                        alt={`${item.petName} ${item.styleName || ''} Portrait`}
                        className="max-w-full max-h-full object-contain mix-blend-multiply animate-in zoom-in duration-1000"
                      />
                    </div>
                    <div className="absolute top-[6%] left-0 right-0 text-center pointer-events-none">
                      <span className="font-signature text-6xl md:text-8xl text-black opacity-90">{item.petName}</span>
                    </div>
                    {item.styleName && (
                      <div className="absolute top-3 left-3 z-20">
                        <span className="px-3 py-1 bg-lavender-400 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                          {item.styleName}
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-[2%] right-4 text-right pointer-events-none">
                      <span className="font-signature text-xl md:text-3xl text-black opacity-60">{item.customSignature}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-white rounded-[2.5rem] p-8 border border-cream-200 space-y-6">
                    <h3 className="text-2xl font-display font-bold text-black flex items-center gap-3">
                      <span className="text-3xl">📜</span>
                      {item.styleName ? `${item.styleName}: ${item.petName}` : `Printing Specs: ${item.petName}`}
                    </h3>
                    <p className="text-gray-500 font-medium leading-relaxed">
                      Optimized for gallery-quality reproduction:
                    </p>
                    <ul className="space-y-4">
                      {[
                        { label: "Recommended Paper", val: "Textured Heavy Grain (Cold Press)" },
                        { label: "Resolution", val: "3000px (300 DPI Print Quality)" },
                        { label: "Color Profile", val: "sRGB Heritage Rendering" }
                      ].map((spec, i) => (
                        <li key={i} className="flex flex-col border-b border-cream-200 pb-2">
                          <span className="text-[10px] font-black uppercase tracking-widest text-lavender-400">{spec.label}</span>
                          <span className="text-black font-bold">{spec.val}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Download Format Options */}
                  <div className="bg-white rounded-[2rem] p-6 border border-cream-200 space-y-4">
                    <h4 className="text-sm font-black text-black uppercase tracking-widest flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-lavender-400">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                      Choose Print Format
                    </h4>
                    <p className="text-xs text-gray-400">Select the best size for your frame or wall</p>
                    <div className="grid grid-cols-1 gap-3">
                      {(Object.entries(printFormats) as [keyof typeof printFormats, typeof printFormats['square']][]).map(([key, format]) => (
                        <button
                          key={key}
                          onClick={() => handleDownload(item, key)}
                          disabled={downloadingFormat === `${item.petName}-${key}`}
                          className="flex items-center justify-between p-4 bg-cream-50 hover:bg-cream-200 border border-cream-300 hover:border-lavender-400/50 rounded-xl transition-all group disabled:opacity-50"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{format.icon}</span>
                            <div className="text-left">
                              <div className="font-bold text-black group-hover:text-lavender-400 transition-colors">{format.label}</div>
                              <div className="text-xs text-gray-400">{format.printSize}</div>
                            </div>
                          </div>
                          {downloadingFormat === `${item.petName}-${key}` ? (
                            <div className="w-5 h-5 border-2 border-lavender-400 border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-400 group-hover:text-lavender-400 transition-colors">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                            </svg>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-center text-sm text-gray-400 flex items-center justify-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                    Watermark-free high-resolution files included
                  </p>
                </div>
              </div>
            ))}

            <button
              onClick={onReset}
              className="w-full py-6 bg-cream-50 text-black rounded-[2rem] font-black uppercase tracking-widest text-lg border-2 border-cream-300 hover:bg-cream-200 transition-all active:scale-95"
            >
              New Studio Project
            </button>
          </div>
        </div>

        {/* Heritage Bundles Section */}
        {bundles.length > 0 && (
          <div className="pt-24 border-t border-cream-200 space-y-20">
            <div className="relative">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-lavender-200 text-lavender-600 text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-lg z-20 animate-pulse">
                Flash Sale: Bundle & Save 50%
              </div>
              <div className="text-center space-y-4">
                <h2 className="text-5xl font-display font-black text-black tracking-tight">Expand Your Studio Walls.</h2>
                <p className="text-gray-500 font-medium text-lg max-w-2xl mx-auto">Get three gallery masterpieces for one flat rate. Every render included in high-definition 300DPI.</p>
                <div className="flex items-center justify-center gap-2 text-lavender-400 font-black text-xs uppercase tracking-widest">
                  <span className="w-8 h-[2px] bg-blue-900"></span>
                  Limited Time: All Bundles $29
                  <span className="w-8 h-[2px] bg-blue-900"></span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 xl:gap-12">
              {bundles.map((bundle: any) => (
                <div key={bundle.id} className="flex flex-col group relative">
                  <div className="absolute top-0 right-0 z-50 transform translate-x-4 -translate-y-4">
                    <div className="bg-lavender-500 text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg shadow-xl border-2 border-slate-950">
                      50% OFF
                    </div>
                  </div>

                  {/* VISIBLE 3-IMAGE PREVIEW */}
                  <div className="relative mb-12 h-64 w-full flex items-center justify-center">
                    {(bundle.resolvedItems || []).slice(0, 3).map((item: any, idx: number) => {
                      // Spaced out rotations to ensure all animals are clearly seen
                      const rotations = [-18, 0, 18];
                      const xOffsets = [-55, 0, 55];
                      const zIndices = [10, 20, 15];
                      return (
                        <div
                          key={idx}
                          className="absolute canvas-frame w-40 aspect-square transition-all duration-700 group-hover:scale-105"
                          style={{
                            transform: `rotate(${rotations[idx]}deg) translateX(${xOffsets[idx]}px)`,
                            zIndex: zIndices[idx],
                            boxShadow: idx === 1 ? '0 25px 50px -12px rgba(0,0,0,0.8)' : '0 15px 30px -10px rgba(0,0,0,0.6)'
                          }}
                        >
                          <div className="frame-bevel"></div>
                          <div className="canvas-inner bg-white w-full h-full p-2 flex items-center justify-center">
                            <img src={item.url} className="max-w-full max-h-full mix-blend-multiply transition-transform duration-700 group-hover:scale-110" alt="Bundle portrait preview" />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-white p-8 rounded-[2.5rem] border border-cream-200 flex flex-col gap-6 mt-auto relative overflow-hidden transition-all duration-500 group-hover:border-lavender-400/50 group-hover:bg-cream-50/80 group-hover:shadow-2xl group-hover:shadow-lavender-400/5">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-lavender-400/50 to-transparent"></div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black text-lavender-400 uppercase tracking-widest">{bundle.badge || 'STUDIO PICK'}</span>
                        <span className="text-gray-400 line-through text-sm font-bold">${parseInt(bundle.price.replace('$', '')) * 2}</span>
                      </div>
                      <h4 className="text-2xl font-display font-black text-black leading-tight">{bundle.title}</h4>
                      <p className="text-sm text-gray-500 font-medium leading-relaxed">{bundle.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-cream-200">
                      <div className="flex flex-col">
                        <span className="text-3xl font-display font-black text-black">{bundle.price}</span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Limited Access</span>
                      </div>
                      <button
                        onClick={async () => {
                          setIsProcessing(true);
                          try {
                            if (!window.Paddle || !checkoutSettings) {
                              throw new Error('Paddle not initialized');
                            }

                            const successUrl = `${window.location.origin}/download?id=${bundle.id}&type=bundle`;
                            
                            window.Paddle.Checkout.open({
                              items: [{ priceId: checkoutSettings.priceIds.bundle, quantity: 1 }],
                              customData: {
                                itemId: bundle.id,
                                purchaseType: "bundle",
                              },
                              settings: {
                                successUrl: successUrl,
                                displayMode: "overlay",
                                theme: "dark"
                              }
                            });
                          } catch (err) {
                            console.error("Failed to create checkout:", err);
                            alert("Payment system error. Please try again later.");
                          } finally {
                            setIsProcessing(false);
                          }
                        }}
                        disabled={isProcessing}
                        className="px-8 py-3 bg-white text-black text-sm font-black rounded-xl hover:bg-lavender-400 hover:text-white transition-all shadow-xl active:scale-95 disabled:opacity-50"
                      >
                        {isProcessing ? "Processing..." : "Buy Bundle"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="py-24 text-center space-y-6">
          <div className="w-1 h-12 bg-lavender-400 mx-auto rounded-full"></div>
          <a
            href="/gallery"
            className="text-gray-400 font-black uppercase tracking-[0.3em] text-[10px] hover:text-lavender-400 transition-colors flex items-center justify-center gap-3 mx-auto"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3 h-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            Explore Full Heritage Archives
          </a>
        </div>
      </div>
    </div>
  );
};