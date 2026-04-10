import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

export const PromoSection: React.FC = () => {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  const generatePromo = async () => {
    setError(null);
    setIsGenerating(true);
    setStatusMessage("Verifying studio access...");

    try {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        setStatusMessage("Please select a billing-enabled API key to view the high-quality demo.");
        await window.aistudio.openSelectKey();
      }

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      setStatusMessage("Waking up the digital artist...");

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'A cinematic high-definition showcase of a pet photo transformation. A close-up of a digital canvas where a realistic photograph of a Golden Retriever dissolves into vibrant, bleeding watercolor paints and expressive oil brushstrokes. Ethereal light, professional artistic rendering, 4k.',
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      const loadingMessages = [
        "Mixing digital pigments...",
        "Applying textured washes...",
        "Refining the watercolor bleed...",
        "Capturing the pet's character...",
        "Finalizing the gallery presentation..."
      ];
      
      let messageIndex = 0;
      const interval = setInterval(() => {
        setStatusMessage(loadingMessages[messageIndex % loadingMessages.length]);
        messageIndex++;
      }, 5000);

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      clearInterval(interval);
      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      
      if (downloadLink) {
        const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
      } else {
        throw new Error("Failed to retrieve video link.");
      }
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setError("Studio access reset. Please select your API key again.");
        await window.aistudio.openSelectKey();
      } else {
        setError("Our artists are currently busy. Please try again in a few moments.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section id="promo-video-section" className="py-24 bg-white overflow-hidden relative border-y border-cream-200">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-lavender-100/30 text-lavender-200 rounded-full text-xs font-bold uppercase tracking-widest border border-lavender-200/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lavender-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-lavender-400"></span>
              </span>
              Studio Preview
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-black leading-tight">
              Witness the <span className="text-lavender-400">Transformation</span>
            </h2>
            <p className="text-lg text-gray-500 font-medium leading-relaxed">
              Experience the power of our neural artistic engine. We use Veo technology to pre-visualize how your static memories evolve into dynamic fine art.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {!videoUrl && !isGenerating && (
                <button 
                  onClick={generatePromo}
                  className="px-8 py-4 bg-lavender-400 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-lavender-500 transition-all shadow-xl active:scale-95"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" />
                  </svg>
                  Generate Studio Demo
                </button>
              )}
              <a 
                href="https://ai.google.dev/gemini-api/docs/billing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs text-gray-400 hover:text-lavender-200 transition-colors flex items-center gap-1 justify-center lg:justify-start"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                </svg>
                Requires Billing Enabled API Key
              </a>
            </div>

            {error && (
              <div className="p-4 bg-red-950/30 border border-red-900/50 rounded-xl text-red-400 text-sm font-bold animate-in fade-in slide-in-from-top-2">
                {error}
              </div>
            )}
          </div>

          <div className="relative group">
            <div className={`aspect-video rounded-[2.5rem] bg-cream-50 border-8 border-cream-200 shadow-2xl overflow-hidden relative flex items-center justify-center
              ${isGenerating ? 'animate-pulse' : ''}`}>
              
              {videoUrl ? (
                <video 
                  src={videoUrl} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-6 p-8 text-center">
                  {isGenerating ? (
                    <>
                      <div className="relative">
                        <div className="w-16 h-16 border-4 border-blue-900 border-t-blue-600 rounded-full animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                           <div className="w-8 h-8 bg-lavender-400 rounded-full animate-ping opacity-50"></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xl font-display font-black text-black tracking-tight">{statusMessage}</p>
                        <p className="text-gray-400 text-sm font-medium">This typically takes 60-90 seconds.</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-gray-500">
                         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-10 h-10">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                        </svg>
                      </div>
                      <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs">Studio Demo Player Ready</p>
                    </>
                  )}
                </div>
              )}
              
              <div className="absolute inset-0 border-4 border-cream-300 pointer-events-none rounded-[2.1rem]"></div>
            </div>
            
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-lavender-400 rounded-full blur-2xl opacity-20"></div>
            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-blue-400 rounded-full blur-3xl opacity-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};