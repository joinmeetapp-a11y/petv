/**
 * Generate Watercolor Base Template
 * Creates a 2000x2000 neutral watercolor background image
 */

const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const OUTPUT_PATH = path.join(__dirname, '../public/templates/watercolor-base.webp');

// Create a watercolor-style background using SVG
const createWatercolorBase = async () => {
  const width = 2000;
  const height = 2000;

  // Create an SVG with watercolor-like gradients and textures
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <!-- Watercolor wash gradients -->
        <radialGradient id="wash1" cx="30%" cy="20%" r="60%">
          <stop offset="0%" stop-color="#f5f0e8" stop-opacity="1"/>
          <stop offset="50%" stop-color="#ebe5da" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#e8e2d6" stop-opacity="0.6"/>
        </radialGradient>
        
        <radialGradient id="wash2" cx="70%" cy="80%" r="50%">
          <stop offset="0%" stop-color="#e6dfd3" stop-opacity="0.7"/>
          <stop offset="100%" stop-color="#f0ebe3" stop-opacity="0.3"/>
        </radialGradient>
        
        <radialGradient id="wash3" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stop-color="#faf7f2" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#ece6db" stop-opacity="0.4"/>
        </radialGradient>
        
        <!-- Subtle texture filter -->
        <filter id="paper" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise"/>
          <feDiffuseLighting in="noise" lighting-color="#fff" surfaceScale="1.5" result="light">
            <feDistantLight azimuth="45" elevation="60"/>
          </feDiffuseLighting>
          <feBlend in="SourceGraphic" in2="light" mode="multiply"/>
        </filter>
        
        <!-- Watercolor edge effect -->
        <filter id="watercolor" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="turbulence" baseFrequency="0.01" numOctaves="3" result="turbulence"/>
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="8" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </defs>
      
      <!-- Base cream/off-white background -->
      <rect width="100%" height="100%" fill="#faf8f4"/>
      
      <!-- Watercolor wash layers -->
      <ellipse cx="600" cy="400" rx="800" ry="600" fill="url(#wash1)" filter="url(#watercolor)"/>
      <ellipse cx="1400" cy="1600" rx="700" ry="500" fill="url(#wash2)" filter="url(#watercolor)"/>
      <ellipse cx="1000" cy="1000" rx="900" ry="800" fill="url(#wash3)" filter="url(#watercolor)"/>
      
      <!-- Subtle color spots for watercolor effect -->
      <circle cx="300" cy="300" r="200" fill="#d4cfc4" opacity="0.15" filter="url(#watercolor)"/>
      <circle cx="1700" cy="400" r="250" fill="#e0d9cc" opacity="0.12" filter="url(#watercolor)"/>
      <circle cx="1500" cy="1700" r="180" fill="#d8d2c6" opacity="0.1" filter="url(#watercolor)"/>
      <circle cx="400" cy="1600" r="220" fill="#e5dfd4" opacity="0.13" filter="url(#watercolor)"/>
      
      <!-- Paper texture overlay -->
      <rect width="100%" height="100%" fill="#f8f5f0" opacity="0.3" filter="url(#paper)"/>
      
      <!-- Subtle vignette -->
      <rect width="100%" height="100%" fill="url(#wash3)" opacity="0.2"/>
    </svg>
  `;

  try {
    await sharp(Buffer.from(svg))
      .webp({ quality: 90 })
      .toFile(OUTPUT_PATH);
    
    console.log(`✅ Watercolor base template created: ${OUTPUT_PATH}`);
  } catch (error) {
    console.error('Error creating watercolor base:', error);
    process.exit(1);
  }
};

createWatercolorBase();
