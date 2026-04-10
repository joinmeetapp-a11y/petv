import React, { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../convex/_generated/api';
import { GenerationResult } from '../types';

interface StyleResultsPageProps {
  results: GenerationResult[];
  onReset: () => void;
  onNavigate: (path: string) => void;
}

export const StyleResultsPage: React.FC<StyleResultsPageProps> = ({ results, onReset, onNavigate }) => {
  const [userSignature, setUserSignature] = useState('');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const bundles = useQuery(api.bundles.get) || [];

  const printFormats = {
    square: { width: 3000, height: 3000, label: 'Square (1:1)', printSize: '12×12" / 16×16" / 20×20"', icon: '⬜' },
    portrait: { width: 2400, height: 3000, label: 'Portrait (4:5)', printSize: '8×10" / 11×14" / 16×20"', icon: '📱' },
    landscape: { width: 3000, height: 2400, label: 'Landscape (5:4)', printSize: '10×8" / 14×11" / 20×16"', icon: '🖼️' },
  };

  const handleDownload = async (item: GenerationResult, format: 'square' | 'portrait' | 'landscape' = 'square') => {
    const key = `${item.styleName}-${format}`;
    setDownloadingId(key);

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) { setDownloadingId(null); return; }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = item.imageUrl;
    await new Promise((resolve) => { img.onload = resolve; });

    const { width: cw, height: ch } = printFormats[format];
    canvas.width = cw;
    canvas.height = ch;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, cw, ch);

    const imgAspect = img.width / img.height;
    const canvasAspect = cw / ch;
    let dw: number, dh: number, ox: number, oy: number;

    if (imgAspect > canvasAspect) {
      dw = cw * 0.9;
      dh = dw / imgAspect;
      ox = (cw - dw) / 2;
      oy = (ch - dh) / 2;
    } else {
      dh = ch * 0.85;
      dw = dh * imgAspect;
      ox = (cw - dw) / 2;
      oy = ch * 0.12;
    }

    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(img, ox, oy, dw, dh);
    ctx.globalCompositeOperation = 'source-over';

    // Pet name top center
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    const nameSize = Math.round(cw * 0.10);
    ctx.font = `${nameSize}px "Mrs Saint Delafield"`;
    ctx.fillText(item.petName, cw / 2, ch * 0.09);

    // Signature bottom right (if provided)
    if (userSignature) {
      ctx.textAlign = 'right';
      const sigSize = Math.round(cw * 0.04);
      ctx.font = `${sigSize}px "Mrs Saint Delafield"`;
      ctx.fillText(userSignature, cw - cw * 0.04, ch - ch * 0.04);
    }

    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png', 1.0);
    const fmtLabel = format === 'square' ? 'Square' : format === 'portrait' ? 'Portrait' : 'Landscape';
    link.download = `Pet Painting Store-${item.petName.replace(/\s+/g, '-')}-${(item.styleName || 'Watercolor').replace(/\s+/g, '-')}-${fmtLabel}.png`;
    link.click();
    setDownloadingId(null);
  };

  const styleIcons: Record<string, string> = {
    Watercolor: '🎨',
    'Royal Watercolor': '👑',
    'Oil Painting': '🖼️',
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 animate-in fade-in duration-700">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-green-500/20 text-green-600 rounded-full border border-green-500/30 text-sm font-black uppercase tracking-widest">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 0 1 1.04-.208Z" clipRule="evenodd" />
            </svg>
            All Styles Unlocked
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-black text-black tracking-tight">
            Your <span className="text-lavender-400">{results[0]?.petName}</span> Collection
          </h1>
          <p className="text-gray-500 text-lg font-medium max-w-2xl mx-auto">
            3 gallery-quality styles, ready for download. Add an optional signature, pick your print format, and download instantly.
          </p>
        </div>

        {/* Optional Signature */}
        <div className="max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="p-6 bg-white rounded-[2rem] border border-cream-200 shadow-sm space-y-3">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">
              Add Your Signature (Optional)
            </label>
            <input
              type="text"
              placeholder="E.g. Love, Sarah..."
              value={userSignature}
              onChange={(e) => setUserSignature(e.target.value)}
              maxLength={25}
              className="w-full px-6 py-4 bg-cream-50 border-2 border-cream-300 rounded-2xl focus:outline-none focus:border-lavender-400/50 font-signature text-2xl text-black placeholder:text-gray-400 transition-all"
            />
            {userSignature && (
              <p className="text-xs text-gray-400 italic px-2">
                Preview: <span className="font-signature text-lg text-black">{userSignature}</span>
              </p>
            )}
          </div>
        </div>

        {/* Style Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {results.map((item, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-[2.5rem] border border-cream-200 overflow-hidden hover:border-lavender-400/50 hover:shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              {/* Style Badge */}
              <div className="px-6 pt-6 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{styleIcons[item.styleName || 'Watercolor'] || '🎨'}</span>
                  <span className="px-3 py-1 bg-lavender-400/10 text-lavender-400 rounded-full text-[10px] font-black uppercase tracking-widest">
                    {item.styleName || 'Watercolor'}
                  </span>
                </div>
              </div>

              {/* Canvas Frame Preview */}
              <div className="px-6">
                <div className="canvas-frame shadow-lg group-hover:shadow-2xl transition-shadow duration-500">
                  <div className="frame-bevel"></div>
                  <div className="canvas-inner bg-white aspect-square relative overflow-hidden">
                    <div className="absolute inset-0 p-0 flex items-center justify-center pt-[8%]">
                      <img
                        src={item.imageUrl}
                        alt={`${item.petName} ${item.styleName || 'Watercolor'} Portrait`}
                        className="max-w-[95%] max-h-[90%] object-contain mix-blend-multiply"
                      />
                    </div>
                    {/* Pet Name Top */}
                    <div className="absolute top-[3%] left-0 right-0 text-center pointer-events-none">
                      <span className="font-signature text-4xl md:text-5xl text-black opacity-90">{item.petName}</span>
                    </div>
                    {/* Signature Bottom Right */}
                    {userSignature && (
                      <div className="absolute bottom-[3%] right-4 pointer-events-none">
                        <span className="font-signature text-lg text-black opacity-60">{userSignature}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Download Options */}
              <div className="p-6 space-y-3">
                <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-lavender-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Download
                </h4>
                <div className="space-y-2">
                  {(Object.entries(printFormats) as [keyof typeof printFormats, typeof printFormats['square']][]).map(([key, fmt]) => {
                    const dlKey = `${item.styleName}-${key}`;
                    return (
                      <button
                        key={key}
                        onClick={() => handleDownload(item, key)}
                        disabled={downloadingId === dlKey}
                        className="flex items-center justify-between w-full p-3 bg-cream-50 hover:bg-cream-200 border border-cream-300 hover:border-lavender-400/50 rounded-xl transition-all group/btn disabled:opacity-50"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{fmt.icon}</span>
                          <div className="text-left">
                            <div className="font-bold text-black text-sm group-hover/btn:text-lavender-400 transition-colors">{fmt.label}</div>
                            <div className="text-[10px] text-gray-400">{fmt.printSize}</div>
                          </div>
                        </div>
                        {downloadingId === dlKey ? (
                          <div className="w-4 h-4 border-2 border-lavender-400 border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-gray-400 group-hover/btn:text-lavender-400 transition-colors">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* New Studio Project Button */}
        <div className="text-center">
          <button
            onClick={onReset}
            className="px-12 py-5 bg-cream-50 text-black rounded-[2rem] font-black uppercase tracking-widest text-sm border-2 border-cream-300 hover:bg-cream-200 transition-all active:scale-95"
          >
            Create Another Portrait
          </button>
        </div>

        {/* Gallery Bundles Upsell */}
        {bundles.length > 0 && (
          <div className="pt-16 border-t border-cream-200 space-y-12">
            <div className="relative text-center space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-lavender-400/10 text-lavender-400 text-[10px] font-black uppercase tracking-[0.3em] rounded-full">
                Exclusive For You
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-black tracking-tight">
                Expand Your Collection
              </h2>
              <p className="text-gray-500 font-medium text-lg max-w-2xl mx-auto">
                Pre-made gallery bundles — beautifully curated pet portraits ready to download instantly.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {bundles.map((bundle: any) => (
                <div key={bundle.id} className="flex flex-col group relative">
                  <div className="absolute top-0 right-0 z-50 transform translate-x-4 -translate-y-4">
                    <div className="bg-lavender-500 text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg shadow-xl border-2 border-slate-950">
                      50% OFF
                    </div>
                  </div>

                  {/* 3-Image Preview */}
                  <div className="relative mb-12 h-64 w-full flex items-center justify-center">
                    {(bundle.resolvedItems || []).slice(0, 3).map((item: any, i: number) => {
                      const rotations = [-18, 0, 18];
                      const xOffsets = [-55, 0, 55];
                      const zIndices = [10, 20, 15];
                      return (
                        <div
                          key={i}
                          className="absolute canvas-frame w-40 aspect-square transition-all duration-700 group-hover:scale-105"
                          style={{
                            transform: `rotate(${rotations[i]}deg) translateX(${xOffsets[i]}px)`,
                            zIndex: zIndices[i],
                            boxShadow: i === 1 ? '0 25px 50px -12px rgba(0,0,0,0.8)' : '0 15px 30px -10px rgba(0,0,0,0.6)',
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
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">One-Time</span>
                      </div>
                      <button
                        onClick={() => onNavigate(`/bundle/${bundle.id}`)}
                        className="px-8 py-3 bg-white text-black text-sm font-black rounded-xl hover:bg-lavender-400 hover:text-white transition-all shadow-xl active:scale-95"
                      >
                        View Bundle
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Explore Link */}
        <div className="py-16 text-center space-y-6">
          <div className="w-1 h-12 bg-lavender-400 mx-auto rounded-full"></div>
          <a
            href="/gallery"
            className="text-gray-400 font-black uppercase tracking-[0.3em] text-[10px] hover:text-lavender-400 transition-colors flex items-center justify-center gap-3 mx-auto"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3 h-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            Explore Full Gallery
          </a>
        </div>
      </div>
    </div>
  );
};
