import React, { useEffect, useState } from 'react';
import { 
  BreedData, 
  AnimalData, 
  getBreedBySlug, 
  getAnimalBySlug,
  getSiblingBreeds,
  getRandomSeoVariant,
  getRandomTestimonials,
  getRandomCTA,
  generateBreedFAQs,
  generateAnimalFAQs,
  DOG_BREEDS,
  ANIMALS
} from '../lib/seo-data';

interface SEOLandingPageProps {
  type: 'breed' | 'animal' | 'animal-hub' | 'root-hub';
  animalSlug?: string;
  breedSlug?: string;
  onStart: () => void;
}

// Shared Hero Component
const SEOHero: React.FC<{
  title: string;
  subtitle: string;
  ctaText: string;
  onStart: () => void;
  imageAlt: string;
  imageUrl?: string;
}> = ({ title, subtitle, ctaText, onStart, imageAlt, imageUrl }) => {
  const fallbackImage = "https://cdn.pixabay.com/photo/2024/05/17/19/37/animal-8768932_640.jpg";
  
  // Use the imageUrl prop directly, only fall back if it's not provided
  const imgSrc = imageUrl || fallbackImage;

  return (
  <section className="relative pt-10 md:pt-16 pb-20 md:pb-32 px-4 overflow-hidden bg-gradient-to-b from-cream-100 to-cream-50">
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
          {title}
        </h1>

        <p className="text-xl text-gray-500 max-w-xl mx-auto md:mx-0 leading-relaxed font-medium">
          {subtitle}
        </p>

        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
            <button
              onClick={onStart}
              className="px-10 py-5 bg-lavender-400 text-white rounded-2xl font-bold text-lg hover:bg-lavender-500 transition-all shadow-2xl shadow-lavender-400/20 active:scale-95 flex items-center justify-center gap-3"
            >
              {ctaText}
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
                src={imgSrc}
                alt={imageAlt}
                onError={(e) => {
                  e.currentTarget.src = fallbackImage;
                }}
                className="max-w-full max-h-full object-cover contrast-[1.05] brightness-[1.02] mix-blend-multiply transform-gpu"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)};

// Social Proof Section
const SocialProofSection: React.FC<{ testimonials: { name: string; petName?: string; text: string; rating: number }[] }> = ({ testimonials }) => (
  <section className="py-24 bg-black text-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="text-lavender-400 font-black text-[10px] uppercase tracking-[0.3em]">Trusted by Pet Lovers</span>
        <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight">What Our Customers Say</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-8 border border-cream-200">
            <div className="flex mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-lavender-200 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
            <p className="font-bold text-black">{testimonial.name}</p>
            {testimonial.petName && <p className="text-sm text-gray-400">{testimonial.petName}</p>}
          </div>
        ))}
      </div>
    </div>
  </section>
);

// How It Works Section
const HowItWorksSection: React.FC = () => (
  <section className="py-24 bg-cream-100">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <h2 className="text-4xl md:text-5xl font-display font-black text-black tracking-tight">
          How Your <span className="text-lavender-400">Watercolor Painting</span> Is Created
        </h2>
        <p className="text-lg text-gray-500 font-medium">Three simple steps to your custom watercolor pet portrait.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { step: "01", title: "Upload Your Pet Photo", desc: "Upload a clear image of your pet. Our system instantly prepares it for the watercolor transformation." },
          { step: "02", title: "AI Watercolor Rendering", desc: "Our neural art engine applies millions of layered brushstrokes to create an authentic watercolor painting with depth and emotion." },
          { step: "03", title: "Download & Print", desc: "Receive a high-resolution digital painting at 300 DPI—ready to print on canvas, fine art paper, or framed wall art." }
        ].map((item, i) => (
          <div key={i} className="group flex flex-col p-10 rounded-[2.5rem] bg-white hover:bg-cream-50 transition-all duration-500 border border-cream-200 hover:border-lavender-400/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-gray-600 font-display font-black text-6xl group-hover:text-gray-500 transition-colors pointer-events-none">{item.step}</div>
            <div className="relative z-10 space-y-4 mt-auto">
              <h3 className="text-2xl font-display font-bold text-black leading-tight">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed font-medium">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// SEO Content Block
const SEOContentBlock: React.FC<{ title: string; content: string; characteristics?: string[]; animalName?: string }> = ({ title, content, characteristics, animalName }) => (
  <section className="py-20 bg-white">
    <div className="max-w-4xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-display font-black text-black mb-8">{title}</h2>
      <p className="text-lg text-gray-600 leading-relaxed mb-8">{content}</p>
      
      {characteristics && characteristics.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-12">
          {characteristics.map((char, idx) => (
            <span key={idx} className="px-4 py-2 bg-cream-50 text-lavender-200 rounded-full text-sm font-bold capitalize">
              {char}
            </span>
          ))}
        </div>
      )}

      {/* Additional SEO Content */}
      <div className="space-y-8 mt-12 border-t border-cream-200 pt-12">
        <div>
          <h3 className="text-2xl font-display font-bold text-black mb-4">Why Choose a Custom Pet Portrait?</h3>
          <p className="text-gray-600 leading-relaxed">
            A custom pet portrait is more than just artwork—it's a timeless celebration of the bond you share with your beloved companion. 
            Unlike ordinary photographs, our AI-powered pet portraits transform your favorite pet photos into stunning watercolor masterpieces 
            that capture the unique personality, spirit, and soul of your furry friend. Each portrait is crafted with meticulous attention to detail, 
            from the texture of their fur to the sparkle in their eyes.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-display font-bold text-black mb-4">Gallery-Quality Pet Art From Your Photo</h3>
          <p className="text-gray-600 leading-relaxed">
            Our advanced AI technology has been trained on thousands of classical watercolor paintings from master artists like J.M.W. Turner 
            and Winslow Homer. This means your pet portrait isn't just a filtered photo—it's genuine digital artwork with authentic watercolor 
            techniques including color bleeding, pigment layering, and soft gradients. Every portrait is rendered at 300 DPI or higher, 
            making it perfect for large-format printing on canvas, fine art paper, or wood.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-display font-bold text-black mb-4">The Perfect Gift for Pet Lovers</h3>
          <p className="text-gray-600 leading-relaxed">
            Looking for a unique, heartfelt gift? A custom pet portrait makes the perfect present for birthdays, holidays, memorials, 
            or any special occasion. Whether it's for a new pet owner celebrating their first puppy or someone honoring the memory of 
            a beloved companion who has crossed the rainbow bridge, our pet portraits create lasting memories that families treasure for generations.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-display font-bold text-black mb-4">How Our Pet Portrait Process Works</h3>
          <ul className="text-gray-600 space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-lavender-400 font-bold">1.</span>
              <span><strong className="text-black">Upload Your Photo:</strong> Choose your favorite pet photo with good lighting and a clear view of your pet's face.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-lavender-400 font-bold">2.</span>
              <span><strong className="text-black">AI Transformation:</strong> Our proprietary AI analyzes your pet's unique features and creates a custom watercolor portrait.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-lavender-400 font-bold">3.</span>
              <span><strong className="text-black">Instant Preview:</strong> See your beautiful pet portrait in seconds—completely free to preview before purchasing.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-lavender-400 font-bold">4.</span>
              <span><strong className="text-black">Download & Print:</strong> Get high-resolution digital files ready to print at any size for your home or office.</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-display font-bold text-black mb-4">Trusted by Thousands of Pet Owners</h3>
          <p className="text-gray-600 leading-relaxed">
            Join over 6,800+ happy pet owners who have transformed their pet photos into stunning artwork with Pet Painting Store. 
            Our 4.9-star rating speaks to our commitment to quality and customer satisfaction. Whether you have a dog, cat, horse, 
            bird, rabbit, or any other beloved pet, we're here to help you create something truly special.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// Internal Links Section
const InternalLinksSection: React.FC<{
  parentLinks: { href: string; label: string }[];
  siblingLinks: { href: string; label: string }[];
  intentLinks?: { href: string; label: string }[];
}> = ({ parentLinks, siblingLinks, intentLinks }) => (
  <section className="py-16 bg-cream-100 border-t border-cream-200">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-2xl font-display font-bold text-black mb-8">Explore More Watercolor Pet Paintings</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {parentLinks.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-lavender-400 uppercase tracking-wider mb-4">Browse By Category</h3>
            <ul className="space-y-2">
              {parentLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-gray-500 hover:text-black transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {siblingLinks.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-lavender-400 uppercase tracking-wider mb-4">Related Breeds</h3>
            <ul className="space-y-2">
              {siblingLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-gray-500 hover:text-black transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {intentLinks && intentLinks.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-lavender-400 uppercase tracking-wider mb-4">Popular Categories</h3>
            <ul className="space-y-2">
              {intentLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-gray-500 hover:text-black transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  </section>
);

// FAQ Section with Schema Markup
const FAQSection: React.FC<{ faqs: { q: string; a: string }[] }> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Generate JSON-LD schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <section className="py-20 bg-cream-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-display font-black text-black text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-cream-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-5 text-left flex items-center justify-between bg-white hover:bg-cream-50 transition-colors"
              >
                <span className="font-bold text-black pr-4">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-lavender-400 transition-transform ${openIndex === idx ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === idx && (
                <div className="px-6 py-5 bg-white/80 text-gray-600">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Final CTA Section
const FinalCTASection: React.FC<{ title: string; subtitle: string; ctaText: string; onStart: () => void }> = ({ title, subtitle, ctaText, onStart }) => (
  <section className="py-24 bg-gradient-to-b from-slate-950 to-black">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <h2 className="text-4xl md:text-5xl font-display font-black text-black mb-6">{title}</h2>
      <p className="text-xl text-gray-500 mb-10">{subtitle}</p>
      <button
        onClick={onStart}
        className="px-12 py-6 bg-lavender-400 text-white rounded-2xl font-bold text-xl hover:bg-lavender-500 transition-all shadow-2xl shadow-lavender-400/20 active:scale-95"
      >
        {ctaText}
      </button>
    </div>
  </section>
);

// Breed Grid for Animal Hub Pages
const BreedGrid: React.FC<{ breeds: BreedData[]; animalSlug: string }> = ({ breeds, animalSlug }) => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-display font-black text-black text-center mb-12">
        Browse by Breed
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {breeds.map((breed, idx) => (
          <a
            key={idx}
            href={`/${animalSlug}/${breed.breedSlug}/watercolor-painting`}
            className="p-4 bg-cream-50 rounded-xl text-center hover:bg-cream-200 transition-colors border border-cream-300 hover:border-lavender-400/50"
          >
            <span className="text-black font-bold text-sm">{breed.breed}</span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

// Animal Grid for Root Hub
const AnimalGrid: React.FC<{ animals: AnimalData[] }> = ({ animals }) => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-display font-black text-black text-center mb-12">
        Choose Your Pet Type
      </h2>
      <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
        {animals.map((animal, idx) => (
          <a
            key={idx}
            href={`/${animal.animalSlug}/watercolor-painting`}
            className="p-8 bg-cream-50 rounded-2xl text-center hover:bg-cream-200 transition-all border border-cream-300 hover:border-lavender-400/50 hover:scale-105"
          >
            <div className="text-4xl mb-4">
              {animal.animalSlug === 'dogs' && '🐕'}
              {animal.animalSlug === 'cats' && '🐱'}
              {animal.animalSlug === 'horses' && '🐴'}
              {animal.animalSlug === 'birds' && '🦜'}
              {animal.animalSlug === 'rabbits' && '🐰'}
            </div>
            <span className="text-black font-bold text-lg">{animal.pluralName}</span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

// Main SEO Landing Page Component
export const SEOLandingPage: React.FC<SEOLandingPageProps> = ({ type, animalSlug, breedSlug, onStart }) => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  // Get data based on page type
  let breedData: BreedData | undefined;
  let animalData: AnimalData | undefined;
  let pageTitle = '';
  let metaDescription = '';
  let heroTitle = '';
  let heroSubtitle = '';
  let imageAlt = '';
  let heroImage = '';
  let faqs: { q: string; a: string }[] = [];
  let parentLinks: { href: string; label: string }[] = [];
  let siblingLinks: { href: string; label: string }[] = [];
  let testimonials: { name: string; petName?: string; text: string; rating: number }[] = [];
  let seoContent = '';
  let characteristics: string[] = [];

  if (type === 'breed' && breedSlug) {
    breedData = getBreedBySlug(breedSlug);
    if (breedData) {
      pageTitle = `${breedData.breed} Watercolor Painting | Pet Painting Store`;
      metaDescription = `${breedData.breed} watercolor painting from your photo. Create a stunning custom pet portrait in minutes. Gallery quality, instant preview.`;
      heroTitle = `Custom Watercolor ${breedData.breed} Painting From Your Photo`;
      heroSubtitle = mounted ? getRandomSeoVariant(breedData.seoVariants) : breedData.seoVariants[0];
      // Use alt text from SEO data for richer, breed-specific descriptions
      imageAlt = breedData.images[0]?.altText || `custom watercolor ${breedData.breedSlug} painting from photo`;
      // Construct SEO friendly image path based on sitemap structure
      heroImage = breedData.images[0]?.url || `/seo/dogs/${breedData.breedSlug}/watercolor-${breedData.breedSlug}-dog-painting.jpeg`;
      
      faqs = generateBreedFAQs(breedData);
      parentLinks = [
        { href: '/dogs', label: 'All Dog Breeds' },
        { href: '/dogs/watercolor-painting', label: 'Dog Watercolor Paintings' },
        { href: '/pet-painting', label: 'All Pet Paintings' }
      ];
      const siblings = getSiblingBreeds(breedSlug, 3);
      siblingLinks = siblings.map(s => ({
        href: `/dogs/${s.breedSlug}/watercolor-painting`,
        label: `${s.breed} Watercolor Painting`
      }));
      testimonials = mounted ? getRandomTestimonials(breedData.testimonials, 3) : breedData.testimonials.slice(0, 3);
      seoContent = breedData.description;
      characteristics = breedData.characteristics;
    }
  } else if (type === 'animal' && animalSlug) {
    animalData = getAnimalBySlug(animalSlug);
    if (animalData) {
      pageTitle = `${animalData.displayName} Watercolor Painting | Pet Painting Store`;
      metaDescription = `${animalData.displayName} watercolor painting from your photo. Create a stunning custom pet portrait in minutes. Gallery quality, instant preview.`;
      heroTitle = `Custom Watercolor ${animalData.displayName} Painting From Your Photo`;
      heroSubtitle = mounted ? getRandomSeoVariant(animalData.seoVariants) : animalData.seoVariants[0];
      imageAlt = `custom watercolor ${animalData.animalSlug} painting from photo`;
      
      // Use existing cat image if available, otherwise follow pattern
      if (animalSlug === 'cats') {
        heroImage = '/cat-after.png';
      } else {
        heroImage = `/seo/${animalSlug}/watercolor-${animalSlug}-painting-hero.webp`;
      }

      faqs = generateAnimalFAQs(animalData);
      parentLinks = [
        { href: `/${animalData.animalSlug}`, label: `All ${animalData.pluralName}` },
        { href: '/pet-painting', label: 'All Pet Paintings' }
      ];
      if (animalSlug === 'dogs') {
        const topBreeds = DOG_BREEDS.slice(0, 3);
        siblingLinks = topBreeds.map(b => ({
          href: `/dogs/${b.breedSlug}/watercolor-painting`,
          label: `${b.breed} Painting`
        }));
      }
      testimonials = mounted ? getRandomTestimonials(animalData.testimonials, 3) : animalData.testimonials.slice(0, 3);
      seoContent = animalData.description;
    }
  } else if (type === 'animal-hub' && animalSlug) {
    animalData = getAnimalBySlug(animalSlug);
    if (animalData) {
      pageTitle = `${animalData.displayName} Watercolor Paintings | Pet Painting Store`;
      metaDescription = `Browse our collection of custom ${animalData.displayName.toLowerCase()} watercolor paintings. Transform your pet photo into gallery-quality art.`;
      heroTitle = `${animalData.displayName} Watercolor Paintings`;
      heroSubtitle = `Explore our collection of beautiful ${animalData.displayName.toLowerCase()} watercolor paintings. Each portrait is custom-created from your photo.`;
      imageAlt = `${animalData.animalSlug} watercolor paintings`;
      
      if (animalSlug === 'cats') {
        heroImage = '/cat-after.png';
      } else {
        heroImage = `/seo/${animalSlug}/watercolor-${animalSlug}-painting-hero.webp`;
      }

      parentLinks = [{ href: '/pet-painting', label: 'All Pet Paintings' }];
      testimonials = animalData.testimonials;
      seoContent = animalData.description;
    }
  } else if (type === 'root-hub') {
    pageTitle = 'Custom Pet Portrait From Photo | Pet Painting Store';
    metaDescription = 'Create a custom pet portrait from your photo in seconds. Instant digital download with your pet’s name and signature included. Get started now!';
    heroTitle = 'Custom Pet Portrait From Your Photo';
    heroSubtitle = 'Create a custom pet portrait from your photo in seconds. Instant digital download with your pet’s name and signature included. Get started now!';
    imageAlt = 'custom pet portrait from photo';
    heroImage = '/seo/watercolor-pet-painting-hero.webp';
    
    parentLinks = ANIMALS.map(a => ({
      href: `/${a.animalSlug}/watercolor-painting`,
      label: `${a.displayName} Portraits`
    }));
  }

  // Set document title and meta
  useEffect(() => {
    if (pageTitle) {
      document.title = pageTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', metaDescription);
      
      // Set canonical URL
      let canonicalUrl = window.location.origin;
      if (type === 'breed' && breedSlug) {
        canonicalUrl += `/dogs/${breedSlug}/watercolor-painting`;
      } else if (type === 'animal' && animalSlug) {
        canonicalUrl += `/${animalSlug}/watercolor-painting`;
      } else if (type === 'animal-hub' && animalSlug) {
        canonicalUrl += `/${animalSlug}`;
      } else if (type === 'root-hub') {
        canonicalUrl += '/pet-painting';
      }
      
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
    }
  }, [pageTitle, metaDescription, type, animalSlug, breedSlug]);

  const ctaText = mounted ? getRandomCTA() : 'Upload Your Photo Now';

  return (
    <div className="min-h-screen bg-white">
      <SEOHero
        title={heroTitle}
        subtitle={heroSubtitle}
        ctaText={ctaText}
        onStart={onStart}
        imageAlt={imageAlt}
        imageUrl={heroImage}
      />

      {testimonials.length > 0 && (
        <SocialProofSection testimonials={testimonials} />
      )}

      <HowItWorksSection />

      {seoContent && (
        <SEOContentBlock
          title={type === 'breed' ? `About ${breedData?.breed} Watercolor Paintings` : `About ${animalData?.displayName} Watercolor Paintings`}
          content={seoContent}
          characteristics={characteristics}
        />
      )}

      {type === 'animal-hub' && animalSlug === 'dogs' && (
        <BreedGrid breeds={DOG_BREEDS} animalSlug="dogs" />
      )}

      {type === 'root-hub' && (
        <AnimalGrid animals={ANIMALS} />
      )}

      {faqs.length > 0 && (
        <FAQSection faqs={faqs} />
      )}

      <InternalLinksSection
        parentLinks={parentLinks}
        siblingLinks={siblingLinks}
        intentLinks={[
          { href: '/', label: 'Create Your Pet Painting' },
          { href: '/gallery', label: 'Browse Gallery' }
        ]}
      />

      <FinalCTASection
        title="Ready to Create Your Masterpiece?"
        subtitle="Upload your pet photo and receive a stunning watercolor painting in seconds."
        ctaText={ctaText}
        onStart={onStart}
      />
    </div>
  );
};

export default SEOLandingPage;
