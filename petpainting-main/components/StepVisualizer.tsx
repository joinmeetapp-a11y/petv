import React from 'react';

interface StepVisualizerProps {
  type: 'upload' | 'render' | 'ready';
}

export const StepVisualizer: React.FC<StepVisualizerProps> = ({ type }) => {
  if (type === 'upload') {
    return (
      <div className="relative w-full aspect-video bg-cream-50 rounded-2xl overflow-hidden shadow-inner border border-cream-300 flex items-center justify-center group/upload cursor-pointer">
        <div className="absolute inset-0 bg-lavender-400/5 transition-colors duration-500"></div>
        
        <div className="absolute top-4 left-4 w-8 h-8 text-gray-500 group-hover:text-lavender-400 transition-all duration-700">
           <svg fill="currentColor" viewBox="0 0 24 24"><path d="M19 13H5v-2h14v2z"/></svg>
        </div>
        <div className="absolute bottom-4 right-4 w-6 h-6 text-gray-500 group-hover:text-lavender-200 transition-all duration-700 delay-100">
           <svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
        </div>

        <div className="w-[90px] h-[150px] bg-black rounded-[24px] border-[2px] border-cream-200 relative shadow-2xl overflow-hidden transition-all duration-500">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-cream-50 rounded-full"></div>
          
          <div className="p-3 pt-6 space-y-3">
            <div className="w-full aspect-square bg-white rounded-xl flex items-center justify-center relative overflow-hidden border border-white/5">
               <div className="absolute inset-0 flex items-center justify-center z-20">
                  <svg className="w-8 h-8 text-lavender-400 animate-bounce transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"></path>
                  </svg>
               </div>
               
               <div className="opacity-20 group-hover:opacity-40 transition-opacity">
                  <svg className="w-16 h-16 text-black" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2c-.5 0-1 .5-1 1v2.1c-1 .2-2 .8-2.7 1.6l-1.4-1.4c-.4-.4-1-.4-1.4 0s-.4 1 0 1.4l1.4 1.4c-.8.7-1.4 1.7-1.6 2.7H3c-.6 0-1 .4-1 1s.4 1 1 1h2.1c.2 1 .8 2 1.6 2.7l-1.4 1.4c-.4.4-.4 1 0 1.4s1 .4 1.4 0l1.4-1.4c.7.8 1.7 1.4 2.7 1.6V21c0 .6.4 1 1 1s1-.4 1-1v-2.1c1-.2 2-.8 2.7-1.6l1.4 1.4c.4.4 1 .4 1.4 0s.4-1 0-1.4l-1.4-1.4c.8-.7 1.4-1.7 1.6-2.7H21c.6 0 1-.4 1-1s-.4-1-1-1h-2.1c-.2-1-.8-2-1.6-2.7l1.4-1.4c.4-.4.4-1 0-1.4s-1-.4-1.4 0l-1.4 1.4c-.7-.8-1.7-1.4-2.7-1.6V3c0-.6-.4-1-1-1z"/>
                  </svg>
               </div>
            </div>
            
            <div className="space-y-1.5 px-1">
               <div className="h-1.5 w-full bg-white rounded-full overflow-hidden">
                  <div className="h-full bg-lavender-400 w-0 group-hover:w-full transition-all duration-1000 delay-300"></div>
               </div>
               <div className="h-1.5 w-2/3 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'render') {
    return (
      <div className="relative w-full aspect-video bg-cream-50 rounded-2xl overflow-hidden shadow-inner border border-cream-300 flex items-center justify-center group/render">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
        
        <div className="absolute w-32 h-32 bg-lavender-400/10 rounded-full blur-3xl -top-10 -left-10 animate-pulse"></div>
        <div className="absolute w-32 h-32 bg-teal-100/50 rounded-full blur-3xl -bottom-10 -right-10 animate-pulse delay-700"></div>

        <div className="relative w-36 h-36 rounded-2xl overflow-hidden border-2 border-cream-300 shadow-2xl transition-transform duration-700 flex items-center justify-center bg-white">
           <div className="relative z-10">
              <svg className="w-20 h-20 text-gray-600 group-hover:text-lavender-400 transition-colors duration-1000" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 5.5c-4 0-7.3 3-7.9 7 .6 4 3.9 7 7.9 7s7.3-3 7.9-7c-.6-4-3.9-7-7.9-7zm0 11.5c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5 4.5 2 4.5 4.5-2 4.5-4.5 4.5z"/>
              </svg>
           </div>
           
           <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
             <div className="absolute inset-0 bg-gradient-to-br from-lavender-400/20 to-transparent mix-blend-overlay"></div>
             <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path 
                  d="M-10,20 Q30,10 50,50 T110,80" 
                  fill="none" 
                  stroke="rgba(251,146,60,0.4)" 
                  strokeWidth="20" 
                  strokeLinecap="round"
                  className="animate-[stroke_3s_infinite_linear]"
                  style={{ strokeDasharray: 200, strokeDashoffset: 200 }}
                />
             </svg>
           </div>

           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-600 to-transparent shadow-[0_0_15px_rgba(249,115,22,1)] animate-[scan_2s_infinite] opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes stroke {
            0% { stroke-dashoffset: 200; opacity: 0; }
            50% { opacity: 0.8; }
            100% { stroke-dashoffset: -200; opacity: 0; }
          }
          @keyframes scan {
            0% { top: 0%; }
            100% { top: 100%; }
          }
        `}} />
      </div>
    );
  }

  if (type === 'ready') {
    return (
      <div className="relative w-full aspect-video bg-cream-50 rounded-2xl overflow-hidden shadow-inner border border-cream-300 flex items-center justify-center group/ready">
        <div className="absolute inset-0 bg-gradient-to-b from-cream-100/80 to-cream-50/50"></div>
        
        <div className="relative">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-60 bg-blue-300/5 blur-[50px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

          <div className="w-32 aspect-[4/5] canvas-frame p-1 rounded-sm shadow-2xl relative transition-all duration-700">
            <div className="frame-bevel"></div>
            <div className="w-full h-full bg-white relative overflow-hidden canvas-texture shadow-inner p-1 flex items-center justify-center">
              <div className="text-gray-900 group-hover:text-lavender-100 transition-colors duration-1000">
                <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 14H7V7h10v10zm-1-9H8v8h8V8z"/>
                </svg>
              </div>
              <div className="absolute bottom-1 right-2 font-signature text-[8px] text-slate-900 opacity-60">Mrs Saint Delafield</div>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 delay-300"></div>
            </div>
          </div>

          <div className="absolute -top-4 -right-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-500">
             <div className="w-2 h-2 bg-blue-300 rounded-full animate-ping"></div>
             <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping delay-200"></div>
          </div>
        </div>

        <div className="absolute bottom-4 right-4 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
           <div className="px-3 py-2 bg-lavender-400 rounded-xl text-white shadow-xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest border-2 border-lavender-300">
              <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
              Ready
           </div>
        </div>
      </div>
    );
  }

  return null;
};