import React, { useEffect, useState } from 'react';
import { useAction } from 'convex/react';
import { api } from '../convex/_generated/api';
import { animals, Animal, getRelatedAnimals } from '../data/animals';
import { DOG_BREEDS, getBreedBySlug } from '../lib/seo-data';
import {
  generateAnimalPageContent,
  generateBreedPageContent,
  PageContent,
  PADDLE_PRICE_ID_SINGLE,
} from '../lib/page-content-generator';

declare global {
  interface Window {
    Paddle?: {
      Initialize: (opts: { token: string }) => void;
      Checkout: {
        open: (opts: any) => void;
      };
    };
  }
}

interface ProductLandingPageProps {
  type: 'animal' | 'breed';
  slug: string; // animal slug or breed slug
  onStart: () => void;
}

// ─── Schema.org Structured Data ───────────────────────────────────────────────
const SchemaMarkup: React.FC<{ content: PageContent }> = ({ content }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: content.h1,
        description: content.metaDescription,
        image: `https://petpainting.store${content.heroImagePath}`,
        brand: { '@type': 'Brand', name: 'PetPainting.store' },
        offers: {
          '@type': 'Offer',
          price: content.schemaPrice,
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: content.canonicalUrl,
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '6893',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: content.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

// ─── Paddle Buy Button ────────────────────────────────────────────────────────
const BuyButton: React.FC<{ label: string; className?: string }> = ({ label, className = '' }) => {
  const getCheckoutSettings = useAction(api.paddle.getCheckoutSettings);
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const s = await getCheckoutSettings({});
        setSettings(s);
        if (window.Paddle) {
          window.Paddle.Initialize({ token: s.clientToken });
          setReady(true);
        }
      } catch (e) {
        console.error('Paddle init error', e);
      }
    })();
  }, []);

  const handleBuy = async () => {
    if (!ready || !window.Paddle) return;
    setLoading(true);
    try {
      window.Paddle.Checkout.open({
        items: [{ priceId: PADDLE_PRICE_ID_SINGLE, quantity: 1 }],
        settings: {
          successUrl: `${window.location.origin}/download?id=single&type=single`,
          displayMode: 'overlay',
          theme: 'dark',
        },
      });
    } catch (e) {
      console.error('Checkout error', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleBuy}
      disabled={!ready || loading}
      className={`px-10 py-5 bg-lavender-400 text-white rounded-2xl font-bold text-lg hover:bg-lavender-500 transition-all shadow-2xl shadow-lavender-400/20 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 ${className}`}
    >
      {loading ? 'Opening checkout…' : !ready ? 'Loading…' : label}
      {ready && !loading && (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
      )}
    </button>
  );
};

// ─── Hero Section ─────────────────────────────────────────────────────────────
const HeroSection: React.FC<{ content: PageContent }> = ({ content }) => (
  <section className="relative pt-10 md:pt-16 pb-20 md:pb-32 px-4 overflow-hidden bg-gradient-to-b from-cream-100 to-cream-50">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
      {/* Copy */}
      <div className="text-center md:text-left space-y-10 animate-in fade-in slide-in-from-left duration-1000">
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

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-black leading-[1.1] tracking-tight">
          {content.h1}
        </h1>

        <p className="text-xl text-gray-500 max-w-xl mx-auto md:mx-0 leading-relaxed font-medium">
          {content.heroSubtext}
        </p>

        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
            <BuyButton label={content.ctaText} />
          </div>
          <div className="flex flex-col gap-3 pt-2">
            {[
              { icon: '🎨', text: 'Authentic watercolor style' },
              { icon: '📥', text: 'Instant digital download' },
              { icon: '🖼️', text: '300 DPI — fits any canvas or frame' },
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-3 justify-center md:justify-start text-gray-500 font-bold text-sm tracking-tight">
                <span className="flex-shrink-0 text-lg">{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Image in frame mockup */}
      <div className="relative animate-in fade-in slide-in-from-right duration-1000 p-8 md:p-12">
        <div className="canvas-frame shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] transform-gpu">
          <div className="frame-bevel"></div>
          <div className="canvas-inner canvas-texture bg-white relative overflow-hidden aspect-[4/5] transform-gpu">
            <div className="absolute inset-0 p-0 flex items-center justify-center">
              <img
                src={content.heroImagePath}
                alt={content.heroImageAlt}
                loading="eager"
                className="max-w-full max-h-full object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─── Product Showcase ─────────────────────────────────────────────────────────
const ShowcaseSection: React.FC<{ content: PageContent }> = ({ content }) => (
  <section className="py-20 bg-white">
    <div className="max-w-5xl mx-auto px-4 text-center space-y-8">
      <h2 className="text-3xl md:text-4xl font-display font-black text-black">{content.showcaseH2}</h2>
      <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
        High-resolution watercolor artwork delivered straight to your inbox. Print it on canvas, frame it, or share it — the
        choice is yours.
      </p>
      <div className="grid md:grid-cols-3 gap-8 pt-8">
        {[
          { icon: '🖨️', title: 'Print-Ready', desc: '300 DPI resolution for flawless prints at any size.' },
          { icon: '⚡', title: 'Instant Access', desc: 'Download immediately after purchase — zero wait.' },
          { icon: '🎁', title: 'Gift-Ready', desc: 'Makes the perfect present for any animal lover.' },
        ].map((card, i) => (
          <div key={i} className="p-8 bg-cream-50 rounded-2xl border border-cream-200 hover:border-lavender-400/30 transition-all space-y-4">
            <div className="text-4xl">{card.icon}</div>
            <h3 className="text-xl font-display font-bold text-black">{card.title}</h3>
            <p className="text-gray-500">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Benefits ─────────────────────────────────────────────────────────────────
const BenefitsSection: React.FC<{ content: PageContent }> = ({ content }) => (
  <section className="py-20 bg-cream-100">
    <div className="max-w-4xl mx-auto px-4 space-y-10">
      <h2 className="text-3xl md:text-4xl font-display font-black text-black text-center">{content.benefitsH2}</h2>
      <ul className="space-y-5 max-w-2xl mx-auto">
        {content.benefits.map((b, i) => (
          <li key={i} className="flex items-start gap-4">
            <svg className="w-6 h-6 text-lavender-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700 font-medium text-lg">{b}</span>
          </li>
        ))}
      </ul>
      <div className="text-center pt-4">
        <BuyButton label={content.ctaText} />
      </div>
    </div>
  </section>
);

// ─── Use Cases ────────────────────────────────────────────────────────────────
const UseCasesSection: React.FC<{ content: PageContent }> = ({ content }) => (
  <section className="py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-display font-black text-black text-center mb-14">{content.useCasesH2}</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {content.useCases.map((uc, i) => (
          <div key={i} className="p-8 bg-cream-50 rounded-2xl border border-cream-200 hover:border-lavender-400/30 transition-all space-y-3">
            <h3 className="text-xl font-display font-bold text-black">{uc.title}</h3>
            <p className="text-gray-500 leading-relaxed">{uc.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Related / Upsell ─────────────────────────────────────────────────────────
const RelatedSection: React.FC<{ content: PageContent }> = ({ content }) => (
  <section className="py-20 bg-cream-100">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-display font-black text-black text-center mb-10">{content.relatedH2}</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {content.relatedProducts.map((rp, i) => (
          <a
            key={i}
            href={rp.href}
            className="group bg-white rounded-xl p-6 text-center hover:bg-cream-200 transition-all border border-cream-300 hover:border-lavender-400/50"
          >
            <h3 className="text-black font-bold group-hover:text-lavender-200 transition-colors text-sm">
              {rp.label}
            </h3>
            <p className="text-gray-400 text-xs mt-2">View Painting →</p>
          </a>
        ))}
      </div>
    </div>
  </section>
);

// ─── Internal Links ───────────────────────────────────────────────────────────
const InternalLinksSection: React.FC<{ content: PageContent }> = ({ content }) => (
  <section className="py-16 bg-white border-t border-cream-200">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-2xl font-display font-bold text-black mb-8">Explore More Watercolor Paintings</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {content.internalLinks.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-lavender-400 uppercase tracking-wider mb-4">Animal Paintings</h3>
            <ul className="space-y-2">
              {content.internalLinks.map((l, i) => (
                <li key={i}>
                  <a href={l.href} className="text-gray-500 hover:text-black transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {content.breedLinks.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-lavender-400 uppercase tracking-wider mb-4">Dog Breed Paintings</h3>
            <ul className="space-y-2">
              {content.breedLinks.map((l, i) => (
                <li key={i}>
                  <a href={l.href} className="text-gray-500 hover:text-black transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  </section>
);

// ─── FAQ ──────────────────────────────────────────────────────────────────────
const FAQSection: React.FC<{ content: PageContent }> = ({ content }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <section className="py-20 bg-cream-100">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-display font-black text-black text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {content.faqs.map((faq, i) => (
            <div key={i} className="border border-cream-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full px-6 py-5 text-left flex items-center justify-between bg-white hover:bg-cream-50 transition-colors"
              >
                <span className="font-bold text-black pr-4">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-lavender-400 transition-transform ${openIdx === i ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIdx === i && (
                <div className="px-6 py-5 bg-white/80 text-gray-600">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Trust Badges ─────────────────────────────────────────────────────────────
const TrustSection: React.FC<{ content: PageContent }> = ({ content }) => (
  <section className="py-12 bg-white border-y border-cream-200">
    <div className="max-w-5xl mx-auto px-4">
      <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
        {content.trustBadges.map((badge, i) => (
          <div key={i} className="flex items-center gap-2 text-gray-600 font-bold text-sm">
            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            {badge}
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Final CTA ────────────────────────────────────────────────────────────────
const FinalCTA: React.FC<{ content: PageContent }> = ({ content }) => (
  <section className="py-24 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 text-white relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-lavender-400/10 rounded-full blur-3xl pointer-events-none" />
    <div className="relative max-w-3xl mx-auto px-4 text-center space-y-8">
      <h2 className="text-4xl sm:text-5xl font-display font-black tracking-tight leading-tight">
        Get Your {content.h1} Today
      </h2>
      <p className="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed">
        High-resolution watercolor art. Instant download. Print it, frame it, gift it. Only $13.
      </p>
      <BuyButton label={content.ctaText} className="mx-auto" />
      <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500 font-medium pt-4">
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
          Instant delivery
        </span>
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
          300 DPI print quality
        </span>
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
          Satisfaction guaranteed
        </span>
      </div>
    </div>
  </section>
);

// ─── Main Component ───────────────────────────────────────────────────────────
export const ProductLandingPage: React.FC<ProductLandingPageProps> = ({ type, slug, onStart }) => {
  let content: PageContent | null = null;

  if (type === 'animal') {
    const animal = animals.find((a) => a.slug === slug);
    if (animal) content = generateAnimalPageContent(animal);
  } else {
    const breed = getBreedBySlug(slug);
    if (breed) content = generateBreedPageContent(breed);
  }

  // Set document meta
  useEffect(() => {
    if (!content) return;
    document.title = content.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', content.metaDescription);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', content.canonicalUrl);

    return () => {
      // cleanup canonical on unmount
      const el = document.querySelector('link[rel="canonical"]');
      if (el) el.remove();
    };
  }, [content?.canonicalUrl]);

  if (!content) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-display font-bold text-black">Page Not Found</h1>
          <p className="text-gray-500">We couldn't find that painting in our collection.</p>
          <a href="/" className="inline-block px-6 py-3 bg-lavender-400 text-white rounded-xl font-bold hover:bg-lavender-500 transition-all">Back to Home</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SchemaMarkup content={content} />
      <HeroSection content={content} />
      <TrustSection content={content} />
      <ShowcaseSection content={content} />
      <BenefitsSection content={content} />
      <UseCasesSection content={content} />
      <RelatedSection content={content} />
      <InternalLinksSection content={content} />
      <FAQSection content={content} />
      <FinalCTA content={content} />
    </div>
  );
};

export default ProductLandingPage;
