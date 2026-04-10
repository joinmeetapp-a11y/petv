import React, { useState } from 'react';
import { DOG_BREEDS } from '../lib/seo-data';

// Featured breeds to highlight (popular + variety)
const FEATURED_BREEDS = [
  'golden-retriever',
  'french-bulldog',
  'labrador-retriever',
  'german-shepherd',
  'siberian-husky',
  'poodle',
  'beagle',
  'rottweiler',
  'australian-shepherd',
  'pembroke-welsh-corgi',
  'cavalier-king-charles-spaniel',
  'bernese-mountain-dog',
];

export const BreedGallerySection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  
  const featuredBreeds = DOG_BREEDS.filter(breed => 
    FEATURED_BREEDS.includes(breed.breedSlug)
  ).sort((a, b) => 
    FEATURED_BREEDS.indexOf(a.breedSlug) - FEATURED_BREEDS.indexOf(b.breedSlug)
  );
  
  const displayedBreeds = showAll ? DOG_BREEDS : featuredBreeds;

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-lavender-400 font-black text-[10px] uppercase tracking-[0.3em]">
            Custom Pet Portraits by Breed
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black text-black tracking-tight">
            Watercolor Paintings for <span className="text-lavender-400">Every Breed</span>
          </h2>
          <p className="text-lg text-gray-500 font-medium">
            Our AI artists specialize in capturing the unique characteristics of each dog breed. 
            Explore our breed-specific watercolor paintings.
          </p>
        </div>

        {/* Breed Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {displayedBreeds.map((breed) => (
            <a
              key={breed.breedSlug}
              href={`/dogs/${breed.breedSlug}/watercolor-painting`}
              className="group relative overflow-hidden rounded-2xl bg-cream-50 border border-cream-300 hover:border-lavender-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-lavender-400/10 hover:-translate-y-1"
            >
              {/* Breed Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={`/seo/dogs/${breed.breedSlug}/watercolor-${breed.breedSlug}-dog-painting.jpeg`}
                  alt={breed.images[0]?.altText || `Watercolor ${breed.breed} painting`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              
              {/* Breed Name Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-3">
                <span className="text-black font-bold text-sm leading-tight group-hover:text-lavender-200 transition-colors">
                  {breed.breed}
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Show More / Show Less Button */}
        <div className="text-center mt-10">
          {!showAll ? (
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-cream-50 text-black rounded-full font-bold hover:bg-cream-200 transition-all border border-cream-300 hover:border-lavender-400/50"
            >
              <span>View All {DOG_BREEDS.length} Breeds</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          ) : (
            <button
              onClick={() => setShowAll(false)}
              className="inline-flex items-center gap-2 px-8 py-4 bg-cream-50 text-black rounded-full font-bold hover:bg-cream-200 transition-all border border-cream-300 hover:border-lavender-400/50"
            >
              <span>Show Less</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
              </svg>
            </button>
          )}
        </div>

        {/* SEO Text & Link to Dogs Hub */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm mb-4">
            Looking for a specific breed? We create custom watercolor paintings for all dog breeds.
          </p>
          <a
            href="/dogs/watercolor-painting"
            className="inline-flex items-center gap-2 text-lavender-400 font-bold hover:text-lavender-200 transition-colors"
          >
            <span>Browse All Dog Breed Paintings</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
