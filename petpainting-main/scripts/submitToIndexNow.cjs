const https = require('https');
const fs = require('fs');
const path = require('path');

const API_KEY = '781580bbd68a4891b8f3c426b05e1b90';
const HOST = 'petportraits.us.com';
const KEY_LOCATION = `https://${HOST}/${API_KEY}.txt`;
const SITEMAP_FILES = ['sitemap.xml', 'sitemap-animals.xml'];

async function submitToIndexNow() {
  try {
    const urls = new Set();
    
    // 1. Read sitemaps and extract URLs
    for (const file of SITEMAP_FILES) {
      const filePath = path.join(__dirname, '..', 'public', file);
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf8');
        const matches = content.match(/<loc>(.*?)<\/loc>/g);
        if (matches) {
          matches.forEach(match => {
            const url = match.replace(/<\/?loc>/g, '');
            urls.add(url);
          });
        }
        console.log(`Found ${matches ? matches.length : 0} URLs in ${file}`);
      } else {
        console.warn(`Warning: Sitemap file not found: ${file}`);
      }
    }

    const urlList = Array.from(urls);
    console.log(`Total unique URLs to submit: ${urlList.length}`);

    if (urlList.length === 0) {
      console.log('No URLs found. Exiting.');
      return;
    }

    // 2. Prepare payload
    const payload = JSON.stringify({
      host: HOST,
      key: API_KEY,
      keyLocation: KEY_LOCATION,
      urlList: urlList
    });

    // 3. Send Request
    const options = {
      hostname: 'api.indexnow.org',
      port: 443,
      path: '/IndexNow',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload)
      }
    };

    const req = https.request(options, (res) => {
      let responseBody = '';

      res.on('data', (chunk) => {
        responseBody += chunk;
      });

      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          console.log(`✅ IndexNow submission successful! Status: ${res.statusCode}`);
          console.log('Response:', responseBody || 'OK');
        } else {
          console.error(`❌ IndexNow submission failed. Status: ${res.statusCode}`);
          console.error('Response:', responseBody);
          console.error('Payload was:', payload.substring(0, 500) + '...'); 
        }
      });
    });

    req.on('error', (e) => {
      console.error(`❌ Request error: ${e.message}`);
    });

    req.write(payload);
    req.end();

  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

submitToIndexNow();
