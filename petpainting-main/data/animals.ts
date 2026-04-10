// Single source of truth for all 100 animal watercolor painting pages
// Domain: petportraits.us.com
// URL structure: /{animal}/watercolor-painting

export interface Animal {
  name: string;
  slug: string;
  category: 'small-pets' | 'birds' | 'farm-animals' | 'reptiles-amphibians' | 'aquatic';
}

export const animals: Animal[] = [
  // Small Pets (15)
  { name: "Dog", slug: "dog", category: "small-pets" },
  { name: "Cat", slug: "cat", category: "small-pets" },
  { name: "Puppy", slug: "puppy", category: "small-pets" },
  { name: "Kitten", slug: "kitten", category: "small-pets" },
  { name: "Rabbit", slug: "rabbit", category: "small-pets" },
  { name: "Bunny", slug: "bunny", category: "small-pets" },
  { name: "Hamster", slug: "hamster", category: "small-pets" },
  { name: "Guinea Pig", slug: "guinea-pig", category: "small-pets" },
  { name: "Ferret", slug: "ferret", category: "small-pets" },
  { name: "Hedgehog", slug: "hedgehog", category: "small-pets" },
  { name: "Chinchilla", slug: "chinchilla", category: "small-pets" },
  { name: "Rat", slug: "rat", category: "small-pets" },
  { name: "Mouse", slug: "mouse", category: "small-pets" },
  { name: "Gerbil", slug: "gerbil", category: "small-pets" },
  { name: "Sugar Glider", slug: "sugar-glider", category: "small-pets" },

  // Birds (10)
  { name: "Parrot", slug: "parrot", category: "birds" },
  { name: "Macaw", slug: "macaw", category: "birds" },
  { name: "Cockatiel", slug: "cockatiel", category: "birds" },
  { name: "Lovebird", slug: "lovebird", category: "birds" },
  { name: "Canary", slug: "canary", category: "birds" },
  { name: "Finch", slug: "finch", category: "birds" },
  { name: "Budgie", slug: "budgie", category: "birds" },
  { name: "African Grey Parrot", slug: "african-grey-parrot", category: "birds" },
  { name: "Pigeon", slug: "pigeon", category: "birds" },
  { name: "Dove", slug: "dove", category: "birds" },

  // Farm Animals (10)
  { name: "Horse", slug: "horse", category: "farm-animals" },
  { name: "Pony", slug: "pony", category: "farm-animals" },
  { name: "Cow", slug: "cow", category: "farm-animals" },
  { name: "Calf", slug: "calf", category: "farm-animals" },
  { name: "Goat", slug: "goat", category: "farm-animals" },
  { name: "Sheep", slug: "sheep", category: "farm-animals" },
  { name: "Pig", slug: "pig", category: "farm-animals" },
  { name: "Donkey", slug: "donkey", category: "farm-animals" },
  { name: "Alpaca", slug: "alpaca", category: "farm-animals" },
  { name: "Llama", slug: "llama", category: "farm-animals" },

  // Reptiles & Amphibians (10)
  { name: "Turtle", slug: "turtle", category: "reptiles-amphibians" },
  { name: "Tortoise", slug: "tortoise", category: "reptiles-amphibians" },
  { name: "Lizard", slug: "lizard", category: "reptiles-amphibians" },
  { name: "Gecko", slug: "gecko", category: "reptiles-amphibians" },
  { name: "Iguana", slug: "iguana", category: "reptiles-amphibians" },
  { name: "Snake", slug: "snake", category: "reptiles-amphibians" },
  { name: "Bearded Dragon", slug: "bearded-dragon", category: "reptiles-amphibians" },
  { name: "Chameleon", slug: "chameleon", category: "reptiles-amphibians" },
  { name: "Frog", slug: "frog", category: "reptiles-amphibians" },
  { name: "Axolotl", slug: "axolotl", category: "reptiles-amphibians" },

  // Aquatic (10)
  { name: "Goldfish", slug: "goldfish", category: "aquatic" },
  { name: "Betta Fish", slug: "betta-fish", category: "aquatic" },
  { name: "Koi Fish", slug: "koi-fish", category: "aquatic" },
  { name: "Angelfish", slug: "angelfish", category: "aquatic" },
  { name: "Clownfish", slug: "clownfish", category: "aquatic" },
  { name: "Guppy", slug: "guppy", category: "aquatic" },
  { name: "Discus Fish", slug: "discus-fish", category: "aquatic" },
  { name: "Shark", slug: "shark", category: "aquatic" },
  { name: "Dolphin", slug: "dolphin", category: "aquatic" },
  { name: "Whale", slug: "whale", category: "aquatic" },

  // Additional Wild/Exotic Animals to reach 100 (45 more)
  { name: "Fox", slug: "fox", category: "small-pets" },
  { name: "Wolf", slug: "wolf", category: "small-pets" },
  { name: "Lion", slug: "lion", category: "small-pets" },
  { name: "Tiger", slug: "tiger", category: "small-pets" },
  { name: "Leopard", slug: "leopard", category: "small-pets" },
  { name: "Cheetah", slug: "cheetah", category: "small-pets" },
  { name: "Panther", slug: "panther", category: "small-pets" },
  { name: "Bear", slug: "bear", category: "small-pets" },
  { name: "Polar Bear", slug: "polar-bear", category: "small-pets" },
  { name: "Panda", slug: "panda", category: "small-pets" },
  { name: "Koala", slug: "koala", category: "small-pets" },
  { name: "Kangaroo", slug: "kangaroo", category: "small-pets" },
  { name: "Elephant", slug: "elephant", category: "farm-animals" },
  { name: "Giraffe", slug: "giraffe", category: "farm-animals" },
  { name: "Zebra", slug: "zebra", category: "farm-animals" },
  { name: "Hippo", slug: "hippo", category: "farm-animals" },
  { name: "Rhino", slug: "rhino", category: "farm-animals" },
  { name: "Deer", slug: "deer", category: "farm-animals" },
  { name: "Moose", slug: "moose", category: "farm-animals" },
  { name: "Elk", slug: "elk", category: "farm-animals" },
  { name: "Owl", slug: "owl", category: "birds" },
  { name: "Eagle", slug: "eagle", category: "birds" },
  { name: "Hawk", slug: "hawk", category: "birds" },
  { name: "Falcon", slug: "falcon", category: "birds" },
  { name: "Peacock", slug: "peacock", category: "birds" },
  { name: "Flamingo", slug: "flamingo", category: "birds" },
  { name: "Swan", slug: "swan", category: "birds" },
  { name: "Duck", slug: "duck", category: "birds" },
  { name: "Goose", slug: "goose", category: "birds" },
  { name: "Penguin", slug: "penguin", category: "birds" },
  { name: "Toucan", slug: "toucan", category: "birds" },
  { name: "Hummingbird", slug: "hummingbird", category: "birds" },
  { name: "Crocodile", slug: "crocodile", category: "reptiles-amphibians" },
  { name: "Alligator", slug: "alligator", category: "reptiles-amphibians" },
  { name: "Sea Turtle", slug: "sea-turtle", category: "aquatic" },
  { name: "Octopus", slug: "octopus", category: "aquatic" },
  { name: "Jellyfish", slug: "jellyfish", category: "aquatic" },
  { name: "Seahorse", slug: "seahorse", category: "aquatic" },
  { name: "Otter", slug: "otter", category: "aquatic" },
  { name: "Seal", slug: "seal", category: "aquatic" },
  { name: "Walrus", slug: "walrus", category: "aquatic" },
  { name: "Monkey", slug: "monkey", category: "small-pets" },
  { name: "Gorilla", slug: "gorilla", category: "small-pets" },
  { name: "Chimpanzee", slug: "chimpanzee", category: "small-pets" },
  { name: "Orangutan", slug: "orangutan", category: "small-pets" },
];

// Popular animals for cross-linking section
export const popularAnimals = animals.filter(a => 
  ['dog', 'cat', 'horse', 'rabbit', 'fox'].includes(a.slug)
);

// Get related animals (deterministic based on slug hash)
export function getRelatedAnimals(currentSlug: string, count: number = 10): Animal[] {
  const currentIndex = animals.findIndex(a => a.slug === currentSlug);
  if (currentIndex === -1) return [];
  
  // Create a deterministic seed from the slug
  let seed = 0;
  for (let i = 0; i < currentSlug.length; i++) {
    seed += currentSlug.charCodeAt(i);
  }
  
  // Get animals excluding current one
  const otherAnimals = animals.filter(a => a.slug !== currentSlug);
  
  // Shuffle deterministically using seed
  const shuffled = [...otherAnimals].sort((a, b) => {
    const hashA = (seed * (animals.indexOf(a) + 1)) % 1000;
    const hashB = (seed * (animals.indexOf(b) + 1)) % 1000;
    return hashA - hashB;
  });
  
  return shuffled.slice(0, count);
}

// Get animal by slug
export function getAnimalBySlug(slug: string): Animal | undefined {
  return animals.find(a => a.slug === slug);
}

// Generate SEO metadata for an animal
export function generateAnimalSEO(animal: Animal) {
  return {
    title: `${animal.name} Watercolor Painting | Petportraits.us.com`,
    description: `${animal.name} watercolor painting from your photo. Create a stunning custom pet portrait in minutes. Gallery quality, instant preview.`,
    h1: `${animal.name} Watercolor Painting`,
    imageAlt: `Custom watercolor ${animal.name.toLowerCase()} painting from photo`,
    imagePath: `/images/animals/${animal.slug}-watercolor-painting.webp`,
    canonicalUrl: `https://petportraits.us.com/${animal.slug}/watercolor-painting`,
  };
}
