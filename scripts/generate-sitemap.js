import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Calculate dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function escapeXml(unsafe) {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

function wrapUrlset(urlEntries) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urlEntries.join('')}
</urlset>
`;
}

async function generateSitemap() {
  console.log('Generating clean XML Sitemap for arventaventures.online (Only verified existing pages)...');

  const DOMAIN = 'https://arventaventures.online';
  const TODAY = new Date().toISOString().split('T')[0];
  const publicDir = path.resolve(__dirname, '../public');

  // Import real project data
  const { blogPosts } = await import('../src/data/blogs.ts');
  const { servicesData } = await import('../src/data/pageContent.ts');
  const { topLocationsMap } = await import('../src/data/topLocationsDetailedData.ts');

  function createUrlEntry(urlPath, priority = '0.80', changefreq = 'weekly') {
    const fullUrl = escapeXml(`${DOMAIN}${urlPath}`);
    return `
  <url>
    <loc>${fullUrl}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  }

  // 1. Real Indexable Core Company Pages (10 — excluding noindex legal pages)
  const mainPages = [
    { path: '/', priority: '1.0', changefreq: 'daily' },
    { path: '/about', priority: '0.85', changefreq: 'weekly' },
    { path: '/ceo', priority: '0.85', changefreq: 'weekly' },
    { path: '/services', priority: '0.90', changefreq: 'weekly' },
    { path: '/portfolio', priority: '0.85', changefreq: 'weekly' },
    { path: '/industries', priority: '0.80', changefreq: 'monthly' },
    { path: '/pricing', priority: '0.85', changefreq: 'weekly' },
    { path: '/blog', priority: '0.90', changefreq: 'daily' },
    { path: '/contact', priority: '0.90', changefreq: 'weekly' },
    { path: '/faq', priority: '0.75', changefreq: 'monthly' },
  ];
  const pageEntries = mainPages.map(p => createUrlEntry(p.path, p.priority, p.changefreq));

  // 2. Real Core Services (6)
  const coreServices = [
    '/services/web-development',
    '/services/app-development',
    '/services/meta-ads',
    '/services/seo-services',
    '/services/video-marketing',
    '/services/branding',
  ];
  const serviceEntries = coreServices.map(p => createUrlEntry(p, '0.90', 'weekly'));

  // 3. Real Detailed Location Hubs (Contai & Kanthi prioritized)
  const allLocationSlugs = Object.keys(topLocationsMap);

  const primaryLocationEntries = allLocationSlugs
    .filter(citySlug => citySlug === 'contai' || citySlug === 'kanthi')
    .map(citySlug => createUrlEntry(`/location/${citySlug}`, '0.95', 'daily'));

  const secondaryLocationEntries = allLocationSlugs
    .filter(citySlug => citySlug !== 'contai' && citySlug !== 'kanthi')
    .map(citySlug => createUrlEntry(`/location/${citySlug}`, '0.85', 'weekly'));

  // 4. Verified Working Contai Localized Service Pages (5)
  const contaiServices = [
    'web-development',
    'app-development',
    'seo-services',
    'meta-ads',
    'video-marketing',
  ].map(slug => `/services/${slug}/in/contai`);
  const contaiServiceEntries = contaiServices.map(p => createUrlEntry(p, '0.90', 'daily'));

  // 5. Real Blog Posts (40)
  const blogEntries = blogPosts.map(post => createUrlEntry(`/blog/${post.id}`, '0.85', 'weekly'));

  // Combine ONLY verified, currently linked & non-redirecting URLs
  const allRealUrls = [
    ...pageEntries,
    ...primaryLocationEntries,
    ...contaiServiceEntries,
    ...serviceEntries,
    ...secondaryLocationEntries,
    ...blogEntries,
  ];

  // Write single standard sitemap.xml
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), wrapUrlset(allRealUrls), 'utf-8');

  // Clean up legacy multi-sitemap dummy files that are no longer needed
  const legacyFiles = [
    'sitemap-all.xml',
    'sitemap-index.xml',
    'sitemap-locations.xml',
    'sitemap-service-locations.xml',
    'sitemap-pages.xml',
    'sitemap-services.xml',
    'sitemap-blogs.xml',
    'sitemap-info.xml'
  ];

  legacyFiles.forEach(file => {
    const filePath = path.join(publicDir, file);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log(`🧹 Removed legacy dummy file: ${file}`);
    }
  });

  console.log(`✅ Standard XML Sitemap generated successfully!`);
  console.log(`- Total Real Verified URLs: ${allRealUrls.length}`);
  console.log(`- File: ${DOMAIN}/sitemap.xml`);
  console.log(`- Clean Standard Styling: ${DOMAIN}/sitemap.xsl`);
}

generateSitemap().catch((err) => {
  console.error('❌ Error generating sitemap:', err);
  process.exit(1);
});
