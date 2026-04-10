import React, { useState, useEffect } from 'react';

const sliderImages = [
  { 
    name: "Barkley", 
    src: "/images/slider/barkley-labrador.webp", 
    alt: "Barkley Portrait Watercolor dog portrait" 
  },
  { 
    name: "Mixi", 
    src: "/images/slider/mixi-cat.webp", 
    alt: "Mixi Portrait Watercolor cat portrait" 
  },
  { 
    name: "Rio", 
    src: "/images/slider/rio-parrot.webp", 
    alt: "Rio Portrait Watercolor parrot portrait" 
  },
  { 
    name: "Bugsy", 
    src: "/images/slider/bugsy-rabbit.webp", 
    alt: "Bugsy Portrait Watercolor rabbit portrait" 
  },
  { 
    name: "Mighty", 
    src: "/images/slider/mighty-horse.webp", 
    alt: "Mighty Portrait Watercolor horse portrait" 
  }
];

export const LandingSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
  };

  return (
    <section className="bg-white py-16 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-black mb-12">
          Featured Portraits
        </h2>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Main Slider Display */}
          <div className="aspect-[4/5] md:aspect-[3/2] relative rounded-lg overflow-hidden shadow-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-4">
             <div className="w-full h-full relative overflow-hidden rounded-md bg-white">
                {sliderImages.map((image, index) => (
                  <div
                    key={image.name}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  >
                    <img 
                      src={image.src} 
                      alt={image.alt}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
             </div>
             
             {/* Navigation Arrows */}
             <button 
               onClick={prevSlide}
               className="absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur transition-colors"
               aria-label="Previous slide"
             >
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
               </svg>
             </button>
             
             <button 
               onClick={nextSlide}
               className="absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur transition-colors"
               aria-label="Next slide"
             >
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
               </svg>
             </button>

             {/* Dots Navigation */}
             <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center space-x-3">
               {sliderImages.map((_, index) => (
                 <button
                   key={index}
                   onClick={() => goToSlide(index)}
                   className={`w-3 h-3 rounded-full transition-all duration-300 ${
                     index === currentIndex ? 'bg-lavender-400 w-8' : 'bg-white/50 hover:bg-white'
                   }`}
                   aria-label={`Go to slide ${index + 1}`}
                 />
               ))}
             </div>
          </div>
        </div>
      </div>
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-lavender-400/10 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};
