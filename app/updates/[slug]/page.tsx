import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { UPDATES } from '@/data/updates';
import { SCHEMES } from '@/data/schemes';
import UpdateDetailView from './UpdateDetailView';
import { isNoindexPath, NOINDEX_ROBOTS } from '@/lib/indexability';

interface UpdatePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return UPDATES.map((u) => ({
    slug: u.slug,
  }));
}

export async function generateMetadata({ params }: UpdatePageProps): Promise<Metadata> {
  const { slug } = await params;
  const update = UPDATES.find((u) => u.slug === slug);

  if (!update) {
    return {
      title: 'Update Not Found | JanLabh',
    };
  }

  const pageTitle = update.title_en.length > 55
    ? update.title_en
    : `${update.title_en} | JanLabh`;
  const pageDescription = update.metaDescription_en || update.summary_en.slice(0, 155);

  return {
    title: pageTitle,
    description: pageDescription,
    ...(isNoindexPath(`/updates/${update.slug}`) ? { robots: NOINDEX_ROBOTS } : {}),
    alternates: {
      canonical: `https://janlabh.in/updates/${update.slug}`,
      languages: {
        'en': `https://janlabh.in/updates/${update.slug}`,
        'hi': `https://janlabh.in/hi/updates/${update.slug}`,
        'x-default': `https://janlabh.in/updates/${update.slug}`,
      },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `https://janlabh.in/updates/${update.slug}`,
      siteName: 'JanLabh India',
      locale: 'en_IN',
      type: 'article',
      publishedTime: update.publishedDate,
      modifiedTime: update.updatedDate || update.publishedDate,
      images: update.bannerImage
        ? [
            {
              url: `https://janlabh.in${update.bannerImage}`,
              width: 1024,
              height: 536,
              alt: pageTitle,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: update.bannerImage ? [`https://janlabh.in${update.bannerImage}`] : undefined,
    },
  };
}

function toIsoDate(dateStr: string): string {
  const parsed = Date.parse(`${dateStr} UTC`);
  return Number.isNaN(parsed) ? dateStr : new Date(parsed).toISOString().split('T')[0];
}

export default async function UpdatePage({ params }: UpdatePageProps) {
  const { slug } = await params;
  const update = UPDATES.find((u) => u.slug === slug);

  if (!update) {
    notFound();
  }

  const relatedScheme = update.relatedSchemeSlug
    ? SCHEMES.find((s) => s.slug === update.relatedSchemeSlug || s.id === update.relatedSchemeSlug) || null
    : null;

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
            'name': 'Updates',
            'item': 'https://janlabh.in/updates',
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': update.title_en,
            'item': `https://janlabh.in/updates/${update.slug}`,
          },
        ],
      },
      {
        '@type': 'Article',
        'headline': update.title_en,
        'description': update.summary_en,
        'url': `https://janlabh.in/updates/${update.slug}`,
        'datePublished': toIsoDate(update.publishedDate),
        'dateModified': toIsoDate(update.updatedDate || update.publishedDate),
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
        },
        'inLanguage': 'en-IN',
      },
      ...(update.faqs_en && update.faqs_en.length > 0
        ? [
            {
              '@type': 'FAQPage',
              'mainEntity': update.faqs_en.map((faq) => ({
                '@type': 'Question',
                'name': faq.q,
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': faq.a,
                },
              })),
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
      <UpdateDetailView
        update={update}
        relatedScheme={relatedScheme}
        initialLang="en"
      />
    </>
  );
}
