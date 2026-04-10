import React, { useState, useEffect, useRef } from 'react';
import { ManagedGalleryItem, BundleItem } from '../types';
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { Id } from "../convex/_generated/dataModel";

const ITEMS_PER_PAGE = 12;

// Loads a single product image on-demand when scrolled into view
const GalleryImage: React.FC<{ productId: Id<"products">; alt: string; className: string }> = ({ productId, alt, className }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setShouldLoad(true); observer.disconnect(); } },
      { rootMargin: '300px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Only subscribe to the image query when visible
  const imageUrl = useQuery(
    api.products.getImage,
    shouldLoad ? { id: productId } : "skip"
  );

  return (
    <div ref={containerRef} className="w-full h-full relative">
      {!isLoaded && (
        <div className="absolute inset-0 bg-cream-100 animate-pulse rounded-sm" />
      )}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={alt}
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          className={`${className} transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
};

export const FullGalleryPage: React.FC = () => {
  const items = useQuery(api.products.listForGallery) || [];
  const bundles = useQuery(api.bundles.get) || [];
  const [visibleItems, setVisibleItems] = useState(ITEMS_PER_PAGE);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Reset visible items when items change
  useEffect(() => {
    setVisibleItems(ITEMS_PER_PAGE);
  }, [items.length]);

  const displayedItems = items.slice(0, visibleItems);
  const hasMore = visibleItems < items.length;

  // Auto-load more when sentinel enters viewport
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisibleItems(prev => Math.min(prev + ITEMS_PER_PAGE, items.length)); },
      { rootMargin: '400px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, items.length]);

  const loadMore = () => {
    setVisibleItems(prev => Math.min(prev + ITEMS_PER_PAGE, items.length));
  };

  const navigateToStudio = () => {
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 animate-in fade-in duration-700">
      <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
        <span className="px-4 py-1.5 bg-lavender-100/50 text-lavender-200 border border-lavender-200/30 rounded-full text-xs font-black uppercase tracking-[0.2em]">
          The Heritage Archives
        </span>
        <h1 className="text-5xl md:text-7xl font-display font-black text-black tracking-tight leading-tight">
          Masterpiece <span className="text-lavender-400">Gallery</span>
        </h1>
        <p className="text-gray-500 font-medium text-lg">
          Browse our curated collection of heritage pet portraits. Every piece is a unique rendering of a beloved companion.
        </p>
      </div>



      {
        bundles.length > 0 && (
          <div className="mb-24">
            <h3 className="text-3xl font-display font-black text-black mb-10 border-b border-cream-200 pb-4">Curated Sets</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {bundles.map(b => (
                <a key={b.id} href={`/bundle/${b.id}`} className="block group">
                  <div className="bg-white border border-cream-200 p-8 rounded-[2.5rem] hover:bg-cream-50 hover:border-lavender-400/50 transition-all shadow-xl hover:shadow-lavender-400/10 h-full flex flex-col">
                    <div className="flex -space-x-4 mb-8 justify-center h-20">
                      {b.resolvedItems.slice(0, 3).map((item: any, i: number) => (
                        <div key={i} className="w-20 h-20 rounded-full border-4 border-cream-200 bg-white overflow-hidden shadow-lg relative z-0 group-hover:z-10 transition-all hover:scale-125">
                          <img
                            src={item.url}
                            alt={item.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto text-center space-y-2">
                      <h4 className="text-2xl font-display font-black text-black">{b.title}</h4>
                      <p className="text-gray-500 text-sm">{b.description}</p>
                      <div className="pt-4 mt-4 border-t border-cream-200 flex justify-between items-center">
                        <span className="font-black text-lavender-400">{b.price}</span>
                        <span className="text-xs font-bold uppercase text-gray-400">View Bundle</span>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )
      }

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12 md:gap-16">
        {
          displayedItems.map((item) => (
            <div key={item.id} className="flex flex-col gap-6 group animate-in zoom-in-95 duration-500">
              <a href={`/product/${item.slug || item.id}`} className="block">
                <div className="canvas-frame shadow-2xl transition-all duration-500 transform-gpu group-hover:-translate-y-2">
                  <div className="frame-bevel"></div>
                  <div className="canvas-inner bg-white relative overflow-hidden aspect-square p-0 flex items-center justify-center">
                    <div className="absolute top-[6%] left-0 right-0 z-20 text-center pointer-events-none opacity-80">
                      <span className="font-signature text-4xl text-black">{item.name}</span>
                    </div>
                    <GalleryImage
                      productId={item.id}
                      alt={item.altText || `Portrait of ${item.name}`}
                      className="w-full h-full object-cover mix-blend-multiply contrast-[1.1] brightness-[1.05]"
                    />
                    <div className="absolute bottom-1 right-4 z-20 opacity-40">
                      <span className="font-signature text-[10px] text-black italic">Mrs Saint Delafield</span>
                    </div>
                  </div>
                </div>
              </a>
              <div className="px-2 flex items-center justify-between">
                <div>
                  <p className="text-lavender-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{item.style}</p>
                  <h4 className="text-xl font-display font-black text-black">{item.name} <span className="text-gray-400 text-sm font-medium">({item.animal})</span></h4>
                </div>
                <a href={`/product/${item.slug || item.id}`} className="px-5 py-2.5 bg-white text-black text-sm font-black rounded-xl hover:bg-lavender-400 hover:text-white transition-all shadow-lg active:scale-95">
                  Buy $13
                </a>
              </div>
            </div>
          ))
        }

        {
          items.length === 0 && (
            <div className="col-span-full py-32 text-center">
              <p className="text-gray-400 font-display font-black text-2xl uppercase tracking-widest">No Masterpieces Found</p>
              <p className="text-gray-400 mt-2">The studio archives are currently being curated.</p>
            </div>
          )
        }
      </div>

      {/* Infinite scroll sentinel */}
      {hasMore && <div ref={sentinelRef} className="h-1" />}

      {/* Load More fallback */}
      {hasMore && (
        <div className="mt-16 text-center">
          <button
            onClick={loadMore}
            className="px-10 py-4 bg-white border border-cream-300 text-black rounded-2xl font-black uppercase tracking-widest hover:bg-cream-50 hover:border-lavender-400/50 transition-all shadow-lg active:scale-95"
          >
            Load More ({items.length - visibleItems} remaining)
          </button>
        </div>
      )}

      {/* Product Count */}
      {items.length > 0 && (
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Showing {displayedItems.length} of {items.length} masterpieces
          </p>
        </div>
      )}

      <div className="mt-32 p-16 bg-white rounded-[3rem] border border-cream-200 text-center space-y-8 relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <h2 className="text-4xl font-display font-black text-black">Ready for your own?</h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">Upload your pet's photo and let our AI create a custom heritage portrait in seconds.</p>
          <button
            onClick={navigateToStudio}
            className="px-12 py-5 bg-lavender-400 text-white rounded-2xl font-black uppercase tracking-widest text-lg shadow-2xl hover:bg-lavender-500 transition-all active:scale-95"
          >
            Start My Portrait
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-lavender-400/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-lavender-200/5 rounded-full blur-[100px] pointer-events-none"></div>
      </div>
    </div>
  );
};