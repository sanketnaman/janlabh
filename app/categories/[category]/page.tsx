import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CATEGORIES } from '@/data/categories';
import { CATEGORY_CONTENT } from '@/data/categoryContent';
import { SCHEMES } from '@/data/schemes';
import { toIstIsoDatetime } from '@/lib/utils';
import CategoryDetailView from './CategoryDetailView';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.id,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: categoryId } = await params;
  const categoryInfo = CATEGORIES.find((c) => c.id === categoryId);

  if (!categoryInfo) {
    return {
      title: 'Category Not Found | JanLabh',
    };
  }

  const content = CATEGORY_CONTENT[categoryInfo.id];
  const pageTitle = content?.seoTitle_en || `${categoryInfo.name_en} Government Schemes: List & Apply`;
  const pageDescription =
    content?.metaDescription_en ||
    `Explore all government schemes for ${categoryInfo.name_en}. Check eligibility criteria, direct cash subsidies, required documents, and official application portals.`;
  const keywords = content
    ? [...content.keywords, `${categoryInfo.name_en} schemes`, `${categoryInfo.name_en} yojana list`]
    : [`${categoryInfo.name_en} schemes`, 'sarkari yojana'];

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
      canonical: `https://janlabh.in/categories/${categoryInfo.id}`,
      languages: {
        'en': `https://janlabh.in/categories/${categoryInfo.id}`,
        'hi': `https://janlabh.in/hi/categories/${categoryInfo.id}`,
        'x-default': `https://janlabh.in/categories/${categoryInfo.id}`,
      },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `https://janlabh.in/categories/${categoryInfo.id}`,
      siteName: 'JanLabh India',
      locale: 'en_IN',
      type: 'website',
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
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
            'name': 'Home',
            'item': 'https://janlabh.in',
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Categories',
            'item': 'https://janlabh.in/categories',
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': categoryInfo.name_en,
            'item': `https://janlabh.in/categories/${categoryInfo.id}`,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        'name': content?.h1_en || `${categoryInfo.name_en} Government Schemes`,
        'url': `https://janlabh.in/categories/${categoryInfo.id}`,
        'description': content?.metaDescription_en || categoryInfo.description_en,
        'inLanguage': 'en-IN',
        'mainEntity': {
          '@type': 'ItemList',
          'numberOfItems': categorySchemes.length,
          'itemListElement': categorySchemes.map((scheme, idx) => ({
            '@type': 'ListItem',
            'position': idx + 1,
            'name': scheme.title_en,
            'url': `https://janlabh.in/schemes/${scheme.slug}`,
          })),
        },
      },
      ...(content
        ? [
            {
              '@type': 'FAQPage',
              'mainEntity': content.faqs.map((faq) => ({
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
              'headline': content.h1_en,
              'description': content.metaDescription_en,
              'datePublished': toIstIsoDatetime('2026-01-01'),
              'dateModified': toIstIsoDatetime('2026-12-07'),
              'mainEntityOfPage': `https://janlabh.in/categories/${categoryInfo.id}`,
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
        initialLang="en"
      />
    </>
  );
}
