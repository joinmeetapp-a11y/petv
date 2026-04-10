// Unique content generator for animal & dog breed product landing pages
// Uses deterministic seeding from slug for unique yet reproducible content

import { animals, Animal, getRelatedAnimals } from '../data/animals';
import { DOG_BREEDS, BreedData } from './seo-data';

// Paddle $13 single product
export const PADDLE_PRICE_ID_SINGLE = 'pri_01kgdd58rhesgtk5cg8hcznykd';

// ---- Deterministic seed helper ----
function hashSeed(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = ((h << 5) - h + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pick<T>(arr: T[], seed: number, offset = 0): T {
  return arr[((seed + offset) >>> 0) % arr.length];
}

// ---- Variant pools ----
const petSynonyms = ['companion', 'furry friend', 'beloved pet', 'four-legged family member', 'cherished animal'];
const paintingSynonyms = ['artwork', 'portrait', 'masterpiece', 'piece of art', 'creation'];
const perfectSynonyms = ['ideal', 'perfect', 'ultimate', 'wonderful', 'heartfelt'];
const giftAngles = [
  'A gift they will treasure for a lifetime.',
  'The most meaningful present for any animal lover.',
  'Show someone you care with a truly unique keepsake.',
  'Nothing says "I love you" like custom artwork of their beloved companion.',
  'Surprise them with a one-of-a-kind tribute to their furry friend.',
  'A thoughtful gesture that captures a lifetime of memories.',
];

const ctaVariants = [
  'Download Now — $13',
  'Get Yours Now — $13',
  'Buy & Download — $13',
  'Instant Download — $13',
  'Purchase Now — $13',
  'Order Yours — $13',
];

const heroSubtextTemplates = [
  (name: string) => `Bring your ${name.toLowerCase()}'s unique spirit to life with a hand-crafted watercolor ${pick(paintingSynonyms, hashSeed(name), 0)}. ${pick(giftAngles, hashSeed(name), 1)}`,
  (name: string) => `Celebrate the bond you share with your ${name.toLowerCase()} through stunning watercolor art. Makes the ${pick(perfectSynonyms, hashSeed(name), 2)} gift for any ${name.toLowerCase()} lover.`,
  (name: string) => `Turn your favorite photo into a breathtaking watercolor ${pick(paintingSynonyms, hashSeed(name), 3)} of your ${name.toLowerCase()}. Instant digital delivery — print at any size.`,
  (name: string) => `Honor your ${pick(petSynonyms, hashSeed(name), 4)} with gallery-quality watercolor art. A timeless keepsake for birthdays, memorials, or just because.`,
  (name: string) => `Your ${name.toLowerCase()} deserves to be immortalized in watercolor. High-resolution artwork ready to print on canvas, paper, or wood.`,
];

const benefitSets = [
  (name: string) => [
    'Ultra high-resolution artwork (300 DPI) — prints beautifully at any size',
    `The ${pick(perfectSynonyms, hashSeed(name), 10)} gift for ${name.toLowerCase()} lovers, birthdays & holidays`,
    'Instant digital download — no waiting, no shipping',
    'Fits standard canvas and frame sizes when printed',
  ],
  (name: string) => [
    'Gallery-quality 300 DPI resolution for crisp, detailed prints',
    `A heartfelt, one-of-a-kind present for anyone who adores ${name.toLowerCase()}s`,
    'Download immediately after purchase — zero wait time',
    'Ready to print on canvas, fine art paper, metal, or wood',
  ],
  (name: string) => [
    'Professional print-ready file at 300 DPI minimum',
    `An unforgettable keepsake for devoted ${name.toLowerCase()} enthusiasts`,
    'Instant access — download and print right away',
    'Compatible with all standard frame and canvas sizes',
  ],
];

const useCaseSets = [
  (name: string) => [
    { title: 'Thoughtful Gifts', desc: `Surprise a ${name.toLowerCase()} lover with artwork that speaks from the heart. Birthdays, holidays, or "just because" — this ${pick(paintingSynonyms, hashSeed(name), 20)} always delights.` },
    { title: 'Memorial Keepsakes', desc: `Honor a ${pick(petSynonyms, hashSeed(name), 21)} who has crossed the rainbow bridge. A watercolor memorial preserves their memory in the most beautiful way.` },
    { title: 'Home Décor', desc: `Elevate any room with a stunning ${name.toLowerCase()} watercolor print. From living rooms to nurseries, this art piece becomes an instant conversation starter.` },
    { title: 'Social Media Sharing', desc: `Show off your ${name.toLowerCase()} in artistic style. Share your watercolor ${pick(paintingSynonyms, hashSeed(name), 22)} on Instagram, Facebook, or Pinterest and watch the likes pour in.` },
  ],
  (name: string) => [
    { title: 'Birthday & Holiday Gifts', desc: `Looking for a gift that feels personal and luxurious? A custom ${name.toLowerCase()} watercolor is the answer. Every recipient will be moved.` },
    { title: 'Pet Loss Memorials', desc: `When words fall short, art speaks. Create a lasting tribute to a beloved ${name.toLowerCase()} ${pick(petSynonyms, hashSeed(name), 23)} who will always hold a place in your heart.` },
    { title: 'Wall Art & Prints', desc: `Print on canvas, frame it, or mount it on wood — your ${name.toLowerCase()} ${pick(paintingSynonyms, hashSeed(name), 24)} transforms any space into a gallery.` },
    { title: 'Digital Sharing', desc: `Set it as your phone wallpaper, share on social media, or email it to family. Your ${name.toLowerCase()} artwork goes wherever you go.` },
  ],
];

// ---- FAQ generators ----
function generateAnimalFAQs(name: string, slug: string): { q: string; a: string }[] {
  const s = hashSeed(slug);
  const synPet = pick(petSynonyms, s, 30);
  const synArt = pick(paintingSynonyms, s, 31);
  return [
    { q: `Is this ${name.toLowerCase()} watercolor a good gift?`, a: `Absolutely! A custom ${name.toLowerCase()} watercolor ${synArt} makes a deeply personal and meaningful gift for anyone who loves ${name.toLowerCase()}s. It is perfect for birthdays, holidays, pet memorials, and special occasions.` },
    { q: `Do I get a digital file or a physical print?`, a: `You receive a high-resolution digital file (300 DPI) instantly after purchase. You can then print it at home, at a local print shop, or upload it to an online printing service at any size you choose.` },
    { q: `What size can I print the ${name.toLowerCase()} painting?`, a: `The file is delivered at 300 DPI, which means it prints beautifully at sizes up to 20×24 inches or larger with excellent quality. It fits standard canvas and frame sizes.` },
    { q: `How quickly will I receive my ${name.toLowerCase()} artwork?`, a: `Instantly! After your purchase is confirmed, you can download the artwork right away. There is no waiting or shipping involved.` },
    { q: `Can I use this as a ${name.toLowerCase()} memorial portrait?`, a: `Yes. Many customers purchase our watercolor paintings as a beautiful way to honor and remember a beloved ${synPet} who has passed. The soft watercolor style creates a tender and timeless tribute.` },
    { q: `Is the watercolor style realistic?`, a: `Our artwork authentically replicates hand-painted watercolor techniques, including soft gradients, pigment layering, and natural color bleeding. The result looks like it was painted by a professional artist.` },
    { q: `Can I return or get a refund?`, a: `Because this is a digital product delivered instantly, we generally cannot offer refunds once the file has been downloaded. However, if you experience any technical issues, please contact us at hello@petpainting.store and we will make it right.` },
  ];
}

function generateBreedFAQs(breed: string, slug: string): { q: string; a: string }[] {
  const s = hashSeed(slug);
  const synPet = pick(petSynonyms, s, 40);
  const synArt = pick(paintingSynonyms, s, 41);
  return [
    { q: `Is this a good gift for ${breed} lovers?`, a: `Without a doubt. A watercolor ${synArt} of a ${breed} is one of the most thoughtful gifts you can give. It celebrates their favorite breed in a way that is both artistic and deeply personal.` },
    { q: `Do I receive a digital file or a shipped print?`, a: `You receive an instant digital download in high resolution (300 DPI). Print it on canvas, fine art paper, metal, or any medium you prefer — the choice is entirely yours.` },
    { q: `What print sizes does the file support?`, a: `At 300 DPI the file supports crisp, detailed prints at sizes up to 20×24 inches and beyond. It is compatible with all standard canvas and frame dimensions.` },
    { q: `How fast is delivery?`, a: `Delivery is instant. Once payment is complete you can download your ${breed} watercolor ${synArt} immediately — no waiting, no shipping delays.` },
    { q: `Can this be used as a memorial for my ${breed}?`, a: `Yes. Many pet owners order our watercolor paintings as a heartfelt memorial for a beloved ${synPet} who is no longer with them. The gentle watercolor style creates a touching tribute.` },
    { q: `Does the artwork capture breed-specific features?`, a: `Absolutely. Our artwork is designed to highlight the distinctive traits that make ${breed}s unique — their coat, expression, and personality shine through in every piece.` },
    { q: `What is your refund policy?`, a: `As a digital product, refunds are not available once the file has been downloaded. If you encounter any issue with your purchase, contact hello@petpainting.store and we will help.` },
  ];
}

// ---- Related links generator ----
function getAnimalInternalLinks(currentSlug: string, count = 8) {
  const related = getRelatedAnimals(currentSlug, count);
  const anchorTemplates = [
    (n: string) => `${n} watercolor painting`,
    (n: string) => `custom ${n.toLowerCase()} portrait`,
    (n: string) => `${n.toLowerCase()} artwork`,
    (n: string) => `${n.toLowerCase()} pet portrait`,
    (n: string) => `watercolor ${n.toLowerCase()} art`,
  ];
  return related.map((a, i) => ({
    href: `/${a.slug}/watercolor-painting`,
    label: pick(anchorTemplates, hashSeed(a.slug), i)(a.name),
  }));
}

function getBreedInternalLinks(currentBreedSlug: string, count = 5) {
  const others = DOG_BREEDS.filter(b => b.breedSlug !== currentBreedSlug);
  const seed = hashSeed(currentBreedSlug);
  const sorted = [...others].sort((a, b) => {
    const ha = hashSeed(a.breedSlug + currentBreedSlug);
    const hb = hashSeed(b.breedSlug + currentBreedSlug);
    return ha - hb;
  });
  const anchorTemplates = [
    (n: string) => `${n} watercolor painting`,
    (n: string) => `custom ${n} portrait`,
    (n: string) => `${n} artwork`,
    (n: string) => `watercolor ${n} art`,
    (n: string) => `${n} pet portrait`,
  ];
  return sorted.slice(0, count).map((b, i) => ({
    href: `/dogs/${b.breedSlug}/watercolor-painting`,
    label: pick(anchorTemplates, seed, i)(b.breed),
  }));
}

// ---- Upsell / related products ----
function getRelatedProducts(currentSlug: string, isBreed: boolean) {
  if (isBreed) {
    const breedLinks = getBreedInternalLinks(currentSlug, 3);
    const animalLinks = getAnimalInternalLinks('dog', 2);
    return [...breedLinks, ...animalLinks];
  }
  return getAnimalInternalLinks(currentSlug, 5);
}

// ---- Main content generator ----
export interface PageContent {
  slug: string;
  type: 'animal' | 'breed';
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtext: string;
  ctaText: string;
  heroImagePath: string;
  heroImageAlt: string;
  canonicalUrl: string;
  showcaseH2: string;
  benefitsH2: string;
  benefits: string[];
  useCasesH2: string;
  useCases: { title: string; desc: string }[];
  relatedH2: string;
  relatedProducts: { href: string; label: string }[];
  internalLinks: { href: string; label: string }[];
  breedLinks: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
  trustBadges: string[];
  schemaPrice: string;
}

export function generateAnimalPageContent(animal: Animal): PageContent {
  const s = hashSeed(animal.slug);
  const name = animal.name;
  const lname = name.toLowerCase();

  return {
    slug: animal.slug,
    type: 'animal',
    metaTitle: `${name} Watercolor Painting For Sale | PetPainting.store`,
    metaDescription: `${name} watercolor painting. Instant download. Perfect gift for ${lname} lovers. High-res artwork ready to print. Get yours now.`,
    h1: `${name} Watercolor Painting`,
    heroSubtext: pick(heroSubtextTemplates, s, 0)(name),
    ctaText: pick(ctaVariants, s, 1),
    heroImagePath: `/images/animals/${animal.slug}-watercolor-painting.webp`,
    heroImageAlt: `watercolor ${lname} painting`,
    canonicalUrl: `https://petpainting.store/${animal.slug}/watercolor-painting`,
    showcaseH2: `${name} Watercolor Painting — Instant Download`,
    benefitsH2: `Why ${name} Lovers Need This`,
    benefits: pick(benefitSets, s, 2)(name),
    useCasesH2: 'Perfect For',
    useCases: pick(useCaseSets, s, 3)(name),
    relatedH2: 'You May Also Love',
    relatedProducts: getRelatedProducts(animal.slug, false),
    internalLinks: getAnimalInternalLinks(animal.slug, 8),
    breedLinks: getBreedInternalLinks(animal.slug, 5),
    faqs: generateAnimalFAQs(name, animal.slug),
    trustBadges: [
      'Loved by thousands of pet owners',
      pick(perfectSynonyms, s, 5).charAt(0).toUpperCase() + pick(perfectSynonyms, s, 5).slice(1) + ' personalized gift',
      'Instant digital download available',
    ],
    schemaPrice: '13.00',
  };
}

export function generateBreedPageContent(breed: BreedData): PageContent {
  const s = hashSeed(breed.breedSlug);
  const name = breed.breed;
  const lname = name.toLowerCase();

  return {
    slug: breed.breedSlug,
    type: 'breed',
    metaTitle: `${name} Watercolor Painting For Sale | PetPainting.store`,
    metaDescription: `${name} watercolor painting. Instant download. Perfect gift for ${lname} lovers. High-res artwork ready to print. Get yours now.`,
    h1: `${name} Watercolor Painting`,
    heroSubtext: pick(heroSubtextTemplates, s, 0)(name),
    ctaText: pick(ctaVariants, s, 1),
    heroImagePath: `/seo/dogs/${breed.breedSlug}/watercolor-${breed.breedSlug}-dog-painting.jpeg`,
    heroImageAlt: `watercolor ${lname} painting`,
    canonicalUrl: `https://petpainting.store/dogs/${breed.breedSlug}/watercolor-painting`,
    showcaseH2: `${name} Watercolor Painting — Instant Download`,
    benefitsH2: `Why ${name} Lovers Need This`,
    benefits: pick(benefitSets, s, 2)(name),
    useCasesH2: 'Perfect For',
    useCases: pick(useCaseSets, s, 3)(name),
    relatedH2: 'You May Also Love',
    relatedProducts: getRelatedProducts(breed.breedSlug, true),
    internalLinks: getAnimalInternalLinks('dog', 8),
    breedLinks: getBreedInternalLinks(breed.breedSlug, 5),
    faqs: generateBreedFAQs(name, breed.breedSlug),
    trustBadges: [
      'Loved by thousands of pet owners',
      pick(perfectSynonyms, s, 5).charAt(0).toUpperCase() + pick(perfectSynonyms, s, 5).slice(1) + ' personalized gift',
      'Instant digital download available',
    ],
    schemaPrice: '13.00',
  };
}

// Export for sitemap use
export function getAllProductPageRoutes() {
  const routes: { path: string; priority: number }[] = [];
  animals.forEach(a => {
    routes.push({ path: `/${a.slug}/watercolor-painting`, priority: 0.7 });
  });
  DOG_BREEDS.forEach(b => {
    routes.push({ path: `/dogs/${b.breedSlug}/watercolor-painting`, priority: 0.6 });
  });
  return routes;
}
