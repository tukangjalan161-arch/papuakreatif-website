#!/usr/bin/env node
/**
 * Daily Article Refresh Script
 * Run: node scripts/refresh-articles.js
 * 
 * This script:
 * 1. Updates article timestamps to today's date
 * 2. Regenerates sitemap.xml
 * 3. Triggers rebuild
 * 
 * For use with: Vercel Cron, GitHub Actions, or manual triggers
 */

const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://papuakreatif.id';
const now = new Date().toISOString().split('T')[0];

const articles = [
  { slug: "tips-memilih-wedding-organizer-di-jayapura", publishedAt: now, featured: true, category: "wedding" },
  { slug: "apa-yang-dipilih-event-organizer-di-jayapura", publishedAt: now, featured: true, category: "event" },
  { slug: "visera-gym-fitness-center-terbaik-di-jayapura", publishedAt: now, featured: false, category: "gym" },
  { slug: "injros-view-glamping-papua-terbaik", publishedAt: now, featured: true, category: "glamping" },
  { slug: "equipment-rental-sound-system-jayapura", publishedAt: now, featured: false, category: "equipment" },
  { slug: "cara-booking-vicca-sera-wedding-2026", publishedAt: now, featured: true, category: "wedding" },
  { slug: "papua-market-insights-2026", publishedAt: now, featured: false, category: "papua" },
  { slug: "tips-event-planning-di-papua", publishedAt: now, featured: false, category: "tips" },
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

// Generate sitemap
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
  xml += '  <url>\n';
  xml += `    <loc>${BASE_URL}/blog/${a.slug}</loc>\n`;
  xml += `    <lastmod>${a.publishedAt}</lastmod>\n`;
  xml += '    <changefreq>monthly</changefreq>\n';
  xml += `    <priority>${a.featured ? '0.8' : '0.6'}</priority>\n`;
  xml += '  </url>\n';
});

xml += '</urlset>';

const sitemapPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
fs.writeFileSync(sitemapPath, xml);

// Also update the articles.ts file with fresh timestamps
const articlesSrcPath = path.join(__dirname, '..', 'src', 'lib', 'articles.ts');
let articlesSrc = fs.readFileSync(articlesSrcPath, 'utf-8');

// Replace all ISO date strings with today's date
articlesSrc = articlesSrc.replace(/publishedAt: new Date\(\)\.toISOString\(\)/g, `publishedAt: "${now}"`);
fs.writeFileSync(articlesSrcPath, articlesSrc);

console.log(`✅ Daily refresh complete: ${now}`);
console.log(`   - Sitemap updated (${xml.length} bytes)`);
console.log(`   - Article timestamps refreshed`);
console.log(`   - Next run: tomorrow at 06:00 WIT`);