import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { UPDATES } from '@/data/updates';
import { SCHEMES } from '@/data/schemes';
import UpdateDetailView from '@/app/updates/[slug]/UpdateDetailView';
import { isNoindexPath, NOINDEX_ROBOTS } from '@/lib/indexability';

interface HindiUpdatePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return UPDATES.map((u) => ({
    slug: u.slug,
  }));
}

export async function generateMetadata({ params }: HindiUpdatePageProps): Promise<Metadata> {
  const { slug } = await params;
  const update = UPDATES.find((u) => u.slug === slug);

  if (!update) {
    return {
      title: 'अपडेट नहीं मिला | JanLabh',
    };
  }

  const pageTitle = update.title_hi.length > 55
    ? update.title_hi
    : `${update.title_hi} | JanLabh`;
  const pageDescription = update.metaDescription_hi || update.summary_hi.slice(0, 155);

  return {
    title: pageTitle,
    description: pageDescription,
    ...(isNoindexPath(`/updates/${update.slug}`) ? { robots: NOINDEX_ROBOTS } : {}),
    alternates: {
      canonical: `https://janlabh.in/hi/updates/${update.slug}`,
      languages: {
        'en': `https://janlabh.in/updates/${update.slug}`,
        'hi': `https://janlabh.in/hi/updates/${update.slug}`,
        'x-default': `https://janlabh.in/updates/${update.slug}`,
      },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `https://janlabh.in/hi/updates/${update.slug}`,
      siteName: 'JanLabh India',
      locale: 'hi_IN',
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

export default async function HindiUpdatePage({ params }: HindiUpdatePageProps) {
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
            'name': 'होम',
            'item': 'https://janlabh.in/hi',
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'ताजा अपडेट्स',
            'item': 'https://janlabh.in/hi/updates',
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': update.title_hi,
            'item': `https://janlabh.in/hi/updates/${update.slug}`,
          },
        ],
      },
      {
        '@type': 'Article',
        'headline': update.title_hi,
        'description': update.summary_hi,
        'url': `https://janlabh.in/hi/updates/${update.slug}`,
        'datePublished': toIsoDate(update.publishedDate),
        'dateModified': toIsoDate(update.updatedDate || update.publishedDate),
        'author': {
          '@type': 'Person',
          'name': 'Sanket Sinha',
          'jobTitle': 'Founder & Editor',
          'url': 'https://janlabh.in/hi/about',
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'JanLabh',
          'url': 'https://janlabh.in',
        },
        'inLanguage': 'hi-IN',
      },
      ...(update.faqs_hi && update.faqs_hi.length > 0
        ? [
            {
              '@type': 'FAQPage',
              'mainEntity': update.faqs_hi.map((faq) => ({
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
        initialLang="hi"
      />
    </>
  );
}
