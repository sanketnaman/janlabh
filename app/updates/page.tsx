import React from 'react';
import type { Metadata } from 'next';
import { UPDATES } from '@/data/updates';
import UpdatesDirectoryClient from './UpdatesDirectoryClient';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Government Scheme Updates: Installments, e-KYC & Scholarships | JanLabh',
  description:
    'Verified updates on Indian welfare schemes: MP Ladli Behna ₹1,500 43rd installment, Chhattisgarh Mahtari Vandan ₹1,000 34th installment, PM Kisan 25th installment status, NSP 2026-27 OTR face authentication, and Jharkhand Maiya Samman ₹2,500 payments.',
  keywords: [
    'government scheme updates 2026',
    'Ladli Behna 43rd installment',
    'Ladli Behna 1500',
    'Mahtari Vandan 34th installment',
    'Mahtari Vandan payment status',
    'PM Kisan 25th installment date',
    'PM Kisan installment status',
    'NSP OTR face authentication 2026-27',
    'Maiya Samman 28th installment',
    'e-KYC and bank seeding',
  ],
  robots: { index: false, follow: true },
  alternates: {
    canonical: 'https://janlabh.in/updates',
    languages: {
      'en': 'https://janlabh.in/updates',
      'hi': 'https://janlabh.in/hi/updates',
      'x-default': 'https://janlabh.in/updates',
    },
  },
  openGraph: {
    title: 'Government Scheme Updates | JanLabh',
    description:
      'Verified installment dates, amount changes, e-KYC and bank seeding rules from official portals — with last verified dates and sources.',
    url: 'https://janlabh.in/updates',
    siteName: 'JanLabh India',
    locale: 'en_IN',
    type: 'website',
  },
};

const DIRECTORY_FAQS = [
  {
    q: 'How often is this page updated?',
    a: 'Each update is re-checked against official sources and given a last verified date. New posts are added when a ministry or state department announces a release date, changes an amount, or issues new rules for e-KYC or bank seeding. If an official date is not announced yet, we say so clearly instead of guessing.',
  },
  {
    q: 'Where do these updates come from?',
    a: 'From official government sources: PIB press releases, pmkisan.gov.in, scholarships.gov.in, cmladlibahna.mp.gov.in, mmmsy.jharkhand.gov.in and mahtarivandan.cgstate.gov.in. Every post links to its official source and shows the verifying authority, so you can check it yourself.',
  },
  {
    q: 'My installment has not reached my bank account. What should I check first?',
    a: 'Check three things: (1) Aadhaar e-KYC is complete, (2) the bank account is your own single account and is Aadhaar-linked with NPCI/DBT seeding active, and (3) your name and details match in Aadhaar, the scheme portal and the bank. Most payment pending or bank return cases are fixed at the bank branch or CSC.',
  },
  {
    q: 'Do I need to pay an agent for e-KYC, OTR or an application?',
    a: 'No. e-KYC, OTR and application forms for these schemes are free. For NSP, a CSC can charge the prescribed ₹30 per candidate for the full OTR and application work. Nobody should ask for extra processing money to release an installment.',
  },
  {
    q: 'Is JanLabh a government website?',
    a: 'No. JanLabh is an independent information website. It does not accept applications, charge fees or release payments. Every update links to the official government portal where you can apply or check your status.',
  },
  {
    q: 'How do I report a wrong update?',
    a: 'Open the Contact page and send the update link with the correct official source. We check that source. If the error is confirmed, we correct the page and change its “Updated” date.',
  },
];

export default function UpdatesDirectoryPage() {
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
        ],
      },
      {
        '@type': 'CollectionPage',
        'name': 'Government Scheme Updates',
        'url': 'https://janlabh.in/updates',
        'description':
          'Latest verified updates on Indian government schemes, installment dates, eligibility changes and e-KYC rules.',
        'dateModified': '2026-12-18',
        'inLanguage': 'en',
        'isPartOf': {
          '@type': 'WebSite',
          'name': 'JanLabh',
          'url': 'https://janlabh.in',
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'JanLabh',
          'url': 'https://janlabh.in',
        },
        'mainEntity': {
          '@type': 'ItemList',
          'numberOfItems': UPDATES.length,
          'itemListElement': UPDATES.map((u, idx) => ({
            '@type': 'ListItem',
            'position': idx + 1,
            'name': u.title_en,
            'url': `https://janlabh.in/updates/${u.slug}`,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        'mainEntity': DIRECTORY_FAQS.map((faq) => ({
          '@type': 'Question',
          'name': faq.q,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <UpdatesDirectoryClient updates={UPDATES} initialLang="en" />
    </>
  );
}
