/**
 * Master SEO Generation Script
 * Runs all generation scripts in sequence:
 * 1. Generate watercolor base template
 * 2. Generate animal images (100)
 * 3. Generate XML sitemap
 * 4. Generate image sitemap
 * 5. Ping search engines
 */

const { execSync } = require('child_process');
const path = require('path');

const SCRIPTS_DIR = __dirname;

const scripts = [
  { name: 'Watercolor Base Template', file: 'generateWatercolorBase.cjs' },
  { name: 'Animal Images (100)', file: 'generateAnimalImages.cjs' },
  { name: 'XML Sitemap', file: 'generateSitemap.cjs' },
  { name: 'Image Sitemap', file: 'generateImageSitemap.cjs' },
  { name: 'Ping Search Engines', file: 'pingSearchEngines.cjs' },
  { name: 'Submit to IndexNow', file: 'submitToIndexNow.cjs' },
];

function runScript(name, file) {
  console.log(`\n${'═'.repeat(60)}`);
  console.log(`🚀 Running: ${name}`);
  console.log(`${'═'.repeat(60)}\n`);
  
  const scriptPath = path.join(SCRIPTS_DIR, file);
  
  try {
    execSync(`node "${scriptPath}"`, { stdio: 'inherit' });
    console.log(`\n✅ ${name} completed successfully`);
    return true;
  } catch (error) {
    console.error(`\n❌ ${name} failed: ${error.message}`);
    return false;
  }
}

async function main() {
  console.log('\n');
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║   🎨 PetPortraits.us.com - SEO Generation Pipeline          ║');
  console.log('║   Generating 100 Animal Watercolor Pages                   ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  
  const startTime = Date.now();
  let successCount = 0;
  let failCount = 0;
  
  for (const script of scripts) {
    const success = runScript(script.name, script.file);
    if (success) {
      successCount++;
    } else {
      failCount++;
    }
  }
  
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  
  console.log('\n');
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║   📊 Generation Summary                                    ║');
  console.log('╠════════════════════════════════════════════════════════════╣');
  console.log(`║   ✅ Successful: ${successCount}                                          ║`);
  console.log(`║   ❌ Failed: ${failCount}                                              ║`);
  console.log(`║   ⏱️  Time: ${elapsed}s                                           ║`);
  console.log('╚════════════════════════════════════════════════════════════╝');
  
  if (failCount === 0) {
    console.log('\n🎉 All SEO assets generated successfully!');
    console.log('\nNext steps:');
    console.log('  1. npm run build');
    console.log('  2. firebase deploy');
    console.log('  3. npm run seo:index (to ping search engines)');
  } else {
    console.log('\n⚠️  Some scripts failed. Please check the errors above.');
    process.exit(1);
  }
}

main().catch(console.error);
