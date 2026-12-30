import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SCHEMES } from '@/data/schemes';
import { toIstIsoDatetime } from '@/lib/utils';
import SchemeDetailView from '@/app/schemes/[slug]/SchemeDetailView';
import { getSchemeGuide } from '@/data/schemeGuides';
import { isNoindexPath, NOINDEX_ROBOTS } from '@/lib/indexability';

interface HindiSchemePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SCHEMES.map((scheme) => ({
    slug: scheme.slug,
  }));
}

export async function generateMetadata({ params }: HindiSchemePageProps): Promise<Metadata> {
  const { slug } = await params;
  const scheme = SCHEMES.find((s) => s.slug === slug);

  if (!scheme) {
    return {
      title: 'योजना नहीं मिली | JanLabh',
    };
  }

  const guide = getSchemeGuide(scheme.slug);
  const primaryTitle = guide ? guide.seoTitle_hi : scheme.seoTitle_hi;
  const pageTitle = primaryTitle
    ? primaryTitle
    : scheme.title_hi.includes('JanLabh')
      ? scheme.title_hi
      : `${scheme.title_hi} | JanLabh`;
  const ogTitle = primaryTitle
    ? primaryTitle
    : `${scheme.shortTitle_hi} – पात्रता, लाभ और ऑनलाइन आवेदन | JanLabh`;
  const pageDescription = guide
    ? guide.metaDescription_hi
    : scheme.metaDescription_hi || scheme.benefitSummary_hi;
  const bannerImgPath = scheme.bannerImage_hi || scheme.bannerImage;
  const bannerImgUrl = bannerImgPath || '/images/schemes/default-banner.svg';
  const fullImgUrl = bannerImgUrl.startsWith('http') ? bannerImgUrl : `https://janlabh.in${bannerImgUrl}`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: guide ? guide.keywords : scheme.keywords,
    ...(isNoindexPath(`/schemes/${scheme.slug}`) ? { robots: NOINDEX_ROBOTS } : {}),
    alternates: {
      canonical: `https://janlabh.in/hi/schemes/${scheme.slug}`,
      languages: {
        'en': `https://janlabh.in/schemes/${scheme.slug}`,
        'hi': `https://janlabh.in/hi/schemes/${scheme.slug}`,
        'x-default': `https://janlabh.in/schemes/${scheme.slug}`,
      },
    },
    openGraph: {
      title: ogTitle,
      description: pageDescription,
      url: `https://janlabh.in/hi/schemes/${scheme.slug}`,
      siteName: 'JanLabh India',
      locale: 'hi_IN',
      type: 'article',
                images: [
            {
              url: fullImgUrl,
              width: scheme.slug === 'cm-kamal-yojana-uttar-pradesh' || scheme.slug === 'rani-laxmi-bai-scooty-yojana-uttar-pradesh' || scheme.slug === 'joy-bangla-pension-status-check' ? 1600 : 1200,
              height: scheme.slug === 'cm-kamal-yojana-uttar-pradesh' || scheme.slug === 'rani-laxmi-bai-scooty-yojana-uttar-pradesh' ? 600 : scheme.slug === 'joy-bangla-pension-status-check' ? 900 : scheme.slug === 'jharkhand-jheel-yojana' ? 600 : 630,
          alt:
            scheme.slug === 'guruji-student-credit-card-jharkhand'
              ? 'झारखंड में बैंक से गुरुजी स्टूडेंट क्रेडिट कार्ड दस्तावेज़ प्राप्त करते छात्र'
              : `${scheme.shortTitle_hi} - जनलाभ आधिकारिक विवरण`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: pageDescription,
      images: [fullImgUrl],
    },
  };
}

export default async function HindiSchemePage({ params }: HindiSchemePageProps) {
  const { slug } = await params;
  const scheme = SCHEMES.find((s) => s.slug === slug);

  if (!scheme) {
    notFound();
  }

  const bannerImgPath = scheme.bannerImage_hi || scheme.bannerImage;
  const guide = getSchemeGuide(scheme.slug);
  const relatedCandidates = SCHEMES.filter(
    (s) => s.id !== scheme.id && (s.category === scheme.category || s.state === scheme.state)
  ).sort((a, b) => Number(b.state === scheme.state) - Number(a.state === scheme.state));
  const relatedTop = relatedCandidates.slice(0, 3);
  const rlbScheme = relatedCandidates.find((s) => s.slug === 'rani-laxmi-bai-scooty-yojana-uttar-pradesh');
  const relatedSchemes = rlbScheme && !relatedTop.some((s) => s.slug === rlbScheme.slug)
    ? [rlbScheme, ...relatedTop.slice(0, 2)]
    : relatedTop;
  const faqEntries = guide
    ? guide.faqs.map((f) => ({ q: f.q_hi, a: f.a_hi }))
    : scheme.faqs_hi;
  const applicationSteps = guide ? guide.steps_hi : scheme.howToApply_hi;

  // Schema.org structured data for SEO & Google Rich Snippets in Hindi
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'होम',
            'item': 'https://janlabh.in/hi',
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name':
              scheme.slug === 'guruji-student-credit-card-jharkhand'
                ? 'छात्र'
                : 'सभी योजनाएं',
            'item':
              scheme.slug === 'guruji-student-credit-card-jharkhand'
                ? 'https://janlabh.in/hi/categories/students'
                : 'https://janlabh.in/hi/schemes',
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name':
              scheme.slug === 'guruji-student-credit-card-jharkhand'
                ? 'गुरुजी स्टूडेंट क्रेडिट कार्ड'
                : scheme.title_hi,
            'item': `https://janlabh.in/hi/schemes/${scheme.slug}`,
          },
        ],
      },
      {
        '@type': 'GovernmentService',
        'name': scheme.title_hi,
        'alternateName': scheme.title_en,
        'description': scheme.benefitSummary_hi,
        'image': bannerImgPath ? `https://janlabh.in${bannerImgPath}` : undefined,
        'provider': {
          '@type': 'GovernmentOrganization',
          'name': scheme.officialSources[0]?.authority || 'भारत सरकार',
        },
        'serviceType': scheme.category,
        'areaServed':
          scheme.state === 'jharkhand' || scheme.state === 'bihar' || scheme.state === 'chhattisgarh' || scheme.state === 'uttar-pradesh' || scheme.state === 'goa'
            ? { '@type': 'AdministrativeArea', 'name': scheme.state === 'bihar' ? 'Bihar' : scheme.state === 'chhattisgarh' ? 'Chhattisgarh' : scheme.state === 'uttar-pradesh' ? 'उत्तर प्रदेश' : scheme.state === 'goa' ? 'गोवा' : 'झारखंड' }
            : { '@type': 'Country', 'name': 'India' },
        'url': scheme.officialSources[0]?.url,
      },
      {
        '@type': 'FAQPage',
        'mainEntity': faqEntries.map((faq) => ({
          '@type': 'Question',
          'name': faq.q,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.a,
          },
        })),
      },
      {
        '@type': 'Article',
        'headline': guide ? guide.h1_hi : scheme.title_hi,
        'description': guide ? guide.metaDescription_hi : scheme.benefitSummary_hi,
        'image': bannerImgPath ? `https://janlabh.in${bannerImgPath}` : 'https://janlabh.in/images/schemes/default-banner.svg',
        'datePublished':
          scheme.slug === 'guruji-student-credit-card-jharkhand'
            ? toIstIsoDatetime('2026-12-07')
            : scheme.slug === 'jharkhand-ration-card'
              ? toIstIsoDatetime('2026-12-11')
              : toIstIsoDatetime(scheme.slug === 'bihar-mukhyamantri-udyami-yojana' ? '2026-12-15' : scheme.slug === 'mahtari-vandan-yojana-chhattisgarh' ? '2026-12-18' : scheme.slug === 'cm-kamal-yojana-uttar-pradesh' || scheme.slug === 'rani-laxmi-bai-scooty-yojana-uttar-pradesh' ? '2026-12-22' : scheme.slug === 'goa-seva-gaurav-yojana' ? '2026-12-26' : scheme.slug === 'jharkhand-jheel-yojana' ? '2026-12-27' : '2026-01-01'),
        'dateModified': guide
          ? toIstIsoDatetime(
              scheme.slug === 'bihar-mukhyamantri-udyami-yojana'
                ? '2026-12-15'
                : scheme.slug === 'pm-swanidhi-street-vendor-loan'
                  ? '2026-12-17'
                  : '2026-12-07'
            )
          : toIstIsoDatetime(scheme.lastVerified, '2026-11-01'),
        'mainEntityOfPage': `https://janlabh.in/hi/schemes/${scheme.slug}`,
        'author': {
          '@type': 'Person',
          'name': 'संकेत सिन्हा (Sanket Sinha)',
          'jobTitle': 'Founder & Editor',
          'url': 'https://janlabh.in/hi/about',
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'जनलाभ (JanLabh)',
          'url': 'https://janlabh.in',
          'logo': {
            '@type': 'ImageObject',
            'url': 'https://janlabh.in/favicon.ico',
          },
        },
      },
      ...(scheme.slug === 'kisan-credit-card-kcc-scheme'
        ? []
        : [
            {
              '@type': 'HowTo',
              'name': `${scheme.shortTitle_hi} के लिए ऑनलाइन व ऑफलाइन आवेदन कैसे करें?`,
              'description': `${scheme.shortTitle_hi} हेतु संपूर्ण चरणबद्ध आवेदन प्रक्रिया और नियम।`,
              'step': applicationSteps.map((stepText, idx) => {
                if (
                  scheme.slug === 'bihar-student-credit-card-yojana' ||
                  scheme.slug === 'guruji-student-credit-card-jharkhand' ||
                  scheme.slug === 'jharkhand-ration-card'
                ) {
                  const m = stepText.match(/^(चरण\s+\d+\.\s+[^।]+।)\s+([\s\S]+)$/);
                  if (m) {
                    return {
                      '@type': 'HowToStep',
                      'position': idx + 1,
                      'name': m[1],
                      'text': m[2],
                    };
                  }
                }
                return {
                  '@type': 'HowToStep',
                  'position': idx + 1,
                  'name': `चरण ${idx + 1}: ${stepText.slice(0, 50)}...`,
                  'text': stepText,
                };
              }),
            },
          ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SchemeDetailView scheme={scheme} initialLang="hi" relatedSchemes={relatedSchemes} />
    </>
  );
}
