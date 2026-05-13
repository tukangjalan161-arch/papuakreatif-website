#!/usr/bin/env node
// Generate static sitemap.xml for Papua Kreatif Website
// Run: node scripts/generate-sitemap.js

const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://papuakreatif.id';
const now = new Date().toISOString().split('T')[0];

const articles = [
  { slug: "tips-memilih-wedding-organizer-di-jayapura", publishedAt: now, featured: true },
  { slug: "apa-yang-dipilih-event-organizer-di-jayapura", publishedAt: now, featured: true },
  { slug: "visera-gym-fitness-center-terbaik-di-jayapura", publishedAt: now, featured: false },
  { slug: "injros-view-glamping-papua-terbaik", publishedAt: now, featured: true },
  { slug: "equipment-rental-sound-system-jayapura", publishedAt: now, featured: false },
  { slug: "cara-booking-vicca-sera-wedding-2026", publishedAt: now, featured: true },
  { slug: "papua-market-insights-2026", publishedAt: now, featured: false },
  { slug: "tips-event-planning-di-papua", publishedAt: now, featured: false },
];

const staticRoutes = [
  { loc: '/', priority: '1.0', changefreq: 'daily' },
  { loc: '/wedding', priority: '0.9', changefreq: 'weekly' },
  { loc: '/event', priority: '0.9', changefreq: 'weekly' },
  { loc: '/gym', priority: '0.8', changefreq: 'monthly' },
  { loc: '/glamping', priority: '0.8', changefreq: 'weekly' },
  { loc: '/equipment', priority: '0.7', changefreq: 'weekly' },
  { loc: '/portfolio', priority: '0.7', changefreq: 'monthly' },
  { loc: '/vendor-directory', priority: '0.6', changefreq: 'monthly' },
  { loc: '/blog', priority: '0.9', changefreq: 'daily' },
];

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

staticRoutes.forEach(r => {
  xml += '  <url>\n';
  xml += `    <loc>${BASE_URL}${r.loc}</loc>\n`;
  xml += `    <lastmod>${now}</lastmod>\n`;
  xml += `    <changefreq>${r.changefreq}</changefreq>\n`;
  xml += `    <priority>${r.priority}</priority>\n`;
  xml += '  </url>\n';
});

articles.forEach(a => {
  const d = a.publishedAt.split('T')[0];
  xml += '  <url>\n';
  xml += `    <loc>${BASE_URL}/blog/${a.slug}</loc>\n`;
  xml += `    <lastmod>${d}</lastmod>\n`;
  xml += '    <changefreq>monthly</changefreq>\n';
  xml += `    <priority>${a.featured ? '0.8' : '0.6'}</priority>\n`;
  xml += '  </url>\n';
});

xml += '</urlset>';

const outPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
fs.writeFileSync(outPath, xml);
console.log(`✅ Sitemap generated: ${xml.length} bytes → ${outPath}`);

// Also output for verification
console.log(xml);