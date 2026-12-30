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
  CheckCircle2,
  XCircle,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  PhoneCall,
  Calculator,
  AlertTriangle,
  FileText,
  Clock,
  GraduationCap,
  HelpCircle,
  Printer,
} from 'lucide-react';

interface BiharStudentCreditCardViewProps {
  scheme: Scheme;
  initialLang?: Language;
}

const CLASS_B_CITIES_EN = [
  'Patna', 'Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro Steel City', 'Bhubaneswar', 'Cuttack',
  'Rourkela', 'Jaipur', 'Kota', 'Ajmer', 'Lucknow', 'Kanpur', 'Varanasi', 'Noida', 'Ghaziabad',
  'Meerut', 'Allahabad', 'Gorakhpur', 'Chandigarh', 'Guwahati', 'Bhopal', 'Indore', 'Jabalpur',
  'Gwalior', 'Dehradun', 'Amritsar', 'Jalandhar', 'Ludhiana', 'Srinagar', 'Jammu', 'Surat',
  'Vadodara', 'Rajkot', 'Nagpur', 'Nashik', 'Coimbatore', 'Madurai', 'Kochi',
  'Thiruvananthapuram', 'Visakhapatnam', 'Vijayawada', 'Raipur', 'Puducherry', 'Siliguri',
  'Asansol', 'Durgapur',
];

const CLASS_B_CITIES_HI = [
  'पटना', 'राँची', 'जमशेदपुर', 'धनबाद', 'बोकारो स्टील सिटी', 'भुवनेश्वर', 'कटक', 'राउरकेला',
  'जयपुर', 'कोटा', 'अजमेर', 'लखनऊ', 'कानपुर', 'वाराणसी', 'नोएडा', 'गाज़ियाबाद', 'मेरठ',
  'इलाहाबाद', 'गोरखपुर', 'चंडीगढ़', 'गुवाहाटी', 'भोपाल', 'इंदौर', 'जबलपुर', 'ग्वालियर',
  'देहरादून', 'अमृतसर', 'जालंधर', 'लुधियाना', 'श्रीनगर', 'जम्मू', 'सूरत', 'बड़ोदरा',
  'राजकोट', 'नागपुर', 'नासिक', 'कोयंबटूर', 'मदुरई', 'कोच्चि', 'तिरुवनंतपुरम',
  'विशाखापट्टनम', 'विजयवाड़ा', 'रायपुर', 'पुडुचेरी', 'सिलीगुड़ी', 'आसनसोल', 'दुर्गापुर',
];

const COURSE_GROUPS_EN = [
  {
    title: 'General degrees:',
    body: 'B.A., B.Sc., B.Com. (all subjects); M.A., M.Sc., M.Com. (all subjects); Aalim; Shashtri; B.F.A.; B.A./B.Sc.-B.Ed. (integrated); B.P.Ed.',
  },
  {
    title: 'Engineering and technology:',
    body: 'B.Tech, B.E., B.Sc. Engineering (all branches); B.Tech or B.E. lateral entry for three-year diploma holders; Polytechnic; integrated M.Sc./M.Tech. with +2 entry; Bachelor of Architecture; degree or diploma in Aeronautical, Pilot Training and Shipping.',
  },
  {
    title: 'Computer:',
    body: 'B.C.A.; M.C.A.; B.Sc. in Information Technology, Computer Application or Computer Science.',
  },
  {
    title: 'Medical and health:',
    body: 'M.B.B.S.; B.D.S.; B.A.M.S.; B.U.M.S.; B.H.M.S.; B.V.M.S.; B.Sc. Nursing; G.N.M.; Bachelor of Pharmacy; Bachelor of Physiotherapy; Bachelor of Occupational Therapy; Bachelor in Yoga with +2 entry.',
  },
  {
    title: 'Management and hospitality:',
    body: 'B.B.A.; M.B.A.; B.H.M.C.T.; Hotel Management and Catering Technology; Hospital and Hotel Management; three-year Diploma in Hotel Management (IHM).',
  },
  {
    title: 'Food:',
    body: 'Diploma in Food, Nutrition or Dietetics; Diploma in Food Processing or Food Production; Diploma in Food and Beverage Services.',
  },
  {
    title: 'Other:',
    body: 'B.Sc. Agriculture; B.Sc. Library Science; Bachelor of Mass Communication, Mass Media or Journalism; B.Sc. in Fashion Technology, Designing, Apparel Designing or Footwear Designing; BL or LLB (five-year integrated).',
  },
];

const COURSE_GROUPS_HI = [
  {
    title: 'सामान्य डिग्री:',
    body: 'बी.ए., बी.एससी., बी.कॉम. (सभी विषय); एम.ए., एम.एससी., एम.कॉम. (सभी विषय); आलिम; शास्त्री; बी.एफ.ए.; बी.ए./बी.एससी.-बी.एड. (इंटीग्रेटेड); बी.पी.एड.।',
  },
  {
    title: 'इंजीनियरिंग व तकनीकी:',
    body: 'बी.टेक, बी.ई., बी.एससी. इंजीनियरिंग (सभी शाखाएँ); तीन वर्षीय डिप्लोमा धारकों के लिए लेटरल एंट्री बी.टेक या बी.ई.; पॉलिटेक्निक; +2 योग्यता वाला इंटीग्रेटेड एम.एससी./एम.टेक.; बैचलर ऑफ आर्किटेक्चर; एयरोनॉटिकल, पायलट ट्रेनिंग व शिपिंग में डिग्री या डिप्लोमा।',
  },
  {
    title: 'कंप्यूटर:',
    body: 'बी.सी.ए.; एम.सी.ए.; बी.एससी. (इन्फॉर्मेशन टेक्नोलॉजी, कंप्यूटर एप्लिकेशन या कंप्यूटर साइंस)।',
  },
  {
    title: 'चिकित्सा व स्वास्थ्य:',
    body: 'एम.बी.बी.एस.; बी.डी.एस.; बी.ए.एम.एस.; बी.यू.एम.एस.; बी.एच.एम.एस.; बी.वी.एम.एस.; बी.एससी. नर्सिंग; जी.एन.एम.; बैचलर ऑफ फार्मेसी; बैचलर ऑफ फिजियोथेरेपी; बैचलर ऑफ ऑक्यूपेशनल थेरेपी; बैचलर इन योग (+2 प्रवेश योग्यता)।',
  },
  {
    title: 'प्रबंधन व होटल:',
    body: 'बी.बी.ए.; एम.बी.ए.; बी.एच.एम.सी.टी.; होटल मैनेजमेंट एंड कैटरिंग टेक्नोलॉजी; हॉस्पिटल एंड होटल मैनेजमेंट; तीन वर्षीय डिप्लोमा इन होटल मैनेजमेंट (IHM)।',
  },
  {
    title: 'खाद्य:',
    body: 'डिप्लोमा इन फूड, न्यूट्रिशन या डायटेटिक्स; डिप्लोमा इन फूड प्रोसेसिंग या फूड प्रोडक्शन; डिप्लोमा इन फूड एंड बेवरेज सर्विसेज।',
  },
  {
    title: 'अन्य:',
    body: 'बी.एससी. कृषि; बी.एससी. लाइब्रेरी साइंस; बैचलर ऑफ मास कम्युनिकेशन, मास मीडिया या जर्नलिज्म; बी.एससी. इन फैशन टेक्नोलॉजी, डिजाइनिंग, अपैरल डिजाइनिंग या फुटवियर डिजाइनिंग; बी.एल. या एल.एल.बी. (पाँच वर्षीय इंटीग्रेटेड)।',
  },
];

const STEPS_EN = [
  {
    title: 'Step 1. Apply online.',
    body: 'Go to the MNSSBY portal or the mobile app and fill in your basic details. You get an OTP on your mobile and email. Enter the OTP, fill in your personal details, then choose the Bihar Student Credit Card form and complete it.',
  },
  {
    title: 'Step 2. Save your registration number.',
    body: 'After you submit, a unique registration number comes to you by SMS and email. A PDF of your application is created, and it lists the documents you have to bring.',
  },
  {
    title: 'Step 3. Do not upload documents online.',
    body: 'Nothing is attached at the online stage. You carry the papers to the centre.',
  },
  {
    title: 'Step 4. Go to your DRCC.',
    body: 'The centre sends you a date and time by SMS and email. You may also go on a working day that suits you and submit the hard copy. Sign the PDF of your application, paste passport-size photographs of yourself and your co-applicant, and attach self-attested copies of the documents. Carry the originals too.',
  },
  {
    title: 'Step 5. Get your token.',
    body: 'At the entrance you get a token number. Your number appears on the display board. When it is called, go to the counter with the originals, the copies and your signed application.',
  },
  {
    title: 'Step 6. Verification at the counter.',
    body: 'Your Aadhaar is authenticated. Originals are scanned and handed back to you. The copies are kept. You get a receipt. If something is wrong in the application, the Multi Purpose Assistant corrects it right there.',
  },
  {
    title: 'Step 7. Verification and sanction.',
    body: 'The Assistant Manager checks the file and sends it to the Third Party Verification Agency (TPVA). After the TPVA report, the nodal officer recommends sanction and BSEFC issues the sanction letter.',
  },
  {
    title: 'Step 8. Agreement and payment.',
    body: "BSEFC's district office calls you back to the DRCC by SMS and email to sign the agreement. After that, the fee goes to your institution and the living expenses to your account.",
  },
];

const STEPS_HI = [
  {
    title: 'चरण 1. ऑनलाइन आवेदन करें।',
    body: 'MNSSBY पोर्टल या मोबाइल ऐप पर अपनी सामान्य जानकारी भरें। आपके मोबाइल और ई-मेल पर OTP आएगा। OTP डालने के बाद व्यक्तिगत विवरण भरें, फिर बिहार स्टूडेंट क्रेडिट कार्ड का फॉर्म चुनकर पूरा भरें।',
  },
  {
    title: 'चरण 2. रजिस्ट्रेशन नंबर संभालकर रखें।',
    body: 'फॉर्म जमा करते ही यूनिक रजिस्ट्रेशन नंबर SMS और ई-मेल से आ जाता है। साथ ही आवेदन की एक PDF बनती है, जिसमें लिखा होता है कि केंद्र पर कौन-कौन से कागज़ लाने हैं।',
  },
  {
    title: 'चरण 3. ऑनलाइन कोई कागज़ अपलोड नहीं करना है।',
    body: 'ऑनलाइन चरण में कुछ भी संलग्न नहीं करना होता। कागज़ केंद्र पर ले जाने हैं।',
  },
  {
    title: 'चरण 4. DRCC जाएँ।',
    body: 'केंद्र आपको SMS और ई-मेल से तारीख और समय भेजता है। आप अपनी सुविधा के अनुसार किसी कार्यदिवस पर जाकर भी हार्ड कॉपी जमा कर सकते हैं। आवेदन की PDF पर खुद हस्ताक्षर करें, अपना और सह-आवेदक का पासपोर्ट साइज फोटो लगाएँ, और कागज़ों की स्व-अभिप्रमाणित छायाप्रति साथ लगाएँ। मूल कागज़ भी साथ रखें।',
  },
  {
    title: 'चरण 5. टोकन लें।',
    body: 'प्रवेश द्वार पर आपको टोकन नंबर मिलेगा। आपका नंबर इलेक्ट्रॉनिक डिस्प्ले बोर्ड पर दिखेगा। नंबर आने पर मूल प्रमाण पत्र, छायाप्रति और हस्ताक्षरित आवेदन लेकर काउंटर पर जाएँ।',
  },
  {
    title: 'चरण 6. काउंटर पर सत्यापन।',
    body: 'आपके आधार का प्रमाणीकरण होगा। मूल प्रमाण पत्र स्कैन करके आपको वापस कर दिए जाएँगे, छायाप्रति जमा हो जाएगी, और आपको प्राप्ति रसीद मिलेगी। आवेदन में कोई गलत प्रविष्टि हो तो मल्टी पर्पज असिस्टेंट (MPA) उसी समय सुधार देता है।',
  },
  {
    title: 'चरण 7. जाँच और स्वीकृति।',
    body: 'सहायक प्रबंधक फाइल देखकर उसे थर्ड पार्टी वेरिफिकेशन एजेंसी (TPVA) को भेजते हैं। TPVA की रिपोर्ट के बाद नोडल पदाधिकारी ऋण स्वीकृति की अनुशंसा करते हैं और BSEFC स्वीकृति पत्र जारी करता है।',
  },
  {
    title: 'चरण 8. एकरारनामा और भुगतान।',
    body: 'BSEFC का जिला कार्यालय SMS और ई-मेल से आपको एकरारनामे पर हस्ताक्षर के लिए DRCC बुलाता है। उसके बाद फीस संस्थान को और रहने का खर्च आपके खाते में भेज दिया जाता है।',
  },
];

export default function BiharStudentCreditCardView({
  scheme,
  initialLang = 'en',
}: BiharStudentCreditCardViewProps) {
  const router = useRouter();
  const isHi = initialLang === 'hi';
  const { isDark, toggleTheme } = useTheme();
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // Course groups accordion (all open by default so all text renders cleanly in HTML & can be toggled)
  const [openCourseGroups, setOpenCourseGroups] = useState<Record<number, boolean>>({
    0: true, 1: true, 2: true, 3: true, 4: true, 5: true, 6: true,
  });

  // Document checklist state
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [slipModalOpen, setSlipModalOpen] = useState(false);

  // FAQ accordion (all open by default so all FAQ answers are present in SSR HTML & toggleable)
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({
    0: true, 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true,
  });

  // Repayment planner state (Part C.1)
  const [loanAmount, setLoanAmount] = useState<number>(240000);
  const [instalments, setInstalments] = useState<number>(84);

  const maxInstalments = loanAmount <= 200000 ? 84 : 120;
  const effectiveInstalments = Math.min(instalments, maxInstalments);
  const monthlyAmount = effectiveInstalments > 0 ? Math.round(loanAmount / effectiveInstalments) : 0;

  const handleLoanChange = (val: number) => {
    const clamped = Math.max(10000, Math.min(400000, Number.isNaN(val) ? 10000 : val));
    setLoanAmount(clamped);
    const nextMax = clamped <= 200000 ? 84 : 120;
    if (instalments > nextMax) {
      setInstalments(nextMax);
    }
  };

  const handleInstalmentsChange = (val: number) => {
    const clamped = Math.max(1, Math.min(maxInstalments, Number.isNaN(val) ? 1 : val));
    setInstalments(clamped);
  };

  const handleSelectNav = (navId: string) => {
    const prefix = isHi ? '/hi' : '';
    if (navId === 'home') router.push(prefix || '/');
    else if (navId === 'checker') router.push(`${prefix}/checker?scheme=${scheme.slug}`);
    else if (navId === 'schemes') router.push(`${prefix}/schemes`);
    else if (navId === 'finder') router.push(`${prefix}/finder`);
    else if (navId === 'states') router.push(`${prefix}/states`);
    else if (navId === 'updates') router.push(`${prefix}/updates`);
    else if (navId === 'trust' || navId === 'editorial') router.push(`${prefix}/about`);
  };

  const relatedCandidates = SCHEMES.filter(
    (s) =>
      s.id !== scheme.id &&
      s.slug !== 'guruji-student-credit-card-jharkhand' &&
      (s.category === scheme.category || s.state === scheme.state)
  );
  const relatedTop = relatedCandidates.slice(0, 3);
  const rlbScheme = relatedCandidates.find((s) => s.slug === 'rani-laxmi-bai-scooty-yojana-uttar-pradesh');
  const relatedSchemes = rlbScheme && !relatedTop.some((s) => s.slug === rlbScheme.slug)
    ? [rlbScheme, ...relatedTop.slice(0, 2)]
    : relatedTop;

  const tocItems = isHi
    ? [
        { id: 'what-is-it', label: 'बिहार स्टूडेंट क्रेडिट कार्ड क्या है?' },
        { id: 'interest', label: 'क्या इस पर ब्याज लगता है?' },
        { id: 'how-much', label: 'कितना पैसा मिलता है?' },
        { id: 'eligibility', label: 'कौन आवेदन कर सकता है?' },
        { id: 'courses', label: 'कौन-कौन से कोर्स शामिल हैं?' },
        { id: 'how-to-apply', label: 'बिहार स्टूडेंट क्रेडिट कार्ड कैसे मिलेगा' },
        { id: 'timeline', label: 'किस चरण में कितना समय लगता है' },
        { id: 'documents', label: 'DRCC पर कौन से कागज़ चाहिए' },
        { id: 'next-year', label: 'अगले साल की किस्त कैसे मिलेगी' },
        { id: 'status-check', label: 'आवेदन की स्थिति कैसे देखें' },
        { id: 'repayment', label: 'ऋण कब और कितने साल में लौटाना है' },
        { id: 'caution', label: 'एक ज़रूरी सावधानी' },
        { id: 'faq', label: 'अक्सर पूछे जाने वाले सवाल' },
      ]
    : [
        { id: 'what-is-it', label: 'What is the Bihar Student Credit Card?' },
        { id: 'interest', label: 'Is there any interest on the Bihar Student Credit Card?' },
        { id: 'how-much', label: 'How much money do you get?' },
        { id: 'eligibility', label: 'Who is eligible?' },
        { id: 'courses', label: 'Which courses are covered?' },
        { id: 'how-to-apply', label: 'How to get the Bihar Student Credit Card' },
        { id: 'timeline', label: 'How long each step takes' },
        { id: 'documents', label: 'Documents you need at the DRCC' },
        { id: 'next-year', label: "How to get the next year's instalment" },
        { id: 'status-check', label: 'How to check your application status' },
        { id: 'repayment', label: 'When you have to repay' },
        { id: 'caution', label: 'A word of caution' },
        { id: 'faq', label: 'Frequently asked questions' },
      ];

  const courseGroups = isHi ? COURSE_GROUPS_HI : COURSE_GROUPS_EN;
  const steps = isHi ? STEPS_HI : STEPS_EN;
  const docs = isHi ? scheme.requiredDocuments_hi : scheme.requiredDocuments_en;
  const faqs = isHi ? scheme.faqs_hi : scheme.faqs_en;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Header
        lang={initialLang}
        onToggleLang={() => {
          router.push(isHi ? `/schemes/${scheme.slug}` : `/hi/schemes/${scheme.slug}`);
        }}
        onOpenSearch={() => setSearchModalOpen(true)}
        onSelectNav={handleSelectNav}
        activeNav="schemes"
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-grow">
        {/* Breadcrumb */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-3">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Link href={isHi ? '/hi' : '/'} className="hover:text-amber-600">
              {isHi ? 'होम' : 'Home'}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={isHi ? '/hi/schemes' : '/schemes'} className="hover:text-amber-600 uppercase">
              {isHi ? 'सभी योजनाएं' : scheme.category}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-xs">
              {isHi ? scheme.title_hi : scheme.title_en}
            </span>
          </div>
        </div>

        {/* 1. Hero Header */}
        <section className="bg-slate-900 text-white py-10 sm:py-12 border-b border-slate-800">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {isHi ? scheme.title_hi : scheme.title_en}
            </h1>

            <AuthorByline lang={isHi ? 'hi' : 'en'} onDark />

            <p className="text-xs sm:text-sm text-slate-300">
              {isHi
                ? `MNSSBY दिशा-निर्देश (New_Guideline_Final_Update1.pdf) से सत्यापित: 2 दिसंबर 2026`
                : `Verified against the MNSSBY guideline (New_Guideline_Final_Update1.pdf) on ${scheme.lastVerified}`}
            </p>

            <div className="space-y-3 text-sm sm:text-base text-slate-200 leading-relaxed max-w-4xl">
              {isHi ? (
                <>
                  <p>
                    बिहार स्टूडेंट क्रेडिट कार्ड से बिहार के छात्रों को उच्च शिक्षा के लिए ₹4,00,000 तक मिलते हैं। संशोधित योजना में यह ऋण हर छात्र के लिए ब्याज मुक्त है। आपने जितना लिया, उतना ही लौटाना है, और लौटाना कोर्स खत्म होने के एक साल बाद शुरू होता है।
                  </p>
                  <p>
                    यह पैसा बैंक से नहीं, बिहार राज्य शिक्षा वित्त निगम (BSEFC) से आता है। आवेदन ऑनलाइन होता है, और फिर कागज़ लेकर अपने जिला निबंधन एवं परामर्श केंद्र (DRCC) जाना होता है।
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Bihar Student Credit Card gives students from Bihar up to ₹4,00,000 to pay for higher studies. Under the revised scheme, the loan is interest-free for every student. You repay only what you borrowed, and repayment starts one year after your course ends.
                  </p>
                  <p>
                    The loan comes from the Bihar State Education Finance Corporation (BSEFC), not from a bank branch. You apply online and then visit your District Registration and Counselling Centre (DRCC) with your papers.
                  </p>
                </>
              )}
            </div>

            {/* Compact Key-Facts Box (only exact words from copy) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm font-bold text-white">
                ₹4,00,000
              </div>
              <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm font-bold text-emerald-400">
                {isHi ? 'ब्याज मुक्त' : 'Interest-free'}
              </div>
              <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm font-semibold text-slate-100">
                {isHi ? 'लौटाना कोर्स खत्म होने के एक साल बाद' : 'Repayment starts one year after your course ends'}
              </div>
            </div>

            {/* 2. Primary Portal Button & Click-to-call Helpline */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://www.7nishchay-yuvaupmission.bihar.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition-colors shadow-xs"
              >
                <span>{isHi ? 'आधिकारिक पोर्टल पर आवेदन करें' : 'Apply on Official Portal'}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="tel:18003456444"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 text-sm font-semibold transition-colors"
              >
                <PhoneCall className="h-4 w-4 text-amber-400" />
                <span>1800-345-6444</span>
              </a>
              <Link
                href={isHi ? `/hi/checker?scheme=${scheme.slug}` : `/checker?scheme=${scheme.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors shadow-xs"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{isHi ? 'पात्रता जांचें' : 'Check Eligibility'}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Content Body */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
          {/* Hero Banner Image */}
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

          {/* 3. Table of Contents */}
          <nav
            aria-label={isHi ? 'विषय सूची' : 'Table of contents'}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs"
          >
            <div className="flex flex-wrap gap-2">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-amber-950/60 hover:text-amber-800 dark:hover:text-amber-300 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          {/* What is the Bihar Student Credit Card? */}
          <section
            id="what-is-it"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-blue-600 shrink-0" />
              <span>{isHi ? 'बिहार स्टूडेंट क्रेडिट कार्ड क्या है?' : 'What is the Bihar Student Credit Card?'}</span>
            </h2>
            {isHi ? (
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>
                  यह बिहार सरकार के शिक्षा विभाग की शिक्षा ऋण योजना है, जो सात निश्चय कार्यक्रम के तहत चलती है। बिहार में उच्च शिक्षा में नामांकन का अनुपात (GER) करीब 14.3 प्रतिशत है, जबकि राष्ट्रीय स्तर पर यह लगभग 24 प्रतिशत है। 12वीं के बाद पढ़ाई छूटने की सबसे आम वजह पैसा ही है, और इसी को दूर करने के लिए यह योजना बनी।
                </p>
                <p>
                  संशोधित योजना में बैंक की भूमिका हटा दी गई है। ऋण BSEFC स्वीकृत करता है और वही पैसा देता है। इसलिए न बैंक मैनेजर को मनाना पड़ता है, न कोई गारंटी देनी होती है, न कुछ गिरवी रखना पड़ता है।
                </p>
                <p>इसमें दो चीज़ों का पैसा मिलता है:</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>आपकी कोर्स फीस और संस्थान का अन्य शुल्क, जो RTGS या NEFT से सीधे संस्थान को जाता है।</li>
                  <li>रहने का खर्च, अगर आप संस्थान के हॉस्टल में नहीं रहते। यह पैसा आपके अपने बैंक खाते में आता है।</li>
                </ul>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>
                  It is an education loan scheme run by the Education Department, Government of Bihar, under the Saat Nischay programme. The state set it up because only about 14.3 per cent of young people in Bihar go on to higher education, against roughly 24 per cent nationally, and money is the most common reason students stop after Class 12.
                </p>
                <p>
                  In the revised scheme, banks are out of the picture. BSEFC sanctions and pays the loan, so there is no bank manager to convince, no collateral and no guarantor.
                </p>
                <p>Two things it pays for:</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Your course fee and other fees charged by the institution, sent straight to the institution by RTGS or NEFT.</li>
                  <li>Your living costs, if you do not stay in the institution&apos;s hostel. This money comes to your own bank account.</li>
                </ul>
              </div>
            )}
          </section>

          {/* Is there any interest? */}
          <section
            id="interest"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'क्या इस पर ब्याज लगता है?' : 'Is there any interest on the Bihar Student Credit Card?'}
            </h2>
            {isHi ? (
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>नहीं। दिशा-निर्देश में साफ लिखा है कि यह ऋण राशि सभी आवेदकों को ब्याज मुक्त उपलब्ध कराई जाएगी।</p>
                <p>यह उन छात्रों पर भी लागू है जिन्होंने पुराने नियमों के समय ऋण लिया था। अगर आप अभी किस्त चुका रहे हैं, तो आपको सिर्फ बची हुई मूल राशि लौटानी है, उस पर कोई ब्याज नहीं।</p>
                <p>ब्याज है ही नहीं, इसलिए हिसाब लगाने को कुछ बचता नहीं। ₹2,40,000 लिया है तो ₹2,40,000 ही लौटाना है।</p>
                <p>अगर आपका ऋण इस बदलाव से पहले स्वीकृत हुआ है और आपके कागज़ों में अब भी ब्याज दर लिखी है, तो स्वीकृति पत्र की कॉपी लेकर DRCC जाएँ और लिखित में पुष्टि कराएँ।</p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>No. The guideline says the loan amount is given interest-free to all applicants.</p>
                <p>This also covers students who took the loan under the older rules. If you are repaying now, you pay back only the outstanding principal, with no interest on it.</p>
                <p>Because there is no interest, there is nothing to calculate. If you borrow ₹2,40,000, you repay ₹2,40,000.</p>
                <p>If your loan was sanctioned before this change and your papers still mention an interest rate, take a copy of your sanction letter to your DRCC and ask them to confirm it in writing.</p>
              </div>
            )}
          </section>

          {/* 4. How much money do you get? + City class table */}
          <section
            id="how-much"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कितना पैसा मिलता है?' : 'How much money do you get?'}
            </h2>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold">
                    <th className="py-2.5 px-4">{isHi ? 'मद' : 'Item'}</th>
                    <th className="py-2.5 px-4">{isHi ? 'कितना मिलता है' : 'What you get'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">
                      {isHi ? 'अधिकतम ऋण' : 'Maximum loan'}
                    </td>
                    <td className="py-2.5 px-4">
                      {isHi ? 'पूरे कोर्स के लिए कुल ₹4,00,000' : '₹4,00,000 in total for the whole course'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">
                      {isHi ? 'कोर्स फीस व संस्थान का शुल्क' : 'Course fee and institution fees'}
                    </td>
                    <td className="py-2.5 px-4">
                      {isHi ? 'RTGS या NEFT से सीधे संस्थान को' : 'Paid directly to the institution by RTGS or NEFT'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">
                      {isHi
                        ? 'रहने का खर्च (सिर्फ तब, जब आप संस्थान के हॉस्टल में न रहें)'
                        : 'Living expenses (only if you do not stay in the institution hostel)'}
                    </td>
                    <td className="py-2.5 px-4">
                      {isHi
                        ? "वर्ग 'क' शहरों में ₹5,000 महीना, वर्ग 'ख' में ₹4,000, वर्ग 'ग' और ग्रामीण क्षेत्रों में ₹3,000"
                        : '₹5,000 a month in Class A cities, ₹4,000 in Class B, ₹3,000 in Class C and rural areas'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">
                      {isHi ? 'पाठ्य पुस्तक व पढ़ाई-लिखाई की सामग्री' : 'Books and study material'}
                    </td>
                    <td className="py-2.5 px-4">{isHi ? '₹10,000 प्रति वर्ष' : '₹10,000 a year'}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">
                      {isHi ? 'ब्याज' : 'Interest'}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-emerald-700 dark:text-emerald-400">
                      {isHi ? 'कोई नहीं' : 'None'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>
                {isHi
                  ? "सालाना हिसाब से यह वर्ग 'क' शहर में ₹60,000, वर्ग 'ख' में ₹48,000, और वर्ग 'ग' या ग्रामीण क्षेत्र में ₹36,000 बनता है।"
                  : 'Living expenses work out to ₹60,000 a year in a Class A city, ₹48,000 in Class B, and ₹36,000 in Class C or a rural area.'}
              </p>
              <p>
                {isHi
                  ? 'अगर आप संस्थान के हॉस्टल में रहते हैं, तो हॉस्टल का पैसा आपको नहीं, सीधे संस्थान को जाता है।'
                  : "If you do stay in the institution's hostel, the hostel money goes to the institution instead of to you."}
              </p>
              <p className="font-semibold text-slate-900 dark:text-white pt-1">
                {isHi ? 'छात्रों के आम शहर किस वर्ग में आते हैं:' : 'Where common student cities fall:'}
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold">
                    <th className="py-2.5 px-4 w-32">{isHi ? 'शहर का वर्ग' : 'City class'}</th>
                    <th className="py-2.5 px-4">{isHi ? 'शहर' : 'Cities'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="py-2.5 px-4 font-bold text-slate-900 dark:text-white align-top">
                      {isHi ? "वर्ग 'क'" : 'Class A'}
                    </td>
                    <td className="py-2.5 px-4">
                      {isHi
                        ? 'दिल्ली, ग्रेटर मुंबई, पुणे, बेंगलुरु, हैदराबाद, चेन्नई, कोलकाता, अहमदाबाद'
                        : 'Delhi, Greater Mumbai, Pune, Bengaluru, Hyderabad, Chennai, Kolkata, Ahmedabad'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-bold text-slate-900 dark:text-white align-top">
                      {isHi ? "वर्ग 'ख'" : 'Class B'}
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="flex flex-wrap gap-1.5">
                        {(isHi ? CLASS_B_CITIES_HI : CLASS_B_CITIES_EN).map((city, idx, arr) => (
                          <span
                            key={city}
                            className="inline-block px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs"
                          >
                            {city}
                            {idx < arr.length - 1 ? ',' : ''}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-bold text-slate-900 dark:text-white align-top">
                      {isHi ? "वर्ग 'ग'" : 'Class C'}
                    </td>
                    <td className="py-2.5 px-4">
                      {isHi ? 'इनके अलावा बाकी सभी शहर, कस्बे और ग्रामीण क्षेत्र' : 'Every other city, town and rural area'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {isHi
                ? 'पूरी सूची दिशा-निर्देश के अनुलग्नक 1 में है।'
                : 'The full list is in Annexure 1 of the guideline.'}
            </p>
          </section>

          {/* 5. Who is eligible? */}
          <section
            id="eligibility"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कौन आवेदन कर सकता है?' : 'Who is eligible?'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/80 space-y-3">
                <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{isHi ? 'आप पात्र हैं अगर:' : 'You are eligible if:'}</span>
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {(isHi ? scheme.eligibility.eligibleIf_hi : scheme.eligibility.eligibleIf_en).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/80 space-y-3">
                <h3 className="text-sm font-bold text-rose-900 dark:text-rose-300 flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
                  <span>{isHi ? 'आप पात्र नहीं हैं अगर:' : 'You are not eligible if:'}</span>
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {(isHi ? scheme.eligibility.notEligibleIf_hi : scheme.eligibility.notEligibleIf_en).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-rose-600 font-bold shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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

          {/* 6. Which courses are covered? (Grouped Accordion) */}
          <section
            id="courses"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कौन-कौन से कोर्स शामिल हैं?' : 'Which courses are covered?'}
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {isHi
                ? 'दिशा-निर्देश के अनुलग्नक 3 में 42 कोर्स गिनाए गए हैं।'
                : 'Annexure 3 of the guideline lists 42 courses.'}
            </p>
            <div className="space-y-2.5">
              {courseGroups.map((group, idx) => {
                const isOpen = !!openCourseGroups[idx];
                return (
                  <div
                    key={group.title}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenCourseGroups((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-2 px-4 py-3 text-left text-sm font-bold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <span>{group.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {group.body}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {isHi
                ? 'शिक्षा विभाग समय-समय पर इस सूची में कोर्स जोड़ या हटा सकता है, इसलिए आवेदन से पहले पोर्टल पर मौजूदा सूची देख लें।'
                : 'The Education Department can add or remove courses, so check the current list on the portal before you apply.'}
            </p>
          </section>

          {/* 7. How to get (8-step stepper / timeline) */}
          <section
            id="how-to-apply"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'बिहार स्टूडेंट क्रेडिट कार्ड कैसे मिलेगा' : 'How to get the Bihar Student Credit Card'}
            </h2>
            <ol className="relative border-l-2 border-amber-300 dark:border-amber-800 ml-3 space-y-5">
              {steps.map((step, idx) => (
                <li key={idx} className="pl-6 relative">
                  <span className="absolute -left-3.5 top-0 flex items-center justify-center h-6 w-6 rounded-full bg-amber-600 text-white text-xs font-bold">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="font-bold text-slate-900 dark:text-white">{step.title}</strong> {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* 8. How long each step takes */}
          <section
            id="timeline"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600 shrink-0" />
              <span>{isHi ? 'किस चरण में कितना समय लगता है' : 'How long each step takes'}</span>
            </h2>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[500px]">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold">
                    <th className="py-2.5 px-4">{isHi ? 'चरण' : 'Step'}</th>
                    <th className="py-2.5 px-4">{isHi ? 'अधिकतम समय' : 'Maximum time allowed'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  {(isHi
                    ? [
                        ['काउंटर पर MPA द्वारा जाँच व अपलोडिंग', '15 मिनट'],
                        ['सहायक प्रबंधक की जाँच और TPVA को भेजना', '15 मिनट'],
                        ['TPVA की सत्यापन रिपोर्ट', 'आवेदन प्राप्ति से 15 कार्यदिवस'],
                        ['नोडल पदाधिकारी की निगम को अनुशंसा', 'रिपोर्ट मिलने के 2 दिन में'],
                        ['BSEFC द्वारा स्वीकृति या आपत्ति', 'आवेदन प्राप्ति से 15 कार्यदिवस'],
                        ['आपत्ति का निराकरण कर फाइल वापस भेजना', '15 कार्यदिवस'],
                        ['हस्ताक्षरित एकरारनामे की ऑनलाइन प्रति निगम को', 'उसी दिन'],
                        ['निगम द्वारा राशि जारी करना', 'माँग के 10 कार्यदिवस के भीतर'],
                      ]
                    : [
                        ['Counter check and upload by the Multi Purpose Assistant', '15 minutes'],
                        ['Assistant Manager check and transfer to TPVA', '15 minutes'],
                        ['TPVA verification report', '15 working days from the application'],
                        ['Nodal officer recommends sanction to BSEFC', '2 days from the report'],
                        ['BSEFC sanctions or raises an objection', '15 working days from the application'],
                        ['Clearing an objection and sending the file back', '15 working days'],
                        ['Online copy of the signed agreement to BSEFC', 'Same day'],
                        ['BSEFC releases the money', '10 working days from your demand'],
                      ]
                  ).map(([stepLabel, timeLabel]) => (
                    <tr key={stepLabel}>
                      <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-white">{stepLabel}</td>
                      <td className="py-2.5 px-4">{timeLabel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {isHi
                ? 'ये दिशा-निर्देश में तय सीमाएँ हैं, आपकी फाइल के लिए कोई वादा नहीं। हर चरण की सूचना आपको SMS, ई-मेल और पोर्टल पर मिलती रहती है।'
                : 'These are the limits set in the guideline, not a promise about your file. You are told about every stage by SMS, email and on the portal.'}
            </p>
          </section>

          {/* 9. Documents checklist */}
          <section
            id="documents"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="h-5 w-5 text-amber-600 shrink-0" />
                <span>{isHi ? 'DRCC पर कौन से कागज़ चाहिए' : 'Documents you need at the DRCC'}</span>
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
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {isHi
                ? 'हर कागज़ की मूल प्रति और एक स्व-अभिप्रमाणित छायाप्रति ले जाएँ:'
                : 'Carry the originals and one self-attested copy of each:'}
            </p>
            <ul className="space-y-2.5">
              {docs.map((doc, idx) => {
                const checked = !!checkedDocs[idx];
                return (
                  <li key={idx}>
                    <label className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                        className="mt-1 h-4 w-4 accent-emerald-600 rounded"
                      />
                      <span
                        className={`text-xs sm:text-sm leading-relaxed ${
                          checked ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {doc}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* 10a. How to get the next year's instalment */}
          <section
            id="next-year"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'अगले साल की किस्त कैसे मिलेगी' : "How to get the next year's instalment"}
            </h2>
            {isHi ? (
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>अगले साल का पैसा अपने आप नहीं आता।</p>
                <p>
                  अपनी वार्षिक या सेमेस्टर की मार्कशीट, या संस्थान का उत्तीर्ण/अग्रणित होने का प्रमाण-पत्र ऑनलाइन संलग्न करें और DRCC पर आवेदन दें। नोडल पदाधिकारी तीन दिन के भीतर अनुशंसा भेजते हैं और निगम दस कार्यदिवस में राशि जारी करता है। इनमें से कम से कम एक प्रतिशत आवेदनों की जाँच TPVA से कराई जाती है, इसलिए आपकी फाइल भी जाँच में आ सकती है।
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>The money for the next year does not come on its own.</p>
                <p>
                  Upload your annual or semester marksheet, or a certificate from the institution saying you passed or were promoted, and submit the request at your DRCC. The nodal officer sends the recommendation within three days, and BSEFC releases the money within ten working days. At least one per cent of these requests are verified by the TPVA, so your file can be picked for a check.
                </p>
              </div>
            )}
          </section>

          {/* 10b. How to check your application status */}
          <section
            id="status-check"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'आवेदन की स्थिति कैसे देखें' : 'How to check your application status'}
            </h2>
            {isHi ? (
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>MNSSBY पोर्टल पर स्टेटस वाले पेज पर जाएँ। अपना रजिस्ट्रेशन नंबर या आधार नंबर, जन्मतिथि और कैप्चा डालें।</p>
                <p>
                  आपको दिखेगा कि फाइल किस चरण पर है: काउंटर सत्यापन, TPVA जाँच, नोडल पदाधिकारी की अनुशंसा, BSEFC की स्वीकृति, एकरारनामा, या राशि का भुगतान। हर चरण की सूचना SMS और ई-मेल से भी मिलती है।
                </p>
                <p>
                  अगर फाइल TPVA पर अटकी है, तो आम तौर पर एजेंसी आपके संस्थान से नामांकन की पुष्टि का इंतज़ार कर रही होती है। कॉलेज के कार्यालय या स्कॉलरशिप सेक्शन से मिलकर जवाब भिजवाएँ। बाकी किसी भी दिक्कत के लिए राज्य स्तरीय कॉल सेंटर के टोल-फ्री नंबर{' '}
                  <a href="tel:18003456444" className="font-semibold text-amber-700 dark:text-amber-400 underline">
                    1800-345-6444
                  </a>{' '}
                  पर बात करें, या DRCC के &quot;May I Help You&quot; काउंटर पर पूछें।
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <p>Open the MNSSBY portal and go to the status page. Enter your registration number or Aadhaar number with your date of birth, then the captcha.</p>
                <p>
                  You will see which stage your file is at: counter verification, TPVA verification, nodal officer recommendation, BSEFC sanction, agreement, or release of funds. Every stage also reaches you by SMS and email.
                </p>
                <p>
                  If your file is stuck at TPVA, the agency is usually waiting for your institution to confirm your admission. Meet the office or scholarship section of your college and ask them to reply. For anything else, call the state call centre on{' '}
                  <a href="tel:18003456444" className="font-semibold text-amber-700 dark:text-amber-400 underline">
                    1800-345-6444
                  </a>
                  , or ask at the &quot;May I Help You&quot; counter at your DRCC.
                </p>
              </div>
            )}
          </section>

          {/* 10c. When you have to repay + Repayment planner + 3 Callouts */}
          <section
            id="repayment"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'ऋण कब और कितने साल में लौटाना है' : 'When you have to repay'}
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi
                ? 'लौटाना कोर्स खत्म होने के एक साल बाद शुरू होता है। यही मोराटोरियम अवधि है। इससे पहले कुछ देय नहीं होता।'
                : 'Repayment starts one year after your course ends. That is the moratorium period. Nothing is due before that.'}
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[440px]">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold">
                    <th className="py-2.5 px-4">{isHi ? 'ऋण राशि' : 'Loan amount'}</th>
                    <th className="py-2.5 px-4">{isHi ? 'अधिकतम वापसी अवधि' : 'Maximum repayment period'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">
                      {isHi ? '₹2,00,000 तक' : 'Up to ₹2,00,000'}
                    </td>
                    <td className="py-2.5 px-4">
                      {isHi ? '84 मासिक किस्तें (7 वर्ष)' : '84 monthly instalments (7 years)'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white">
                      {isHi ? '₹2,00,000 से ऊपर' : 'Above ₹2,00,000'}
                    </td>
                    <td className="py-2.5 px-4">
                      {isHi ? '120 मासिक किस्तें (10 वर्ष)' : '120 monthly instalments (10 years)'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Part C.1 Repayment Planner */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>{isHi ? 'किस्त प्लानर' : 'Repayment planner'}</span>
                </h3>
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {isHi ? 'ब्याज नहीं' : 'No interest'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <label htmlFor="bscc-loan-input" className="font-semibold text-slate-700 dark:text-slate-300">
                        {isHi ? 'ऋण राशि' : 'Loan amount'}
                      </label>
                      <span className="font-bold text-slate-900 dark:text-white">
                        ₹{loanAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <input
                      id="bscc-loan-input"
                      type="range"
                      min={10000}
                      max={400000}
                      step={10000}
                      value={loanAmount}
                      onChange={(e) => handleLoanChange(Number(e.target.value))}
                      className="w-full accent-blue-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <label htmlFor="bscc-inst-input" className="font-semibold text-slate-700 dark:text-slate-300">
                        {isHi ? 'मासिक किस्तें' : 'Monthly instalments'}
                      </label>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {effectiveInstalments} / {maxInstalments}
                      </span>
                    </div>
                    <input
                      id="bscc-inst-input"
                      type="range"
                      min={1}
                      max={maxInstalments}
                      step={1}
                      value={effectiveInstalments}
                      onChange={(e) => handleInstalmentsChange(Number(e.target.value))}
                      className="w-full accent-blue-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-center space-y-1">
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {isHi ? 'मासिक किस्त' : 'Monthly amount'}
                  </div>
                  <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">
                    ₹{monthlyAmount.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {isHi ? 'ब्याज नहीं' : 'No interest'}
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Callouts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 leading-relaxed">
                {isHi ? (
                  <>
                    <strong className="font-bold text-slate-900 dark:text-white">अगर नौकरी नहीं लगी।</strong> नियोजन न होने और स्वरोजगार या किसी अन्य साधन से आय न होने की स्थिति में वसूली स्थगित रखी जाती है। इसके लिए हर जून और हर दिसंबर के आखिरी पखवाड़े में DRCC पर इस आशय का शपथ पत्र देना अनिवार्य है। यह एक बार का काम नहीं है।
                  </>
                ) : (
                  <>
                    <strong className="font-bold text-slate-900 dark:text-white">If you have no job.</strong> Recovery is held back if you are not employed and have no income from self-employment or any other source. For this you must submit an affidavit to that effect at your DRCC in the last fortnight of every June and every December. This is not a one-time form.
                  </>
                )}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 leading-relaxed">
                {isHi ? (
                  <>
                    <strong className="font-bold text-slate-900 dark:text-white">छात्र की मृत्यु होने पर।</strong> अगर आवेदक की मृत्यु पाठ्यक्रम अवधि, मोराटोरियम अवधि या किस्त भुगतान की अवधि के दौरान हो जाती है, तो बची हुई राशि ब्याज सहित माफ कर दी जाती है। सह-आवेदक या अभिभावक द्वारा पहले जमा की जा चुकी किस्तें वापस नहीं होतीं।
                  </>
                ) : (
                  <>
                    <strong className="font-bold text-slate-900 dark:text-white">If the student dies.</strong> If the applicant dies during the course, during the moratorium or during the repayment period, the outstanding amount, with interest, is waived. Instalments already paid by the co-applicant or guardian are not refunded.
                  </>
                )}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 leading-relaxed">
                {isHi ? (
                  <>
                    <strong className="font-bold text-slate-900 dark:text-white">अगर आप लौटाते ही नहीं।</strong> पूरी निर्धारित अवधि के बाद भी वापसी न करने पर पब्लिक डिमांड रिकवरी एक्ट (PDR Act) या अन्य विधिसम्मत कार्रवाई की जा सकती है।
                  </>
                ) : (
                  <>
                    <strong className="font-bold text-slate-900 dark:text-white">If you simply do not pay.</strong> After the full period, action can be taken under the Public Demand Recovery Act or any other lawful process.
                  </>
                )}
              </div>
            </div>
          </section>

          {/* 11. A word of caution */}
          <section
            id="caution"
            className="p-6 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 space-y-2"
          >
            <h2 className="text-lg font-bold text-amber-900 dark:text-amber-300 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
              <span>{isHi ? 'एक ज़रूरी सावधानी' : 'A word of caution'}</span>
            </h2>
            <p className="text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
              {isHi
                ? 'इसमें सब कुछ मुफ्त है। आवेदन मुफ्त, DRCC काउंटर मुफ्त, और स्टेटस देखना मुफ्त। फाइल आगे बढ़वाने के लिए किसी को पैसे देने की ज़रूरत नहीं है। कोई बिचौलिया पैसे माँगे तो DRCC पर शिकायत करें या 1800-345-6444 पर कॉल करें।'
                : 'Everything here is free. Applying is free, the DRCC counter is free, and checking your status is free. Nobody needs to be paid to get your file moved. If a middleman asks for money, report it at the DRCC or call 1800-345-6444.'}
            </p>
          </section>

          {/* 12. FAQ Accordion */}
          <section
            id="faq"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-amber-600 shrink-0" />
              <span>{isHi ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently asked questions'}</span>
            </h2>
            <div className="space-y-2.5">
              {faqs.map((faq, idx) => {
                const isOpen = !!openFaqs[idx];
                return (
                  <div
                    key={idx}
                    className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-2 px-4 py-3 text-left text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 13. Community Channel Alert Box */}
          <PreferredSourceButton lang={isHi ? 'hi' : 'en'} className="mb-6" />

          <CommunityCallout lang={isHi ? 'hi' : 'en'} variant="card" />

          {/* 13. Related Schemes ("Read more" / "पूरा पढ़ें") */}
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
                      <span>{isHi ? 'पूरा पढ़ें' : 'Read more'}</span>
                      <ChevronRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* 14. Primary Official Citations & Sources */}
          <section className="bg-slate-100/70 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs space-y-2">
            <div className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isHi ? 'प्राथमिक आधिकारिक स्रोत एवं उद्धरण:' : 'Primary Official Citations & Sources:'}
            </div>
            {scheme.officialSources.map((source, idx) => (
              <div key={idx} className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <span className="font-semibold text-slate-900 dark:text-white">{source.name}</span>
                  <span className="text-slate-500 dark:text-slate-400"> — {source.authority}</span>
                </div>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 break-all"
                >
                  <span>{source.url}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
            ))}
          </section>
        </div>
      </main>

      <Footer
        lang={initialLang}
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
        lang={initialLang}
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
