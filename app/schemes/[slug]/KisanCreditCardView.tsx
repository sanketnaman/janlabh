'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Scheme, Language } from '@/types';
import { SCHEMES } from '@/data/schemes';
import { useTheme } from '@/hooks/useTheme';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchModal from '@/components/LazySearchModal';
import CommunityCallout from '@/components/CommunityCallout';
import AuthorByline from '@/components/AuthorByline';
import PreferredSourceButton from '@/components/PreferredSourceButton';
import DocumentSlipModal from '@/components/LazyDocumentSlipModal';
import {
  AlertTriangle,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  HelpCircle,
  Info,
  Printer,
  ShieldAlert,
  Square,
} from 'lucide-react';

interface KisanCreditCardViewProps {
  scheme: Scheme;
  initialLang?: Language;
}

/**
 * Renders prose inline with muted square-bracket citations and clickable official domains.
 */
function RichInline({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]|cms\.rbi\.org\.in|pmkisan\.gov\.in|fasalrin\.gov\.in)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith('[') && part.endsWith(']')) {
          return (
            <span key={idx} className="text-xs text-slate-500 dark:text-slate-400 font-normal">
              {part}
            </span>
          );
        }
        if (part === 'cms.rbi.org.in' || part === 'pmkisan.gov.in' || part === 'fasalrin.gov.in') {
          return (
            <a
              key={idx}
              href={`https://${part}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 font-medium inline-flex items-center gap-0.5"
            >
              <span>{part}</span>
              <ExternalLink className="h-3 w-3 inline shrink-0" aria-hidden="true" />
            </a>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

const LOAN_ROWS_EN = [
  ['Maximum short-term loan limit', '₹3 lakh (crop + allied activities together)'],
  ['Sub-limit for allied activities (animal husbandry, dairy, fisheries, beekeeping, etc.)', '₹2 lakh, within the overall ₹3 lakh'],
  ['Interest you pay on time', '4 per cent a year'],
  ['Interest you pay if you miss the deadline', "7 per cent a year (or the bank's normal rate, whichever applies)"],
  ['Collateral you need up to ₹2 lakh', 'None'],
  ['Collateral for loans above ₹2 lakh', 'As the bank decides'],
  ['Composite facility tenure', '6 years'],
];

const LOAN_ROWS_HI = [
  ['अधिकतम अल्पकालिक ऋण सीमा', '₹3 लाख (फसल + संबंधित कार्य एक साथ)'],
  ['संबंधित कार्यों के लिए उप-सीमा (पशुपालन, डेयरी, मत्स्य, मधुमक्खी पालन आदि)', '₹2 लाख, ₹3 लाख की कुल सीमा के भीतर'],
  ['समय पर चुकाने पर ब्याज', '4 प्रतिशत सालाना'],
  ['समय पर न चुकाने पर ब्याज', '7 प्रतिशत सालाना (या बैंक की सामान्य दर, जो लागू हो)'],
  ['₹2 लाख तक गारंटी', 'नहीं चाहिए'],
  ['₹2 लाख से ऊपर गारंटी', 'बैंक अपनी नीति के अनुसार तय करता है'],
  ['कुल सुविधा की अवधि', '6 साल'],
];

const ELIGIBILITY_EN = [
  'A farmer, alone or jointly, who cultivates your own land.',
  'A tenant farmer, oral lessee or sharecropper. For sharecroppers and oral lessees, an affidavit with the details of the land tilled and crops grown is acceptable for loans up to ₹50,000. [RBI Direction (Commercial), para 28]',
  'A Self-Help Group (SHG) or Joint Liability Group (JLG) of farmers.',
  'A farmer doing animal husbandry, poultry, fisheries, aquaculture, sericulture, beekeeping, lac culture or a similar allied activity.',
];

const ELIGIBILITY_HI = [
  'किसान, अकेले या संयुक्त, जो अपनी ज़मीन पर खेती करते हैं।',
  'बटाईदार, मौखिक पट्टेदार (oral lessee) या शेयरक्रॉपर। बटाईदार और मौखिक पट्टेदारों के लिए ₹50,000 तक के लोन पर, ज़मीन और उगाई जा रही फसल की जानकारी वाला शपथ पत्र स्वीकार होता है। [RBI Direction (Commercial), para 28]',
  'किसानों का स्वयं सहायता समूह (SHG) या संयुक्त देयता समूह (JLG)।',
  'पशुपालन, मुर्गी पालन, मत्स्य, जलीय खेती, रेशम कीट पालन, मधुमक्खी पालन, लाख पालन या इसी तरह के किसी संबंधित कार्य में लगे किसान।',
];

const DOCS_EN = [
  'Aadhaar card, Aadhaar-linked to a mobile number you use.',
  'Land record, tenancy certificate, or an equivalent record acceptable to the bank. Sharecroppers and oral lessees can use an affidavit for loans up to ₹50,000.',
  'Proof of identity and address, usually your Aadhaar and voter ID or passport.',
  'A bank account passbook copy. For most farmers this is the account at the same bank where the KCC will be opened.',
  'Two passport-size photographs.',
  'A self-declaration of social category (SC/ST, etc.) if that applies. No separate certificate is needed. [MISS 2025-26, para 4(iv)]',
  'A declaration that you do not have another KCC.',
];

const DOCS_HI = [
  'आधार कार्ड, जिसमें आपका चालू मोबाइल नंबर लिंक हो।',
  'ज़मीन का रिकॉर्ड (जमाबंदी, खसरा, खतौनी), पट्टेदारी प्रमाण पत्र, या बैंक को मान्य कोई समकक्ष दस्तावेज़। बटाईदार और मौखिक पट्टेदार ₹50,000 तक के लोन के लिए शपथ पत्र दे सकते हैं।',
  'पहचान और पते का प्रमाण, आम तौर पर आधार और वोटर ID या पासपोर्ट।',
  'बैंक पासबुक की कॉपी। ज़्यादातर किसानों के लिए यह उसी बैंक का खाता होता है जहाँ KCC खुलेगा।',
  'दो पासपोर्ट साइज फोटो।',
  'SC/ST आदि की स्व-घोषणा, अगर आप पर लागू हो। इसके लिए अलग प्रमाण पत्र की ज़रूरत नहीं है। [MISS 2025-26, para 4(iv)]',
  'एक घोषणा कि आपके पास दूसरा KCC नहीं है।',
];

const STEPS_EN = [
  {
    head: 'Step 1. Go to the bank where you already have an account.',
    body: 'KCC is best taken at your home branch, because the limit sits as a cash credit account linked to your savings account. You can open a KCC at a commercial bank, a regional rural bank, a cooperative bank or a computerised PACS. [MISS 2025-26, para (i)]',
  },
  {
    head: 'Step 2. Collect the KCC form.',
    body: 'The one-page form is available at the branch, and also for download from pmkisan.gov.in under "Download KCC Form". You can fill it offline and carry it.',
  },
  {
    head: 'Step 3. The bank verifies your land and your identity.',
    body: 'The branch officer checks your land record or tenancy certificate, verifies your Aadhaar, and runs a pre-sanction check on the Kisan Rin Portal to make sure you do not already have a KCC. [MISS 2025-26, para 4(i)]',
  },
  {
    head: 'Step 4. The bank fixes your limit.',
    body: 'It uses the Scale of Finance (SoF) notified by your state for the crop you grow, multiplied by the area you cultivate. To this the bank adds 10 per cent for post-harvest and household consumption, 20 per cent for farm maintenance, and crop insurance premium if any. [RBI Direction (Commercial), para 12(1)] For a first-year SoF that has not yet been revised, the bank adds a 10 per cent notional hike. [RBI Direction (Commercial), para 12(3)]',
  },
  {
    head: 'Step 5. You sign the sanction papers and get a RuPay KCC card.',
    body: 'Every KCC account must come with a RuPay card. [MISS 2025-26, para 4(xi)]',
  },
  {
    head: 'Step 6. Draw the money as you need it.',
    body: 'You can withdraw at the branch, at an ATM, over UPI, through mobile banking, or at agricultural input dealers and mandis that accept KCC cards. [RBI Direction (Commercial), para 34] Draw it in parts across the season, not all at once, because interest runs only on the amount you have actually taken. [MISS 2025-26, para 4(x)]',
  },
  {
    head: 'Step 7. Repay on time to claim the 4 per cent rate.',
    body: 'Repay the drawn amount within one year of drawing it, and the government returns 3 per cent of the interest to the bank on your behalf. [MISS 2025-26, para (ii)] There must also be a minimum gap of seven days between repayment of one cycle and the next drawal, to prevent "evergreening". [MISS 2025-26, para 4(ix)]',
  },
];

const STEPS_HI = [
  {
    head: 'चरण 1. उसी बैंक जाएँ जहाँ आपका पहले से खाता है।',
    body: 'KCC अपने होम ब्रांच पर ही सबसे बेहतर रहता है, क्योंकि यह लिमिट एक cash credit खाते की तरह आपके बचत खाते से जुड़ी होती है। आप कमर्शियल बैंक, रीजनल रूरल बैंक, कोऑपरेटिव बैंक या कंप्यूटराइज्ड PACS, किसी में भी KCC खुलवा सकते हैं। [MISS 2025-26, para (i)]',
  },
  {
    head: 'चरण 2. KCC फॉर्म लें।',
    body: 'एक-पन्ने का फॉर्म शाखा पर मिलता है, और pmkisan.gov.in पर "Download KCC Form" सेक्शन से डाउनलोड भी किया जा सकता है। आप इसे पहले से भरकर ले जा सकते हैं।',
  },
  {
    head: 'चरण 3. बैंक आपकी ज़मीन और पहचान सत्यापित करता है।',
    body: 'शाखा का अधिकारी आपका ज़मीन रिकॉर्ड या पट्टेदारी प्रमाण जाँचता है, आधार प्रमाणित करता है, और किसान ऋण पोर्टल (KRP) पर एक pre-sanction जाँच करता है कि कहीं आपके पास पहले से KCC तो नहीं। [MISS 2025-26, para 4(i)]',
  },
  {
    head: 'चरण 4. बैंक आपकी लिमिट तय करता है।',
    body: 'वह आपके राज्य द्वारा अधिसूचित Scale of Finance (SoF) को आपकी फसल के अनुसार और खेती के रकबे से गुणा करता है। इसमें वह फसल कटाई के बाद के खर्च और घरेलू खपत के लिए 10%, खेत के रखरखाव के लिए 20%, और अगर फसल बीमा लेना हो तो उसका प्रीमियम जोड़ता है। [RBI Direction (Commercial), para 12(1)] अगर पहले साल की SoF अभी तय नहीं हुई है, तो बैंक पिछले साल की SoF पर 10% notional hike लगाकर लिमिट तय करता है। [RBI Direction (Commercial), para 12(3)]',
  },
  {
    head: 'चरण 5. कागज़ों पर दस्तख़त करें और RuPay KCC कार्ड लें।',
    body: 'हर KCC खाते के साथ RuPay कार्ड मिलना अनिवार्य है। [MISS 2025-26, para 4(xi)]',
  },
  {
    head: 'चरण 6. ज़रूरत के हिसाब से पैसा निकालें।',
    body: 'आप शाखा पर, ATM से, UPI के ज़रिए, मोबाइल बैंकिंग से, या KCC कार्ड लेने वाले कृषि इनपुट डीलर और मंडियों पर निकाल सकते हैं। [RBI Direction (Commercial), para 34] पूरे मौसम में थोड़ा-थोड़ा निकालें, एक बार में सब नहीं, क्योंकि ब्याज सिर्फ उसी राशि पर चलता है जो सचमुच निकाली गई है। [MISS 2025-26, para 4(x)]',
  },
  {
    head: 'चरण 7. समय पर चुकाकर 4% वाली दर पाएँ।',
    body: 'जो राशि निकाली है, उसे निकाले जाने के एक साल के भीतर चुका दें, तो सरकार उस ब्याज का 3% बैंक को आपकी ओर से वापस कर देती है। [MISS 2025-26, para (ii)] एक चक्र की वापसी और अगली निकासी के बीच कम से कम 7 दिन का अंतर होना ज़रूरी है, ताकि "evergreening" न हो। [MISS 2025-26, para 4(ix)]',
  },
];

const SOURCES_LIST = [
  "Modified Interest Subvention Scheme (MISS) FY 2025-26 — Ministry of Agriculture & Farmers' Welfare, 16 June 2025",
  'RBI [Commercial Banks – Kisan Credit Card (KCC) Scheme] Directions, 2026 — RBI/FIDD/2026-27/402, 19 June 2026',
  'RBI [Rural Co-operative Banks – Kisan Credit Card (KCC) Scheme] Directions, 2026 — RBI/FIDD/2026-27/405, 19 June 2026',
  'Kisan Rin Portal — fasalrin.gov.in',
  'PM-Kisan portal — pmkisan.gov.in (for the KCC form)',
];

export default function KisanCreditCardView({ scheme, initialLang }: KisanCreditCardViewProps) {
  const router = useRouter();
  const { isDark, toggleTheme } = useTheme();
  const isHi = (initialLang || 'en') === 'hi';
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [slipModalOpen, setSlipModalOpen] = useState(false);

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleSelectNav = (nav: string) => {
    const prefix = isHi ? '/hi' : '';
    if (nav === 'home') router.push(prefix || '/');
    else if (nav === 'schemes') router.push(`${prefix}/schemes`);
    else if (nav === 'finder') router.push(`${prefix}/finder`);
    else if (nav === 'checker') router.push(`${prefix}/checker`);
    else if (nav === 'states') router.push(`${prefix}/states`);
    else if (nav === 'updates') router.push(`${prefix}/updates`);
    else if (nav === 'trust') router.push(`${prefix}/about`);
  };

  const relatedSchemes = SCHEMES.filter(
    (s) => s.id !== scheme.id && (s.category === 'farmers' || s.slug === 'atal-pension-yojana-apy-retirement')
  ).slice(0, 3);

  const faqs = isHi ? scheme.faqs_hi : scheme.faqs_en;
  const loanRows = isHi ? LOAN_ROWS_HI : LOAN_ROWS_EN;
  const eligibilityList = isHi ? ELIGIBILITY_HI : ELIGIBILITY_EN;
  const docsList = isHi ? DOCS_HI : DOCS_EN;
  const stepsList = isHi ? STEPS_HI : STEPS_EN;

  const tocItems = isHi
    ? [
        { id: 'what-is-kcc', label: 'किसान क्रेडिट कार्ड क्या है?' },
        { id: 'loan-and-rate', label: 'कितना लोन मिलता है, और किस दर पर?' },
        { id: 'eligibility', label: 'कौन आवेदन कर सकता है?' },
        { id: 'one-farmer-one-kcc', label: 'एक किसान, एक KCC' },
        { id: 'rbi-2027-rules', label: '1 जनवरी 2027 से RBI के नए नियम' },
        { id: 'documents', label: 'कौन से कागज़ चाहिए' },
        { id: 'how-to-apply', label: 'कैसे आवेदन करें' },
        { id: 'faq', label: 'अक्सर पूछे जाने वाले सवाल' },
      ]
    : [
        { id: 'what-is-kcc', label: 'What is a Kisan Credit Card?' },
        { id: 'loan-and-rate', label: 'How much loan do you get, and at what rate?' },
        { id: 'eligibility', label: 'Who can apply?' },
        { id: 'one-farmer-one-kcc', label: 'One Farmer, One KCC' },
        { id: 'rbi-2027-rules', label: 'New RBI rules from 1 January 2027' },
        { id: 'documents', label: 'Documents you need' },
        { id: 'how-to-apply', label: 'How to apply' },
        { id: 'faq', label: 'Frequently asked questions' },
      ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Header
        lang={initialLang || 'en'}
        onToggleLang={() => {
          router.push(isHi ? `/schemes/${scheme.slug}` : `/hi/schemes/${scheme.slug}`);
        }}
        onOpenSearch={() => setSearchModalOpen(true)}
        onSelectNav={handleSelectNav}
        activeNav="schemes"
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      {/* Breadcrumb strip */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-3 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl flex items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 min-w-0">
            <Link href={isHi ? '/hi' : '/'} className="hover:text-amber-600 dark:hover:text-amber-400 shrink-0">
              {isHi ? 'होम' : 'Home'}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <Link href={isHi ? '/hi/schemes' : '/schemes'} className="hover:text-amber-600 dark:hover:text-amber-400 shrink-0">
              {isHi ? 'योजनाएं' : 'Schemes'}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate font-medium text-slate-900 dark:text-white">
              {isHi ? scheme.shortTitle_hi : scheme.shortTitle_en}
            </span>
          </nav>
        </div>
      </div>

      <main className="flex-1 py-6 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-6 sm:space-y-8">
          {/* Hero Banner */}
          {scheme.bannerImage && (
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
              <Image
                src={scheme.bannerImage}
                alt={isHi ? scheme.title_hi : scheme.title_en}
                width={1200}
                height={630}
                priority
                className="w-full h-auto rounded-2xl block"
              />
            </div>
          )}

          {/* 1. H1, Last checked line, 2 opening paragraphs, compact Key-Facts box */}
          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                <Clock className="h-3.5 w-3.5" />
                <span>{isHi ? 'आखिरी बार जाँचा गया: दिसंबर 2026' : 'Last checked: December 2026'}</span>
              </span>
              <Link
                href={isHi ? `/hi/checker?scheme=${scheme.slug}` : `/checker?scheme=${scheme.slug}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{isHi ? 'पात्रता जांचें' : 'Check Eligibility'}</span>
              </Link>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              {isHi
                ? 'किसान क्रेडिट कार्ड (KCC): कितना लोन, 4% ब्याज और कैसे बनवाएं'
                : 'Kisan Credit Card (KCC): Loan Limit, 4% Interest, and How to Apply'}
            </h1>

            <AuthorByline lang={isHi ? 'hi' : 'en'} />

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    किसान क्रेडिट कार्ड आपको अपने नाम पर खेती के लिए एक तैयार उधार सीमा देता है, सरकार की ब्याज सब्सिडी के साथ। पैसा बैंक में एक लिमिट की तरह बैठा रहता है, आप जितना ज़रूरत हो उतना निकालते हैं, और ब्याज सिर्फ उतनी ही राशि पर चलता है जितनी आपने सचमुच निकाली है।
                  </p>
                  <p>
                    ₹3 लाख तक के लोन पर सरकार बैंक को ब्याज की सब्सिडी देती है, इसलिए आपको सालाना सिर्फ 7 प्रतिशत देना होता है। अगर आप एक साल के भीतर अपनी निकाली हुई रकम चुका देते हैं, तो सरकार आपको 3 प्रतिशत और लौटा देती है, और आपकी असली ब्याज दर 4 प्रतिशत सालाना बैठती है।
                  </p>
                </>
              ) : (
                <>
                  <p>
                    A Kisan Credit Card gives you a ready line of short-term credit for farming, in your own name, at a government-subsidised rate. The money sits as a limit at your bank, you draw what you need, and interest only runs on what you actually use.
                  </p>
                  <p>
                    For loans up to ₹3 lakh, the government pays the bank an interest subsidy, so you pay only 7 per cent a year. If you clear your dues within a year, the government gives you 3 per cent back, which brings your effective rate down to 4 per cent a year.
                  </p>
                </>
              )}
            </div>

            {/* Compact Key-Facts box using only phrases from the loan table */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50">
                <div className="text-xs font-semibold text-amber-900 dark:text-amber-300">
                  {isHi ? 'अधिकतम अल्पकालिक ऋण सीमा' : 'Maximum short-term loan limit'}
                </div>
                <div className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {isHi ? '₹3 लाख' : '₹3 lakh'}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50">
                <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-300">
                  {isHi ? 'समय पर चुकाने पर ब्याज' : 'Interest you pay on time'}
                </div>
                <div className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {isHi ? '4 प्रतिशत सालाना' : '4 per cent a year'}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isHi ? '₹2 लाख तक गारंटी' : 'Collateral you need up to ₹2 lakh'}
                </div>
                <div className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {isHi ? 'नहीं चाहिए' : 'None'}
                </div>
              </div>
            </div>
          </section>

          {/* 2. Short Table of Contents */}
          <nav
            aria-label={isHi ? 'विषय सूची' : 'Table of contents'}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm"
          >
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400 hover:underline font-medium"
                  >
                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* What is a Kisan Credit Card? */}
          <section id="what-is-kcc" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'किसान क्रेडिट कार्ड क्या है?' : 'What is a Kisan Credit Card?'}
            </h2>
            {isHi ? (
              <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>
                  किसान क्रेडिट कार्ड (KCC) भारत सरकार की योजना है, जिसे कृषि एवं किसान कल्याण मंत्रालय, RBI और NABARD मिलकर चलाते हैं। यह बाज़ार वाले क्रेडिट कार्ड जैसा नहीं है। यह आपके बैंक से मिली एक समेकित (composite) उधार सुविधा है, जिसमें खेती की सारी ज़रूरतें एक ही लिमिट में आती हैं, और ऊपर से एक RuPay कार्ड और पासबुक मिलती है।
                </p>
                <p>
                  <RichInline text="एक KCC लोन इन आठ चीज़ों को एक साथ कवर करता है: फसल उगाने की लागत, पशुपालन-मत्स्य जैसे संबंधित कार्य, फसल कटाई के बाद के खर्च, परिवार की खपत, खेत की संपत्तियों का रखरखाव, बीमा प्रीमियम, उपज बेचने के लिए लोन, और खेत के उपकरण के लिए निवेश लोन। [RBI Direction (Commercial), para 8]" />
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>
                  The Kisan Credit Card (KCC) is a Government of India scheme run by the Ministry of Agriculture &amp; Farmers&apos; Welfare, with the RBI and NABARD. It is not a credit card in the retail sense. It is a composite credit facility sanctioned by your bank for all your farm needs together, with a RuPay card and passbook on top.
                </p>
                <p>
                  <RichInline text="A KCC loan covers eight things in one limit: cost of growing crops, allied activities like animal husbandry or fisheries, post-harvest expenses, family consumption, maintenance of farm assets, insurance premiums, produce marketing loans, and investment credit for farm equipment. [RBI Direction (Commercial), para 8]" />
                </p>
              </div>
            )}
          </section>

          {/* 3. How much loan table */}
          <section id="loan-and-rate" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कितना लोन मिलता है, और किस दर पर?' : 'How much loan do you get, and at what rate?'}
            </h2>

            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[460px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      {isHi ? 'मद' : 'Item'}
                    </th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      {isHi ? 'राशि' : 'Amount'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {loanRows.map(([item, amount], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{item}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="4 प्रतिशत की दर अपने आप नहीं मिलती। बैंक पहले 7 प्रतिशत लगाता है। अगर आप निकाली गई रकम उसी को निकाले जाने के एक साल के भीतर चुका देते हैं, तो सरकार उस ब्याज का 3 प्रतिशत बैंक को वापस करती है, और आपकी असली लागत 4 प्रतिशत बैठती है। अगर समय पर नहीं चुकाया, तो आप पूरा 7 प्रतिशत, या जो बैंक की सामान्य दर हो, वही देंगे। [MISS 2025-26, para (i) और (ii)]" />
                  </p>
                  <p>
                    4 प्रतिशत की दर वित्त वर्ष 2025-26 के लिए पुष्ट है। सरकार हर साल इस योजना को आगे बढ़ाती है, लेकिन हर बढ़ावा एक अलग आदेश है, अपने आप नहीं होता।
                  </p>
                  <p>
                    <RichInline text="जो छोटे और सीमांत किसान फसल कटाई के बाद अपनी उपज WDRA से मान्यता प्राप्त गोदाम में रखते हैं और बदले में परक्राम्य गोदाम रसीद (negotiable warehouse receipt) लेते हैं, उन्हें कटाई के बाद भी 6 महीने तक यही सब्सिडी मिलती रहती है। [MISS 2025-26, para (v)]" />
                  </p>
                  <p>
                    <RichInline text='सीमांत किसानों (1 हेक्टेयर तक ज़मीन वाले) को "Flexi KCC" के रूप में ₹10,000 से ₹50,000 तक की सीमा मिल सकती है, और इसमें बैंक को ज़मीन के मूल्य से सीमा जोड़ने की ज़रूरत नहीं होती। [RBI Direction (Commercial), para 12(7)]' />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="The 4 per cent rate is not automatic. The bank charges 7 per cent to begin with. If you repay the drawn amount within one year of drawing it, the government returns 3 per cent of that interest to the bank, and your effective cost works out to 4 per cent. If you do not repay in time, you pay the full 7 per cent, or whatever the bank's normal rate is. [MISS 2025-26, para (i) and (ii)]" />
                  </p>
                  <p>
                    The 4 per cent rate is confirmed for the financial year 2025-26. The government extends this scheme every year, but each extension is a separate order, not an automatic continuation.
                  </p>
                  <p>
                    <RichInline text="Small and marginal farmers who store harvested produce in a WDRA-accredited warehouse against a negotiable warehouse receipt get the same subvention for another six months after harvest. [MISS 2025-26, para (v)]" />
                  </p>
                  <p>
                    <RichInline text="Marginal farmers, that is farmers with up to 1 hectare of land, can also take a Flexi KCC of ₹10,000 to ₹50,000 without the bank having to tie the limit to land value. [RBI Direction (Commercial), para 12(7)]" />
                  </p>
                </>
              )}
            </div>
          </section>

          {/* 4. Eligibility */}
          <section id="eligibility" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कौन आवेदन कर सकता है?' : 'Who can apply?'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
              <RichInline
                text={
                  isHi
                    ? 'इनमें से किसी भी श्रेणी में आप आते हैं तो आवेदन कर सकते हैं। [RBI Direction (Commercial), paras 11 और 14]'
                    : 'You can apply if you fall in any of these groups. [RBI Direction (Commercial), paras 11 and 14]'
                }
              />
            </p>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 list-disc pl-5">
              {eligibilityList.map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 pt-1">
              <RichInline
                text={
                  isHi
                    ? 'सरकार की ब्याज सब्सिडी के लिए आधार सीडिंग और e-KYC अनिवार्य हैं। [MISS 2025-26, para 4(iii)]'
                    : 'Aadhaar seeding and e-KYC are mandatory for the government interest subsidy. [MISS 2025-26, para 4(iii)]'
                }
              />
            </p>
            <div className="pt-1">
              <Link
                href={isHi ? `/hi/checker?scheme=${scheme.slug}` : `/checker?scheme=${scheme.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-emerald-950 dark:text-emerald-100 bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/80 dark:hover:bg-emerald-900/80 border border-emerald-400 dark:border-emerald-700 transition-colors shadow-xs"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{isHi ? 'पात्रता जांचें' : 'Check Eligibility'}</span>
              </Link>
            </div>
          </section>

          {/* 5. One Farmer, One KCC warning callout */}
          <section
            id="one-farmer-one-kcc"
            className="scroll-mt-20 bg-amber-50/80 dark:bg-amber-950/30 p-6 sm:p-8 rounded-2xl border border-amber-300 dark:border-amber-800/70 space-y-3"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-amber-950 dark:text-amber-200 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{isHi ? 'एक किसान, एक KCC' : 'One Farmer, One KCC'}</span>
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="2025-26 से हर व्यक्ति के नाम पर सिर्फ एक KCC खाता रखा जा सकता है। लोन देने से पहले बैंक आपसे एक लिखित अंडरटेकिंग लेता है कि आपके पास कहीं और KCC नहीं है। [MISS 2025-26, para 4(i)]" />
                  </p>
                  <p>
                    <RichInline text="अगर आपके नाम पर दूसरा KCC पाया जाता है, तो दोनों खातों पर सब्सिडी रोकी जा सकती है। [MISS 2025-26, para 4(ii)]" />
                  </p>
                  <p>
                    अगर आपका किसी पुराने बैंक में KCC है जो आपको याद नहीं है, तो नया खुलवाने से पहले उसे बंद करवा लें, या अपने मौजूदा बैंक से उसे मर्ज करवा लें। योजना यह भी कहती है कि एक ज़मीन के टुकड़े पर सिर्फ एक MISS लाभ मिलेगा, इसलिए परिवार के अलग-अलग सदस्य उसी ज़मीन पर अलग-अलग सब्सिडी नहीं ले सकते।
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="From 2025-26, only one KCC account is allowed per person. Before the loan is given, your bank will take a signed undertaking that you do not hold another KCC anywhere. [MISS 2025-26, para 4(i)]" />
                  </p>
                  <p>
                    <RichInline text="If a second KCC turns up in your name, the subsidy on both accounts can be stopped. [MISS 2025-26, para 4(ii)]" />
                  </p>
                  <p>
                    If you have an old KCC at another bank that you forgot about, close it before you apply, or ask your current bank to merge it. The scheme also says that one MISS benefit is allowed per land parcel, so family members cannot claim subsidy separately on the same land.
                  </p>
                </>
              )}
            </div>
          </section>

          {/* 6. New RBI rules from 1 January 2027 info callout */}
          <section
            id="rbi-2027-rules"
            className="scroll-mt-20 bg-sky-50/80 dark:bg-sky-950/30 p-6 sm:p-8 rounded-2xl border border-sky-200 dark:border-sky-800/70 space-y-3"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-sky-950 dark:text-sky-200 flex items-center gap-2">
              <Info className="h-5 w-5 text-sky-600 dark:text-sky-400 shrink-0" />
              <span>{isHi ? '1 जनवरी 2027 से RBI के नए नियम' : 'New RBI rules from 1 January 2027'}</span>
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    RBI ने बैंकों के लिए KCC के नए निर्देश 19 जून 2026 को जारी किए हैं। ये 1 जनवरी 2027 या उसके बाद मंज़ूर या नवीनीकृत होने वाले KCC लोन पर लागू होंगे। इससे पहले मंज़ूर हुए लोन नवीनीकरण तक पुराने नियमों से चलेंगे।
                  </p>
                  <p>
                    इस पेज पर दी गई सीमाएँ, जैसे ₹2 लाख तक बिना गारंटी, 6 साल की सुविधा और सीमांत किसानों के लिए Flexi KCC, इन्हीं नए निर्देशों से हैं। अगर आप जनवरी से पहले आवेदन कर रहे हैं, तो अपनी शाखा से पूछ लें कि आपकी फाइल पर कौन से नियम लागू हो रहे हैं।
                  </p>
                </>
              ) : (
                <>
                  <p>
                    The RBI issued new KCC directions for banks on 19 June 2026. They apply to KCC loans sanctioned or renewed on or after 1 January 2027. Loans sanctioned before that continue under the earlier rules until they are renewed.
                  </p>
                  <p>
                    The limits on this page, such as ₹2 lakh without collateral, the 6-year facility and the Flexi KCC for marginal farmers, come from these new directions. If you are applying before January, ask your branch which rules it is using for your file.
                  </p>
                </>
              )}
            </div>
          </section>

          {/* 7. Documents as an interactive checklist */}
          <section id="documents" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {isHi ? 'कौन से कागज़ चाहिए' : 'Documents you need'}
              </h2>
              <button
                type="button"
                onClick={() => setSlipModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-all hover:shadow cursor-pointer"
                title={isHi ? 'दस्तावेज़ पर्ची A4 प्रिंट करें या पीडीएफ सेव करें' : 'Print Document Slip or Save as PDF'}
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{isHi ? 'दस्तावेज़ पर्ची प्रिंट / PDF' : 'Print / Download Slip'}</span>
              </button>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
              <RichInline
                text={
                  isHi
                    ? 'आवेदन के समय बैंक एक बार में ये कागज़ माँगता है। [RBI Direction (Commercial), para 29]'
                    : 'Banks ask for a one-time set at application. [RBI Direction (Commercial), para 29]'
                }
              />
            </p>
            <ul className="space-y-2.5">
              {docsList.map((doc, idx) => {
                const checked = !!checkedDocs[idx];
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleDoc(idx)}
                      aria-pressed={checked}
                      className="w-full text-left flex items-start gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                    >
                      {checked ? (
                        <CheckSquare className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm sm:text-base leading-relaxed ${
                          checked
                            ? 'line-through text-slate-400 dark:text-slate-500'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <RichInline text={doc} />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 pt-1">
              <RichInline
                text={
                  isHi
                    ? 'सही सूची बैंक-दर-बैंक थोड़ी अलग हो सकती है, क्योंकि दस्तावेज़ "बैंक की अपनी आंतरिक गाइडलाइन के अनुसार" होते हैं। [RBI Direction (Commercial), para 29] जाने से पहले अपनी शाखा से एक-पन्ने की चेकलिस्ट ज़रूर माँग लें।'
                    : 'The exact list can differ by bank, because documents are "as per the bank\'s internal guidelines". [RBI Direction (Commercial), para 29] Ask your branch for its one-page checklist before you visit.'
                }
              />
            </p>
          </section>

          {/* 8. The 7 steps as a numbered stepper */}
          <section id="how-to-apply" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कैसे आवेदन करें' : 'How to apply'}
            </h2>
            <ol className="space-y-4">
              {stepsList.map((st, idx) => (
                <li key={idx} className="flex gap-3.5 items-start">
                  <span className="h-7 w-7 rounded-full bg-amber-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="text-slate-900 dark:text-white">{st.head}</strong>{' '}
                    <RichInline text={st.body} />
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 9. Online question, crop insurance, review and renewal, refusal, Aadhaar seeding, caution */}
          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi
                ? 'क्या KCC के लिए pmkisan.gov.in पर ऑनलाइन आवेदन हो सकता है?'
                : 'Can you apply for KCC online at pmkisan.gov.in?'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'पूरी तरह नहीं। pmkisan.gov.in पर आपको KCC का फॉर्म डाउनलोड करने की सुविधा और योजना की जानकारी मिलती है। असली आवेदन, ज़मीन सत्यापन और स्वीकृति बैंक शाखा पर ही होती है। अगर कोई वेबसाइट "5 मिनट में ऑनलाइन KCC" का दावा करके पैसे माँगे, तो वह आधिकारिक नहीं है।'
                    : 'Not fully. pmkisan.gov.in gives you a downloadable KCC form and information about the scheme. The actual application, land verification and sanction happen at a bank branch. If any website claims to give you a KCC "online in 5 minutes" and asks for a fee, it is not official.'
                }
              />
            </p>
          </section>

          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'फसल बीमा: आपकी मर्ज़ी' : 'Crop insurance: your choice'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'KCC के साथ बैंक आपको प्रधानमंत्री फसल बीमा योजना (PMFBY) या कोई और फसल बीमा भी ऑफ़र कर सकता है। यह ऐच्छिक है। लोन अधिकारी को आपको बताना होगा कि opt-out का मतलब क्या है, और आपकी लिखित सहमति लेनी होगी। "Opt-out" अपने आप नहीं होता। [MISS 2025-26, para 4(viii)]'
                    : 'Your bank may offer you Pradhan Mantri Fasal Bima Yojana (PMFBY) or another crop insurance along with the KCC. This is optional. The loan officer must explain what opting out means for you, and you must give a written consent either way. "Opt-out" is not a default. [MISS 2025-26, para 4(viii)]'
                }
              />
            </p>
          </section>

          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'समीक्षा और नवीनीकरण' : 'Review and renewal'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'KCC की लिमिट 6 साल के लिए मंज़ूर होती है, लेकिन बैंक हर साल इसकी समीक्षा करता है। दूसरे साल से लिमिट अपने आप 10% notional hike के साथ बढ़ती है, इसलिए दोबारा शुरू से करने की ज़रूरत नहीं होती। [RBI Direction (Commercial), paras 7 और 12(6)]'
                    : 'A KCC limit is sanctioned for 6 years, but the bank reviews it every year. The limit also rises by a notional 10 per cent every year from the second year onwards, so you do not have to start over. [RBI Direction (Commercial), paras 7 and 12(6)]'
                }
              />
            </p>
          </section>

          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'अगर बैंक मना करे' : 'If the bank refuses'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi
                ? 'RBI के priority sector नियमों के तहत बैंकों को कृषि को उधार देना ज़रूरी है। अगर आपकी शाखा बिना कारण मना कर रही है:'
                : "Banks must lend to agriculture under RBI's priority sector rules. If your branch refuses a KCC without a clear reason:"}
            </p>
            <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 list-disc pl-5">
              {isHi ? (
                <>
                  <li>शाखा प्रबंधक से लिखित में कारण माँगें।</li>
                  <li>जिले के Lead District Manager (LDM) से मिलें। हर जिले के lead bank में LDM होता है, जो ज़िले की कृषि ऋण व्यवस्था देखता है।</li>
                  <li>
                    <RichInline text="फिर भी काम न बने, तो cms.rbi.org.in पर RBI Ombudsman के पास शिकायत दर्ज करें।" />
                  </li>
                </>
              ) : (
                <>
                  <li>Ask the branch manager for the reason in writing.</li>
                  <li>
                    Go to the Lead District Manager (LDM), who sits at the district&apos;s lead bank. The LDM coordinates farm credit in that district.
                  </li>
                  <li>
                    <RichInline text="If that does not work, file a complaint with the RBI Ombudsman at cms.rbi.org.in." />
                  </li>
                </>
              )}
            </ul>
          </section>

          {/* Aadhaar seeding callout */}
          <section className="bg-emerald-50/70 dark:bg-emerald-950/30 p-6 sm:p-8 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi
                ? 'अगर पैसा या सब्सिडी खाते में नहीं आई'
                : 'If your subsidy or loan has not reached your account'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi
                ? '"पैसा नहीं आया" के ज़्यादातर मामले इस पर निर्भर करते हैं कि DBT के लिए आपका आधार किस खाते से सीड है। सब्सिडी और लाभ उसी बैंक खाते में जाते हैं जिसे NPCI ने आपके आधार से जोड़ा है, और यह ज़रूरी नहीं कि वही खाता हो जहाँ आप चाहते हैं।'
                : 'Most "paisa nahi aaya" cases are about where your Aadhaar is seeded for DBT. The subsidy and any benefits land in the bank account that NPCI has mapped to your Aadhaar, which may not be the account you want it in.'}
            </p>
            <p className="text-sm sm:text-base">
              <Link
                href={isHi ? '/hi/articles/aadhaar-bank-seeding-status' : '/articles/aadhaar-bank-seeding-status'}
                className="font-semibold text-emerald-800 dark:text-emerald-300 underline underline-offset-2 hover:text-emerald-900 dark:hover:text-emerald-200"
              >
                {isHi
                  ? 'देखें कि आपका आधार किस बैंक से सीड है, और ज़रूरत हो तो बदलवाएँ।'
                  : 'Check which bank your Aadhaar is seeded with and switch it if needed.'}
              </Link>
            </p>
          </section>

          {/* A word of caution */}
          <section className="bg-rose-50/70 dark:bg-rose-950/30 p-6 sm:p-8 rounded-2xl border border-rose-200 dark:border-rose-800/70 space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-rose-950 dark:text-rose-200 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>{isHi ? 'एक ज़रूरी सावधानी' : 'A word of caution'}</span>
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    KCC खुलवाने के लिए किसी को पैसे देने की ज़रूरत नहीं है। फॉर्म मुफ्त है, स्वीकृति मुफ्त है, और सब्सिडी सरकार बैंक को देती है, किसी बिचौलिये को नहीं। कोई &quot;फाइल पास करवाने&quot; के लिए पैसे माँगे, तो मना करें और शाखा प्रबंधक को बताएँ।
                  </p>
                  <p>
                    4 प्रतिशत की दर एक प्रोत्साहन है, हक़ नहीं। यह आपको सिर्फ उतनी राशि पर मिलती है जो आपने निकाले जाने के एक साल के भीतर समय पर चुका दी हो। जो राशि आपने समय पर नहीं चुकाई, उस पर बैंक की पूरी दर लगती है।
                  </p>
                </>
              ) : (
                <>
                  <p>
                    No one needs to be paid to open a KCC. The form is free, the sanction is free, and the subsidy is paid by the government to the bank, not to any middleman. If anyone asks for a fee to &quot;get your file passed&quot;, refuse and report it to the branch manager.
                  </p>
                  <p>
                    The 4 per cent rate is an incentive, not a right. You get it only for the amount you repay on time, within one year of drawing it. Everything you draw and do not repay by then carries the bank&apos;s full rate.
                  </p>
                </>
              )}
            </div>
          </section>

          {/* 10. FAQ Accordion (all answers stay in DOM for SSR/crawlers) */}
          <section id="faq" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{isHi ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently asked questions'}</span>
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-3.5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white hover:text-amber-700 dark:hover:text-amber-400 transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <div
                      className={`mt-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed ${
                        isOpen ? 'block' : 'hidden'
                      }`}
                    >
                      {faq.a}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 11. Sources block */}
          <section id="sources" className="scroll-mt-20 bg-slate-100/70 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs sm:text-sm space-y-2">
            <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 list-disc pl-5">
              {SOURCES_LIST.map((src, idx) => (
                <li key={idx}>
                  <RichInline text={src} />
                </li>
              ))}
            </ul>
          </section>

          {/* 12. Community Callout & Related Schemes */}
          <PreferredSourceButton lang={isHi ? 'hi' : 'en'} className="mb-6" />

          <CommunityCallout lang={isHi ? 'hi' : 'en'} variant="card" />

          {relatedSchemes.length > 0 && (
            <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {isHi ? 'संबंधित अन्य सरकारी योजनाएं' : 'Related Government Welfare Schemes'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedSchemes.map((rel) => (
                  <Link
                    key={rel.id}
                    href={isHi ? `/hi/schemes/${rel.slug}` : `/schemes/${rel.slug}`}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-500 bg-slate-50 dark:bg-slate-800/50 hover:shadow-sm transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="text-[10px] font-semibold uppercase text-amber-700 dark:text-amber-400 mb-1">
                        {isHi ? rel.stateLabel_hi : rel.stateLabel_en}
                      </div>
                      <h3 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-2">
                        {isHi ? rel.shortTitle_hi : rel.shortTitle_en}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                        {isHi ? rel.benefitSummary_hi : rel.benefitSummary_en}
                      </p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                      <span>
                        {isHi ? 'पूरा पढ़ें' : 'Read more'}
                        <span className="sr-only">
                          {isHi ? `: ${rel.shortTitle_hi}` : ` about ${rel.shortTitle_en}`}
                        </span>
                      </span>
                      <ChevronRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer
        lang={initialLang || 'en'}
        onSelectNav={handleSelectNav}
        onSelectCategory={(cat) => {
          const prefix = isHi ? '/hi' : '';
          router.push(`${prefix}/categories/${cat}`);
        }}
        onSelectState={(st) => {
          const prefix = isHi ? '/hi' : '';
          router.push(`${prefix}/states/${st}`);
        }}
      />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        lang={initialLang || 'en'}
        onSelectScheme={(selected) => {
          setSearchModalOpen(false);
          router.push(isHi ? `/hi/schemes/${selected.slug}` : `/schemes/${selected.slug}`);
        }}
      />

      <DocumentSlipModal
        isOpen={slipModalOpen}
        onClose={() => setSlipModalOpen(false)}
        scheme={scheme}
        isHi={isHi}
        checkedDocs={checkedDocs}
      />
    </div>
  );
}
