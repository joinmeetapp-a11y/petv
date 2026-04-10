// Sitemap and SEO Utilities Generator
// Run with: npx ts-node lib/generate-sitemaps.ts

import { DOG_BREEDS, ANIMALS, getAllSEORoutes } from './seo-data';

const SITE_URL = 'https://petportraits.us.com';

// Generate main sitemap.xml content
export function generateSitemapXML(): string {
  const routes = getAllSEORoutes();
  const staticPages = [
    { path: '/', priority: 1.0, changefreq: 'daily' },
    { path: '/gallery', priority: 0.8, changefreq: 'daily' },
    { path: '/blog', priority: 0.7, changefreq: 'weekly' },
    { path: '/about', priority: 0.5, changefreq: 'monthly' },
    { path: '/contact', priority: 0.5, changefreq: 'monthly' },
    { path: '/privacy', priority: 0.3, changefreq: 'yearly' },
    { path: '/terms', priority: 0.3, changefreq: 'yearly' },
    { path: '/refunds', priority: 0.3, changefreq: 'yearly' },
  ];

  const allPages = [...staticPages, ...routes];
  const today = new Date().toISOString().split('T')[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
`;

  for (const page of allPages) {
    xml += `  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>
`;
  }

  xml += `</urlset>`;
  return xml;
}

// Generate image sitemap content
export function generateImageSitemapXML(): string {
  const today = new Date().toISOString().split('T')[0];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
`;

  // Animal watercolor pages
  for (const animal of ANIMALS) {
    xml += `  <url>
    <loc>${SITE_URL}/${animal.animalSlug}/watercolor-painting</loc>
    <image:image>
      <image:loc>${SITE_URL}/seo/${animal.animalSlug}/watercolor-${animal.animalSlug}-painting-hero.webp</image:loc>
      <image:title>Custom Watercolor ${animal.displayName} Painting</image:title>
      <image:caption>Transform your ${animal.displayName.toLowerCase()} photo into a beautiful watercolor painting</image:caption>
    </image:image>
  </url>
`;
  }

  // Dog breed watercolor pages
  for (const breed of DOG_BREEDS) {
    xml += `  <url>
    <loc>${SITE_URL}/dogs/${breed.breedSlug}/watercolor-painting</loc>
    <image:image>
      <image:loc>${SITE_URL}/seo/dogs/${breed.breedSlug}/watercolor-${breed.breedSlug}-dog-painting.webp</image:loc>
      <image:title>Custom Watercolor ${breed.breed} Painting</image:title>
      <image:caption>Turn your ${breed.breed} into a beautiful watercolor painting from your photo</image:caption>
    </image:image>
  </url>
`;
  }

  xml += `</urlset>`;
  return xml;
}

// Generate sitemap index for large sites
export function generateSitemapIndexXML(): string {
  const today = new Date().toISOString().split('T')[0];

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-images.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>`;
}

// Generate robots.txt content
export function generateRobotsTxt(): string {
  return `# Robots.txt for petportraits.us.com
User-agent: *
Allow: /

# Sitemaps
Sitemap: ${SITE_URL}/sitemap.xml
Sitemap: ${SITE_URL}/sitemap-images.xml

# Disallow admin pages
Disallow: /admin/
Disallow: /admin/*

# Allow all SEO pages
Allow: /pet-painting
Allow: /dogs/
Allow: /cats/
Allow: /horses/
Allow: /birds/
Allow: /rabbits/
Allow: /blog/
Allow: /gallery

# Crawl-delay (optional, for polite bots)
Crawl-delay: 1
`;
}

// Generate list of URLs for Google Search Console bulk submission
export function generateURLList(): string {
  const routes = getAllSEORoutes();
  const staticPages = ['/', '/gallery', '/blog', '/about', '/contact', '/privacy', '/terms', '/refunds'];
  
  const allUrls = [
    ...staticPages.map(p => `${SITE_URL}${p}`),
    ...routes.map(r => `${SITE_URL}${r.path}`)
  ];
  
  return allUrls.join('\n');
}

// Generate HTML sitemap for users
export function generateHTMLSitemap(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sitemap | Pet Painting Store</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 1200px; margin: 0 auto; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    h1 { color: #f97316; }
    h2 { color: #94a3b8; margin-top: 2rem; }
    ul { list-style: none; padding: 0; }
    li { margin: 0.5rem 0; }
    a { color: #60a5fa; text-decoration: none; }
    a:hover { color: #f97316; }
    .section { margin-bottom: 2rem; }
  </style>
</head>
<body>
  <h1>Sitemap</h1>
  
  <div class="section">
    <h2>Main Pages</h2>
    <ul>
      <li><a href="/">Home - Create Your Pet Painting</a></li>
      <li><a href="/pet-painting">All Pet Paintings</a></li>
      <li><a href="/gallery">Gallery</a></li>
      <li><a href="/blog">Blog</a></li>
      <li><a href="/about">About</a></li>
      <li><a href="/contact">Contact</a></li>
    </ul>
  </div>
  
  <div class="section">
    <h2>Pet Categories</h2>
    <ul>
      ${ANIMALS.map(a => `
      <li><a href="/${a.animalSlug}">${a.pluralName}</a> | <a href="/${a.animalSlug}/watercolor-painting">${a.displayName} Watercolor Paintings</a></li>
      `).join('')}
    </ul>
  </div>
  
  <div class="section">
    <h2>Dog Breeds - Watercolor Paintings</h2>
    <ul>
      ${DOG_BREEDS.map(b => `
      <li><a href="/dogs/${b.breedSlug}/watercolor-painting">${b.breed} Watercolor Painting</a></li>
      `).join('')}
    </ul>
  </div>
  
  <div class="section">
    <h2>Legal</h2>
    <ul>
      <li><a href="/privacy">Privacy Policy</a></li>
      <li><a href="/terms">Terms of Service</a></li>
      <li><a href="/refunds">Refund Policy</a></li>
    </ul>
  </div>
</body>
</html>`;
}

// Export for use in build process
export const sitemaps = {
  sitemap: generateSitemapXML(),
  imageSitemap: generateImageSitemapXML(),
  sitemapIndex: generateSitemapIndexXML(),
  robots: generateRobotsTxt(),
  urlList: generateURLList(),
  htmlSitemap: generateHTMLSitemap()
};

// If running directly, output the files
if (typeof require !== 'undefined' && require.main === module) {
  console.log('=== SITEMAP.XML ===');
  console.log(generateSitemapXML());
  console.log('\n=== SITEMAP-IMAGES.XML ===');
  console.log(generateImageSitemapXML());
  console.log('\n=== ROBOTS.TXT ===');
  console.log(generateRobotsTxt());
  console.log('\n=== URL LIST FOR GOOGLE SEARCH CONSOLE ===');
  console.log(generateURLList());
}
