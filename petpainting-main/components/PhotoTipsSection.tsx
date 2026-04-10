import React from 'react';

export const PhotoTipsSection: React.FC = () => {
  const tips = [
    {
      title: "Focus on the Face",
      desc: "Close-up pet portraits allow the watercolor technique to capture whiskers, fur flow, and emotional expression.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
        </svg>
      ),
      badge: "Best Result"
    },
    {
      title: "Shoot at Eye Level",
      desc: "Eye-level photos create a more intimate and professional pet portrait result.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
      ),
      badge: "Pro Tip"
    },
    {
      title: "Use Natural Lighting",
      desc: "Soft daylight preserves fur texture and natural color tones in your watercolor pet portrait.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
        </svg>
      ),
      badge: "Heritage Clarity"
    }
  ];

  return (
    <section className="py-24 bg-cream-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-lavender-400 font-bold uppercase tracking-[0.2em] text-xs">Artist's Guide</span>
          <h2 className="text-4xl md:text-5xl font-display font-black text-black tracking-tight">The Artist's Guide to a Perfect Pet Portrait</h2>
          <p className="text-gray-500 font-medium text-lg">Our AI renders best when it can "see" the soul of your companion. Follow these tips for gallery-grade pet portrait results.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tips.map((tip, i) => (
            <div key={i} className="bg-white/80 border border-cream-200 p-10 rounded-[2.5rem] hover:border-lavender-400/30 transition-all duration-500 group">
              <div className="flex justify-between items-start mb-8">
                <div className="p-4 bg-cream-50 rounded-2xl text-lavender-400 group-hover:scale-110 group-hover:bg-lavender-400 group-hover:text-white transition-all duration-500 shadow-xl">
                  {tip.icon}
                </div>
                <span className="px-3 py-1 bg-cream-50 text-gray-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-cream-300 group-hover:border-lavender-400/50 group-hover:text-lavender-400 transition-colors">
                  {tip.badge}
                </span>
              </div>
              <h3 className="text-2xl font-display font-bold text-black mb-4 tracking-tight">{tip.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-gradient-to-r from-lavender-100/30 to-cream-200 border border-lavender-200/20 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-lavender-400/10 flex items-center justify-center flex-shrink-0">
               <span className="text-3xl">💡</span>
            </div>
            <div>
               <h4 className="text-xl font-bold text-black">Why Face Photos Work Best</h4>
               <p className="text-gray-500 text-sm">Our <strong>pet portraits</strong> focus on personality. A clear facial photo ensures museum-quality brush precision.</p>
            </div>
          </div>
          <button 
            onClick={() => document.getElementById('create-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="whitespace-nowrap px-8 py-4 bg-white text-gray-900 rounded-2xl font-bold hover:bg-lavender-400 hover:text-white transition-all shadow-xl active:scale-95"
          >
            I Have the Perfect Photo
          </button>
        </div>
      </div>
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-lavender-400/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-lavender-200/5 rounded-full blur-[100px] pointer-events-none"></div>
    </section>
  );
};