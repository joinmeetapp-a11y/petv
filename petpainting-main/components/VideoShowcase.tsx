import React, { useState } from 'react';

export const VideoShowcase: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = "xD1KkU5hREo";

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <section className="py-24 bg-white overflow-hidden relative border-y border-cream-200">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 flex flex-col items-center justify-center gap-6 lg:items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-950/30 text-lavender-400 rounded-full text-xs font-bold uppercase tracking-widest border border-lavender-400/20 mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lavender-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-lavender-500"></span>
              </span>
              See It In Action
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-black leading-tight text-center lg:text-left">
              From Photo to <br /> <span className="text-lavender-400">Masterpiece</span>
            </h2>
            <p className="text-lg text-gray-500 font-medium leading-relaxed text-center lg:text-left max-w-lg">
              Watch your pet transform into a hand-painted style <strong>watercolor pet portrait</strong>. Every detail—from fur texture to eye highlights—is captured using heritage-inspired techniques.
            </p>

            <div className="grid grid-cols-2 gap-6 w-full max-w-md pt-4">
              <div className="p-4 rounded-2xl bg-cream-100 border border-cream-200 flex flex-col items-center text-center">
                <span className="text-2xl mb-1">🖌️</span>
                <span className="text-xs font-black text-black uppercase tracking-widest">Brushstrokes</span>
                <span className="text-[10px] text-gray-400 font-bold">Multi-Layer</span>
              </div>
              <div className="p-4 rounded-2xl bg-cream-100 border border-cream-200 flex flex-col items-center text-center">
                <span className="text-2xl mb-1">✨</span>
                <span className="text-xs font-black text-black uppercase tracking-widest">Style</span>
                <span className="text-[10px] text-gray-400 font-bold">Impressionist Watercolor</span>
              </div>
            </div>

            <button
              onClick={() => document.getElementById('create-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-8 px-10 py-5 bg-lavender-400 text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-lavender-500 transition-all shadow-xl shadow-lavender-400/10 active:scale-95 flex items-center gap-3"
            >
              Paint My Pet Now
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            </button>
          </div>

          <div className="order-1 lg:order-2 flex justify-center w-full">
            <div className="relative group w-full max-w-2xl">
              {/* Cinematic Frame Mockup for 16:9 Video */}
              <div className="relative aspect-video rounded-3xl bg-black border-[8px] border-cream-200 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] overflow-hidden transform-gpu transition-transform duration-500 hover:scale-[1.01]">

                {!isPlaying ? (
                  <div
                    className="absolute inset-0 z-20 cursor-pointer flex flex-col items-center justify-center group/play"
                    onClick={handlePlay}
                  >
                    {/* High-quality Thumbnail Placeholder */}
                    <img
                      src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                      className="absolute inset-0 w-full h-full object-cover brightness-75 group-hover/play:scale-105 transition-transform duration-700"
                      alt="Compelling watercolor pet portrait video showcase"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>

                    {/* Pulsing Play Button */}
                    <div className="relative z-30 flex flex-col items-center gap-4">
                      <div className="w-20 h-20 bg-lavender-400 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 group-hover/play:bg-lavender-500 group-hover/play:scale-110">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 translate-x-1">
                          <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                        </svg>
                        <div className="absolute inset-0 bg-lavender-400 rounded-full animate-ping opacity-40"></div>
                      </div>
                      <span className="text-black text-sm font-black uppercase tracking-[0.2em] drop-shadow-lg">Watch Transformation</span>
                    </div>
                  </div>
                ) : (
                  <iframe
                    className="w-full h-full rounded-2xl"
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&modestbranding=1&rel=0&controls=1`}
                    title="Pet Portrait Watercolor Transformation"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                )}

                <div className="absolute inset-0 pointer-events-none border-[1px] border-white/10 rounded-[1.4rem] z-40"></div>
              </div>

              {/* Decorative elements around the video */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-lavender-400/10 rounded-full blur-[80px] -z-10 group-hover:bg-lavender-400/20 transition-all duration-700"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-lavender-500/10 rounded-full blur-[80px] -z-10 group-hover:bg-lavender-500/20 transition-all duration-700"></div>

              <div className="absolute -right-4 -bottom-4 bg-white/90 backdrop-blur px-6 py-4 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-4 z-50 transition-transform duration-500 group-hover:-translate-y-2">
                <div className="w-10 h-10 rounded-full bg-lavender-400 flex items-center justify-center text-white shadow-lg">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-black text-black uppercase tracking-widest">Heritage Experience</span>
                  <span className="text-[10px] text-gray-500 font-bold italic tracking-wide">Artist Rendered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};