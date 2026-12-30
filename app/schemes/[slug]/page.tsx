import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SCHEMES } from '@/data/schemes';
import { toIstIsoDatetime } from '@/lib/utils';
import SchemeDetailView from './SchemeDetailView';
import { getSchemeGuide } from '@/data/schemeGuides';
import { isNoindexPath, NOINDEX_ROBOTS } from '@/lib/indexability';

interface SchemePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SCHEMES.map((scheme) => ({
    slug: scheme.slug,
  }));
}

export async function generateMetadata({ params }: SchemePageProps): Promise<Metadata> {
  const { slug } = await params;
  const scheme = SCHEMES.find((s) => s.slug === slug);

  if (!scheme) {
    return {
      title: 'Scheme Not Found | JanLabh',
    };
  }

  const guide = getSchemeGuide(scheme.slug);
  const primaryTitle = guide ? guide.seoTitle_en : scheme.seoTitle_en;
  const pageTitle = primaryTitle
    ? primaryTitle
    : scheme.title_en.includes('JanLabh')
      ? scheme.title_en
      : `${scheme.title_en} | JanLabh`;
  const ogTitle = primaryTitle
    ? primaryTitle
    : `${scheme.shortTitle_en} – Eligibility, Benefits & Apply | JanLabh`;
  const pageDescription = guide
    ? guide.metaDescription_en
    : scheme.metaDescription_en || scheme.benefitSummary_en;
  const bannerImgPath = scheme.bannerImage_en || scheme.bannerImage;
  const bannerImgUrl = bannerImgPath || '/images/schemes/default-banner.svg';
  const fullImgUrl = bannerImgUrl.startsWith('http') ? bannerImgUrl : `https://janlabh.in${bannerImgUrl}`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: guide ? guide.keywords : scheme.keywords,
    ...(isNoindexPath(`/schemes/${scheme.slug}`) ? { robots: NOINDEX_ROBOTS } : {}),
    alternates: {
      canonical: `https://janlabh.in/schemes/${scheme.slug}`,
      languages: {
        'en': `https://janlabh.in/schemes/${scheme.slug}`,
        'hi': `https://janlabh.in/hi/schemes/${scheme.slug}`,
        'x-default': `https://janlabh.in/schemes/${scheme.slug}`,
      },
    },
    openGraph: {
      title: ogTitle,
      description: pageDescription,
      url: `https://janlabh.in/schemes/${scheme.slug}`,
      siteName: 'JanLabh India',
      locale: 'en_IN',
      type: 'article',
                images: [
            {
              url: fullImgUrl,
              width: scheme.slug === 'cm-kamal-yojana-uttar-pradesh' || scheme.slug === 'rani-laxmi-bai-scooty-yojana-uttar-pradesh' || scheme.slug === 'joy-bangla-pension-status-check' ? 1600 : 1200,
              height: scheme.slug === 'cm-kamal-yojana-uttar-pradesh' || scheme.slug === 'rani-laxmi-bai-scooty-yojana-uttar-pradesh' ? 600 : scheme.slug === 'joy-bangla-pension-status-check' ? 900 : scheme.slug === 'jharkhand-jheel-yojana' ? 600 : 630,
          alt:
            scheme.slug === 'guruji-student-credit-card-jharkhand'
              ? 'Students receiving Guruji Student Credit Card documents at a Jharkhand bank'
              : `${scheme.shortTitle_en} - JanLabh Official Guidance Banner`,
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

export default async function SchemePage({ params }: SchemePageProps) {
  const { slug } = await params;
  const scheme = SCHEMES.find((s) => s.slug === slug);

  if (!scheme) {
    notFound();
  }

  const bannerImgPath = scheme.bannerImage_en || scheme.bannerImage;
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
    ? guide.faqs.map((f) => ({ q: f.q_en, a: f.a_en }))
    : scheme.faqs_en;
  const applicationSteps = guide ? guide.steps_en : scheme.howToApply_en;

  // Schema.org structured data for SEO & Google Rich Snippets
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://janlabh.in',
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name':
              scheme.slug === 'guruji-student-credit-card-jharkhand'
                ? 'Students'
                : scheme.category.toUpperCase(),
            'item':
              scheme.slug === 'guruji-student-credit-card-jharkhand'
                ? 'https://janlabh.in/categories/students'
                : `https://janlabh.in/?category=${scheme.category}`,
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name':
              scheme.slug === 'guruji-student-credit-card-jharkhand'
                ? 'Guruji Student Credit Card (GSCC)'
                : scheme.title_en,
            'item': `https://janlabh.in/schemes/${scheme.slug}`,
          },
        ],
      },
      {
        '@type': 'GovernmentService',
        'name': scheme.title_en,
        'alternateName': scheme.title_hi,
        'description': scheme.benefitSummary_en,
        'image': bannerImgPath ? `https://janlabh.in${bannerImgPath}` : undefined,
        'provider': {
          '@type': 'GovernmentOrganization',
          'name': scheme.officialSources[0]?.authority || 'Government of India',
        },
        'serviceType': scheme.category,
        'areaServed':
          scheme.state === 'jharkhand' || scheme.state === 'bihar' || scheme.state === 'chhattisgarh' || scheme.state === 'uttar-pradesh' || scheme.state === 'goa'
            ? { '@type': 'AdministrativeArea', 'name': scheme.state === 'bihar' ? 'Bihar' : scheme.state === 'chhattisgarh' ? 'Chhattisgarh' : scheme.state === 'uttar-pradesh' ? 'Uttar Pradesh' : scheme.state === 'goa' ? 'Goa' : 'Jharkhand' }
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
        'headline': guide ? guide.h1_en : scheme.title_en,
        'description': guide ? guide.metaDescription_en : scheme.benefitSummary_en,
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
        'mainEntityOfPage': `https://janlabh.in/schemes/${scheme.slug}`,
        'author': {
          '@type': 'Person',
          'name': 'Sanket Sinha',
          'jobTitle': 'Founder & Editor',
          'url': 'https://janlabh.in/about',
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'JanLabh',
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
              'name': `How to Apply for ${scheme.shortTitle_en}`,
              'description': `Official step-by-step application procedure for ${scheme.shortTitle_en}.`,
              'step': applicationSteps.map((stepText, idx) => {
                if (
                  scheme.slug === 'bihar-student-credit-card-yojana' ||
                  scheme.slug === 'guruji-student-credit-card-jharkhand' ||
                  scheme.slug === 'jharkhand-ration-card'
                ) {
                  const m = stepText.match(/^(Step\s+\d+\.\s+[^.]+\.)\s+([\s\S]+)$/);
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
                  'name': `Step ${idx + 1}: ${stepText.slice(0, 50)}...`,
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
      <SchemeDetailView scheme={scheme} initialLang="en" relatedSchemes={relatedSchemes} />
    </>
  );
}
