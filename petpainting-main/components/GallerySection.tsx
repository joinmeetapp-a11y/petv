
import { ManagedGalleryItem } from '../types';
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import React from 'react'; // Added React import for React.FC

export const GallerySection: React.FC = () => {
  const items = useQuery(api.products.getForGallery) || [];
  // Display only the first 4 items
  const displayItems = items.slice(0, 4);

  return (
    <section className="py-24 bg-cream-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <span className="text-lavender-400 font-bold uppercase tracking-[0.2em] text-xs">Pet Portrait Gallery</span>
            <h2 className="text-4xl md:text-5xl font-display font-black text-black tracking-tight">Pet Portrait Gallery</h2>
            <p className="text-gray-500 font-medium text-lg">Explore our curated collection of watercolor pet portraits—each piece showcases emotional realism and print perfection.</p>
          </div>
          <a href="/gallery" className="px-8 py-4 bg-white border border-cream-200 text-black rounded-2xl font-bold hover:bg-cream-50 transition-all hover:border-lavender-400/50">
            View Full Gallery
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
          {displayItems.map((item) => (
            <div key={item.id} className="flex flex-col gap-6 group">
              <a href={`/product/${item.slug || item.id}`} className="block">
                <div className="canvas-frame shadow-2xl transition-all duration-500 transform-gpu group-hover:-translate-y-2">
                  <div className="frame-bevel"></div>
                  <div className="canvas-inner bg-white relative overflow-hidden aspect-square flex items-center justify-center p-3 animate-in fade-in zoom-in duration-700">
                    <div className="absolute top-[6%] left-0 right-0 z-20 text-center pointer-events-none opacity-80">
                      <span className="font-signature text-4xl text-black">{item.name}</span>
                    </div>
                    <img
                      src={item.url}
                      alt={item.altText || `Watercolor pet painting of ${item.name}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover mix-blend-multiply contrast-[1.1] brightness-[1.05]"
                    />
                    <div className="absolute bottom-1 right-4 z-20 opacity-40">
                      <span className="font-signature text-[10px] text-black italic">Mrs Saint Delafield</span>
                    </div>
                  </div>
                </div>
              </a>

              <div className="px-2 text-center md:text-left flex items-center justify-between">
                <div>
                  <p className="text-lavender-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{item.style}</p>
                  <h4 className="text-xl font-display font-black text-black">{item.name}</h4>
                </div>
                <a href={`/product/${item.slug || item.id}`} className="px-4 py-2 bg-white text-black text-xs font-black rounded-lg hover:bg-lavender-400 hover:text-white transition-colors">
                  Buy $13
                </a>
              </div>
            </div>
          ))}

          {items.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-500 font-bold uppercase tracking-widest">
              Studio is currently empty.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};