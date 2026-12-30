import React from 'react';
import type { Metadata } from 'next';
import { CATEGORIES } from '@/data/categories';
import { SCHEMES } from '@/data/schemes';
import { CATEGORY_HUB } from '@/data/categoryContent';
import { toIstIsoDatetime } from '@/lib/utils';
import CategoriesDirectoryClient from './CategoriesDirectoryClient';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: CATEGORY_HUB.seoTitle_en,
  description: CATEGORY_HUB.metaDescription_en,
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
    'government scheme categories',
    'farmer schemes 2026',
    'women welfare schemes',
    'student scholarships India',
    'health insurance schemes',
    'housing subsidy schemes',
    'pension schemes',
    'employment schemes',
    'सरकारी योजना श्रेणियां',
  ],
  alternates: {
    canonical: 'https://janlabh.in/categories',
    languages: {
      'en': 'https://janlabh.in/categories',
      'hi': 'https://janlabh.in/hi/categories',
      'x-default': 'https://janlabh.in/categories',
    },
  },
  openGraph: {
    title: CATEGORY_HUB.seoTitle_en,
    description: CATEGORY_HUB.metaDescription_en,
    url: 'https://janlabh.in/categories',
    siteName: 'JanLabh India',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function CategoriesDirectoryPage() {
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
            'name': 'Categories',
            'item': 'https://janlabh.in/categories',
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        'name': CATEGORY_HUB.h1_en,
        'url': 'https://janlabh.in/categories',
        'description': CATEGORY_HUB.metaDescription_en,
        'inLanguage': 'en-IN',
        'mainEntity': {
          '@type': 'ItemList',
          'numberOfItems': CATEGORIES.length,
          'itemListElement': CATEGORIES.map((cat, index) => ({
            '@type': 'ListItem',
            'position': index + 1,
            'name': cat.name_en,
            'url': `https://janlabh.in/categories/${cat.id}`,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        'mainEntity': CATEGORY_HUB.faqs.map((faq) => ({
          '@type': 'Question',
          'name': faq.q_en,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.a_en,
          },
        })),
      },
      {
        '@type': 'Article',
        'headline': CATEGORY_HUB.h1_en,
        'description': CATEGORY_HUB.metaDescription_en,
        'datePublished': toIstIsoDatetime('2026-01-01'),
        'dateModified': toIstIsoDatetime('2026-12-07'),
        'mainEntityOfPage': 'https://janlabh.in/categories',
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
        initialLang="en"
      />
    </>
  );
}
