const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const OUTPUT_DIR = path.join(__dirname, '../public/images/slider');

const sliderImages = [
  { name: "Barkley", animal: "Labrador", file: "barkley-labrador.webp" },
  { name: "Mixi", animal: "Cat", file: "mixi-cat.webp" },
  { name: "Rio", animal: "Parrot", file: "rio-parrot.webp" },
  { name: "Bugsy", animal: "Rabbit", file: "bugsy-rabbit.webp" },
  { name: "Mighty", animal: "Horse", file: "mighty-horse.webp" }
];

const watercolorColors = [
  '#2c3e50', '#5d4e37', '#2f4f4f', '#4e3b31', '#34495e'
];

async function generateSliderImage(item, index) {
  const width = 800;
  const height = 1000;
  const color = watercolorColors[index % watercolorColors.length];
  
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="watercolor" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="15" />
          <feGaussianBlur stdDeviation="1"/>
        </filter>
        <radialGradient id="bg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#fff"/>
            <stop offset="100%" stop-color="#f0f0f0"/>
        </radialGradient>
      </defs>
      
      <rect width="100%" height="100%" fill="url(#bg)"/>
      
      <!-- Placeholder for Face (Abstract Watercolor Shape) -->
      <circle cx="50%" cy="55%" r="30%" fill="${color}" opacity="0.3" filter="url(#watercolor)"/>
      <circle cx="55%" cy="50%" r="25%" fill="${color}" opacity="0.2" filter="url(#watercolor)"/>
      
      <!-- Name Top Centered -->
      <text 
        x="50%" 
        y="120" 
        text-anchor="middle" 
        font-family="Brush Script MT, cursive" 
        font-size="90" 
        fill="#333"
      >
        ${item.name}
      </text>

      <!-- Animal Type / Description -->
      <text 
        x="50%" 
        y="55%" 
        text-anchor="middle" 
        font-family="Georgia, serif" 
        font-size="40" 
        fill="#666"
        opacity="0.6"
      >
        ${item.animal} Face
      </text>
      
      <!-- Brand Bottom Right -->
      <text 
        x="95%" 
        y="95%" 
        text-anchor="end" 
        font-family="Georgia, serif" 
        font-size="24" 
        fill="#888"
      >
        Petportraits.us.com
      </text>
      
    </svg>
  `;
  
  const outputPath = path.join(OUTPUT_DIR, item.file);
  
  await sharp(Buffer.from(svg))
      .webp({ quality: 90 })
      .toFile(outputPath);
      
  console.log(`Generated ${item.name} at ${outputPath}`);
}

async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  
  for (let i = 0; i < sliderImages.length; i++) {
    await generateSliderImage(sliderImages[i], i);
  }
}

main().catch(console.error);
