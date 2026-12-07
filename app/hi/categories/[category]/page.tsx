import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CATEGORIES } from '@/data/categories';
import { CATEGORY_CONTENT } from '@/data/categoryContent';
import { SCHEMES } from '@/data/schemes';
import { toIstIsoDatetime } from '@/lib/utils';
import CategoryDetailView from '@/app/categories/[category]/CategoryDetailView';

interface HindiCategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.id,
  }));
}

export async function generateMetadata({ params }: HindiCategoryPageProps): Promise<Metadata> {
  const { category: categoryId } = await params;
  const categoryInfo = CATEGORIES.find((c) => c.id === categoryId);

  if (!categoryInfo) {
    return {
      title: 'श्रेणी नहीं मिली | JanLabh',
    };
  }

  const content = CATEGORY_CONTENT[categoryInfo.id];
  const pageTitle = content?.seoTitle_hi || `${categoryInfo.name_hi} योजनाएं: पात्रता व आवेदन`;
  const pageDescription =
    content?.metaDescription_hi ||
    `${categoryInfo.name_hi} से संबंधित सभी केंद्रीय और राज्य सरकार की कल्याणकारी योजनाएं। प्रत्यक्ष नकद लाभ, सब्सिडी, पात्रता मानदंड और ऑनलाइन आवेदन प्रक्रिया।`;
  const keywords = content
    ? [...content.keywords, `${categoryInfo.name_hi} सरकारी योजनाएं`, `${categoryInfo.name_en} schemes`]
    : [`${categoryInfo.name_hi} सरकारी योजनाएं`, 'सरकारी योजना'];

  return {
    title: pageTitle,
    description: pageDescription,
    keywords,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: `https://janlabh.in/hi/categories/${categoryInfo.id}`,
      languages: {
        'en': `https://janlabh.in/categories/${categoryInfo.id}`,
        'hi': `https://janlabh.in/hi/categories/${categoryInfo.id}`,
        'x-default': `https://janlabh.in/categories/${categoryInfo.id}`,
      },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `https://janlabh.in/hi/categories/${categoryInfo.id}`,
      siteName: 'JanLabh India',
      locale: 'hi_IN',
      type: 'website',
    },
  };
}

export default async function HindiCategoryPage({ params }: HindiCategoryPageProps) {
  const { category: categoryId } = await params;
  const categoryInfo = CATEGORIES.find((c) => c.id === categoryId);

  if (!categoryInfo) {
    notFound();
  }

  const categorySchemes = SCHEMES.filter((s) => s.category === categoryInfo.id);
  const content = CATEGORY_CONTENT[categoryInfo.id];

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
          {
            '@type': 'ListItem',
            'position': 3,
            'name': categoryInfo.name_hi,
            'item': `https://janlabh.in/hi/categories/${categoryInfo.id}`,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        'name': content?.h1_hi || `${categoryInfo.name_hi} सरकारी योजनाएं`,
        'url': `https://janlabh.in/hi/categories/${categoryInfo.id}`,
        'description': content?.metaDescription_hi || categoryInfo.description_hi,
        'inLanguage': 'hi-IN',
        'mainEntity': {
          '@type': 'ItemList',
          'numberOfItems': categorySchemes.length,
          'itemListElement': categorySchemes.map((scheme, idx) => ({
            '@type': 'ListItem',
            'position': idx + 1,
            'name': scheme.title_hi || scheme.title_en,
            'url': `https://janlabh.in/hi/schemes/${scheme.slug}`,
          })),
        },
      },
      ...(content
        ? [
            {
              '@type': 'FAQPage',
              'inLanguage': 'hi-IN',
              'mainEntity': content.faqs.map((faq) => ({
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
              'headline': content.h1_hi,
              'description': content.metaDescription_hi,
              'inLanguage': 'hi-IN',
              'datePublished': toIstIsoDatetime('2026-01-01'),
              'dateModified': toIstIsoDatetime('2026-12-07'),
              'mainEntityOfPage': `https://janlabh.in/hi/categories/${categoryInfo.id}`,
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
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CategoryDetailView
        categoryInfo={categoryInfo}
        schemes={categorySchemes}
        initialLang="hi"
      />
    </>
  );
}
