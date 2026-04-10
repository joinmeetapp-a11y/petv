import React, { useState } from 'react';

export const SignatureSection: React.FC = () => {
  const [signatureText, setSignatureText] = useState('Your Family Name');

  return (
    <section className="py-24 bg-cream-100 overflow-hidden border-t border-cream-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8 max-w-xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-black rounded-full text-[10px] font-black uppercase tracking-widest border border-cream-200">
              Personalized Pet Portrait
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-black tracking-tight leading-tight">
              Personalized Pet Portrait With <span className="text-lavender-400 underline decoration-slate-800 decoration-4 underline-offset-8">Signature</span>
            </h2>
            <p className="text-lg text-gray-500 font-medium leading-relaxed">
              Every <strong>custom pet portrait</strong> can include a personal signature—your family name or a heartfelt inscription—baked directly into the final artwork for a timeless gallery feel. Preview your custom signature live before download.
            </p>
            
            <div className="space-y-4 pt-4">
              <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-1">Preview Your Signature</label>
              <div className="relative group">
                <input 
                  type="text" 
                  value={signatureText}
                  onChange={(e) => setSignatureText(e.target.value.slice(0, 25))}
                  placeholder="E.g. The Miller Family"
                  className="w-full px-8 py-5 bg-white border-2 border-cream-200 rounded-3xl focus:outline-none focus:border-lavender-400/50 transition-all text-xl font-bold placeholder:text-gray-600 shadow-inner text-black"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20 group-hover:opacity-100 transition-opacity">
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-lavender-400">
                     <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                   </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="relative group perspective-1000">
            <div className="bg-white rounded-[3rem] p-12 border border-cream-200 shadow-2xl transition-transform duration-700">
              <div className="aspect-square rounded-2xl shadow-inner border border-cream-200 relative overflow-hidden flex flex-col items-center justify-center p-8 bg-white canvas-texture">
                
                <div className="w-full h-full border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center relative">
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-600 opacity-20 font-display font-black text-4xl text-center select-none uppercase tracking-widest">
                      Watercolor Portrait Area
                   </div>
                   
                   <div className="absolute bottom-8 right-8 text-right animate-in fade-in slide-in-from-right duration-1000">
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1 opacity-0 group-hover:opacity-100 transition-opacity">Custom Inscription</p>
                      <span className="font-signature text-5xl md:text-7xl text-black drop-shadow-sm select-none transition-all duration-500 block">
                        {signatureText || 'Your Signature'}
                      </span>
                   </div>
                </div>

                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-transparent via-black/5 to-transparent pointer-events-none"></div>
              </div>
              
              <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-lavender-400 rounded-2xl shadow-2xl flex items-center justify-center text-white rotate-12 transition-transform duration-500">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-10 h-10">
                   <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                 </svg>
              </div>
            </div>
            
            <div className="mt-8 text-center lg:text-left">
               <p className="text-xs font-black text-gray-400 uppercase tracking-[0.4em] animate-pulse">Live Ink Preview</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};