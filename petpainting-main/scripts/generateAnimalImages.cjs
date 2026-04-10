/**
 * Generate Animal Watercolor Painting Images
 * Creates SEO-optimized images for all 100 animals
 * Uses Sharp for image processing with text overlay
 */

const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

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

const TEMPLATE_PATH = path.join(__dirname, '../public/templates/watercolor-base.webp');
const OUTPUT_DIR = path.join(__dirname, '../public/images/animals');

// Watercolor-style colors for variation
const watercolorColors = [
  '#2c3e50', '#34495e', '#5d4e37', '#4a4a4a', '#3d5a5a',
  '#4e3b31', '#2f4f4f', '#36454f', '#3c3c3c', '#483d3f'
];

// Create text overlay SVG with watercolor styling
function createTextOverlay(animalName, index) {
  const width = 2000;
  const height = 2000;
  
  // Use index for slight variation in positioning and color
  const yOffset = 950 + (index % 5) * 10; // Slight vertical variation
  const colorIndex = index % watercolorColors.length;
  const textColor = watercolorColors[colorIndex];
  
  // Calculate font size based on text length
  const baseFontSize = 120;
  const textLength = animalName.length;
  const fontSize = textLength > 15 ? 80 : textLength > 10 ? 100 : baseFontSize;
  
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <!-- Watercolor text effect -->
        <filter id="watercolorText" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="2" result="turbulence"/>
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="3" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation="0.5"/>
        </filter>
        
        <!-- Drop shadow -->
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="2" stdDeviation="3" flood-color="#000" flood-opacity="0.15"/>
        </filter>
      </defs>
      
      <!-- Main title text -->
      <text 
        x="50%" 
        y="${yOffset}" 
        text-anchor="middle" 
        font-family="Georgia, 'Times New Roman', serif" 
        font-size="${fontSize}" 
        font-weight="bold"
        fill="${textColor}"
        filter="url(#shadow)"
      >
        ${animalName}
      </text>
      
      <!-- Subtitle -->
      <text 
        x="50%" 
        y="${yOffset + 80}" 
        text-anchor="middle" 
        font-family="Georgia, 'Times New Roman', serif" 
        font-size="48" 
        font-style="italic"
        fill="${textColor}"
        opacity="0.7"
      >
        Watercolor Painting
      </text>
      
      <!-- Bottom branding -->
      <text 
        x="50%" 
        y="1850" 
        text-anchor="middle" 
        font-family="Georgia, 'Times New Roman', serif" 
        font-size="32" 
        fill="${textColor}"
        opacity="0.5"
      >
        petportraits.us.com
      </text>
    </svg>
  `;
  
  return Buffer.from(svg);
}

// Check if template exists, create simple one if not
async function ensureTemplate() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    console.log('⚠️  Template not found, creating simple background...');
    
    // Create a simple cream background
    const simpleSvg = `
      <svg width="2000" height="2000" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="bg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#fdfbf7"/>
            <stop offset="100%" stop-color="#f5f0e8"/>
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg)"/>
      </svg>
    `;
    
    await sharp(Buffer.from(simpleSvg))
      .webp({ quality: 90 })
      .toFile(TEMPLATE_PATH);
    
    console.log('✅ Created simple watercolor background template');
  }
}

// Generate image for a single animal
async function generateAnimalImage(animal, index) {
  const outputPath = path.join(OUTPUT_DIR, `${animal.slug}-watercolor-painting.webp`);
  
  try {
    // Load base template
    const baseImage = sharp(TEMPLATE_PATH);
    
    // Create text overlay
    const textOverlay = createTextOverlay(animal.name, index);
    
    // Composite text over base
    await baseImage
      .composite([
        {
          input: textOverlay,
          top: 0,
          left: 0,
        }
      ])
      .webp({ quality: 85 })
      .toFile(outputPath);
    
    return { success: true, animal: animal.name, path: outputPath };
  } catch (error) {
    return { success: false, animal: animal.name, error: error.message };
  }
}

// Main execution
async function main() {
  console.log('🎨 Starting Animal Watercolor Image Generation');
  console.log(`📁 Output directory: ${OUTPUT_DIR}`);
  console.log(`🐾 Total animals: ${animals.length}`);
  console.log('');
  
  // Ensure output directory exists
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  
  // Ensure template exists
  await ensureTemplate();
  
  let successCount = 0;
  let failCount = 0;
  
  // Process animals in batches of 10 for better performance
  const batchSize = 10;
  for (let i = 0; i < animals.length; i += batchSize) {
    const batch = animals.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map((animal, idx) => generateAnimalImage(animal, i + idx))
    );
    
    results.forEach(result => {
      if (result.success) {
        successCount++;
        console.log(`✅ [${successCount}/${animals.length}] ${result.animal}`);
      } else {
        failCount++;
        console.error(`❌ ${result.animal}: ${result.error}`);
      }
    });
  }
  
  console.log('');
  console.log('═══════════════════════════════════════');
  console.log(`✅ Successfully generated: ${successCount} images`);
  if (failCount > 0) {
    console.log(`❌ Failed: ${failCount} images`);
  }
  console.log('═══════════════════════════════════════');
}

main().catch(console.error);
