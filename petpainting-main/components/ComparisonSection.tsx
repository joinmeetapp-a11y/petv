import React, { useState } from 'react';

export const ComparisonSection: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  const points = [
    {
      title: "Artistic Style",
      them: "Flat digital filters",
      us: "Hand-painted watercolor look",
      icon: "🎨"
    },
    {
      title: "Detail",
      them: "Blurry, softened",
      us: "Sharp fur & eye detail",
      icon: "🐕"
    },
    {
      title: "Print Quality",
      them: "Low resolution",
      us: "300 DPI gallery quality",
      icon: "🖨️"
    },
    {
      title: "Finish",
      them: "Generic borders",
      us: "Heritage texture & signature",
      icon: "🖼️"
    }
  ];

  const beforeUrl = "/cat-before.png";
  const afterUrl = "/cat-after.png";

  return (
    <section className="py-32 bg-white overflow-hidden relative border-y border-cream-200">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <span className="px-4 py-1.5 bg-lavender-100/50 text-lavender-200 border border-lavender-200/30 rounded-full text-xs font-black uppercase tracking-[0.2em]">
            Why Choose Our Studio?
          </span>
          <h2 className="text-5xl md:text-6xl font-display font-black text-black tracking-tight leading-tight">
            Not Just a <span className="text-lavender-400">Filter</span>.<br />Your <span className="text-lavender-500 underline decoration-lavender-400 decoration-8 underline-offset-8">Pet Portrait</span>.
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border-2 border-cream-200 shadow-2xl relative select-none bg-white">
              <div className="absolute inset-0">
                <img
                  src={beforeUrl}
                  className="w-full h-full object-contain object-center"
                  alt="Original pet photo before watercolor pet portrait transformation"
                />
                <div className="absolute top-8 left-8 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-black text-xs font-bold uppercase tracking-widest z-20 border border-white/10">
                  Original Photo
                </div>
              </div>

              <div
                className="absolute inset-0 z-10"
                style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
              >
                <img
                  src={afterUrl}
                  className="w-full h-full object-contain object-center contrast-110 saturate-110"
                  alt="Custom pet portrait showing detailed fur and eyes after watercolor render"
                />
                <div className="absolute top-8 right-8 bg-lavender-500 px-4 py-2 rounded-full text-white text-xs font-bold uppercase tracking-widest z-20 border border-white/10 shadow-lg">
                  Our AI Studio
                </div>
              </div>

              <div
                className="absolute inset-y-0 z-30 pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute inset-y-0 -left-[1px] w-[2px] bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-2xl flex items-center justify-center border-4 border-lavender-400">
                  <svg className="w-6 h-6 text-lavender-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M8 7h8M8 12h8M8 17h8" />
                  </svg>
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={handleSliderChange}
                className="absolute inset-0 opacity-0 cursor-ew-resize z-40 w-full h-full"
              />
            </div>
            <p className="text-center mt-6 text-gray-400 font-bold text-xs uppercase tracking-[0.3em] animate-pulse">
              Slide to reveal the magic
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 mb-4 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
              <div className="pl-12">Generic Apps</div>
              <div className="pl-12 text-lavender-400">Our Pet Portraits</div>
            </div>

            {points.map((point, i) => (
              <div key={i} className="group p-8 rounded-[2rem] bg-cream-100 border border-cream-200 hover:border-lavender-400/30 hover:shadow-xl transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-cream-50 group-hover:bg-lavender-400 transition-colors"></div>

                <div className="flex items-center gap-6 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {point.icon}
                  </div>
                  <h4 className="text-xl font-display font-bold text-black">{point.title}</h4>
                </div>

                <div className="grid grid-cols-2 gap-8 items-start relative z-10">
                  <div className="space-y-2">
                    <p className="text-sm text-gray-400 font-medium leading-relaxed italic">
                      {point.them}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-800 font-bold leading-relaxed">
                      {point.us}
                    </p>
                    <div className="h-1 w-full bg-cream-50 rounded-full overflow-hidden">
                      <div className="h-full bg-lavender-400 w-full animate-in slide-in-from-left duration-1000 delay-500"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="pt-8">
              <button
                onClick={() => document.getElementById('create-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full py-6 bg-lavender-400 text-white rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-lavender-500 transition-all shadow-xl hover:shadow-lavender-400/20"
              >
                Upload My Pet
              </button>
            </div>
          </div>
        </div>
      </div>

      <svg className="hidden">
        <filter id="watercolor-effect">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" />
        </filter>
      </svg>
    </section>
  );
};