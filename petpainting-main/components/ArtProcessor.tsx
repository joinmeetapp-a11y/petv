import React, { useState, useRef, useEffect } from 'react';
import { AppState, ProcessingStatus, GenerationResult } from '../types';
import { useAction, useQuery, useMutation } from "convex/react";
import { useConvexAuth } from "convex/react";
import { api } from "../convex/_generated/api";

interface ArtProcessorProps {
  onSuccess: (results: GenerationResult[]) => void;
  onError: (msg: string) => void;
}

const ALL_STYLES = [
  { id: 'watercolor', name: 'Watercolor', emoji: '🎨', plan: 'free' },
  { id: 'royal_watercolor', name: 'Royal Watercolor', emoji: '👑', plan: 'pro' },
  { id: 'oil', name: 'Oil Painting', emoji: '🖼️', plan: 'pro' },
];

export const ArtProcessor: React.FC<ArtProcessorProps> = ({ onSuccess, onError }) => {
  const { isAuthenticated } = useConvexAuth();
  const planLimits = useQuery(api.userFunctions.getPlanLimits);
  const user = useQuery(api.userFunctions.me);
  const incrementGeneration = useMutation(api.userFunctions.incrementGeneration);
  const transformImage = useAction(api.openai.transformImage);

  // Retry logic for Convex actions
  const transformWithRetry = async (payload: any, retries = 2): Promise<any> => {
    try {
      return await transformImage(payload);
    } catch (err: any) {
      if (retries > 0) {
        console.warn(`Retrying transform... (${retries} attempts left)`);
        await new Promise(resolve => setTimeout(resolve, 1000)); // Brief delay
        return transformWithRetry(payload, retries - 1);
      }
      throw err;
    }
  };
  const [isUploading, setIsUploading] = useState(false);
  const [petName, setPetName] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('watercolor');
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<ProcessingStatus>({ step: '', progress: 0 });
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tips = [
    "Mixing high-pigment digital oils...",
    "Softening edges for that classic watercolor bleed...",
    "Adding depth with traditional brushwork techniques...",
    "Ensuring the highlight in their eyes is perfect...",
    "Layering washes on heavy grain paper texture..."
  ];

  useEffect(() => {
    if (isUploading) {
      const interval = setInterval(() => {
        setCurrentTipIndex((prev) => (prev + 1) % tips.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isUploading]);

  const processImageForOpenAI = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      
      const timeout = setTimeout(() => {
        reject(new Error('Image processing timeout - please try a smaller image'));
      }, 30000); // 30 second timeout
      
      img.onload = () => {
        clearTimeout(timeout);
        try {
          // Resize to max 2048px on longest side
          const maxSize = 2048;
          let { width, height } = img;
          
          if (width > maxSize || height > maxSize) {
            const scale = Math.min(maxSize / width, maxSize / height);
            width = Math.round(width * scale);
            height = Math.round(height * scale);
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d', { willReadFrequently: false });
          if (!ctx) {
            throw new Error('Failed to get canvas context');
          }

          // Draw resized image
          ctx.drawImage(img, 0, 0, width, height);

          // Convert to PNG blob with quality optimization for mobile
          canvas.toBlob((blob) => {
            if (!blob) {
              throw new Error('Failed to create blob');
            }
            
            // Limit blob size for mobile
            const maxSize = 5 * 1024 * 1024; // 5MB max
            if (blob.size > maxSize) {
              throw new Error('Image too large - please choose a smaller file');
            }
            
            const reader = new FileReader();
            reader.onloadend = () => {
              clearTimeout(timeout);
              resolve(reader.result as string);
            };
            reader.onerror = () => {
              clearTimeout(timeout);
              throw new Error('Failed to read blob');
            };
            reader.readAsDataURL(blob);
          }, 'image/png', 0.9);
        } catch (error: any) {
          clearTimeout(timeout);
          reject(new Error(`Canvas processing error: ${error.message}`));
        }
      };
      
      img.onerror = () => {
        clearTimeout(timeout);
        reject(new Error('Failed to load image'));
      };
      
      img.src = URL.createObjectURL(file);
    });
  };

  const processFiles = async (files: File[]) => {
    if (!petName.trim()) {
      onError('Please enter your pet\'s name first.');
      return;
    }

    // Plan limit check (only for authenticated users)
    if (isAuthenticated && planLimits) {
      const currentGen = user?.generationsThisMonth ?? 0;
      if (currentGen >= planLimits.maxGenerations) {
        onError(`You've reached your ${planLimits.plan} plan limit of ${planLimits.maxGenerations} generation(s) this month. Upgrade your plan for more.`);
        return;
      }
      if (!planLimits.allowedStyles.includes(selectedStyle)) {
        onError(`The "${selectedStyle}" style requires a ${selectedStyle === 'oil' || selectedStyle === 'royal' ? 'Business' : 'Pro'} plan. Upgrade to unlock it.`);
        return;
      }
    }

    const validFiles = files.filter(f => f.type.startsWith('image/'));
    if (validFiles.length === 0) {
      onError('Please upload valid image files.');
      return;
    }

    // Check file size on mobile
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
      const maxSize = 10 * 1024 * 1024; // 10MB max for mobile
      const oversizedFiles = validFiles.filter(f => f.size > maxSize);
      if (oversizedFiles.length > 0) {
        onError('Images are too large for mobile. Please use smaller files (under 10MB).');
        return;
      }
    }

    setIsUploading(true);
    setStatus({ step: 'Preparing canvas...', progress: 10 });

    try {
      setStatus({ step: 'Optimizing images for AI...', progress: 15 });

      const filePromises = validFiles.map(async (file, index) => {
        try {
          const processedBase64 = await processImageForOpenAI(file);
          const originalBase64 = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target?.result as string);
            reader.readAsDataURL(file);
          });
          
          // Update progress during file processing
          const fileProgress = 15 + (index / validFiles.length) * 20;
          setStatus({ step: `Processing image ${index + 1} of ${validFiles.length}...`, progress: fileProgress });
          
          return { processedBase64, originalBase64 };
        } catch (err: any) {
          throw new Error(`Failed to process image ${index + 1}: ${err.message}`);
        }
      });

      const preparedFiles = await Promise.all(filePromises);

      setStatus({ step: `Rendering ${validFiles.length} portraits in Heritage Style...`, progress: 40 });

      const actionPromises = preparedFiles.map(async ({ processedBase64, originalBase64 }, index) => {
        try {
          setStatus({ step: `Transforming portrait ${index + 1} of ${validFiles.length}...`, progress: 40 + (index / validFiles.length) * 40 });
          
          const resultUrl = await transformWithRetry({ imageData: processedBase64, petName, style: selectedStyle });
          if (!resultUrl?.imageBase64?.startsWith('data:')) {
            throw new Error('Invalid response from AI service');
          }
          console.log('Watercolor transformation successful:', resultUrl.imageBase64.substring(0, 50) + '...');
          return {
            imageUrl: resultUrl.imageBase64,
            type: 'watercolor-oil',
            originalImage: originalBase64,
            petName,
            customSignature: 'Mrs Saint Delafield'
          } as GenerationResult;
        } catch (imageErr: any) {
          console.error('Image transformation error:', imageErr);
          throw new Error(`Failed to transform image: ${imageErr.message || 'Unknown error'}`);
        }
      });

      const results = await Promise.all(actionPromises);

      // Increment generation counter
      if (isAuthenticated) {
        try { await incrementGeneration({}); } catch (e) { console.warn("Failed to increment generation count:", e); }
      }

      setStatus({ step: 'Finalizing textures...', progress: 90 });
      onSuccess(results);

    } catch (err: any) {
      console.error('Processing error:', err);
      onError(err.message || 'Failed to render artwork. Please try with smaller images.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) processFiles(Array.from(files));
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (petName.trim()) setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (!petName.trim()) {
      onError('Enter a name first!');
      return;
    }
    const files = e.dataTransfer.files;
    if (files && files.length > 0) processFiles(Array.from(files));
  };

  return (
    <div id="create-section" className="max-w-4xl mx-auto py-12 px-4 scroll-mt-24">
      <div className={`bg-white rounded-[3rem] p-8 md:p-16 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] border-t-8 border-lavender-400 transition-all duration-500 relative overflow-hidden`}>
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-lavender-400/10 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-teal-100/50 rounded-full blur-3xl opacity-20 pointer-events-none"></div>

        {!isUploading ? (
          <div className="relative z-10 space-y-12">
            <div className="text-center space-y-4">
              <span className="px-4 py-1.5 bg-lavender-100/50 text-lavender-200 border border-lavender-200/30 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                The Creative Journey Starts Here
              </span>
              <h3 className="text-4xl font-display font-black text-black tracking-tight">Tell us about your pet</h3>
              <p className="text-gray-500 font-medium">We'll use their name to craft a custom heritage signature.</p>
            </div>

            <div className="max-w-sm mx-auto group">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter pet's name..."
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  className={`w-full px-8 py-5 bg-cream-50 border-2 rounded-[2rem] focus:outline-none transition-all text-xl font-bold placeholder:text-gray-400 shadow-inner text-black
                    ${petName.trim() ? 'border-lavender-400 bg-cream-50 ring-4 ring-lavender-400/10' : 'border-cream-300 focus:border-lavender-400/50'}`}
                />
                {petName.trim() && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-lavender-400 animate-in zoom-in fade-in">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                      <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.74-5.24Z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
            </div>

            {/* Style Selector */}
            <div className="max-w-lg mx-auto">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block text-center mb-3">Choose Art Style</label>
              <div className="flex flex-wrap gap-2 justify-center">
                {ALL_STYLES.map((style) => {
                  const allowed = planLimits?.allowedStyles?.includes(style.id) ?? (style.plan === 'free');
                  const isSelected = selectedStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      onClick={() => allowed ? setSelectedStyle(style.id) : onError(`"${style.name}" requires a ${style.plan === 'business' ? 'Business' : 'Pro'} plan`)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2
                        ${isSelected ? 'bg-lavender-400 text-white shadow-lg ring-2 ring-lavender-300' : 'bg-cream-50 border border-cream-300'}
                        ${allowed ? 'hover:border-lavender-400/50 text-gray-600' : 'opacity-40 cursor-not-allowed text-gray-400'}
                      `}
                    >
                      <span>{style.emoji}</span>
                      <span>{style.name}</span>
                      {!allowed && <span className="text-[9px] uppercase tracking-widest text-lavender-400/80">🔒</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={(e) => {
                e.stopPropagation();
                if (petName.trim()) {
                  fileInputRef.current?.click();
                } else {
                  onError('Enter a name first!');
                }
              }}
              onTouchEnd={(e) => {
                e.preventDefault();
                if (petName.trim()) {
                  fileInputRef.current?.click();
                } else {
                  onError('Enter a name first!');
                }
              }}
              role="button"
              tabIndex={0}
              className={`group relative cursor-pointer border-3 border-dashed rounded-[2.5rem] p-8 sm:p-16 transition-all duration-500 flex flex-col items-center justify-center gap-6 overflow-hidden
                ${!petName.trim() ? 'opacity-40 cursor-not-allowed grayscale border-cream-200 bg-white/80' :
                  isDragging ? 'border-lavender-400 bg-cream-50 scale-[1.02]' : 'border-cream-200 hover:border-lavender-400/50 hover:bg-cream-50 hover:shadow-2xl hover:shadow-lavender-400/10'}`}
            >
              <div className={`w-24 h-24 bg-cream-50 rounded-3xl flex items-center justify-center shadow-xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 border border-cream-300 pointer-events-none
                ${petName.trim() ? 'text-lavender-400' : 'text-gray-400'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>

              <div className="text-center space-y-2 pointer-events-none">
                <p className={`text-2xl font-display font-black tracking-tight ${petName.trim() ? 'text-black' : 'text-gray-400'}`}>
                  {petName.trim() ? `Choose ${petName}'s Photo` : 'Unlock Photo Upload'}
                </p>
                <p className="text-gray-400 font-medium">Drag & drop or tap to browse</p>
              </div>

              {isDragging && (
                <div className="absolute inset-0 bg-lavender-400/10 backdrop-blur-sm flex items-center justify-center pointer-events-none animate-in fade-in duration-200">
                  <div className="px-8 py-4 bg-white border border-lavender-400/30 rounded-2xl shadow-2xl text-lavender-400 font-bold text-lg flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 animate-bounce">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    Drop to Start Rendering
                  </div>
                </div>
              )}
            </div>

            <label className="sr-only" htmlFor="pet-photo-upload">Upload pet photo</label>
            <input
              id="pet-photo-upload"
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              capture={undefined}
              className="hidden"
            />
          </div>
        ) : (
          <div className="relative z-10 flex flex-col items-center justify-center space-y-12 min-h-[500px] animate-in fade-in zoom-in duration-700">
            <div className="relative">
              <div className="w-48 h-48 bg-cream-50 rounded-2xl border-2 border-cream-300 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/canvas-light.png')]"></div>
                <div className="absolute top-4 left-4 w-12 h-12 bg-lavender-400/10 rounded-full animate-pulse blur-xl"></div>
                <div className="absolute bottom-4 right-4 w-16 h-16 bg-teal-100/50 rounded-full animate-pulse blur-xl delay-700"></div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-20 h-20 text-lavender-600 animate-pulse">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122l9.37-9.37a2.85 2.85 0 114.03 4.03l-9.37 9.37a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897zm0 0L12.5 19.5M12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59" />
                </svg>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-lavender-400 to-transparent shadow-[0_0_15px_rgba(155,142,199,0.8)] animate-[scan_2s_infinite]"></div>
              </div>
              <div className="absolute -inset-4 flex items-center justify-center pointer-events-none">
                <svg className="w-56 h-56 rotate-[-90deg]">
                  <circle cx="112" cy="112" r="104" fill="none" stroke="currentColor" strokeWidth="4" className="text-gray-600" />
                  <circle cx="112" cy="112" r="104" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="653.45" strokeDashoffset={653.45 - (653.45 * status.progress) / 100} className="text-lavender-400 transition-all duration-700 ease-out" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div className="text-center space-y-6 max-w-sm">
              <div className="space-y-2">
                <h4 className="text-2xl font-display font-black text-black tracking-tight">{status.step}</h4>
                <div className="h-8 relative overflow-hidden">
                  <p className="text-lavender-400 font-bold text-sm absolute w-full transition-all duration-1000 transform" key={tips[currentTipIndex]}>
                    {tips[currentTipIndex]}
                  </p>
                </div>
              </div>
              <div className="w-full bg-cream-50 rounded-full h-3 overflow-hidden shadow-inner p-0.5">
                <div className="bg-gradient-to-r from-lavender-400 to-lavender-200 h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(251,146,60,0.5)]" style={{ width: `${status.progress}%` }}></div>
              </div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em]">{status.progress}% Canvas Completed</p>
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}} />
    </div>
  );
};