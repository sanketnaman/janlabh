'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UpdateArticle, Language } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchModal from '@/components/LazySearchModal';
import {
  Bell,
  ChevronRight,
  Home,
  Calendar,
  ArrowRight,
  CheckCircle2,
  FileText,
  ShieldCheck,
  HelpCircle,
  BookOpen,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';

interface UpdatesDirectoryClientProps {
  updates: UpdateArticle[];
  initialLang?: Language;
}

type CategoryFilter = 'all' | UpdateArticle['category'];

const CATEGORY_LABELS: Record<UpdateArticle['category'], { en: string; hi: string }> = {
  'scheme-update': { en: 'Scheme Updates', hi: 'योजना अपडेट' },
  scholarship: { en: 'Scholarships', hi: 'छात्रवृत्ति' },
  announcement: { en: 'Announcements', hi: 'घोषणाएं' },
  recruitment: { en: 'Recruitment', hi: 'भर्ती' },
};

const QUICK_ANSWERS = [
  {
    q_en: 'How often is this page updated?',
    a_en:
      'Each update is re-checked against official sources and given a “last verified” date. New posts are added when a ministry or state department announces a release date, changes an amount, or issues new rules for e-KYC or bank seeding. If an official date is not announced yet, we say so clearly instead of guessing.',
    q_hi: 'यह पेज कितनी बार अपडेट होता है?',
    a_hi:
      'हर अपडेट आधिकारिक स्रोतों से दोबारा जांचा जाता है और उस पर “अंतिम सत्यापन” की तारीख लिखी होती है। जब कोई मंत्रालय या राज्य विभाग तारीख, राशि या e-KYC व बैंक सीडिंग के नियम बदलता है, तो नया पोस्ट जोड़ा जाता है। आधिकारिक तारीख न आने तक हम अनुमान को तारीख के रूप में नहीं लिखते।',
  },
  {
    q_en: 'Where do these updates come from?',
    a_en:
      'From official government sources: PIB press releases, pmkisan.gov.in, scholarships.gov.in, cmladlibahna.mp.gov.in, mmmsy.jharkhand.gov.in and mahtarivandan.cgstate.gov.in. Every post links to its official source and shows the verifying authority, so you can check it yourself.',
    q_hi: 'ये अपडेट कहां से आते हैं?',
    a_hi:
      'आधिकारिक सरकारी स्रोतों से: PIB प्रेस रिलीज, pmkisan.gov.in, scholarships.gov.in, cmladlibahna.mp.gov.in, mmmsy.jharkhand.gov.in और mahtarivandan.cgstate.gov.in। हर पोस्ट में आधिकारिक स्रोत का लिंक और जांचने वाला विभाग दिया होता है, ताकि आप खुद पुष्टि कर सकें।',
  },
  {
    q_en: 'My installment has not reached my bank account. What should I check first?',
    a_en:
      'Check three things: (1) Aadhaar e-KYC is complete, (2) the bank account is your own single account and is Aadhaar-linked with NPCI/DBT seeding active, and (3) your name and details match in Aadhaar, the scheme portal and the bank. Most “payment pending” or “bank return” cases are fixed at the bank branch or CSC.',
    q_hi: 'मेरी किस्त बैंक खाते में नहीं आई है, सबसे पहले क्या जांचें?',
    a_hi:
      'तीन चीजें जांचें: (1) आधार e-KYC पूरी है, (2) बैंक खाता आपके नाम का एकल खाता है और आधार से लिंक होकर NPCI/DBT सीडेड है, और (3) आधार, योजना पोर्टल और बैंक में नाम व विवरण एक जैसे हैं। “पेमेंट लंबित” या “बैंक रिटर्न” के ज्यादातर मामले बैंक शाखा या CSC पर ही ठीक हो जाते हैं।',
  },
  {
    q_en: 'Do I need to pay an agent for e-KYC, OTR or an application?',
    a_en:
      'No. e-KYC, OTR and application forms for these schemes are free. For NSP, a CSC can charge the prescribed ₹30 per candidate for the full OTR and application work. Nobody should ask for extra “processing” money to release an installment.',
    q_hi: 'क्या e-KYC, OTR या आवेदन के लिए एजेंट को पैसे देने पड़ते हैं?',
    a_hi:
      'नहीं। इन योजनाओं की e-KYC, OTR और आवेदन प्रक्रिया मुफ्त है। NSP में CSC पूरे OTR व आवेदन काम के लिए निर्धारित ₹30 प्रति छात्र ले सकता है। किस्त दिलाने के नाम पर कोई अतिरिक्त “प्रोसेसिंग” पैसा नहीं मांगा जाना चाहिए।',
  },
  {
    q_en: 'Is JanLabh a government website?',
    a_en:
      'No. JanLabh is an independent information website. It does not accept applications, charge fees or release payments. Every update links to the official government portal where you can apply or check your status.',
    q_hi: 'क्या JanLabh सरकारी वेबसाइट है?',
    a_hi:
      'नहीं। JanLabh एक स्वतंत्र जानकारी वेबसाइट है। यह आवेदन नहीं लेती, शुल्क नहीं लेती और भुगतान नहीं करती। हर अपडेट में आधिकारिक सरकारी पोर्टल का लिंक दिया रहता है, जहां आप आवेदन या स्टेटस जांच कर सकते हैं।',
  },
  {
    q_en: 'How do I report a wrong update?',
    a_en:
      'Open the Contact page and send the update link with the correct official source. We check that source. If the error is confirmed, we correct the page and change its “Updated” date.',
    q_hi: 'गलत अपडेट की शिकायत कैसे करें?',
    a_hi:
      'संपर्क पेज खोलकर अपडेट का लिंक और सही आधिकारिक स्रोत भेजें। हम उस स्रोत को जांचते हैं। गलती की पुष्टि होने पर पेज सुधारकर उसकी “अपडेट” तिथि बदल दी जाती है।',
  },
];

const POPULAR_GUIDES = [
  {
    href: '/schemes/mahtari-vandan-yojana-chhattisgarh',
    title_en: 'Chhattisgarh Mahtari Vandan: ₹1,000 eligibility, e-KYC & status',
    title_hi: 'छत्तीसगढ़ महतारी वंदन: ₹1,000 पात्रता, e-KYC व स्टेटस',
  },
  {
    href: '/schemes/ladli-behna-yojana-madhya-pradesh',
    title_en: 'MP Ladli Behna Yojana: ₹1,500 eligibility, e-KYC & status',
    title_hi: 'MP लाड़ली बहना योजना: ₹1,500 पात्रता, e-KYC व स्टेटस',
  },
  {
    href: '/schemes/pm-kisan-samman-nidhi',
    title_en: 'PM Kisan Samman Nidhi: ₹6,000, e-KYC & land seeding',
    title_hi: 'पीएम किसान सम्मान निधि: ₹6,000, e-KYC व लैंड सीडिंग',
  },
  {
    href: '/schemes/national-scholarship-portal-nsp-guide',
    title_en: 'NSP Scholarship Guide: OTR, schemes & verification',
    title_hi: 'NSP छात्रवृत्ति गाइड: OTR, योजनाएं व सत्यापन',
  },
  {
    href: '/schemes/jharkhand-mukhyamantri-maiya-samman-yojana',
    title_en: 'Jharkhand Maiya Samman Yojana: ₹2,500 eligibility & bank seeding',
    title_hi: 'झारखंड मंईयां सम्मान योजना: ₹2,500 पात्रता व बैंक सीडिंग',
  },
  {
    href: '/schemes/pm-swanidhi-street-vendor-loan',
    title_en: 'PM SVANidhi: ₹15,000 / ₹25,000 / ₹50,000 loan guide',
    title_hi: 'पीएम स्वनिधि: ₹15,000 / ₹25,000 / ₹50,000 लोन गाइड',
  },
  {
    href: '/articles/aadhaar-bank-seeding-status',
    title_en: 'How to check Aadhaar bank seeding (NPCI) status',
    title_hi: 'आधार बैंक सीडिंग (NPCI) स्टेटस कैसे चेक करें',
  },
];

const GLANCE_ROWS = [
  {
    slug: 'chhattisgarh-mahtari-vandan-yojana-installment-status',
    name_en: 'Chhattisgarh Mahtari Vandan Yojana',
    name_hi: 'छत्तीसगढ़ महतारी वंदन योजना',
    amount_en: '₹1,000 per month (₹12,000 a year)',
    amount_hi: 'हर महीने ₹1,000 (सालाना ₹12,000)',
    status_en:
      '34th installment released on 5 December 2026: ₹632.87 crore to 67,42,240 women with e-KYC complete. New registration is closed as of 18 December 2026.',
    status_hi:
      '34वीं किस्त 5 दिसंबर 2026 को जारी: e-KYC पूरी कर चुकी 67,42,240 महिलाओं को ₹632.87 करोड़। 18 दिसंबर 2026 तक नया पंजीकरण बंद है।',
    next_en: 'Check payment status on the official portal with your beneficiary number, Aadhaar number or registered mobile.',
    next_hi: 'आधिकारिक पोर्टल पर लाभार्थी क्रमांक, आधार नंबर या पंजीकृत मोबाइल से पेमेंट स्टेटस देखें।',
    portal: 'mahtarivandan.cgstate.gov.in',
    url: 'https://mahtarivandan.cgstate.gov.in',
  },
  {
    slug: 'mp-ladli-behna-yojana-monthly-installment-status',
    name_en: 'MP Ladli Behna Yojana',
    name_hi: 'MP लाड़ली बहना योजना',
    amount_en: '₹1,500 per month (₹18,000 a year)',
    amount_hi: 'हर महीने ₹1,500 (सालाना ₹18,000)',
    status_en:
      '43rd installment released on 13 December 2026: ₹1,831.86 crore to 1,24,78,937 women. Fresh online registration is not open as of 17 December 2026.',
    status_hi:
      '43वीं किस्त 13 दिसंबर 2026 को जारी: 1,24,78,937 महिलाओं को ₹1,831.86 करोड़। 17 दिसंबर 2026 तक नया ऑनलाइन पंजीकरण खुला नहीं है।',
    next_en: 'Check payment status on the official portal with your application number or Samagra ID.',
    next_hi: 'आधिकारिक पोर्टल पर आवेदन नंबर या समग्र आईडी से पेमेंट स्टेटस देखें।',
    portal: 'cmladlibahna.mp.gov.in',
    url: 'https://cmladlibahna.mp.gov.in',
  },
  {
    slug: 'pm-kisan-installment-status',
    name_en: 'PM Kisan Samman Nidhi',
    name_hi: 'पीएम किसान सम्मान निधि',
    amount_en: '₹2,000 per installment (₹6,000 a year)',
    amount_hi: 'प्रति किस्त ₹2,000 (सालाना ₹6,000)',
    status_en:
      '24th installment released on 30 October 2026: ₹18,690+ crore to 9.34+ crore farmers. The 25th installment date is not announced as of 17 December 2026; it falls in the December 2026 – March 2027 cycle.',
    status_hi:
      '24वीं किस्त 30 अक्टूबर 2026 को जारी: 9.34 करोड़ से अधिक किसानों को ₹18,690+ करोड़। 17 दिसंबर 2026 तक 25वीं किस्त की तारीख घोषित नहीं है; यह दिसंबर 2026 – मार्च 2027 चक्र में है।',
    next_en: 'Check the three green signals on pmkisan.gov.in: e-KYC, Land Seeding and Aadhaar Bank Seeding.',
    next_hi: 'pmkisan.gov.in पर तीन ग्रीन सिग्नल देखें: e-KYC, लैंड सीडिंग और आधार बैंक सीडिंग।',
    portal: 'pmkisan.gov.in',
    url: 'https://pmkisan.gov.in',
  },
  {
    slug: 'nsp-scholarship-otr-biometric-face-auth-guidelines',
    name_en: 'NSP Scholarships 2026-27 (OTR)',
    name_hi: 'NSP छात्रवृत्ति 2026-27 (OTR)',
    amount_en: 'Scheme-wise, ₹3,500 to ₹20,000+ a year',
    amount_hi: 'योजना के अनुसार, सालाना ₹3,500 से ₹20,000+',
    status_en:
      'Most central schemes accept fresh and renewal applications from students till 31 December 2026; institute verification till 15 January 2027. OTR is free with Aadhaar face authentication.',
    status_hi:
      'ज्यादातर केंद्रीय योजनाओं में छात्रों के नए व नवीनीकरण आवेदन 31 दिसंबर 2026 तक; संस्थान सत्यापन 15 जनवरी 2027 तक। OTR आधार फेस ऑथेंटिकेशन से मुफ्त है।',
    next_en: 'Create your OTR with face authentication and apply before your scheme’s last date.',
    next_hi: 'फेस ऑथेंटिकेशन से OTR बनाएं और अपनी योजना की अंतिम तिथि से पहले आवेदन करें।',
    portal: 'scholarships.gov.in',
    url: 'https://scholarships.gov.in',
  },
  {
    slug: 'jharkhand-mukhyamantri-maiya-samman-yojana-review-camps',
    name_en: 'Jharkhand Maiya Samman Yojana',
    name_hi: 'झारखंड मईया सम्मान योजना',
    amount_en: '₹2,500 per month (₹30,000 a year)',
    amount_hi: 'हर महीने ₹2,500 (सालाना ₹30,000)',
    status_en:
      '27th installment (November 2026) credited in phases from around 17 November 2026. The 28th installment (December 2026) was awaited on 17 December 2026; no official date was announced.',
    status_hi:
      '27वीं किस्त (नवंबर 2026) 17 नवंबर 2026 के आसपास से चरणबद्ध रूप से जमा हुई। 17 दिसंबर 2026 तक 28वीं किस्त (दिसंबर 2026) का इंतजार था; कोई आधिकारिक तारीख घोषित नहीं हुई।',
    next_en: 'Check your bank passbook, the acknowledgement receipt at the block office, or call the helpline 1800-890-0215.',
    next_hi: 'बैंक पासबुक, ब्लॉक कार्यालय की पावती रसीद देखें या हेल्पलाइन 1800-890-0215 पर कॉल करें।',
    portal: 'mmmsy.jharkhand.gov.in',
    url: 'https://mmmsy.jharkhand.gov.in',
  },
];

const PAYMENT_STEPS = [
  {
    en: 'First check your status: Ladli Behna on cmladlibahna.mp.gov.in, Mahtari Vandan on mahtarivandan.cgstate.gov.in, PM Kisan under “Know Your Status”, NSP in your OTR login under application status, and Maiya Samman in your bank passbook or by calling 1800-890-0215.',
    hi: 'पहले अपना स्टेटस देखें: लाड़ली बहना cmladlibahna.mp.gov.in पर, महतारी वंदन mahtarivandan.cgstate.gov.in पर, पीएम किसान “Know Your Status” में, NSP अपने OTR लॉगिन में आवेदन स्टेटस के तहत, और मईया सम्मान बैंक पासबुक में या 1800-890-0215 पर कॉल करके।',
  },
  {
    en: 'Complete Aadhaar e-KYC and finish face authentication where the scheme asks for it. It is free on the official portal or app. A CSC may charge only the prescribed fee (₹30 for the full NSP OTR and application work).',
    hi: 'आधार e-KYC पूरी करें और जहां योजना मांगे वहां फेस ऑथेंटिकेशन करें। यह आधिकारिक पोर्टल या ऐप पर मुफ्त है। CSC केवल निर्धारित शुल्क ले सकता है (पूरे NSP OTR व आवेदन काम के लिए ₹30)।',
  },
  {
    en: 'Check the bank account: it must be your own active single account, linked to Aadhaar and seeded in NPCI for DBT. A joint account or a non-seeded account can return the payment. Visit your bank branch with Aadhaar and passbook to fix seeding.',
    hi: 'बैंक खाता जांचें: वह आपके नाम का सक्रिय एकल खाता हो, आधार से लिंक हो और DBT के लिए NPCI में सीडेड हो। संयुक्त खाता या बिना सीडिंग वाला खाता भुगतान वापस कर सकता है। सीडिंग ठीक कराने के लिए आधार और पासबुक लेकर बैंक शाखा जाएं।',
  },
  {
    en: 'Match your name, date of birth and mobile number in Aadhaar, the scheme portal and the bank. Correct a mismatch in the Aadhaar or portal record first, then check your status again in the next cycle.',
    hi: 'आधार, योजना पोर्टल और बैंक में नाम, जन्मतिथि और मोबाइल नंबर एक जैसे हों। पहले आधार या पोर्टल रिकॉर्ड में अंतर सुधारें, फिर अगले चक्र में स्टेटस दोबारा देखें।',
  },
  {
    en: 'Use official help only: the scheme portal, the helpline number shown on that portal, your bank branch, CSC or block office. No one should ask for money to “release” an installment.',
    hi: 'केवल आधिकारिक मदद लें: योजना पोर्टल, उसी पोर्टल पर दिखी हेल्पलाइन, अपनी बैंक शाखा, CSC या ब्लॉक कार्यालय। किसी को किस्त “दिलाने” के पैसे नहीं देने चाहिए।',
  },
];

const GLOSSARY = [
  {
    term_en: 'OTR (One Time Registration)',
    term_hi: 'OTR (वन टाइम रजिस्ट्रेशन)',
    def_en: 'A free, permanent 14-digit number on NSP that works as your login for all NSP scholarships. It is made with Aadhaar face authentication.',
    def_hi: 'NSP पर मुफ्त, स्थायी 14 अंकों का नंबर, जो सभी NSP छात्रवृत्तियों के लिए आपका लॉगिन होता है। यह आधार फेस ऑथेंटिकेशन से बनता है।',
  },
  {
    term_en: 'e-KYC',
    term_hi: 'e-KYC',
    def_en: 'Electronic Know Your Customer: online identity and Aadhaar verification. Incomplete e-KYC can hold or reject a payment.',
    def_hi: 'इलेक्ट्रॉनिक नो योर कस्टमर: ऑनलाइन पहचान और आधार सत्यापन। अधूरी e-KYC भुगतान रोक या अस्वीकार कर सकती है।',
  },
  {
    term_en: 'DBT',
    term_hi: 'DBT',
    def_en: 'Direct Benefit Transfer: the scheme sends money straight to your bank account through PFMS, not through a middleman.',
    def_hi: 'डायरेक्ट बेनिफिट ट्रांसफर: योजना PFMS से पैसा सीधे आपके बैंक खाते में भेजती है, किसी बिचौलिये के जरिए नहीं।',
  },
  {
    term_en: 'NPCI seeding (Aadhaar seeding)',
    term_hi: 'NPCI सीडिंग (आधार सीडिंग)',
    def_en: 'The mapping of your Aadhaar number to your bank account in the NPCI system. Without it, Aadhaar-based DBT payments can fail or return.',
    def_hi: 'NPCI सिस्टम में आपके आधार नंबर को बैंक खाते से जोड़ना। इसके बिना आधार-आधारित DBT भुगतान विफल या वापस हो सकता है।',
  },
  {
    term_en: 'Installment cycle',
    term_hi: 'किस्त चक्र',
    def_en: 'The period the scheme uses to send money: monthly for Ladli Behna and Maiya Samman, four-monthly for PM Kisan. The release date can change each cycle.',
    def_hi: 'योजना पैसा भेजने की अवधि: लाड़ली बहना और मईया सम्मान में मासिक, पीएम किसान में चार महीने। रिलीज तिथि हर चक्र में बदल सकती है।',
  },
  {
    term_en: 'L1 / L2 verification',
    term_hi: 'L1 / L2 सत्यापन',
    def_en: 'On NSP, L1 is verification by your institute’s nodal officer. L2 is verification by the district, state or ministry nodal officer.',
    def_hi: 'NSP पर L1 आपके संस्थान के नोडल अधिकारी का सत्यापन है। L2 जिला, राज्य या मंत्रालय के नोडल अधिकारी का सत्यापन है।',
  },
  {
    term_en: 'CSC',
    term_hi: 'CSC',
    def_en: 'Common Service Centre: a local digital service point. Some work can be done there, but only the prescribed fee should be charged.',
    def_hi: 'कॉमन सर्विस सेंटर: स्थानीय डिजिटल सेवा केंद्र। वहां कुछ काम हो सकते हैं, पर केवल निर्धारित शुल्क ही लिया जाना चाहिए।',
  },
];

const OFFICIAL_SOURCES = [
  { name: 'PM Kisan Samman Nidhi', url: 'https://pmkisan.gov.in' },
  { name: 'National Scholarship Portal', url: 'https://scholarships.gov.in' },
  { name: 'MP Ladli Behna Yojana', url: 'https://cmladlibahna.mp.gov.in' },
  { name: 'Jharkhand Maiya Samman Yojana', url: 'https://mmmsy.jharkhand.gov.in' },
  { name: 'Chhattisgarh Mahtari Vandan Yojana', url: 'https://mahtarivandan.cgstate.gov.in' },
  { name: 'MP Samagra', url: 'https://samagra.gov.in' },
  { name: 'Press Information Bureau (PIB)', url: 'https://pib.gov.in' },
];

export default function UpdatesDirectoryClient({
  updates,
  initialLang = 'en',
}: UpdatesDirectoryClientProps) {
  const router = useRouter();
  const isHi = initialLang === 'hi';
  const { isDark, toggleTheme } = useTheme();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [category, setCategory] = useState<CategoryFilter>('all');

  const prefix = isHi ? '/hi' : '';
  const presentCategories = Array.from(new Set(updates.map((u) => u.category)));
  const visibleUpdates =
    category === 'all' ? updates : updates.filter((u) => u.category === category);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Header
        lang={initialLang}
        onToggleLang={() => {
          if (isHi) {
            router.push('/updates');
          } else {
            router.push('/hi/updates');
          }
        }}
        onOpenSearch={() => setSearchModalOpen(true)}
        onSelectNav={(nav) => {
          if (nav === 'home') router.push(prefix || '/');
          else if (nav === 'schemes') router.push(`${prefix}/schemes`);
          else if (nav === 'finder') router.push(`${prefix}/finder`);
          else if (nav === 'checker') router.push(`${prefix}/checker`);
          else if (nav === 'states') router.push(`${prefix}/states`);
          else if (nav === 'updates') router.push(`${prefix}/updates`);
          else if (nav === 'trust') router.push(`${prefix}/about`);
        }}
        activeNav="updates"
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 mb-6">
          <Link href={isHi ? '/hi' : '/'} className="hover:text-amber-700 dark:hover:text-amber-400 flex items-center gap-1">
            <Home className="h-3.5 w-3.5" />
            <span>{isHi ? 'होम' : 'Home'}</span>
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-400" />
          <span className="font-semibold text-slate-900 dark:text-white">
            {isHi ? 'सरकारी अपडेट्स व अधिसूचनाएं' : 'Policy Updates & Gazettes'}
          </span>
        </nav>

        {/* Hero Header */}
        <div className="mb-6 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              <Bell className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              {isHi ? 'प्रमाणित सरकारी अपडेट' : 'Verified Policy Feed'}
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-400">
              {isHi
                ? 'किस्त तिथियां, राशि में बदलाव, e-KYC व बैंक सीडिंग नियम'
                : 'Installment dates, amount changes, e-KYC & bank seeding rules'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isHi ? 'सरकारी योजना ताजा अपडेट्स' : 'Government Schemes Latest Updates'}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            {isHi
              ? 'पीएम किसान 25वीं किस्त, लाड़ली बहना ₹1,500 की 43वीं किस्त, NSP 2026-27 का OTR फेस ऑथ और झारखंड मंईयां सम्मान ₹2,500 भुगतान — हर अपडेट की जानकारी आधिकारिक पोर्टल से जांचकर, तारीख और स्रोत के साथ। जहां तारीख घोषित नहीं है, वहां साफ लिखा है।'
              : 'PM Kisan 25th installment, Ladli Behna ₹1,500 43rd installment, NSP 2026-27 OTR face authentication and Jharkhand Maiya Samman ₹2,500 payments — each update is checked against the official portal, with dates and sources. Where a date is not announced, we say so clearly.'}
          </p>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 mb-6" role="tablist" aria-label={isHi ? 'अपडेट श्रेणी' : 'Update categories'}>
          <button
            type="button"
            role="tab"
            aria-selected={category === 'all'}
            onClick={() => setCategory('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              category === 'all'
                ? 'bg-amber-600 text-white border-amber-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
            }`}
          >
            {isHi ? 'सभी' : 'All'} ({updates.length})
          </button>
          {presentCategories.map((cat) => {
            const count = updates.filter((u) => u.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  category === cat
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
                }`}
              >
                {isHi ? CATEGORY_LABELS[cat].hi : CATEGORY_LABELS[cat].en} ({count})
              </button>
            );
          })}
        </div>

        {/* Updates Grid */}
        <div className="space-y-6 mb-12">
          {visibleUpdates.map((update) => {
            const articleUrl = isHi ? `/hi/updates/${update.slug}` : `/updates/${update.slug}`;
            const wasUpdated = update.updatedDate && update.updatedDate !== update.publishedDate;

            return (
              <article
                key={update.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 hover:border-amber-500/50 dark:hover:border-amber-500/50 transition-all shadow-xs flex flex-col md:flex-row md:items-start justify-between gap-6"
              >
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold uppercase tracking-wider">
                      <FileText className="h-3.5 w-3.5" />
                      {isHi ? CATEGORY_LABELS[update.category].hi : CATEGORY_LABELS[update.category].en}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {update.publishedDate}
                    </span>
                    {wasUpdated && (
                      <>
                        <span>·</span>
                        <span className="flex items-center gap-1 text-sky-700 dark:text-sky-400 font-medium">
                          <RefreshCw className="h-3 w-3" />
                          {isHi ? `अपडेट: ${update.updatedDate}` : `Updated: ${update.updatedDate}`}
                        </span>
                      </>
                    )}
                    <span>·</span>
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      {update.officialSource.authority}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 dark:text-white hover:text-amber-700 dark:hover:text-amber-400 transition-colors">
                    <Link href={articleUrl}>
                      {isHi ? update.title_hi : update.title_en}
                    </Link>
                  </h2>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {isHi ? update.summary_hi : update.summary_en}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    {(isHi ? update.keyFacts_hi : update.keyFacts_en).slice(0, 2).map((fact, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-lg"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span className="line-clamp-2">{fact}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 flex md:flex-col items-center md:items-end justify-between gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 md:text-right">
                    {isHi ? 'अंतिम सत्यापन:' : 'Last verified:'}{' '}
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{update.lastVerified}</span>
                  </span>
                  <Link
                    href={articleUrl}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
                  >
                    <span>{isHi ? 'पूरा अपडेट पढ़ें' : 'Read Full Update'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* All Updates at a Glance */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-7 mb-8">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2 rounded-xl bg-amber-600 text-white shrink-0">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {isHi ? 'सभी अपडेट एक नजर में (18 दिसंबर 2026 तक)' : 'All updates at a glance (as checked on 18 December 2026)'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {isHi
                  ? 'राशि, ताजा स्थिति, अगला कदम और जांचने का आधिकारिक पोर्टल — एक ही तालिका में।'
                  : 'Amount, latest status, next step and the official portal to check — in one table.'}
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold">
                  <th className="py-2.5 px-3">{isHi ? 'योजना / अपडेट' : 'Scheme / Update'}</th>
                  <th className="py-2.5 px-3">{isHi ? 'राशि' : 'Amount'}</th>
                  <th className="py-2.5 px-3">{isHi ? 'ताजा स्थिति' : 'Latest status'}</th>
                  <th className="py-2.5 px-3">{isHi ? 'अगला कदम' : 'Next step'}</th>
                  <th className="py-2.5 px-3">{isHi ? 'आधिकारिक पोर्टल' : 'Official portal'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                {GLANCE_ROWS.map((row) => (
                  <tr key={row.slug} className="align-top hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                      <Link
                        href={isHi ? `/hi/updates/${row.slug}` : `/updates/${row.slug}`}
                        className="hover:text-amber-700 dark:hover:text-amber-400 underline underline-offset-2"
                      >
                        {isHi ? row.name_hi : row.name_en}
                      </Link>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-800 dark:text-slate-200">
                      {isHi ? row.amount_hi : row.amount_en}
                    </td>
                    <td className="py-3 px-3 leading-relaxed">{isHi ? row.status_hi : row.status_en}</td>
                    <td className="py-3 px-3 leading-relaxed">{isHi ? row.next_hi : row.next_en}</td>
                    <td className="py-3 px-3">
                      <a
                        href={row.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                      >
                        <span>{row.portal}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-3">
            {isHi
              ? 'आंकड़े 18 दिसंबर 2026 को आधिकारिक पोर्टल व सरकारी घोषणाओं से जांचे गए। पूरी जानकारी, समय-सीमा और स्रोत के लिए ऊपर अपडेट खोलें।'
              : 'Figures were checked on 18 December 2026 against official portals and government announcements. Open an update above for full details, dates and sources.'}
          </p>
        </section>

        {/* How We Verify */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 p-6 sm:p-7 mb-8">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2 rounded-xl bg-emerald-600 text-white shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {isHi ? 'हर अपडेट को कैसे जांचते हैं' : 'How JanLabh verifies every update'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {isHi
                  ? 'अफवाह और आधिकारिक घोषणा के बीच अंतर साफ रखने के लिए हम ये चार कदम उठाते हैं:'
                  : 'To keep rumour and official announcement separate, every post follows these four checks:'}
              </p>
            </div>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            {(isHi
              ? [
                  'प्राथमिक स्रोत पहले: मंत्रालय का पोर्टल, PIB प्रेस रिलीज या राज्य विभाग का आदेश/पोर्टल।',
                  'तारीख, राशि और पात्रता की पंक्ति-दर-पंक्ति पुष्टि; पुराने आंकड़ों को सुधारा जाता है।',
                  'जहां आधिकारिक तारीख नहीं है, वहां “घोषित नहीं” लिखा जाता है; मीडिया रिपोर्ट को अलग से “संभावना” कहा जाता है।',
                  'हर पोस्ट पर अंतिम सत्यापन तिथि, जांचने वाला विभाग और आधिकारिक लिंक; बदलाव पर “अपडेट” तिथि।',
                ]
              : [
                  'Primary source first: the ministry portal, a PIB press release, or the state department order/portal.',
                  'Date, amount and eligibility are checked line by line; old figures are corrected, not left in place.',
                  'Where no official date exists, the post says “not announced”; media reports are labelled as a possibility.',
                  'Every post shows a last verified date, the authority and an official link; changes add an “Updated” date.',
                ]
            ).map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80"
              >
                <span className="flex items-center justify-center h-5 w-5 rounded-full bg-emerald-600 text-white text-[11px] font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-slate-700 dark:text-slate-300 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Payment Stuck Playbook */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 mb-8">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2 rounded-xl bg-sky-600 text-white shrink-0">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {isHi ? 'किस्त या छात्रवृत्ति नहीं आई? इस क्रम में जांचें' : 'Installment or scholarship not received? Check in this order'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {isHi
                  ? 'ज्यादातर रुके भुगतान इन्हीं पांच कदमों से साफ हो जाते हैं। पैसे देने की जरूरत नहीं है।'
                  : 'Most held payments clear with these five steps. You do not need to pay anyone.'}
              </p>
            </div>
          </div>
          <ol className="space-y-2.5">
            {PAYMENT_STEPS.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80"
              >
                <span className="flex items-center justify-center h-5 w-5 rounded-full bg-sky-600 text-white text-[11px] font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {isHi ? step.hi : step.en}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* Glossary */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 mb-8">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'इन अपडेट्स में इस्तेमाल शब्दों का सरल अर्थ' : 'Simple meanings of terms used in these updates'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-4">
            {isHi
              ? 'e-KYC, OTR, DBT और NPCI सीडिंग जैसे शब्द पोर्टल और CSC पर आम हैं। यहां उनका सरल अर्थ है:'
              : 'Words like e-KYC, OTR, DBT and NPCI seeding are common on portals and at a CSC. Here is what they mean in simple words:'}
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {GLOSSARY.map((item) => (
              <div
                key={item.term_en}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80"
              >
                <dt className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  {isHi ? item.term_hi : item.term_en}
                </dt>
                <dd className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mt-1">
                  {isHi ? item.def_hi : item.def_en}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Popular Guides */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'इन योजनाओं की पूरी गाइड पढ़ें' : 'Full guides for these schemes'}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {POPULAR_GUIDES.map((guide) => (
              <Link
                key={guide.href}
                href={`${prefix}${guide.href}`}
                className="group flex items-start justify-between gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-amber-500/60 transition-colors"
              >
                <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-amber-700 dark:group-hover:text-amber-400 leading-snug">
                  {isHi ? guide.title_hi : guide.title_en}
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-amber-600 shrink-0 mt-0.5" />
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Answers */}
        <section className="bg-amber-50/60 dark:bg-slate-900 rounded-2xl border border-amber-200/80 dark:border-slate-800 p-6 sm:p-7">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'ताजा अपडेट्स से जुड़े आम सवाल' : 'Quick answers about these updates'}
            </h2>
          </div>
          <div className="space-y-3">
            {QUICK_ANSWERS.map((item, idx) => (
              <div
                key={idx}
                className="p-4 bg-white dark:bg-slate-800/60 rounded-xl border border-amber-200/70 dark:border-slate-700/80 space-y-1.5"
              >
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {isHi ? item.q_hi : item.q_en}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {isHi ? item.a_hi : item.a_en}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Editorial Standards, Corrections & Sources */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 mt-8">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2 rounded-xl bg-emerald-600 text-white shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {isHi ? 'हमारी संपादन नीति, सुधार और स्रोत' : 'Our editorial rules, corrections and sources'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                {isHi ? 'पेज की अंतिम समीक्षा: 18 दिसंबर 2026' : 'This page was last reviewed on 18 December 2026'}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm mb-5">
            {(isHi
              ? [
                  'कौन लिखता है: JanLabh एक स्वतंत्र नागरिक जानकारी वेबसाइट है। यह सरकारी वेबसाइट नहीं है और कोई आवेदन या भुगतान नहीं करती।',
                  'पहले प्राथमिक स्रोत: हर अपडेट मंत्रालय के पोर्टल, PIB प्रेस रिलीज या राज्य विभाग के पोर्टल से जांचा जाता है। पोस्ट पर विभाग, स्रोत लिंक और जांच की तिथि रहती है।',
                  'सुधार, चुपचाप बदलाव नहीं: आधिकारिक आंकड़ा या तारीख बदलने पर पुराना आंकड़ा हटाकर नया लिखा जाता है और “अपडेट” तिथि बदलती है। आधिकारिक तारीख न होने पर “घोषित नहीं” लिखा जाता है और मीडिया रिपोर्ट को “संभावना” कहा जाता है।',
                  'गलती बताएं: पुरानी राशि या गलत तारीख दिखे तो संपर्क पेज से पेज का लिंक और आधिकारिक स्रोत भेजें। स्रोत से पुष्टि होने पर हम सुधार कर तिथि अपडेट करते हैं।',
                ]
              : [
                  'Who writes this: JanLabh is an independent citizens’ information website. It is not a government website and it does not process applications or payments.',
                  'Primary source first: each update is checked against the ministry portal, a PIB press release or the state department portal. Each post shows the authority, the source link and the date of the check.',
                  'Corrections, not silent edits: when an official figure or date changes, we replace the old figure and change the “Updated” date. When an official date is not announced, we write “not announced” and label media reports as a possibility.',
                  'Report a mistake: if you see an old amount or a wrong date, send the page link and the official source through the contact page. If we can confirm the error, we correct it and update the date.',
                ]
            ).map((rule, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 leading-relaxed"
              >
                {rule}
              </div>
            ))}
          </div>

          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
            {isHi ? 'आधिकारिक स्रोत जो हम जांचते हैं' : 'Official sources we check'}
          </h3>
          <div className="flex flex-wrap gap-2 mb-5">
            {OFFICIAL_SOURCES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-400 border border-slate-200 dark:border-slate-700"
              >
                <span>{source.name}</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
            <Link href={`${prefix}/about`} className="text-amber-700 dark:text-amber-400 hover:underline">
              {isHi ? 'JanLabh के बारे में' : 'About JanLabh'}
            </Link>
            <Link href={`${prefix}/contact`} className="text-amber-700 dark:text-amber-400 hover:underline">
              {isHi ? 'सुधार भेजें / संपर्क करें' : 'Send a correction / Contact'}
            </Link>
            <Link href={`${prefix}/disclaimer`} className="text-amber-700 dark:text-amber-400 hover:underline">
              {isHi ? 'अस्वीकरण' : 'Disclaimer'}
            </Link>
          </div>
        </section>
      </main>

      <Footer
        lang={initialLang}
        onSelectNav={(nav) => {
          if (nav === 'home') router.push(prefix || '/');
          else if (nav === 'schemes') router.push(`${prefix}/schemes`);
          else if (nav === 'finder') router.push(`${prefix}/finder`);
          else if (nav === 'checker') router.push(`${prefix}/checker`);
          else if (nav === 'states') router.push(`${prefix}/states`);
          else if (nav === 'updates') router.push(`${prefix}/updates`);
          else if (nav === 'trust') router.push(`${prefix}/about`);
        }}
        onSelectCategory={(catId) => {
          router.push(`${prefix}/categories/${catId}`);
        }}
        onSelectState={(stId) => {
          router.push(`${prefix}/states/${stId}`);
        }}
      />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        lang={initialLang}
        onSelectScheme={(s) => {
          setSearchModalOpen(false);
          router.push(`${prefix}/schemes/${s.slug}`);
        }}
      />
    </div>
  );
}
