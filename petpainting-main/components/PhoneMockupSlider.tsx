import React, { useState, useRef, useCallback, useEffect } from 'react';

interface PhoneMockupSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export const PhoneMockupSlider: React.FC<PhoneMockupSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Photo',
  afterLabel = 'Portrait',
}) => {
  const [position, setPosition] = useState(50);
  const screenRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientY: number) => {
    if (!screenRef.current) return;
    const rect = screenRef.current.getBoundingClientRect();
    const y = clientY - rect.top;
    const pct = Math.max(5, Math.min(95, (y / rect.height) * 100));
    setPosition(pct);
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    isDragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updatePosition(e.clientY);
  }, [updatePosition]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current) return;
    updatePosition(e.clientY);
  }, [updatePosition]);

  const handlePointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  // Animate slider on mount
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setPosition(35);
      setTimeout(() => {
        setPosition(65);
        setTimeout(() => {
          setPosition(50);
          setAnimated(true);
        }, 400);
      }, 400);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex items-center justify-center select-none">
      {/* iPhone 17 Pro Max Frame */}
      <div
        className="relative"
        style={{
          width: '320px',
          maxWidth: '90vw',
          aspectRatio: '77.6 / 163',
        }}
      >
        {/* Titanium outer frame */}
        <div
          className="absolute inset-0 rounded-[52px] shadow-2xl"
          style={{
            background: 'linear-gradient(145deg, #9E9A95, #706C67, #9E9A95, #85817C)',
            padding: '3px',
          }}
        >
          {/* Inner bezel (black) */}
          <div
            className="w-full h-full rounded-[50px] relative overflow-hidden"
            style={{ background: '#0A0A0A' }}
          >
            {/* Screen area */}
            <div
              ref={screenRef}
              className="absolute rounded-[47px] overflow-hidden cursor-row-resize"
              style={{
                top: '4px',
                left: '4px',
                right: '4px',
                bottom: '4px',
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              {/* Before image (photo) - top portion */}
              <img
                src={beforeImage}
                alt="Original pet photo"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                draggable={false}
              />

              {/* After image (portrait) - clipped from bottom */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ clipPath: `inset(${position}% 0 0 0)` }}
              >
                <img
                  src={afterImage}
                  alt="Watercolor pet portrait"
                  className="absolute inset-0 w-full h-full object-cover"
                  draggable={false}
                />
              </div>

              {/* Horizontal slider line */}
              <div
                className="absolute left-0 right-0 h-[2px] bg-white/90 pointer-events-none z-10"
                style={{
                  top: `${position}%`,
                  transform: 'translateY(-50%)',
                  boxShadow: '0 0 8px rgba(0,0,0,0.5)',
                }}
              />

              {/* Drag handle */}
              <div
                className="absolute z-20 pointer-events-none"
                style={{
                  top: `${position}%`,
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm shadow-lg flex items-center justify-center border-2 border-white/50">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-500">
                    <path d="M9 3L6 6M9 3L12 6M9 3V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9 15L6 12M9 15L12 12M9 15V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              {/* Before label (top area) */}
              <div
                className="absolute left-3 z-10 pointer-events-none"
                style={{
                  top: `${Math.max(12, position / 2)}%`,
                  transform: 'translateY(-50%)',
                  opacity: position > 15 ? 1 : 0,
                  transition: 'opacity 0.2s',
                }}
              >
                <span
                  className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md"
                  style={{ background: 'rgba(0,0,0,0.5)', color: '#fff' }}
                >
                  {beforeLabel}
                </span>
              </div>

              {/* After label (bottom area) */}
              <div
                className="absolute right-3 z-10 pointer-events-none"
                style={{
                  top: `${Math.min(88, position + (100 - position) / 2)}%`,
                  transform: 'translateY(-50%)',
                  opacity: position < 85 ? 1 : 0,
                  transition: 'opacity 0.2s',
                }}
              >
                <span
                  className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md"
                  style={{ background: 'rgba(37,99,235,0.8)', color: '#fff' }}
                >
                  {afterLabel}
                </span>
              </div>

              {/* Dynamic Island */}
              <div
                className="absolute z-30 pointer-events-none"
                style={{
                  top: '10px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '120px',
                  height: '36px',
                  background: '#000',
                  borderRadius: '20px',
                }}
              />

              {/* Top App Bar (below dynamic island) */}
              <div
                className="absolute z-20 pointer-events-none flex items-center justify-between px-5"
                style={{ top: '54px', left: '0', right: '0', height: '32px' }}
              >
                {/* Logo - top left */}
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background: '#2563EB' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-3.5 h-3.5">
                      <path d="M12 14c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4zm-4.5-4C8.6 10 9.5 10.9 9.5 12s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-6.5-5c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm4 0c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z" />
                    </svg>
                  </div>
                  <span className="text-black text-[9px] font-bold tracking-tight drop-shadow-md" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>Petpainting.store</span>
                </div>
                {/* User icon - top right */}
                <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-3.5 h-3.5">
                    <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>

              {/* Home indicator */}
              <div
                className="absolute z-30 pointer-events-none"
                style={{
                  bottom: '5px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '36%',
                  height: '4px',
                  background: 'rgba(255,255,255,0.2)',
                  borderRadius: '3px',
                }}
              />
            </div>
          </div>
        </div>

        {/* Side buttons - right (power) */}
        <div
          className="absolute pointer-events-none"
          style={{
            right: '-2.5px',
            top: '28%',
            width: '3px',
            height: '60px',
            background: 'linear-gradient(180deg, #85817C, #706C67, #85817C)',
            borderRadius: '0 2px 2px 0',
          }}
        />
        {/* Side buttons - left (volume up) */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: '-2.5px',
            top: '23%',
            width: '3px',
            height: '32px',
            background: 'linear-gradient(180deg, #85817C, #706C67, #85817C)',
            borderRadius: '2px 0 0 2px',
          }}
        />
        {/* Side buttons - left (volume down) */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: '-2.5px',
            top: '32%',
            width: '3px',
            height: '32px',
            background: 'linear-gradient(180deg, #85817C, #706C67, #85817C)',
            borderRadius: '2px 0 0 2px',
          }}
        />
        {/* Side button - left (action button) */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: '-2.5px',
            top: '17%',
            width: '3px',
            height: '18px',
            background: 'linear-gradient(180deg, #85817C, #706C67, #85817C)',
            borderRadius: '2px 0 0 2px',
          }}
        />
      </div>

      {/* Floating interaction hint */}
      <div
        className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[11px] text-gray-400 font-medium tracking-wide flex items-center gap-1.5 whitespace-nowrap"
        style={{ opacity: animated ? 0.7 : 0, transition: 'opacity 0.5s' }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 rotate-90">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
        Drag to compare
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 768px) {
          .phone-mockup-scale {
            transform: scale(1.15);
            transform-origin: center center;
          }
        }
        @media (min-width: 1024px) {
          .phone-mockup-scale {
            transform: scale(1.25);
            transform-origin: center center;
          }
        }
      `}} />
    </div>
  );
};
