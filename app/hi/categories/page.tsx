import React from 'react';
import type { Metadata } from 'next';
import { CATEGORIES } from '@/data/categories';
import { SCHEMES } from '@/data/schemes';
import { CATEGORY_HUB } from '@/data/categoryContent';
import { toIstIsoDatetime } from '@/lib/utils';
import CategoriesDirectoryClient from '@/app/categories/CategoriesDirectoryClient';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: CATEGORY_HUB.seoTitle_hi,
  description: CATEGORY_HUB.metaDescription_hi,
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  keywords: [
    'सरकारी योजना श्रेणियां',
    'किसान योजनाएं 2026',
    'महिला सशक्तिकरण योजना',
    'छात्रवृत्ति योजना',
    'स्वास्थ्य बीमा योजना',
    'आवास योजना',
    'पेंशन योजना',
    'रोजगार योजना',
  ],
  alternates: {
    canonical: 'https://janlabh.in/hi/categories',
    languages: {
      'en': 'https://janlabh.in/categories',
      'hi': 'https://janlabh.in/hi/categories',
      'x-default': 'https://janlabh.in/categories',
    },
  },
  openGraph: {
    title: CATEGORY_HUB.seoTitle_hi,
    description: CATEGORY_HUB.metaDescription_hi,
    url: 'https://janlabh.in/hi/categories',
    siteName: 'JanLabh India',
    locale: 'hi_IN',
    type: 'website',
  },
};

export default function HindiCategoriesDirectoryPage() {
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
            'name': 'श्रेणियां',
            'item': 'https://janlabh.in/hi/categories',
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        'name': CATEGORY_HUB.h1_hi,
        'url': 'https://janlabh.in/hi/categories',
        'description': CATEGORY_HUB.metaDescription_hi,
        'inLanguage': 'hi-IN',
        'mainEntity': {
          '@type': 'ItemList',
          'numberOfItems': CATEGORIES.length,
          'itemListElement': CATEGORIES.map((cat, index) => ({
            '@type': 'ListItem',
            'position': index + 1,
            'name': cat.name_hi || cat.name_en,
            'url': `https://janlabh.in/hi/categories/${cat.id}`,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        'inLanguage': 'hi-IN',
        'mainEntity': CATEGORY_HUB.faqs.map((faq) => ({
          '@type': 'Question',
          'name': faq.q_hi,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.a_hi,
          },
        })),
      },
      {
        '@type': 'Article',
        'headline': CATEGORY_HUB.h1_hi,
        'description': CATEGORY_HUB.metaDescription_hi,
        'inLanguage': 'hi-IN',
        'datePublished': toIstIsoDatetime('2026-01-01'),
        'dateModified': toIstIsoDatetime('2026-12-07'),
        'mainEntityOfPage': 'https://janlabh.in/hi/categories',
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
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CategoriesDirectoryClient
        categories={CATEGORIES}
        schemes={SCHEMES}
        initialLang="hi"
      />
    </>
  );
}
