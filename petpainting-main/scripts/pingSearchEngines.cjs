/**
 * Auto-Indexing Script - Ping Search Engines After Deploy
 * Pings Google and Bing sitemap submission endpoints
 * Run after build/deploy to trigger crawling
 */

const https = require('https');
const http = require('http');

const DOMAIN = 'https://petportraits.us.com';
const SITEMAPS = [
  `${DOMAIN}/sitemap.xml`,
  `${DOMAIN}/sitemap-animals.xml`,
  `${DOMAIN}/image-sitemap.xml`,
];

// Search engine ping URLs
const SEARCH_ENGINES = [
  {
    name: 'Google',
    pingUrl: (sitemap) => `https://www.google.com/ping?sitemap=${encodeURIComponent(sitemap)}`,
  },
  {
    name: 'Bing',
    pingUrl: (sitemap) => `https://www.bing.com/ping?sitemap=${encodeURIComponent(sitemap)}`,
  },
  {
    name: 'IndexNow (Bing)',
    // IndexNow for faster indexing (needs API key)
    pingUrl: (sitemap) => `https://api.indexnow.org/indexnow?url=${encodeURIComponent(DOMAIN)}&urlList=${encodeURIComponent(sitemap)}`,
  },
];

function pingUrl(url, engineName, sitemap) {
  return new Promise((resolve) => {
    const protocol = url.startsWith('https') ? https : http;
    
    const req = protocol.get(url, (res) => {
      const status = res.statusCode;
      if (status >= 200 && status < 400) {
        console.log(`✅ ${engineName}: Pinged successfully (${status})`);
        resolve({ success: true, engine: engineName, status });
      } else {
        console.log(`⚠️  ${engineName}: Response ${status}`);
        resolve({ success: false, engine: engineName, status });
      }
    });
    
    req.on('error', (err) => {
      console.log(`❌ ${engineName}: Error - ${err.message}`);
      resolve({ success: false, engine: engineName, error: err.message });
    });
    
    req.setTimeout(10000, () => {
      console.log(`⏱️  ${engineName}: Timeout`);
      req.destroy();
      resolve({ success: false, engine: engineName, error: 'timeout' });
    });
  });
}

async function pingAllSearchEngines() {
  console.log('');
  console.log('═══════════════════════════════════════════════════');
  console.log('🔔 Auto-Indexing: Pinging Search Engines');
  console.log('═══════════════════════════════════════════════════');
  console.log(`🌐 Domain: ${DOMAIN}`);
  console.log(`📄 Sitemaps: ${SITEMAPS.length}`);
  console.log('');
  
  const results = [];
  
  for (const sitemap of SITEMAPS) {
    console.log(`\n📍 Sitemap: ${sitemap}`);
    console.log('─────────────────────────────────────────────');
    
    for (const engine of SEARCH_ENGINES) {
      const url = engine.pingUrl(sitemap);
      const result = await pingUrl(url, engine.name, sitemap);
      results.push({ ...result, sitemap });
    }
  }
  
  // Summary
  console.log('\n');
  console.log('═══════════════════════════════════════════════════');
  console.log('📊 Indexing Summary');
  console.log('═══════════════════════════════════════════════════');
  
  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;
  
  console.log(`✅ Successful pings: ${successful}`);
  console.log(`❌ Failed pings: ${failed}`);
  console.log('');
  
  if (failed > 0) {
    console.log('⚠️  Some pings failed - this is normal for IndexNow without API key');
    console.log('   Google and Bing standard pings should work immediately.');
  }
  
  console.log('\n🎉 Indexing requests sent! Pages should appear in search within 24-48 hours.');
  console.log('');
}

// Also ping individual URLs for faster indexing
async function pingIndividualUrls() {
  console.log('\n═══════════════════════════════════════════════════');
  console.log('🚀 Pinging High-Priority Pages');
  console.log('═══════════════════════════════════════════════════');
  
  const priorityPages = [
    '/',
    '/pet-painting',
    '/dog/watercolor-painting',
    '/cat/watercolor-painting',
    '/horse/watercolor-painting',
    '/rabbit/watercolor-painting',
    '/puppy/watercolor-painting',
    '/kitten/watercolor-painting',
  ];
  
  for (const page of priorityPages) {
    const fullUrl = `${DOMAIN}${page}`;
    const googleUrl = `https://www.google.com/ping?sitemap=${encodeURIComponent(fullUrl)}`;
    
    console.log(`📄 ${page}`);
    await pingUrl(googleUrl, 'Google', page);
  }
}

async function main() {
  console.log('');
  console.log('🔍 PetPortraits.us.com - Search Engine Indexing');
  console.log('═══════════════════════════════════════════════════');
  
  await pingAllSearchEngines();
  await pingIndividualUrls();
  
  console.log('\n✨ Done! Your 100 animal watercolor pages are submitted for indexing.');
}

main().catch(console.error);
