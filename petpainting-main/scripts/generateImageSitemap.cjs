/**
 * Generate Image Sitemap for Google Images SEO
 * Outputs: /public/image-sitemap.xml
 * Domain: petportraits.us.com
 */

const fs = require('fs');
const path = require('path');

// Animal data (mirrored from data/animals.ts for Node.js compatibility)
const animals = [
  { name: "Dog", slug: "dog" },
  { name: "Cat", slug: "cat" },
  { name: "Puppy", slug: "puppy" },
  { name: "Kitten", slug: "kitten" },
  { name: "Rabbit", slug: "rabbit" },
  { name: "Bunny", slug: "bunny" },
  { name: "Hamster", slug: "hamster" },
  { name: "Guinea Pig", slug: "guinea-pig" },
  { name: "Ferret", slug: "ferret" },
  { name: "Hedgehog", slug: "hedgehog" },
  { name: "Chinchilla", slug: "chinchilla" },
  { name: "Rat", slug: "rat" },
  { name: "Mouse", slug: "mouse" },
  { name: "Gerbil", slug: "gerbil" },
  { name: "Sugar Glider", slug: "sugar-glider" },
  { name: "Parrot", slug: "parrot" },
  { name: "Macaw", slug: "macaw" },
  { name: "Cockatiel", slug: "cockatiel" },
  { name: "Lovebird", slug: "lovebird" },
  { name: "Canary", slug: "canary" },
  { name: "Finch", slug: "finch" },
  { name: "Budgie", slug: "budgie" },
  { name: "African Grey Parrot", slug: "african-grey-parrot" },
  { name: "Pigeon", slug: "pigeon" },
  { name: "Dove", slug: "dove" },
  { name: "Horse", slug: "horse" },
  { name: "Pony", slug: "pony" },
  { name: "Cow", slug: "cow" },
  { name: "Calf", slug: "calf" },
  { name: "Goat", slug: "goat" },
  { name: "Sheep", slug: "sheep" },
  { name: "Pig", slug: "pig" },
  { name: "Donkey", slug: "donkey" },
  { name: "Alpaca", slug: "alpaca" },
  { name: "Llama", slug: "llama" },
  { name: "Turtle", slug: "turtle" },
  { name: "Tortoise", slug: "tortoise" },
  { name: "Lizard", slug: "lizard" },
  { name: "Gecko", slug: "gecko" },
  { name: "Iguana", slug: "iguana" },
  { name: "Snake", slug: "snake" },
  { name: "Bearded Dragon", slug: "bearded-dragon" },
  { name: "Chameleon", slug: "chameleon" },
  { name: "Frog", slug: "frog" },
  { name: "Axolotl", slug: "axolotl" },
  { name: "Goldfish", slug: "goldfish" },
  { name: "Betta Fish", slug: "betta-fish" },
  { name: "Koi Fish", slug: "koi-fish" },
  { name: "Angelfish", slug: "angelfish" },
  { name: "Clownfish", slug: "clownfish" },
  { name: "Guppy", slug: "guppy" },
  { name: "Discus Fish", slug: "discus-fish" },
  { name: "Shark", slug: "shark" },
  { name: "Dolphin", slug: "dolphin" },
  { name: "Whale", slug: "whale" },
  { name: "Fox", slug: "fox" },
  { name: "Wolf", slug: "wolf" },
  { name: "Lion", slug: "lion" },
  { name: "Tiger", slug: "tiger" },
  { name: "Leopard", slug: "leopard" },
  { name: "Cheetah", slug: "cheetah" },
  { name: "Panther", slug: "panther" },
  { name: "Bear", slug: "bear" },
  { name: "Polar Bear", slug: "polar-bear" },
  { name: "Panda", slug: "panda" },
  { name: "Koala", slug: "koala" },
  { name: "Kangaroo", slug: "kangaroo" },
  { name: "Elephant", slug: "elephant" },
  { name: "Giraffe", slug: "giraffe" },
  { name: "Zebra", slug: "zebra" },
  { name: "Hippo", slug: "hippo" },
  { name: "Rhino", slug: "rhino" },
  { name: "Deer", slug: "deer" },
  { name: "Moose", slug: "moose" },
  { name: "Elk", slug: "elk" },
  { name: "Owl", slug: "owl" },
  { name: "Eagle", slug: "eagle" },
  { name: "Hawk", slug: "hawk" },
  { name: "Falcon", slug: "falcon" },
  { name: "Peacock", slug: "peacock" },
  { name: "Flamingo", slug: "flamingo" },
  { name: "Swan", slug: "swan" },
  { name: "Duck", slug: "duck" },
  { name: "Goose", slug: "goose" },
  { name: "Penguin", slug: "penguin" },
  { name: "Toucan", slug: "toucan" },
  { name: "Hummingbird", slug: "hummingbird" },
  { name: "Crocodile", slug: "crocodile" },
  { name: "Alligator", slug: "alligator" },
  { name: "Sea Turtle", slug: "sea-turtle" },
  { name: "Octopus", slug: "octopus" },
  { name: "Jellyfish", slug: "jellyfish" },
  { name: "Seahorse", slug: "seahorse" },
  { name: "Otter", slug: "otter" },
  { name: "Seal", slug: "seal" },
  { name: "Walrus", slug: "walrus" },
  { name: "Monkey", slug: "monkey" },
  { name: "Gorilla", slug: "gorilla" },
  { name: "Chimpanzee", slug: "chimpanzee" },
  { name: "Orangutan", slug: "orangutan" },
];

const DOMAIN = 'https://petportraits.us.com';
const OUTPUT_PATH = path.join(__dirname, '../public/image-sitemap.xml');

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateImageSitemap() {
  console.log('🖼️  Generating Image Sitemap for Google Images...');
  
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

`;

  // Generate entries for each animal watercolor page with image
  animals.forEach((animal) => {
    const pageUrl = `${DOMAIN}/${animal.slug}/watercolor-painting`;
    const imageUrl = `${DOMAIN}/images/animals/${animal.slug}-watercolor-painting.webp`;
    const imageTitle = `${animal.name} Watercolor Painting`;
    const imageCaption = `Custom ${animal.name.toLowerCase()} watercolor pet portrait`;
    
    xml += `  <url>
    <loc>${pageUrl}</loc>
    <image:image>
      <image:loc>${imageUrl}</image:loc>
      <image:title>${escapeXml(imageTitle)}</image:title>
      <image:caption>${escapeXml(imageCaption)}</image:caption>
    </image:image>
  </url>

`;
  });

  xml += `</urlset>`;

  fs.writeFileSync(OUTPUT_PATH, xml);
  console.log(`✅ Image Sitemap generated: ${OUTPUT_PATH}`);
  console.log(`📊 Total images indexed: ${animals.length}`);
}

generateImageSitemap();
