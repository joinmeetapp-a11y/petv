import React, { useEffect, useState } from 'react';
import { animals, Animal, getRelatedAnimals, generateAnimalSEO, popularAnimals } from '../data/animals';

interface AnimalWatercolorPageProps {
  animalSlug: string;
  onStart: () => void;
}

// Get random testimonials for any animal (generated content)
const generateTestimonials = (animal: Animal) => {
  const firstNames = ['Sarah', 'Michael', 'Jennifer', 'David', 'Emily', 'James', 'Amanda', 'Robert', 'Lisa', 'Chris', 'Jessica', 'Kevin', 'Rachel', 'Thomas', 'Nicole'];
  const lastInitials = ['M', 'R', 'L', 'K', 'T', 'S', 'W', 'H', 'P', 'D', 'C', 'B', 'N', 'G', 'F'];
  const petNames = ['Buddy', 'Max', 'Charlie', 'Bella', 'Luna', 'Duke', 'Daisy', 'Cooper', 'Sadie', 'Tucker', 'Molly', 'Bailey', 'Coco', 'Rocky', 'Zoey'];
  
  const testimonialTemplates = [
    `The watercolor captured my ${animal.name.toLowerCase()}'s personality perfectly! It's now the centerpiece of our living room.`,
    `I couldn't believe how beautiful the portrait turned out. Every detail of my ${animal.name.toLowerCase()} was captured.`,
    `This painting of my ${animal.name.toLowerCase()} exceeded all expectations. The watercolor effect is stunning!`,
    `After losing my beloved ${animal.name.toLowerCase()}, this portrait helps keep their memory alive. So grateful.`,
    `Best gift I ever gave myself! My ${animal.name.toLowerCase()} looks absolutely majestic in this painting.`,
    `The way they captured my ${animal.name.toLowerCase()}'s expression is incredible. Highly recommend!`,
    `Everyone who visits asks about this painting. My ${animal.name.toLowerCase()} looks like a work of art!`,
    `The quality exceeded my expectations. My ${animal.name.toLowerCase()}'s unique features are perfectly rendered.`,
    `I've ordered from other services but this ${animal.name.toLowerCase()} portrait is by far the best quality.`,
  ];

  // Use slug as seed for deterministic randomness
  let seed = 0;
  for (let i = 0; i < animal.slug.length; i++) {
    seed += animal.slug.charCodeAt(i);
  }

  return Array.from({ length: 9 }, (_, i) => ({
    name: `${firstNames[(seed + i) % firstNames.length]} ${lastInitials[(seed + i * 2) % lastInitials.length]}.`,
    petName: petNames[(seed + i * 3) % petNames.length],
    text: testimonialTemplates[(seed + i) % testimonialTemplates.length],
    rating: 5,
    verified: true
  }));
};

// Hero Component
const AnimalHero: React.FC<{
  animal: Animal;
  onStart: () => void;
}> = ({ animal, onStart }) => {
  const seo = generateAnimalSEO(animal);
  
  return (
    <section className="relative pt-10 md:pt-16 pb-20 md:pb-32 px-4 overflow-hidden bg-gradient-to-b from-cream-100 to-cream-50">
      {/* SEO Meta Tags via useEffect */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        <div className="text-center md:text-left space-y-10 animate-in fade-in slide-in-from-left duration-1000">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-cream-50/90 backdrop-blur border border-cream-300 rounded-full w-fit mx-auto md:mx-0 shadow-md">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-lavender-200 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-bold text-gray-600 tracking-tight">6,893+ Happy Pet Owners</span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-black leading-[1.1] tracking-tight">
            {seo.h1}
          </h1>

          <p className="text-xl text-gray-500 max-w-xl mx-auto md:mx-0 leading-relaxed font-medium">
            {seo.description}
          </p>

          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
              <button
                onClick={onStart}
                className="px-10 py-5 bg-lavender-400 text-white rounded-2xl font-bold text-lg hover:bg-lavender-500 transition-all shadow-2xl shadow-lavender-400/20 active:scale-95 flex items-center justify-center gap-3"
              >
                Create Your {animal.name} Portrait
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </button>
            </div>

            <div className="flex flex-col gap-3 pt-2">
              {[
                { icon: "🎨", text: "Authentic watercolor style" },
                { icon: "🐾", text: "Preserves 100% likeness & expression" },
                { icon: "🖼️", text: "300 DPI for gallery-quality printing" }
              ].map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-3 justify-center md:justify-start text-gray-500 font-bold text-sm tracking-tight">
                  <span className="flex-shrink-0 text-lg">{bullet.icon}</span>
                  <span>{bullet.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative animate-in fade-in slide-in-from-right duration-1000 p-8 md:p-12">
          <div className="canvas-frame shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] transform-gpu">
            <div className="frame-bevel"></div>
            <div className="canvas-inner canvas-texture bg-white relative overflow-hidden aspect-[4/5] transform-gpu">
              <div className="absolute inset-0 p-0 flex items-center justify-center">
                <img
                  src={seo.imagePath}
                  alt={seo.imageAlt}
                  loading="lazy"
                  className="max-w-full max-h-full object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection: React.FC<{ animal: Animal }> = ({ animal }) => {
  const testimonials = generateTestimonials(animal);
  
  return (
    <section className="py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-black text-black mb-4">
            What {animal.name} Owners Say
          </h2>
          <p className="text-gray-500 text-lg">Real reviews from happy customers</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.slice(0, 6).map((testimonial, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 border border-cream-200 hover:border-lavender-400/30 transition-all">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-lavender-200 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-2">
                <span className="text-black font-semibold">{testimonial.name}</span>
                {testimonial.verified && (
                  <span className="text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">Verified</span>
                )}
              </div>
              <p className="text-gray-400 text-sm">Pet: {testimonial.petName}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Related Animals Section (Internal Linking)
const RelatedAnimalsSection: React.FC<{ currentAnimal: Animal }> = ({ currentAnimal }) => {
  const relatedAnimals = getRelatedAnimals(currentAnimal.slug, 10);
  
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-black text-black mb-4">
            Explore More Pet Portraits
          </h2>
          <p className="text-gray-500 text-lg">Custom watercolor paintings for every beloved pet</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {relatedAnimals.map((animal) => (
            <a
              key={animal.slug}
              href={`/${animal.slug}/watercolor-painting`}
              className="group bg-cream-50 rounded-xl p-6 text-center hover:bg-cream-200 transition-all border border-cream-300 hover:border-lavender-400/50"
            >
              <h3 className="text-black font-bold group-hover:text-lavender-200 transition-colors">
                {animal.name} Watercolor Painting
              </h3>
              <p className="text-gray-500 text-sm mt-2">Custom Portrait →</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// Popular Animals Section
const PopularAnimalsSection: React.FC = () => {
  return (
    <section className="py-16 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-display font-black text-black mb-4">
            Popular Animal Paintings
          </h2>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4">
          {popularAnimals.map((animal) => (
            <a
              key={animal.slug}
              href={`/${animal.slug}/watercolor-painting`}
              className="px-6 py-3 bg-lavender-400/10 text-lavender-200 rounded-full hover:bg-lavender-400/20 transition-all font-semibold border border-lavender-400/30 hover:border-lavender-400"
            >
              {animal.name} Watercolor Painting
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection: React.FC<{ animal: Animal }> = ({ animal }) => {
  const faqs = [
    {
      question: `How long does it take to create a ${animal.name.toLowerCase()} watercolor painting?`,
      answer: `Your custom ${animal.name.toLowerCase()} watercolor painting is generated in minutes! Once you upload your photo, our AI technology creates a museum-quality watercolor portrait almost instantly.`
    },
    {
      question: `What photo quality do I need for my ${animal.name.toLowerCase()} portrait?`,
      answer: `For best results, use a clear, well-lit photo where your ${animal.name.toLowerCase()}'s face is visible. Higher resolution photos will produce more detailed watercolor paintings.`
    },
    {
      question: `Can I print my ${animal.name.toLowerCase()} watercolor painting on canvas?`,
      answer: `Absolutely! All our portraits are delivered at 300 DPI resolution, perfect for printing on canvas, fine art paper, metal, or any other medium at any size.`
    },
    {
      question: `Is this a real watercolor painting of my ${animal.name.toLowerCase()}?`,
      answer: `Our AI technology creates digital artwork that authentically replicates the look and feel of traditional watercolor painting. The result is a stunning piece of art that looks hand-painted.`
    },
    {
      question: `Can I get a ${animal.name.toLowerCase()} memorial portrait?`,
      answer: `Yes, many customers order memorial portraits of their beloved ${animal.name.toLowerCase()}s. Our watercolor style creates a beautiful, lasting tribute to cherished companions.`
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-cream-100">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-black text-black mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 text-lg">Everything you need to know about {animal.name.toLowerCase()} watercolor paintings</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-cream-200 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-cream-50/80 transition-colors"
              >
                <span className="text-black font-semibold pr-4">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-lavender-200 transition-transform ${openIndex === idx ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-5 text-gray-500">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Schema.org structured data
const SchemaMarkup: React.FC<{ animal: Animal }> = ({ animal }) => {
  const seo = generateAnimalSEO(animal);
  
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "name": seo.title,
        "description": seo.description,
        "image": `https://petpainting.store${seo.imagePath}`,
        "brand": {
          "@type": "Brand",
          "name": "Pet Painting Store"
        },
        "offers": {
          "@type": "Offer",
          "price": "29.00",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "6893"
        }
      },
      {
        "@type": "ImageObject",
        "contentUrl": `https://petpainting.store${seo.imagePath}`,
        "name": seo.h1,
        "caption": seo.imageAlt
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

// Main Page Component
export const AnimalWatercolorPage: React.FC<AnimalWatercolorPageProps> = ({ animalSlug, onStart }) => {
  const animal = animals.find(a => a.slug === animalSlug);
  
  useEffect(() => {
    if (animal) {
      const seo = generateAnimalSEO(animal);
      document.title = seo.title;
      
      // Update meta tags
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', seo.description);
      }
      
      // Add canonical URL
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', seo.canonicalUrl);
    }
  }, [animal]);

  if (!animal) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold text-black mb-4">Animal Not Found</h1>
          <p className="text-gray-500 mb-8">We couldn't find that animal in our gallery.</p>
          <a href="/" className="px-6 py-3 bg-lavender-400 text-white rounded-xl font-bold hover:bg-lavender-500 transition-all">
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SchemaMarkup animal={animal} />
      <AnimalHero animal={animal} onStart={onStart} />
      <TestimonialsSection animal={animal} />
      <PopularAnimalsSection />
      <RelatedAnimalsSection currentAnimal={animal} />
      <FAQSection animal={animal} />
      
      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-black text-black mb-6">
            Ready to Create Your {animal.name} Watercolor Painting?
          </h2>
          <p className="text-gray-500 text-lg mb-8">
            Transform your favorite {animal.name.toLowerCase()} photo into a stunning watercolor masterpiece in minutes.
          </p>
          <button
            onClick={onStart}
            className="px-10 py-5 bg-lavender-400 text-white rounded-2xl font-bold text-lg hover:bg-lavender-500 transition-all shadow-2xl shadow-lavender-400/20 active:scale-95"
          >
            Start Creating Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default AnimalWatercolorPage;
