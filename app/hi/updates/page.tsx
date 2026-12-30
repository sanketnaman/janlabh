import React from 'react';
import type { Metadata } from 'next';
import { UPDATES } from '@/data/updates';
import UpdatesDirectoryClient from '@/app/updates/UpdatesDirectoryClient';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'सरकारी योजना ताजा अपडेट्स: किस्त, e-KYC व छात्रवृत्ति | JanLabh',
  description:
    'सरकारी योजनाओं के सत्यापित अपडेट: लाड़ली बहना ₹1,500 की 43वीं किस्त, छत्तीसगढ़ महतारी वंदन ₹1,000 की 34वीं किस्त, पीएम किसान 25वीं किस्त, NSP 2026-27 OTR फेस ऑथ और झारखंड मंईयां सम्मान ₹2,500 भुगतान की ताजा स्थिति।',
  keywords: [
    'सरकारी योजना ताजा अपडेट्स',
    'लाड़ली बहना 43वीं किस्त',
    'लाड़ली बहना 1500',
    'महतारी वंदन 34वीं किस्त',
    'महतारी वंदन पेमेंट स्टेटस',
    'पीएम किसान 25वीं किस्त स्थिति',
    'NSP OTR फेस ऑथेंटिकेशन 2026-27',
    'मंईयां सम्मान 28वीं किस्त',
    'ई-केवाईसी व बैंक सीडिंग',
  ],
  robots: { index: false, follow: true },
  alternates: {
    canonical: 'https://janlabh.in/hi/updates',
    languages: {
      'en': 'https://janlabh.in/updates',
      'hi': 'https://janlabh.in/hi/updates',
      'x-default': 'https://janlabh.in/updates',
    },
  },
  openGraph: {
    title: 'सरकारी योजना ताजा अपडेट्स | JanLabh',
    description:
      'आधिकारिक पोर्टल से जांची गई किस्त तिथियां, राशि में बदलाव, e-KYC व बैंक सीडिंग नियम — अंतिम सत्यापन तिथि और स्रोत के साथ।',
    url: 'https://janlabh.in/hi/updates',
    siteName: 'JanLabh India',
    locale: 'hi_IN',
    type: 'website',
  },
};

const DIRECTORY_FAQS_HI = [
  {
    q: 'यह पेज कितनी बार अपडेट होता है?',
    a: 'हर अपडेट आधिकारिक स्रोतों से दोबारा जांचा जाता है और उस पर अंतिम सत्यापन की तारीख लिखी होती है। जब कोई मंत्रालय या राज्य विभाग तारीख, राशि या e-KYC व बैंक सीडिंग के नियम बदलता है, तो नया पोस्ट जोड़ा जाता है। आधिकारिक तारीख न आने तक हम अनुमान को तारीख के रूप में नहीं लिखते।',
  },
  {
    q: 'ये अपडेट कहां से आते हैं?',
    a: 'आधिकारिक सरकारी स्रोतों से: PIB प्रेस रिलीज, pmkisan.gov.in, scholarships.gov.in, cmladlibahna.mp.gov.in, mmmsy.jharkhand.gov.in और mahtarivandan.cgstate.gov.in। हर पोस्ट में आधिकारिक स्रोत का लिंक और जांचने वाला विभाग दिया होता है, ताकि आप खुद पुष्टि कर सकें।',
  },
  {
    q: 'मेरी किस्त बैंक खाते में नहीं आई है, सबसे पहले क्या जांचें?',
    a: 'तीन चीजें जांचें: (1) आधार e-KYC पूरी है, (2) बैंक खाता आपके नाम का एकल खाता है और आधार से लिंक होकर NPCI/DBT सीडेड है, और (3) आधार, योजना पोर्टल और बैंक में नाम व विवरण एक जैसे हैं। पेमेंट लंबित या बैंक रिटर्न के ज्यादातर मामले बैंक शाखा या CSC पर ही ठीक हो जाते हैं।',
  },
  {
    q: 'क्या e-KYC, OTR या आवेदन के लिए एजेंट को पैसे देने पड़ते हैं?',
    a: 'नहीं। इन योजनाओं की e-KYC, OTR और आवेदन प्रक्रिया मुफ्त है। NSP में CSC पूरे OTR व आवेदन काम के लिए निर्धारित ₹30 प्रति छात्र ले सकता है। किस्त दिलाने के नाम पर कोई अतिरिक्त प्रोसेसिंग पैसा नहीं मांगा जाना चाहिए।',
  },
  {
    q: 'क्या JanLabh सरकारी वेबसाइट है?',
    a: 'नहीं। JanLabh एक स्वतंत्र जानकारी वेबसाइट है। यह आवेदन नहीं लेती, शुल्क नहीं लेती और भुगतान नहीं करती। हर अपडेट में आधिकारिक सरकारी पोर्टल का लिंक दिया रहता है, जहां आप आवेदन या स्टेटस जांच कर सकते हैं।',
  },
  {
    q: 'गलत अपडेट की शिकायत कैसे करें?',
    a: 'संपर्क पेज खोलकर अपडेट का लिंक और सही आधिकारिक स्रोत भेजें। हम उस स्रोत को जांचते हैं। गलती की पुष्टि होने पर पेज सुधारकर उसकी “अपडेट” तिथि बदल दी जाती है।',
  },
];

export default function HindiUpdatesDirectoryPage() {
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
        ],
      },
      {
        '@type': 'CollectionPage',
        'name': 'सरकारी योजना ताजा अपडेट्स',
        'url': 'https://janlabh.in/hi/updates',
        'description':
          'सरकारी योजनाओं की किस्त तिथियां, पात्रता बदलाव और e-KYC नियमों से जुड़े सत्यापित अपडेट।',
        'dateModified': '2026-12-18',
        'inLanguage': 'hi',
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
            'name': u.title_hi || u.title_en,
            'url': `https://janlabh.in/hi/updates/${u.slug}`,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        'mainEntity': DIRECTORY_FAQS_HI.map((faq) => ({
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
      <UpdatesDirectoryClient updates={UPDATES} initialLang="hi" />
    </>
  );
}
