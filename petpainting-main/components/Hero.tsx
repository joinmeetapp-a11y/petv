import React, { useState, useRef } from 'react';

interface HeroProps {
  onStart: () => void;
}

export const PawBackground: React.FC<{ color?: string }> = ({ color = 'text-black' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pawsCount = 30;
  
  const [paws] = useState(() => 
    Array.from({ length: pawsCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      baseSize: Math.random() * 40 + 20,
      rotation: Math.random() * 360,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * -20,
      opacity: Math.random() * 0.05 + 0.05
    }))
  );

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {paws.map((paw) => (
        <div
          key={paw.id}
          className="absolute animate-scroll-up"
          style={{
            left: `${paw.x}%`,
            width: `${paw.baseSize}px`,
            height: `${paw.baseSize}px`,
            opacity: paw.opacity,
            transform: `rotate(${paw.rotation}deg)`,
            animationDuration: `${paw.duration}s`,
            animationDelay: `${paw.delay}s`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className={`w-full h-full md:w-[250%] md:h-[250%] ${color}`}>
            <path d="M12 14c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4zm-4.5-4C8.6 10 9.5 10.9 9.5 12s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-6.5-5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm4 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z" />
          </svg>
        </div>
      ))}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll-up {
          0% { top: 110%; }
          100% { top: -15%; }
        }
        .animate-scroll-up {
          animation: scroll-up linear infinite;
        }
      `}} />
    </div>
  );
};

const floatingBenefits = [
  { text: "No Watermark", emoji: "✨", position: "top-[12%] -left-4 md:left-0" },
  { text: "Print Ready 300DPI", emoji: "🖨️", position: "top-[30%] -right-4 md:right-0" },
  { text: "Instant Download", emoji: "⚡", position: "top-[48%] -left-4 md:left-0" },
  { text: "Pet Name Included", emoji: "🐾", position: "top-[66%] -right-4 md:right-0" },
  { text: "HD Quality", emoji: "💎", position: "bottom-[18%] -left-4 md:left-0" },
  { text: "Signature Added", emoji: "✍️", position: "bottom-[4%] -right-4 md:right-0" },
];

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section className="relative pt-10 md:pt-20 pb-16 md:pb-28 px-4 overflow-hidden bg-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.jpeg"
          alt="pet portraits"
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream-100/90 via-cream-100/80 to-cream-50/95" />
      </div>

      <PawBackground />

      {/* ── SINGLE-COLUMN HERO ── */}
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">

        {/* Social proof pill */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cream-50/90 backdrop-blur border border-cream-300 rounded-full shadow-md">
            <div className="flex -space-x-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm font-bold text-gray-600 tracking-tight">6,893+ Happy Pet Owners</span>
          </div>
        </div>

        {/* H1 */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-black text-black leading-[1.1] tracking-tight">
          Custom <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender-400 via-blue-400 to-teal-300">Pet Portraits</span> From Your Photo
        </h1>

        {/* Subtext */}
        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-medium">
          Upload Your Pet Photo and Get a Amazing Watercolor Style Digital Pet Portrait, Personalized With Your Pet's Name and Signature for <span className="font-black text-lavender-400">FREE!</span>
        </p>

        {/* Badge + 2 CTAs */}
        <div className="flex flex-col items-center gap-4">
          <span className="inline-block px-5 py-1.5 bg-yellow-400 text-yellow-900 rounded-full text-xs font-black uppercase tracking-widest shadow-md animate-bounce">
            Limited Time Offer, Yours Free Today
          </span>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onStart}
              className="px-10 py-5 bg-lavender-400 text-white rounded-2xl font-bold text-lg hover:bg-lavender-500 transition-all shadow-2xl shadow-lavender-400/30 active:scale-95 flex items-center justify-center gap-3"
            >
              Generate My Pet Portrait
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </button>
            <a
              href="/gallery"
              className="px-10 py-5 bg-white text-lavender-400 border-2 border-lavender-400 rounded-2xl font-bold text-lg hover:bg-lavender-400 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-3"
            >
              View Gallery
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* 3 Bullets */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center pt-2">
          {[
            { icon: "🎨", text: "Custom pet portrait artwork" },
            { icon: "🐾", text: "100% likeness preserved" },
            { icon: "🖼️", text: "300 DPI print-ready files" },
          ].map((b, i) => (
            <div key={i} className="flex items-center gap-2 justify-center text-gray-500 font-bold text-sm">
              <span className="text-lg">{b.icon}</span>
              <span>{b.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── 3 ART STYLE CARDS with floating benefits ── */}
      <div className="relative z-10 max-w-5xl mx-auto mt-16 md:mt-24">

        {/* Floating benefit pills – hidden on small screens */}
        <div className="hidden md:block absolute inset-0 pointer-events-none" aria-hidden="true">
          {floatingBenefits.map((b, i) => (
            <div
              key={i}
              className={`absolute ${b.position} animate-float-benefit`}
              style={{ animationDelay: `${i * 0.8}s` }}
            >
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur border border-cream-300 rounded-full shadow-lg text-xs font-bold text-gray-600 whitespace-nowrap">
                <span>{b.emoji}</span>
                <span>{b.text}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 3-column style cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-4 md:px-12">
          {[
            {
              emoji: "🎨",
              title: "Watercolor",
              tag: "Free",
              tagColor: "bg-green-100 text-green-700",
              desc: "Classic heritage watercolor with soft pigment bleeding and fine fur detail",
              features: ["Soft brush strokes", "Natural color palette", "Gallery-quality finish"],
            },
            {
              emoji: "👑",
              title: "Royal Watercolor",
              tag: "Premium",
              tagColor: "bg-lavender-100 text-lavender-400",
              desc: "Your pet dressed in regal royal attire — a majestic aristocratic portrait",
              features: ["Royal costume overlay", "Renaissance background", "Rich color palette"],
            },
            {
              emoji: "🖼️",
              title: "Oil Painting",
              tag: "Premium",
              tagColor: "bg-lavender-100 text-lavender-400",
              desc: "Museum-quality oil painting with dramatic Rembrandt-style lighting",
              features: ["Deep contrast", "Textured brush strokes", "Warm gallery tones"],
            },
          ].map((style, i) => (
            <div
              key={i}
              className="group relative bg-white rounded-3xl border border-cream-200 p-6 sm:p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="text-5xl">{style.emoji}</div>
              <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${style.tagColor}`}>
                {style.tag}
              </span>
              <h3 className="text-xl font-display font-black text-black">{style.title}</h3>
              <p className="text-sm text-gray-400 font-medium leading-relaxed">{style.desc}</p>
              <ul className="space-y-2 pt-2">
                {style.features.map((f, fi) => (
                  <li key={fi} className="flex items-center gap-2 justify-center text-xs text-gray-500 font-bold">
                    <svg className="w-3.5 h-3.5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={onStart}
                className="mt-2 w-full py-3 rounded-xl bg-lavender-400 text-white font-bold text-sm hover:bg-lavender-500 transition-all active:scale-95 shadow-lg"
              >
                {style.tag === 'Free' ? 'Try Free Now' : 'Get This Style'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Floating benefit keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float-benefit {
          0%, 100% { transform: translateY(0px); opacity: 0.85; }
          50% { transform: translateY(-12px); opacity: 1; }
        }
        .animate-float-benefit {
          animation: float-benefit 3.5s ease-in-out infinite;
        }
      `}} />
    </section>
  );
};