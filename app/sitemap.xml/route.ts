import { NextResponse } from 'next/server';
import { SCHEMES } from '@/data/schemes';
import { STATES, CATEGORIES } from '@/data/categories';
import { UPDATES } from '@/data/updates';
import { ARTICLES } from '@/data/articles';
import { isNoindexPath } from '@/lib/indexability';

export const dynamic = 'force-static';

const SITE_CONTENT_DATE = '2026-12-01';

function toIsoDate(dateStr?: string): string {
  if (!dateStr) return SITE_CONTENT_DATE;
  const parsed = Date.parse(`${dateStr} UTC`);
  return Number.isNaN(parsed) ? SITE_CONTENT_DATE : new Date(parsed).toISOString().split('T')[0];
}

function maxDate(dates: string[]): string {
  return dates.reduce((max, d) => (d > max ? d : max), '1970-01-01');
}

export async function GET() {
  const baseUrl = 'https://janlabh.in';

  // Static dates for pages that don't change on every request.
  // Update these manually whenever you make a significant edit to that section.
  const DATES = {
    // State hubs: last significantly updated 2026-11-17 (e-governance revamp)
    stateHub: '2026-12-22',
    // Category hubs: rewritten with long-form guides on 2026-12-07
    categoryHub: '2026-12-07',
    // Legal/trust pages: rarely edited
    legal: '2026-11-05',
  };

  const newestSchemeDate = SCHEMES.length
    ? maxDate(SCHEMES.map((s) => toIsoDate(s.lastVerified)))
    : SITE_CONTENT_DATE;
  const newestUpdateDate = UPDATES.length
    ? maxDate(UPDATES.map((u) => toIsoDate(u.updatedDate)))
    : SITE_CONTENT_DATE;
  const newestArticleDate = ARTICLES.length
    ? maxDate(ARTICLES.map((a) => toIsoDate(a.updatedDate)))
    : SITE_CONTENT_DATE;
  const newestHomeDate = maxDate([
    newestSchemeDate,
    newestUpdateDate,
    newestArticleDate,
    DATES.stateHub,
    DATES.categoryHub,
  ]);

  interface SitemapEntry {
    loc: string;
    lastmod: string;
    changefreq: 'daily' | 'weekly' | 'monthly';
    priority: string;
    images?: string[];
  }

  const toImageUrl = (src: string) => (src.startsWith('http') ? src : `${baseUrl}${src}`);

  const entries: SitemapEntry[] = [];

  // 1. Core Pillar Pages (EN & HI)
  const corePillars = [
    { path: '', priority: '1.0', freq: 'daily' as const, lastmod: newestHomeDate },
    { path: '/schemes', priority: '0.9', freq: 'daily' as const, lastmod: newestSchemeDate },
    { path: '/states', priority: '0.9', freq: 'weekly' as const, lastmod: DATES.stateHub },
    { path: '/finder', priority: '0.8', freq: 'weekly' as const, lastmod: SITE_CONTENT_DATE },
    { path: '/checker', priority: '0.8', freq: 'weekly' as const, lastmod: SITE_CONTENT_DATE },
    { path: '/articles', priority: '0.9', freq: 'daily' as const, lastmod: newestArticleDate },
    { path: '/updates', priority: '0.9', freq: 'daily' as const, lastmod: newestUpdateDate },
  ];

  corePillars.forEach((p) => {
    entries.push({
      loc: `${baseUrl}${p.path}`,
      lastmod: p.lastmod,
      changefreq: p.freq,
      priority: p.priority,
    });
    entries.push({
      loc: `${baseUrl}/hi${p.path}`,
      lastmod: p.lastmod,
      changefreq: p.freq,
      priority: p.priority,
    });
  });

  // 2. Legal & Trust Pages — static content, monthly changefreq
  const legalPages = [
    '/about',
    '/hi/about',
    '/privacy-policy',
    '/hi/privacy-policy',
    '/terms',
    '/hi/terms',
    '/contact',
    '/hi/contact',
    '/disclaimer',
    '/hi/disclaimer',
  ];
  legalPages.forEach((route) => {
    entries.push({
      loc: `${baseUrl}${route}`,
      lastmod: DATES.legal,
      changefreq: 'monthly',
      priority: '0.5',
    });
  });

  // 3. Dynamic Scheme Detail Pages (EN & HI)
  SCHEMES.forEach((scheme) => {
    const schemeDate = toIsoDate(scheme.lastVerified);

    // EN scheme
    const schemeImagesEn = (scheme.bannerImage_en || scheme.bannerImage) ? [toImageUrl((scheme.bannerImage_en || scheme.bannerImage) as string)] : [];
    const schemeImagesHi = (scheme.bannerImage_hi || scheme.bannerImage) ? [toImageUrl((scheme.bannerImage_hi || scheme.bannerImage) as string)] : [];

    entries.push({
      loc: `${baseUrl}/schemes/${scheme.slug}`,
      lastmod: schemeDate,
      changefreq: 'weekly',
      priority: '0.9',
      images: schemeImagesEn,
    });

    // HI scheme
    entries.push({
      loc: `${baseUrl}/hi/schemes/${scheme.slug}`,
      lastmod: schemeDate,
      changefreq: 'weekly',
      priority: '0.9',
      images: schemeImagesHi,
    });
  });

  // 4. Category Hub & Category Pages (EN & HI)
  entries.push({
    loc: `${baseUrl}/categories`,
    lastmod: DATES.categoryHub,
    changefreq: 'weekly',
    priority: '0.85',
  });
  entries.push({
    loc: `${baseUrl}/hi/categories`,
    lastmod: DATES.categoryHub,
    changefreq: 'weekly',
    priority: '0.85',
  });
  CATEGORIES.forEach((cat) => {
    entries.push({
      loc: `${baseUrl}/categories/${cat.id}`,
      lastmod: DATES.categoryHub,
      changefreq: 'weekly',
      priority: '0.85',
    });
    entries.push({
      loc: `${baseUrl}/hi/categories/${cat.id}`,
      lastmod: DATES.categoryHub,
      changefreq: 'weekly',
      priority: '0.85',
    });
  });

  // 5. Dynamic State Hub Pages (EN & HI)
  // lastmod = DATES.stateHub (last major content update: 2026-11-17 e-governance revamp)
  STATES.forEach((st) => {
    entries.push({
      loc: `${baseUrl}/states/${st.id}`,
      lastmod: DATES.stateHub,
      changefreq: 'weekly',
      priority: '0.85',
    });
    entries.push({
      loc: `${baseUrl}/hi/states/${st.id}`,
      lastmod: DATES.stateHub,
      changefreq: 'weekly',
      priority: '0.85',
    });
  });

  // 5. Dynamic Updates & Notice Articles (EN & HI)
  UPDATES.forEach((up) => {
    const updateDate = toIsoDate(up.updatedDate);

    // EN update
    entries.push({
      loc: `${baseUrl}/updates/${up.slug}`,
      lastmod: updateDate,
      changefreq: 'weekly',
      priority: '0.8',
    });

    // HI update
    entries.push({
      loc: `${baseUrl}/hi/updates/${up.slug}`,
      lastmod: updateDate,
      changefreq: 'weekly',
      priority: '0.8',
    });
  });

  // 7. Dynamic Citizen Guides & Problem Solving Articles (EN & HI)
  ARTICLES.forEach((art) => {
    const artDate = toIsoDate(art.updatedDate);
    const artImages = [
      ...(art.bannerImage ? [art.bannerImage] : []),
      ...art.sections.map((section) => section.image?.src).filter((src): src is string => Boolean(src)),
    ].map(toImageUrl);

    // EN article
    entries.push({
      loc: `${baseUrl}/articles/${art.slug}`,
      lastmod: artDate,
      changefreq: 'weekly',
      priority: '0.9',
      images: artImages,
    });

    // HI article
    entries.push({
      loc: `${baseUrl}/hi/articles/${art.slug}`,
      lastmod: artDate,
      changefreq: 'weekly',
      priority: '0.9',
      images: artImages,
    });
  });

  // Keep noindexed pages out of the sitemap (same list as meta robots)
  const indexableEntries = entries.filter((e) => !isNoindexPath(new URL(e.loc).pathname));

  // Build XML string matching standard Sitemap 0.9 protocol (no XHTML namespace)
  const xmlUrls = indexableEntries
    .map((e) => {
      const imageXml = (e.images || [])
        .map((img) => `    <image:image>\n      <image:loc>${img}</image:loc>\n    </image:image>`)
        .join('\n');

      return `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>${imageXml ? `\n${imageXml}` : ''}
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${xmlUrls}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
