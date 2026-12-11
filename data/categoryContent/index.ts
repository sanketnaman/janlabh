import { CategoryContent, CategoryFaq, SchemeCategory } from '@/types';
import { FARMERS_CONTENT } from './farmers';
import { WOMEN_CONTENT } from './women';
import { STUDENTS_CONTENT } from './students';
import { SCHOLARSHIPS_CONTENT } from './scholarships';
import { HEALTH_CONTENT } from './health';
import { HOUSING_CONTENT } from './housing';
import { FOOD_CONTENT } from './food';
import { PENSION_CONTENT } from './pension';
import { EMPLOYMENT_CONTENT } from './employment';

export const CATEGORY_CONTENT: Record<SchemeCategory, CategoryContent> = {
  farmers: FARMERS_CONTENT,
  women: WOMEN_CONTENT,
  students: STUDENTS_CONTENT,
  scholarships: SCHOLARSHIPS_CONTENT,
  health: HEALTH_CONTENT,
  housing: HOUSING_CONTENT,
  food: FOOD_CONTENT,
  pension: PENSION_CONTENT,
  employment: EMPLOYMENT_CONTENT,
};

export const CATEGORY_LAST_UPDATED = 'December 2026';

export const CATEGORY_HUB = {
  h1_en: 'Government Scheme Categories: Farmers, Women & Students',
  h1_hi: 'सरकारी योजना श्रेणियां: किसान, महिला, छात्र व आवास',
  seoTitle_en: 'Government Scheme Categories 2026: All 9 Sectors',
  seoTitle_hi: 'सरकारी योजना श्रेणियां 2026: सभी 9 क्षेत्र',
  metaDescription_en:
    'Browse all nine government welfare categories — farmers, women, students, scholarships, health, housing, food and ration cards, pension and employment — with schemes, eligibility rules and official portals.',
  metaDescription_hi:
    'सभी नौ कल्याणकारी श्रेणियां — किसान, महिला, छात्र, छात्रवृत्ति, स्वास्थ्य, आवास, खाद्य व राशन कार्ड, पेंशन और रोजगार — हर श्रेणी की योजनाएं, पात्रता नियम और सरकारी पोर्टल एक जगह देखें।',
  intro_en: [
    'Indian welfare schemes are not organised by ministry on the ground; they are organised by the problem a household has. A family that needs cash before the harvest is looking at farm schemes. A mother who needs a monthly transfer is looking at a state women’s scheme. A student who cannot pay the course fee is looking at a credit card or a scholarship. This directory groups all 12 schemes on JanLabh into these nine practical categories.',
    'Each category page carries the same structure: the schemes listed in it, a comparison table of who qualifies and what proof each one needs, the documents that are actually checked, the steps in the right order, and the reasons applications are rejected. That last section is usually the most useful, because most failures are administrative — a name mismatch, a lapsed certificate, a bank account that is not seeded.',
    'Categories overlap on purpose. A woman farmer can appear under farmers and under women; a student loan sits under students while a scholarship sits under scholarships. Read the category that matches your immediate problem, then follow the cross-links — the scheme page has the official portal, the current dates and the status-check route.',
  ],
  intro_hi: [
    'भारत में कल्याणकारी योजनाएं जमीनी स्तर पर मंत्रालय से नहीं, घर की समस्या से बंटी हैं। जिस परिवार को फसल से पहले नकदी चाहिए वह कृषि योजनाएं देखता है। जिस मां को मासिक राशि चाहिए वह राज्य की महिला योजना देखती है। जो छात्र कोर्स फीस नहीं दे सकता वह क्रेडिट कार्ड या छात्रवृत्ति देखता है। यह डायरेक्टरी जनलाभ की सभी 12 योजनाओं को इन नौ व्यावहारिक श्रेणियों में बांटती है।',
    'हर श्रेणी पेज का ढांचा एक जैसा है: उसमें शामिल योजनाएं, कौन पात्र है और किसे कौन सा प्रमाण चाहिए वाली तुलना तालिका, वे दस्तावेज जो असल में जांचे जाते हैं, सही क्रम में कदम, और आवेदन अस्वीकृत होने के कारण। आखिरी हिस्सा आमतौर पर सबसे उपयोगी होता है, क्योंकि ज्यादातर विफलताएं प्रशासनिक होती हैं — नाम का मेल न होना, समाप्त प्रमाण पत्र, आधार से न जुड़ा बैंक खाता।',
    'श्रेणियां जानबूझकर एक-दूसरे से जुड़ती हैं। महिला किसान “किसान” और “महिला” दोनों में आ सकती है; शिक्षा ऋण “छात्र” में है जबकि छात्रवृत्ति “छात्रवृत्ति” में। जिस श्रेणी में आपकी तुरंत समस्या है उसे पढ़ें, फिर क्रॉस-लिंक पर जाएं — योजना पेज पर आधिकारिक पोर्टल, मौजूदा तिथियां और स्थिति जांच का रास्ता मिलता है।',
  ],
  stats: [
    { value_en: '9 categories', value_hi: '9 श्रेणियां', label_en: 'Welfare sectors covering every scheme on JanLabh', label_hi: 'जनलाभ की हर योजना कवर करने वाले कल्याण क्षेत्र' },
    { value_en: '12 schemes', value_hi: '12 योजनाएं', label_en: 'Central and state schemes with verified official sources', label_hi: 'सत्यापित आधिकारिक स्रोतों वाली केंद्रीय व राज्य योजनाएं' },
    { value_en: 'Bilingual', value_hi: 'द्विभाषी', label_en: 'Every category available in English and Hindi', label_hi: 'हर श्रेणी अंग्रेजी और हिंदी में उपलब्ध' },
  ],
  howTo_en: [
    'Start with the money you need, not the scheme name: a monthly transfer, a one-time grant, a loan, or a service like insurance.',
    'Check the eligibility table on the category page before filling any form — most rejections are eligibility, not documents.',
    'Keep one Aadhaar-seeded bank account and use the same name spelling everywhere.',
    'Open the official portal linked at the bottom of the category page to confirm the current dates.',
  ],
  howTo_hi: [
    'योजना के नाम से नहीं, जरूरत से शुरू करें: मासिक राशि, एकमुश्त अनुदान, ऋण, या बीमा जैसी सेवा।',
    'कोई फॉर्म भरने से पहले श्रेणी पेज की पात्रता तालिका देखें — ज्यादातर अस्वीकृतियां दस्तावेज की नहीं, पात्रता की होती हैं।',
    'एक आधार से जुड़ा बैंक खाता रखें और हर जगह नाम की स्पेलिंग एक जैसी रखें।',
    'मौजूदा तिथियां पक्की करने के लिए श्रेणी पेज के नीचे दिए आधिकारिक पोर्टल को खोलें।',
  ],
  faqs: [
    {
      q_en: 'How many government scheme categories does JanLabh cover?',
      a_en:
        'JanLabh covers nine categories: farmers and agriculture, women empowerment, students and higher education, scholarships, health and medical cover, housing and shelter, food security and ration cards, social security and pension, and skills and employment. Together they contain 12 central and state schemes, each with an official source and a verification date.',
      q_hi: 'जनलाभ कितनी सरकारी योजना श्रेणियां कवर करता है?',
      a_hi:
        'जनलाभ नौ श्रेणियां कवर करता है: किसान व कृषि, महिला सशक्तिकरण, छात्र व उच्च शिक्षा, छात्रवृत्ति, स्वास्थ्य व चिकित्सा कवर, आवास, खाद्य सुरक्षा व राशन कार्ड, सामाजिक सुरक्षा व पेंशन, और कौशल व रोजगार। इनमें कुल 12 केंद्रीय व राज्य योजनाएं हैं, हर एक के आधिकारिक स्रोत और सत्यापन तिथि के साथ।',
    },
    {
      q_en: 'Which category should I check first if I need money urgently?',
      a_en:
        'If you need a monthly payment, check the women category for state income schemes or pension for social security. If you need money for work or a business, start with employment. If the need is a hospital bill, health is the right category — PM-JAY covers admission costs, not outpatient visits.',
      q_hi: 'अगर तुरंत पैसे की जरूरत है तो पहले कौन सी श्रेणी देखें?',
      a_hi:
        'मासिक राशि चाहिए तो राज्य की आय योजनाओं के लिए महिला श्रेणी या सामाजिक सुरक्षा के लिए पेंशन देखें। काम या व्यवसाय के लिए पैसा चाहिए तो रोजगार से शुरू करें। जरूरत अस्पताल के बिल की है तो स्वास्थ्य सही श्रेणी है — पीएम-जय भर्ती का खर्च देता है, ओपीडी का नहीं।',
    },
    {
      q_en: 'Can one person claim schemes from more than one category?',
      a_en:
        'Yes. A woman farmer can receive PM-Kisan and also apply for a state women’s scheme; a student can hold a scholarship and an education loan. What is restricted is two schemes serving the same purpose, such as two monthly income transfers or two education loans for the same fee.',
      q_hi: 'क्या एक व्यक्ति एक से अधिक श्रेणी की योजनाएं ले सकता है?',
      a_hi:
        'हां। महिला किसान पीएम किसान ले सकती है और राज्य की महिला योजना के लिए भी आवेदन कर सकती है; छात्र छात्रवृत्ति और शिक्षा ऋण दोनों रख सकता है। रोक एक ही उद्देश्य की दो योजनाओं पर है, जैसे दो मासिक आय राशि या एक ही फीस के लिए दो शिक्षा ऋण।',
    },
    {
      q_en: 'Are the category pages available in Hindi?',
      a_en:
        'Yes. Every category page, comparison table, document checklist and FAQ is available in Hindi at the /hi/categories path. The Hindi pages are not machine translations; the eligibility wording follows the official Hindi scheme guidelines where they exist.',
      q_hi: 'क्या श्रेणी पेज हिंदी में उपलब्ध हैं?',
      a_hi:
        'हां। हर श्रेणी पेज, तुलना तालिका, दस्तावेज सूची और सामान्य प्रश्न /hi/categories पथ पर हिंदी में उपलब्ध हैं। हिंदी पेज मशीनी अनुवाद नहीं हैं; जहां आधिकारिक हिंदी दिशानिर्देश हैं वहां पात्रता की भाषा उन्हीं के अनुसार है।',
    },
    {
      q_en: 'How often are the category pages updated?',
      a_en:
        'Every category page shows the month it was last reviewed, and the official source links carry individual verification dates. Scheme amounts and deadlines change through government notifications, so always confirm the current figure on the linked official portal before applying.',
      q_hi: 'श्रेणी पेज कितनी बार अपडेट होते हैं?',
      a_hi:
        'हर श्रेणी पेज पर अंतिम समीक्षा का महीना दिखता है और आधिकारिक स्रोत लिंक पर अलग सत्यापन तिथि होती है। योजना राशि और तिथियां सरकारी अधिसूचनाओं से बदलती हैं, इसलिए आवेदन से पहले जुड़े आधिकारिक पोर्टल पर मौजूदा आंकड़ा जरूर देखें।',
    },
  ] as CategoryFaq[],
  sources: [
    {
      name: 'MyScheme — national scheme discovery platform',
      authority: 'Ministry of Electronics & IT',
      url: 'https://www.myscheme.gov.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'India.gov.in — citizen services and schemes',
      authority: 'National Informatics Centre',
      url: 'https://www.india.gov.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'DBT Bharat — direct benefit transfer',
      authority: 'Department of Expenditure',
      url: 'https://dbtbharat.gov.in',
      verificationDate: '2026-12-07',
    },
  ],
};
