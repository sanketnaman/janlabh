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
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  HelpCircle,
  PhoneCall,
  Printer,
  ShieldAlert,
  Square,
  XCircle,
} from 'lucide-react';

interface GurujiStudentCreditCardViewProps {
  scheme: Scheme;
  initialLang?: Language;
}

/**
 * Renders inline copy with muted square-bracket citations and clickable official domains, emails, and helpline.
 */
function RichInline({ text }: { text: string }) {
  const parts = text.split(
    /(\[[^\]]+\]|https?:\/\/[^\s)]+|gscc\.jharkhand\.gov\.in\/Home\/[A-Za-z]+|gscc\.jharkhand\.gov\.in|highereducationjharkhand@gmail\.com|nepdhte\.jharkhand@gmail\.com|1800-569-3311)/g
  );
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
        if (part === 'highereducationjharkhand@gmail.com' || part === 'nepdhte.jharkhand@gmail.com') {
          return (
            <a
              key={idx}
              href={`mailto:${part}`}
              className="text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 font-medium break-all"
            >
              {part}
            </a>
          );
        }
        if (part === '1800-569-3311') {
          return (
            <a
              key={idx}
              href="tel:18005693311"
              className="text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 font-semibold whitespace-nowrap"
            >
              {part}
            </a>
          );
        }
        if (part.startsWith('http://') || part.startsWith('https://') || part.startsWith('gscc.jharkhand.gov.in')) {
          const href = part.startsWith('http') ? part : `https://${part}`;
          return (
            <a
              key={idx}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 font-medium inline-flex items-center gap-0.5 break-all"
            >
              <span>{part}</span>
              <ExternalLink className="h-3 w-3 inline shrink-0" />
            </a>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

const KEY_FACTS_EN: [string, string, string][] = [
  ['Administering Department', 'Department of Higher and Technical Education, Government of Jharkhand', '[Source 2]'],
  ['Loan Range', '₹50,000 (calculator minimum) up to ₹15,00,000 (maximum limit)', '[Source 2] [Source 3]'],
  ['Collateral Security', 'None up to ₹15 lakh; 100% state credit guarantee to banks', '[Source 2] [Source 3]'],
  ['Margin Money', 'None up to ₹15 lakh from FY 2026-27 (portal FAQ still shows pre-amendment 5% above ₹4 lakh — confirm with your branch)', '[Source 4] [Source 5]'],
  ['Bank Interest Formula', 'SBI EBLR + 1.5% (Male); SBI EBLR + 1.0% in text / +1.1% in calculator (Female) — variable', '[Source 2] [Source 3]'],
  ['Net Simple Interest to Student', '4% p.a. (normal moratorium) or 3% p.a. (if full interest paid monthly during study)', '[Source 2] [Source 3]'],
  ['Repayment Start', '1 year after course completion or 6 months after getting employment, whichever is earlier', '[Source 3]'],
  ['Maximum Repayment Tenure', 'Up to 15 years including the moratorium period from first disbursement', '[Source 4]'],
  ['Age Limit', 'Not more than 40 years at the time of application', '[Source 2]'],
  ['Empanelled Banks', '10 Member Lending Institutions (MLIs)', '[Source 6]'],
  ['Covered Institutions', '1,813 institutions across India listed on portal (checked 7 December 2026)', '[Source 6]'],
  ['Official Portal and Helpline', 'gscc.jharkhand.gov.in | Toll-free: 1800-569-3311', '[Source 1] [Source 6]'],
];

const KEY_FACTS_HI: [string, string, string][] = [
  ['संचालन विभाग', 'उच्च एवं तकनीकी शिक्षा विभाग, झारखंड सरकार', '[Source 2]'],
  ['लोन सीमा', 'न्यूनतम ₹50,000 (कैलकुलेटर अनुसार) से अधिकतम ₹15,00,000', '[Source 2] [Source 3]'],
  ['कोलैटरल / संपत्ति गिरवी', '₹15 लाख तक कोई कोलैटरल नहीं; राज्य सरकार की 100% क्रेडिट गारंटी', '[Source 2] [Source 3]'],
  ['मार्जिन मनी', 'वित्त वर्ष 2026-27 से ₹15 लाख तक शून्य (पोर्टल FAQ में पुराना 5% नियम अभी भी दिखता है — शाखा से पुष्टि करें)', '[Source 4] [Source 5]'],
  ['बैंक ब्याज सूत्र', 'SBI EBLR + 1.5% (छात्र); छात्रा के लिए पाठ में + 1.0% / कैलकुलेटर में + 1.1% (परिवर्तनशील)', '[Source 2] [Source 3]'],
  ['छात्र पर प्रभावी साधारण ब्याज', 'पढ़ाई के दौरान ब्याज न देने पर 4% वार्षिक; मासिक ब्याज भरने पर 3% वार्षिक', '[Source 2] [Source 3]'],
  ['वापसी की शुरुआत', 'कोर्स पूरा होने के 1 साल बाद या नौकरी लगने के 6 महीने बाद, जो पहले हो', '[Source 3]'],
  ['अधिकतम अवधि', 'पहले भुगतान की तारीख से मोरेटोरियम सहित अधिकतम 15 वर्ष', '[Source 4]'],
  ['आयु सीमा', 'आवेदन के समय 40 वर्ष से अधिक नहीं', '[Source 2]'],
  ['सूचीबद्ध बैंक व संस्थान', '10 सूचीबद्ध बैंक (MLI); देश भर में 1,813 संस्थान (7 दिसंबर 2026 की स्थिति)', '[Source 6]'],
  ['आधिकारिक पोर्टल व हेल्पलाइन', 'gscc.jharkhand.gov.in | टोल-फ्री: 1800-569-3311', '[Source 1] [Source 6]'],
];

const DOC_ITEMS_EN = [
  {
    lead: 'Photos and Signatures (JPEG/JPG):',
    body: 'Colour photographs (20–50 KB) and signatures (10–50 KB) of both the student and the co-applicant. Black-and-white photos are not accepted.',
  },
  {
    lead: 'Identity and Address (PDF, 50–400 KB):',
    body: 'Aadhaar card of student and co-applicant (mobile linked to Aadhaar for OTP), co-applicant address proof, and student PAN card (if applicable).',
  },
  {
    lead: 'Academic and Admission Records (PDF, 50–400 KB):',
    body: 'Class 10 marksheet and certificate, Class 12 marksheet and certificate (or Diploma), proof of admission or admission receipt, and official fee structure or prospectus from the institution showing tuition, hostel, exam and other fees.',
  },
  {
    lead: 'Banking and Prior Loan Documents:',
    body: 'Front page of bank passbook or cancelled cheque for both student and co-applicant, plus a foreclosure NOC if you had a prior education loan.',
  },
  {
    lead: 'Domicile and Caste Certificates:',
    body: 'Official portal FAQs confirm you do not need to furnish domicile or caste certificates while filling the form. [Source 4] Keep your Local Residence Certificate ready if qualifying strictly through residence rather than Jharkhand schooling. [Source 2] Hard-copy submission by post is not required. [Source 4]',
  },
];

const DOC_ITEMS_HI = [
  {
    lead: 'रंगीन फोटो और हस्ताक्षर (JPEG/JPG):',
    body: 'छात्र और सह-आवेदक दोनों की रंगीन फोटो (20–50 KB) और हस्ताक्षर (10–50 KB)। ब्लैक-एंड-व्हाइट फोटो मान्य नहीं हैं।',
  },
  {
    lead: 'पहचान और पता (PDF, 50–400 KB):',
    body: 'छात्र और सह-आवेदक का Aadhaar कार्ड (OTP के लिए चालू मोबाइल नंबर लिंक हो), सह-आवेदक का पता प्रमाण और छात्र का PAN कार्ड (यदि उपलब्ध हो)।',
  },
  {
    lead: 'शैक्षणिक व प्रवेश कागज़ (PDF, 50–400 KB):',
    body: '10वीं व 12वीं की अंकतालिका व प्रमाण पत्र, प्रवेश रसीद/ऑफर लेटर और संस्थान का आधिकारिक शुल्क विवरण।',
  },
  {
    lead: 'बैंक विवरण व NOC:',
    body: 'छात्र और सह-आवेदक की बैंक पासबुक का पहला पन्ना या कैंसल्ड चेक, तथा पुराना लोन बंद करने पर NOC।',
  },
  {
    lead: 'निवास/जाति प्रमाण:',
    body: 'पोर्टल FAQ के अनुसार फॉर्म भरते समय जाति या निवास प्रमाण अपलोड करना अनिवार्य नहीं है। यदि आप झारखंड निवास के आधार पर पात्रता ले रहे हैं तो स्थानीय निवास प्रमाण पत्र साथ रखें। [Source 2] [Source 4] डाक से हार्ड कॉपी भेजने की ज़रूरत नहीं है। [Source 4]',
  },
];

const APPLY_STEPS_EN = [
  {
    head: 'Step 1. Check eligibility and institution status.',
    body: 'Confirm your age, Jharkhand schooling or residence qualification, and verify that your college and your preferred bank branch appear on gscc.jharkhand.gov.in. [Source 2] [Source 6]',
  },
  {
    head: 'Step 2. Register on the student portal.',
    body: 'Open the registration page at gscc.jharkhand.gov.in and verify your mobile number and email ID via OTP. Confirmation is sent by SMS and email. [Source 1] [Source 4]',
  },
  {
    head: 'Step 3. Select your lending bank and branch.',
    body: 'Log in and choose one of the 10 empanelled banks (SBI, Bank of India, HDFC Bank, ICICI Bank, Axis Bank, Canara Bank, Indian Bank, Punjab National Bank, Jharkhand Gramin Bank or Dhanbad Central Cooperative Bank) within the district of your permanent residence. [Source 4] [Source 6]',
  },
  {
    head: 'Step 4. Fill in academic and loan breakup details.',
    body: 'Enter Class 10 and 12 details, course duration, institution fee schedule, and split your requested amount (₹50,000–₹15,00,000) into institutional (70%–100%) and non-institutional (up to 30%) portions. [Source 2] [Source 4]',
  },
  {
    head: 'Step 5. Upload scanned documents.',
    body: 'Upload colour photos, signatures, Aadhaar, marksheets, admission letter, fee structure and passbooks in the exact file-size limits. [Source 4]',
  },
  {
    head: 'Step 6. Review and submit.',
    body: 'Verify every entry before final submission, because the portal does not allow editing after submission. [Source 4] Save or print your digital registration card and application reference number. [Source 4]',
  },
];

const APPLY_STEPS_HI = [
  {
    head: 'चरण 1. पात्रता व कॉलेज जाँचें।',
    body: 'gscc.jharkhand.gov.in पर अपने कॉलेज और अपने स्थायी निवास जिले की सूचीबद्ध बैंक शाखा की पुष्टि करें। [Source 2] [Source 6]',
  },
  {
    head: 'चरण 2. पोर्टल पर पंजीकरण करें।',
    body: 'पंजीकरण पृष्ठ पर मोबाइल नंबर और ईमेल ID के OTP सत्यापन से खाता बनाएं। पुष्टि SMS और ईमेल से आती है। [Source 1] [Source 4]',
  },
  {
    head: 'चरण 3. बैंक शाखा चुनें।',
    body: 'लॉग इन करके अपने स्थायी निवास जिले की 10 सूचीबद्ध बैंकों (SBI, Bank of India, HDFC Bank, ICICI Bank, Axis Bank, Canara Bank, Indian Bank, Punjab National Bank, झारखंड ग्रामीण बैंक या धनबाद सेंट्रल कोऑपरेटिव बैंक) में से पसंदीदा शाखा चुनें। [Source 4] [Source 6]',
  },
  {
    head: 'चरण 4. कोर्स व राशि का विवरण भरें।',
    body: '10वीं/12वीं के अंक, कोर्स अवधि, फीस विवरण और संस्थागत व गैर-संस्थागत खर्च का विभाजन भरें। [Source 2] [Source 4]',
  },
  {
    head: 'चरण 5. दस्तावेज़ अपलोड करें।',
    body: 'सभी फोटो, हस्ताक्षर, Aadhaar, अंकतालिका, प्रवेश रसीद व पासबुक तय साइज़ में अपलोड करें। [Source 4]',
  },
  {
    head: 'चरण 6. सत्यापित कर जमा करें।',
    body: 'अंतिम जमा करने से पहले सभी विवरण जाँच लें, क्योंकि जमा होने के बाद संशोधन नहीं हो सकता। [Source 4] डिजिटल कार्ड और रेफरेंस नंबर सुरक्षित रखें। [Source 4]',
  },
];

const STAGES_EN = [
  {
    lead: 'Submitted.',
    body: 'Student registration and loan application recorded online.',
  },
  {
    lead: 'Bank Branch Scrutiny.',
    body: 'Your chosen bank branch reviews credentials, marksheets and KYC documents.',
  },
  {
    lead: 'Bank Approval and Loan Account.',
    body: 'After internal bank approval, the bank enters the loan account number and institutional or non-institutional breakup on the portal.',
  },
  {
    lead: 'Tripartite Agreement (TPA).',
    body: 'The bank downloads the TPA, signs it, collects signatures from the student and co-applicant, and sends it to the DHTE Nodal Officer.',
  },
  {
    lead: 'Department Sign-Off and Disbursement.',
    body: "The DHTE Nodal Officer signs and returns the TPA; the bank uploads it and remits institutional fees directly to the institution (or reimburses eligible 1st-semester or year fees) and non-institutional funds to the student's account. [Source 2] [Source 4] [Source 5] Subsequent semester disbursements require uploading the previous semester's scorecard. [Source 4]",
  },
];

const STAGES_HI = [
  'ऑनलाइन आवेदन सबमिट होता है।',
  'चयनित बैंक शाखा दस्तावेज़ों और KYC की जाँच करती है।',
  'बैंक आंतरिक स्वीकृति देकर पोर्टल पर लोन खाता संख्या दर्ज करता है।',
  'बैंक, छात्र और सह-आवेदक त्रिपक्षीय समझौते (TPA) पर हस्ताक्षर करते हैं और इसे विभागीय नोडल अधिकारी को भेजा जाता है।',
  'विभाग के हस्ताक्षर के बाद बैंक TPA अपलोड करके संस्थागत राशि संस्थान को और गैर-संस्थागत राशि छात्र के खाते में जारी करता है। [Source 2] [Source 4] [Source 5] अगले सेमेस्टर की किस्त के लिए पिछले सेमेस्टर की अंकतालिका अपलोड करना अनिवार्य है। [Source 4]',
];

const SOURCES_EN = [
  {
    label: '[Source 1] Guruji Student Credit Card Scheme Official Portal — Department of Higher and Technical Education, Government of Jharkhand:',
    url: 'https://gscc.jharkhand.gov.in/',
  },
  {
    label: '[Source 2] About the GSCC Scheme (Eligibility, Loan & Interest, Workflow) — DHTE, Government of Jharkhand (updated 15 July 2026):',
    url: 'https://gscc.jharkhand.gov.in/Home/AboutUs',
  },
  {
    label: '[Source 3] GSCC Official Loan & Interest Subsidy Calculator (SBI EBLR 8.15%, checked 7 December 2026) — DHTE, Government of Jharkhand:',
    url: 'https://gscc.jharkhand.gov.in/Home/Calculator',
  },
  {
    label: '[Source 4] GSCC Frequently Asked Questions — DHTE, Government of Jharkhand:',
    url: 'https://gscc.jharkhand.gov.in/Home/FAQViewAll',
  },
  {
    label: '[Source 5] Jharkhand Extraordinary Gazette No. 519, 21 October 2026 (Resolution No. 1888, 9 September 2026, amending GSCC guidelines from FY 2026-27) — DHTE, Government of Jharkhand:',
    url: 'https://gscc.jharkhand.gov.in/sample%20files/Amendment_to_Gazette_Notification_21_October_2026.pdf',
  },
  {
    label: '[Source 6] GSCC Institution List, Bank List, Track Status, Contact & Grievance — DHTE, Government of Jharkhand:',
    url: 'https://gscc.jharkhand.gov.in/Home/InstituteList',
  },
];

const SOURCES_HI = [
  {
    label: '[Source 1] गुरुजी स्टूडेंट क्रेडिट कार्ड आधिकारिक पोर्टल — उच्च एवं तकनीकी शिक्षा विभाग, झारखंड सरकार:',
    url: 'https://gscc.jharkhand.gov.in/',
  },
  {
    label: '[Source 2] योजना परिचय, पात्रता, ब्याज व प्रक्रिया — DHTE, झारखंड सरकार (15 जुलाई 2026 को अपडेट):',
    url: 'https://gscc.jharkhand.gov.in/Home/AboutUs',
  },
  {
    label: '[Source 3] आधिकारिक लोन एवं ब्याज सब्सिडी कैलकुलेटर (SBI EBLR 8.15%, 7 दिसंबर 2026):',
    url: 'https://gscc.jharkhand.gov.in/Home/Calculator',
  },
  {
    label: '[Source 4] आधिकारिक अक्सर पूछे जाने वाले सवाल (FAQ):',
    url: 'https://gscc.jharkhand.gov.in/Home/FAQViewAll',
  },
  {
    label: '[Source 5] झारखंड राजपत्र (असाधारण) अंक 519, 21 अक्टूबर 2026 (संकल्प संख्या 1888, 9 सितंबर 2026):',
    url: 'https://gscc.jharkhand.gov.in/sample%20files/Amendment_to_Gazette_Notification_21_October_2026.pdf',
  },
  {
    label: '[Source 6] पात्र संस्थान सूची, बैंक सूची, स्टेटस ट्रैक, संपर्क व शिकायत:',
    url: 'https://gscc.jharkhand.gov.in/Home/InstituteList',
  },
];

const RELATED_SLUGS = [
  'national-scholarship-portal-nsp-guide',
  'rani-laxmi-bai-scooty-yojana-uttar-pradesh',
  'jharkhand-mukhyamantri-maiya-samman-yojana',
];

export default function GurujiStudentCreditCardView({
  scheme,
  initialLang,
}: GurujiStudentCreditCardViewProps) {
  const router = useRouter();
  const { isDark, toggleTheme } = useTheme();
  const isHi = (initialLang || 'en') === 'hi';
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [slipModalOpen, setSlipModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleSelectNav = (nav: string) => {
    const prefix = isHi ? '/hi' : '';
    if (nav === 'home') router.push(prefix || '/');
    else if (nav === 'schemes') router.push(`${prefix}/schemes`);
    else if (nav === 'finder') router.push(`${prefix}/finder`);
    else if (nav === 'checker') router.push(`${prefix}/checker?scheme=${scheme.slug}`);
    else if (nav === 'states') router.push(`${prefix}/states`);
    else if (nav === 'updates') router.push(`${prefix}/updates`);
    else if (nav === 'trust') router.push(`${prefix}/about`);
  };

  const relatedSchemes = RELATED_SLUGS.map((slug) => SCHEMES.find((s) => s.slug === slug)).filter(
    (s): s is Scheme => s !== undefined && s.slug !== 'bihar-student-credit-card-yojana'
  );

  const tocItems = isHi
    ? [
        { id: 'key-facts', label: 'मुख्य तथ्य तालिका' },
        { id: 'what-is-it', label: 'गुरुजी स्टूडेंट क्रेडिट कार्ड क्या है?' },
        { id: 'loan-and-expenses', label: 'कितना लोन मिल सकता है और कौन-कौन से खर्च शामिल हैं?' },
        { id: 'interest-and-calculator', label: 'ब्याज दर, सरकारी सहायता व आधिकारिक कैलकुलेटर' },
        { id: 'repayment', label: 'लोन की वापसी कब शुरू होती है और कितने साल मिलती है?' },
        { id: 'who-can-apply', label: 'कौन आवेदन कर सकता है?' },
        { id: 'who-cannot-apply', label: 'कौन आवेदन नहीं कर सकता?' },
        { id: 'eligible-colleges', label: 'क्या आपका कॉलेज और कोर्स पात्र है?' },
        { id: 'missing-college', label: 'यदि आपका कॉलेज सूची में न हो तो क्या करें' },
        { id: 'documents', label: 'आवश्यक दस्तावेज़' },
        { id: 'how-to-apply', label: 'ऑनलाइन आवेदन की प्रक्रिया' },
        { id: 'after-submission', label: 'आवेदन जमा करने के बाद क्या होता है' },
        { id: 'status-check', label: 'आवेदन की स्थिति कैसे जाँचें' },
        { id: 'bank-delay', label: 'बैंक द्वारा देरी या इनकार करने पर क्या करें' },
        { id: 'caution', label: 'एक ज़रूरी सावधानी' },
        { id: 'faq', label: 'अक्सर पूछे जाने वाले सवाल' },
      ]
    : [
        { id: 'key-facts', label: 'Key-facts table' },
        { id: 'what-is-it', label: 'What is the Guruji Student Credit Card?' },
        { id: 'loan-and-expenses', label: 'How much loan can you get & what expenses it covers' },
        { id: 'interest-and-calculator', label: 'Interest rate, state support & official calculator' },
        { id: 'repayment', label: 'When repayment starts and how long it lasts' },
        { id: 'who-can-apply', label: 'Who can apply?' },
        { id: 'who-cannot-apply', label: 'Who cannot apply?' },
        { id: 'eligible-colleges', label: 'Is your college and course eligible?' },
        { id: 'missing-college', label: 'What to do if the college is missing from the list' },
        { id: 'documents', label: 'Documents required' },
        { id: 'how-to-apply', label: 'How to apply online' },
        { id: 'after-submission', label: 'What happens after submission' },
        { id: 'status-check', label: 'How to check application status' },
        { id: 'bank-delay', label: 'What to do if the bank delays or refuses the file' },
        { id: 'caution', label: 'A word of caution' },
        { id: 'faq', label: 'Frequently asked questions' },
      ];

  const keyFactsRows = isHi ? KEY_FACTS_HI : KEY_FACTS_EN;
  const docItems = isHi ? DOC_ITEMS_HI : DOC_ITEMS_EN;
  const applySteps = isHi ? APPLY_STEPS_HI : APPLY_STEPS_EN;
  const faqs = isHi ? scheme.faqs_hi : scheme.faqs_en;
  const sources = isHi ? SOURCES_HI : SOURCES_EN;
  const lastCheckedLine = isHi ? 'आखिरी बार जाँचा गया: दिसंबर 2026' : 'Last checked: December 2026';
  const nonGovFooter = isHi
    ? 'JanLabh (janlabh.in) द्वारा आवेदन तैयारी में सहायता के लिए तैयार — यह कोई सरकारी दस्तावेज़ नहीं है।'
    : 'Prepared by JanLabh (janlabh.in) to help you prepare — not a government document.';

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="print:hidden">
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

        {/* 1. Breadcrumb strip */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-3 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl flex items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 min-w-0">
              <Link href={isHi ? '/hi' : '/'} className="hover:text-amber-600 dark:hover:text-amber-400 shrink-0">
                {isHi ? 'होम' : 'Home'}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              <Link href={isHi ? '/hi/categories/students' : '/categories/students'} className="hover:text-amber-600 dark:hover:text-amber-400 shrink-0">
                {isHi ? 'छात्र' : 'Students'}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate font-medium text-slate-900 dark:text-white">
                {isHi ? scheme.shortTitle_hi : scheme.shortTitle_en}
              </span>
            </nav>
          </div>
        </div>
      </div>

      <main className="flex-1 py-6 sm:py-10 px-4 sm:px-6 lg:px-8 print:py-0 print:px-0">
        <div className="mx-auto max-w-5xl space-y-6 sm:space-y-8 print:hidden">
          {/* 1. Hero Banner (full uncropped aspect ratio across desktop & mobile) */}
          {scheme.bannerImage && (
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
              <Image
                src={scheme.bannerImage}
                alt={
                  isHi
                    ? 'झारखंड में बैंक से गुरुजी स्टूडेंट क्रेडिट कार्ड दस्तावेज़ प्राप्त करते छात्र'
                    : 'Students receiving Guruji Student Credit Card documents at a Jharkhand bank'
                }
                width={1024}
                height={576}
                priority
                className="w-full h-auto rounded-2xl block"
              />
            </div>
          )}

          {/* 2-5. Last checked, H1, Two Opening Paragraphs, Hero Action Buttons, Compact Key-Facts Box */}
          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            {/* 2. Last checked line */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                <Clock className="h-3.5 w-3.5" />
                <span>{lastCheckedLine}</span>
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                {isHi ? scheme.stateLabel_hi : scheme.stateLabel_en}
              </span>
            </div>

            {/* 3. H1 and two opening paragraphs */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              {isHi
                ? 'गुरुजी स्टूडेंट क्रेडिट कार्ड (GSCC): ₹15 लाख लोन सीमा, पात्रता व ऑनलाइन आवेदन'
                : 'Guruji Student Credit Card (GSCC): ₹15 Lakh Loan Limit, Eligibility & Apply Online'}
            </h1>

            <AuthorByline lang={isHi ? 'hi' : 'en'} />

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="गुरुजी स्टूडेंट क्रेडिट कार्ड योजना झारखंड सरकार के उच्च एवं तकनीकी शिक्षा विभाग की शिक्षा लोन योजना है, जिसे सूचीबद्ध बैंकों के माध्यम से चलाया जाता है। [Source 1] [Source 2] इसके तहत पात्र विद्यार्थी अधिकतम ₹15 लाख तक (पोर्टल कैलकुलेटर में न्यूनतम ₹50,000) शिक्षा लोन ले सकते हैं, जिसमें कोई संपत्ति गिरवी (कोलैटरल) रखने की आवश्यकता नहीं होती, क्योंकि राज्य सरकार बैंक को 100 प्रतिशत क्रेडिट गारंटी देती है। [Source 2] [Source 3]" />
                  </p>
                  <p>
                    <RichInline text="जिन छात्रों के पास झारखंड का वैध स्थानीय निवास प्रमाण पत्र है, या जिन्होंने झारखंड के मान्यता प्राप्त संस्थान से 10वीं (डिप्लोमा के लिए) अथवा 10वीं और 12वीं/डिप्लोमा (डिग्री और उच्च शिक्षा के लिए) पास किया है, जिनकी उम्र आवेदन के समय 40 वर्ष से अधिक नहीं है और जिन्हें पात्र संस्थान में दाखिला मिला है, वे gscc.jharkhand.gov.in पर ऑनलाइन आवेदन कर सकते हैं। [Source 1] [Source 2]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="The Guruji Student Credit Card Scheme is an education loan initiative run by the Department of Higher and Technical Education, Government of Jharkhand, through empanelled banks. [Source 1] [Source 2] Eligible students can borrow up to ₹15 lakh (with the official portal calculator setting a ₹50,000 minimum) without providing collateral security, backed by a 100 per cent state credit guarantee. [Source 2] [Source 3]" />
                  </p>
                  <p>
                    <RichInline text="Students who hold a valid Jharkhand Local Residence Certificate, or who passed Class 10 (for diploma programmes) or Class 10 and Class 12 or diploma (for degree and higher programmes) from recognised Jharkhand institutions, and are not above 40 years of age with admission in a listed eligible institution, can apply online at gscc.jharkhand.gov.in. [Source 1] [Source 2]" />
                  </p>
                </>
              )}
            </div>

            {/* 4. Hero action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://gscc.jharkhand.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition-colors shadow-xs"
              >
                <span>{isHi ? 'आधिकारिक पोर्टल पर आवेदन करें' : 'Apply on Official Portal'}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <Link
                href={isHi ? `/hi/checker?scheme=${scheme.slug}` : `/checker?scheme=${scheme.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors shadow-xs"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{isHi ? 'पात्रता जाँचें' : 'Check Eligibility'}</span>
              </Link>
              <a
                href="tel:18005693311"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 text-sm font-semibold transition-colors"
              >
                <PhoneCall className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>1800-569-3311</span>
              </a>
            </div>

            {/* 5. Compact Key-Facts Box */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50">
                <div className="text-xs font-semibold text-amber-900 dark:text-amber-300">
                  {isHi ? 'अधिकतम लोन सीमा' : 'Loan limit & collateral'}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {isHi ? '₹50,000 – ₹15 लाख (बिना गिरवी)' : '₹50,000 – ₹15 lakh (zero collateral)'}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50">
                <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-300">
                  {isHi ? 'छात्र पर प्रभावी साधारण ब्याज' : 'Net simple interest to student'}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {isHi ? '4% वार्षिक (या 3% ब्याज भरने पर)' : '4% p.a. (or 3% if paid in study)'}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isHi ? 'वापसी की शुरुआत व अवधि' : 'Repayment start & tenure'}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {isHi ? 'कोर्स के 1 साल / नौकरी के 6 माह बाद (15 वर्ष तक)' : '1 yr post-course / 6 mo post-job (up to 15 yrs)'}
                </div>
              </div>
            </div>
          </section>

          {/* 6. Table of contents with jump links */}
          <nav
            aria-label={isHi ? 'विषय सूची' : 'Table of contents'}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2.5"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isHi ? 'इस पेज पर विषय सूची' : 'On this page'}
            </div>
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

          {/* 7. Key-facts table */}
          <section
            id="key-facts"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'मुख्य तथ्य तालिका' : 'Key-facts table'}
            </h2>
            <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold">
                    <th className="py-3 px-4">{isHi ? 'मुख्य बिंदु' : 'Scheme Parameter'}</th>
                    <th className="py-3 px-4">{isHi ? 'आधिकारिक नियम' : 'Official Provision'}</th>
                    <th className="py-3 px-4">{isHi ? 'स्रोत' : 'Source'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  {keyFactsRows.map(([param, provision, source]) => (
                    <tr key={param}>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white align-top">{param}</td>
                      <td className="py-3 px-4 align-top leading-relaxed">
                        <RichInline text={provision} />
                      </td>
                      <td className="py-3 px-4 align-top whitespace-nowrap">
                        <RichInline text={source} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 8. What is the Guruji Student Credit Card? */}
          <section
            id="what-is-it"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{isHi ? 'गुरुजी स्टूडेंट क्रेडिट कार्ड क्या है?' : 'What is the Guruji Student Credit Card?'}</span>
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="गुरुजी स्टूडेंट क्रेडिट कार्ड (GSCC) झारखंड सरकार के उच्च एवं तकनीकी शिक्षा विभाग द्वारा संचालित एक राज्य-समर्थित टर्म एजुकेशन लोन योजना है। [Source 2] [Source 4] इसमें छात्र, सह-आवेदक (माता-पिता/अभिभावक), बैंक और विभाग के बीच त्रिपक्षीय समझौता (TPA) होता है। [Source 2]" />
                  </p>
                  <p>
                    <RichInline text="परिवार पर संपत्ति गिरवी रखने का बोझ डालने के बजाय राज्य सरकार बैंक को ₹15 लाख तक 100 प्रतिशत क्रेडिट गारंटी देती है और ब्याज सब्सिडी का अंतर खुद वहन करती है। [Source 2] [Source 3] यह लोन माफ़ नहीं होता — बैंक को राज्य सरकार की गारंटी मिलती है, जबकि छात्र को तय शर्तों पर मूलधन व प्रभावी ब्याज चुकाना होता है। आवेदन जमा होने पर पोर्टल से डिजिटल पंजीकरण कार्ड मिलता है, जबकि ऋण सूचीबद्ध बैंक से टर्म लोन के रूप में स्वीकृत होता है। [Source 4]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="The Guruji Student Credit Card (GSCC) Scheme is a State Government-supported education term loan programme operated by the Department of Higher and Technical Education (DHTE), Government of Jharkhand. [Source 2] [Source 4] It connects eligible students with 10 empanelled Member Lending Institutions (banks) through a tripartite agreement signed by the student and co-applicant, the bank, and the department. [Source 2] [Source 6]" />
                  </p>
                  <p>
                    <RichInline text="Instead of requiring property or third-party security from families, the Government of Jharkhand gives a 100 per cent credit guarantee to the lending bank for loans up to ₹15 lakh and subsidises the interest cost above the net rate borne by the student. [Source 2] [Source 3] Upon submission, students receive a digital registration card, while the loan itself operates as a sanctioned bank term loan. [Source 4]" />
                  </p>
                </>
              )}
            </div>
          </section>

          {/* 9. Loan amount and covered expenses */}
          <section
            id="loan-and-expenses"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6"
          >
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {isHi ? 'कितना लोन मिल सकता है?' : 'How much loan can you get?'}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {isHi ? (
                  <>
                    <p>
                      <RichInline text="इस योजना में अधिकतम ऋण सीमा ₹15 लाख (₹15,00,000) है। [Source 2] [Source 5] राजपत्र और FAQ में केवल ₹15 लाख अधिकतम सीमा लिखी है, जबकि आधिकारिक पोर्टल कैलकुलेटर में न्यूनतम राशि ₹50,000 तय है। [Source 3]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">कोलैटरल और गारंटी:</strong>{' '}
                      <RichInline text="₹15 लाख तक कोई संपत्ति गिरवी नहीं रखनी होती, क्योंकि झारखंड सरकार बैंक को पूरी क्रेडिट गारंटी देती है। [Source 2] [Source 4]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">मार्जिन मनी (राजपत्र बनाम पोर्टल अंतर — शाखा से पुष्टि करें):</strong>{' '}
                      <RichInline text="21 अक्टूबर 2026 के झारखंड राजपत्र संशोधन (वित्त वर्ष 2026-27 से लागू) के अनुसार ₹15,00,000 तक कोई मार्जिन मनी नहीं लगेगी। [Source 5] इसके विपरीत, पोर्टल के FAQ पृष्ठ पर अभी भी ₹4 लाख से ऊपर 5% मार्जिन मनी वाला पुराना नियम लिखा है। [Source 4] स्वीकृति से पहले बैंक शाखा से नवीनतम नियम की पुष्टि अवश्य कर लें।" />
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      <RichInline text="The maximum sanctioned loan limit under the Guruji Student Credit Card Scheme is ₹15 lakh (₹15,00,000). [Source 2] [Source 5] While the scheme notifications and FAQs state the ₹15 lakh ceiling without specifying a floor, the official GSCC loan calculator on the portal enforces a minimum loan amount of ₹50,000. [Source 3]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">Collateral:</strong>{' '}
                      <RichInline text="Zero collateral security is required up to the ₹15 lakh ceiling because the State Government acts as the credit guarantor. [Source 2] [Source 4]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">Margin Money (portal conflict — confirm with your branch):</strong>{' '}
                      <RichInline text="Under the Jharkhand Gazette Amendment dated 21 October 2026 (effective FY 2026-27), no margin money is charged on loans up to ₹15,00,000. [Source 5] However, the older portal FAQ page still displays the pre-amendment rule (nil up to ₹4 lakh and 5% margin money above ₹4 lakh, with scholarships adjusted against margin). [Source 4] Confirm with your bank branch which rule is active in its system before sanction." />
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {isHi ? 'लोन में कौन-कौन से खर्च शामिल हैं?' : 'What expenses does the loan cover?'}
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {isHi ? (
                  <>
                    <p>
                      <RichInline text="स्वीकृत लोन दो भागों में बँटता है। [Source 4]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">संस्थागत खर्च (कुल लोन का 70% से 100%):</strong>{' '}
                      <RichInline text="कॉलेज के शुल्क ढाँचे के अनुसार सीधे संस्थान के बैंक खाते में भेजा जाता है। [Source 4] [Source 5] इसमें ट्यूशन फीस, कॉलेज हॉस्टल और मेस शुल्क, कॉशन मनी, बिल्डिंग/परीक्षा/लाइब्रेरी/लैब शुल्क और संस्थान द्वारा निर्धारित किताबें या लैपटॉप शामिल हैं। [Source 4]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">पहले सेमेस्टर / पहले वर्ष की फीस प्रतिपूर्ति (2026 संशोधन):</strong>{' '}
                      <RichInline text="21 अक्टूबर 2026 के राजपत्र के तहत अगर छात्र ने पहले सेमेस्टर या पहले वर्ष की संस्थागत फीस खुद जमा कर दी है, तो भुगतान की तारीख से 6 महीने के भीतर पोर्टल पर रसीद के साथ एक बार प्रतिपूर्ति का दावा कर सकता है, जो जाँच के बाद छात्र के खाते में आएगी। [Source 5]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">गैर-संस्थागत खर्च (कुल लोन का अधिकतम 30%):</strong>{' '}
                      <RichInline text="छात्र के पंजीकृत बैंक खाते में आता है। [Source 4] इसमें बाहर रहने या PG का किराया, बाहर के भोजन का खर्च, स्वीकृत शैक्षणिक यात्रा/सम्मेलन, घर से कॉलेज आने-जाने का खर्च, दिव्यांग छात्रों के सहायक उपकरण और 0–5 वर्ष के बच्चों वाली छात्राओं के लिए चाइल्ड-केयर खर्च शामिल हैं। [Source 4]" />
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      <RichInline text="Sanctioned loan funds are split between institutional and non-institutional expenses. [Source 4]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">Institutional Expenses (70% to 100% of sanctioned loan):</strong>{' '}
                      <RichInline text="Remitted directly to the educational institution's bank account as per its fee schedule. [Source 4] [Source 5] Covers course and tuition fees, institutional hostel and mess charges, caution/building/refundable deposits, examination/library/laboratory fees, and books, computers, laptops or tablets provided through the institution's fee structure. [Source 4]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">One-Time First Semester / First Year Fee Reimbursement (2026 Amendment):</strong>{' '}
                      <RichInline text="Under the 21 October 2026 Gazette rules, if a student has already paid the 1st semester (or 1st year, for annual-fee courses) institutional fees personally, a one-time reimbursement can be claimed on the portal within 6 months of payment with valid receipts, credited to the student's bank account after bank verification. [Source 5]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">Non-Institutional Expenses (up to 30% of sanctioned loan):</strong>{' '}
                      <RichInline text="Credited to the student's registered bank account. [Source 4] Covers paying-guest or rented accommodation outside the hostel, non-institutional mess or food charges, approved study tours/conferences/seminars, travel between institution and home, medical aids for specially-abled students, and daycare/childcare expenses for women students with children aged 0 to 5 years. [Source 4]" />
                    </p>
                  </>
                )}
              </div>
            </div>
          </section>

          {/* 10. Interest rate and official calculator */}
          <section
            id="interest-and-calculator"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6"
          >
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {isHi ? 'ब्याज दर और सरकारी सहायता' : 'Interest rate and state support'}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {isHi ? (
                  <>
                    <p>
                      <RichInline text="यह ब्याज-मुक्त लोन नहीं है। यह SBI के बाहरी बेंचमार्क उधार दर (EBLR) से जुड़ा परिवर्तनशील साधारण ब्याज वाला ऋण है। [Source 2] [Source 4]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">बैंक ब्याज दर सूत्र:</strong>{' '}
                      <RichInline text="पोर्टल के मुख्य पृष्ठ व FAQ में छात्रों के लिए EBLR + 1.5% और छात्राओं के लिए EBLR + 1.0% लिखा है। [Source 2] [Source 4] वहीं आधिकारिक कैलकुलेटर (7 दिसंबर 2026 को जाँचा गया, जब SBI EBLR 8.15% प्रदर्शित था) छात्राओं के लिए EBLR + 1.1% दिखाता है। [Source 3] चूँकि SBI EBLR समय के साथ बदलता रहता है, इसलिए मूल बैंक दर स्थिर नहीं रहती।" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">राज्य ब्याज सब्सिडी (4% या 3% प्रभावी दर):</strong>{' '}
                      <RichInline text="छात्र द्वारा चुकाई जाने वाली प्रभावी दर और बैंक दर के बीच का अंतर झारखंड सरकार देती है। [Source 2] [Source 3] शर्तों के अनुसार, पढ़ाई व मोरेटोरियम के दौरान ब्याज न भरने वाले छात्रों के लिए प्रभावी दर 4% वार्षिक साधारण ब्याज रहती है, और पढ़ाई के दौरान पूरा ब्याज हर महीने भरने वालों को 1% छूट के साथ 3% वार्षिक साधारण ब्याज पड़ता है। [Source 2] [Source 4] मोरेटोरियम अवधि में भी साधारण ब्याज ही जुड़ता है, चक्रवृद्धि नहीं। [Source 4]" />
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      <RichInline text="This is not an interest-free loan. It is a floating, simple-interest term loan linked to the State Bank of India's External Benchmark Lending Rate (SBI EBLR). [Source 2] [Source 4]" />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">Bank Lending Rate Formula:</strong>{' '}
                      <RichInline text="Official About Us and FAQ text state SBI EBLR + 1.5% for male students and SBI EBLR + 1.0% for female students. [Source 2] [Source 4] Note that the official portal calculator (checked 7 December 2026, showing current SBI EBLR at 8.15%) uses EBLR + 1.5% for males and EBLR + 1.1% for females. [Source 3] Because SBI EBLR is variable, the underlying bank rate changes whenever RBI or SBI revises benchmark rates." />
                    </p>
                    <p>
                      <strong className="font-bold text-slate-900 dark:text-white">State Interest Subvention (4% or 3% Net Rate):</strong>{' '}
                      <RichInline text="The Government of Jharkhand bears the interest difference above the student's net rate. [Source 2] [Source 3] Under scheme terms, the effective simple interest paid by the student is 4% per annum if no interest is paid during the study and moratorium period, or 3% per annum (a 1% concession) if the student pays the full simple interest monthly during the study/moratorium period. [Source 2] [Source 4] Simple interest accrues during the moratorium period; it is not compounded. [Source 2] [Source 4]" />
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calculator className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>
                  {isHi
                    ? 'आधिकारिक कैलकुलेटर: EMI और सब्सिडी का अनुमान कैसे लगाएं'
                    : 'Official calculator: how to estimate your EMI and subsidy'}
                </span>
              </h3>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                <RichInline
                  text={
                    isHi
                      ? 'निश्चित आँकड़ा मानने के बजाय gscc.jharkhand.gov.in पर मौजूद आधिकारिक कैलकुलेटर का उपयोग करें। [Source 3] इसमें लोन राशि (₹50,000 से ₹15,00,000), कोर्स अवधि, लिंग और पढ़ाई के दौरान ब्याज भुगतान का विकल्प चुनकर आप वर्तमान SBI EBLR (8.15%, 7 दिसंबर 2026 को जाँचा गया) के अनुसार 15 वर्षों की अनुमानित मासिक EMI, मोरेटोरियम ब्याज और सरकारी सब्सिडी का अनुमान देख सकते हैं। [Source 3]'
                      : 'Instead of relying on static examples, use the official GSCC calculator at gscc.jharkhand.gov.in. [Source 3] By selecting your loan amount (₹50,000 to ₹15,00,000), course duration, student gender, and whether you will pay monthly interest during study, the calculator dynamically shows your estimated monthly EMI over a 15-year schedule, total simple interest during the moratorium, and the state interest subsidy portion based on the prevailing SBI EBLR (listed as 8.15% on 7 December 2026). [Source 3]'
                  }
                />
              </p>
              <div>
                <a
                  href="https://gscc.jharkhand.gov.in/Home/Calculator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold transition-colors shadow-xs"
                >
                  <Calculator className="h-4 w-4" />
                  <span>{isHi ? 'आधिकारिक GSCC कैलकुलेटर खोलें' : 'Open Official GSCC Calculator'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </section>

          {/* 11. Repayment start and maximum tenure */}
          <section
            id="repayment"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>
                {isHi
                  ? 'लोन की वापसी कब शुरू होती है और कितने साल मिलती है?'
                  : 'When repayment starts and how long it lasts'}
              </span>
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">मोरेटोरियम अवधि:</strong>{' '}
                    <RichInline text='मूलधन की EMI कोर्स पूरा होने के 1 साल बाद या नौकरी लगने के 6 महीने बाद, जो भी पहले हो, तब शुरू होती है। [Source 3] ध्यान दें: पोर्टल के FAQ में नौकरी के बाद 6 महीने का स्पष्ट उल्लेख न होकर "कोर्स पूरा होने के 1 साल बाद या रोजगार मिलने पर, जो पहले हो" लिखा है, जबकि कैलकुलेटर नोट में 6 महीने स्पष्ट है। [Source 3] [Source 4]' />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">अधिकतम चुकौती अवधि:</strong>{' '}
                    <RichInline text="पहली किस्त मिलने की तारीख से मोरेटोरियम अवधि को मिलाकर कुल 15 वर्ष तक। [Source 4]" />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">बीमा व समय-पूर्व भुगतान:</strong>{' '}
                    <RichInline text="स्वीकृत लोन के बराबर छात्र के नाम जीवन बीमा कवर रहता है जिसका प्रीमियम ऋण खाते से कटता है, और समय-पूर्व भुगतान पर कोई जुर्माना या प्रोसेसिंग शुल्क नहीं लगता। [Source 4]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">Moratorium (Repayment Holiday):</strong>{' '}
                    <RichInline text='Repayment of principal starts 1 year after completion of the course or 6 months after securing employment, whichever is earlier. Note: one portal FAQ omits "6 months after" and states "1 year after completion of the course or getting employment, whichever is earlier", while the calculator note explicitly specifies 6 months after employment. [Source 3] [Source 4]' />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">Repayment Period:</strong>{' '}
                    <RichInline text="Maximum repayment tenure is up to 15 years including the moratorium period, counted from the date of disbursement of the first loan instalment. [Source 4]" />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">Insurance and Prepayment:</strong>{' '}
                    <RichInline text="The scheme includes mandatory life cover in the student's name up to the sanctioned loan amount (with the premium debited from the loan account), and there is zero processing fee or prepayment penalty. [Source 4]" />
                  </p>
                </>
              )}
            </div>
          </section>

          {/* 12. Who can apply? & 13. Who cannot apply? */}
          <section
            id="who-can-apply"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>{isHi ? 'कौन आवेदन कर सकता है?' : 'Who can apply?'}</span>
              </h2>
              <Link
                href={isHi ? `/hi/checker?scheme=${scheme.slug}` : `/checker?scheme=${scheme.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-emerald-950 dark:text-emerald-100 bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/80 dark:hover:bg-emerald-900/80 border border-emerald-400 dark:border-emerald-700 transition-colors shadow-xs"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{isHi ? 'पात्रता जाँचें' : 'Check Eligibility'}</span>
              </Link>
            </div>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
              <RichInline
                text={
                  isHi
                    ? 'आप आवेदन कर सकते हैं यदि आप निम्नलिखित सभी शर्तें पूरी करते हैं। [Source 2] [Source 4]'
                    : 'You may apply if you meet all of the following official conditions. [Source 2] [Source 4]'
                }
              />
            </p>

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">झारखंड निवास या शिक्षा शर्त:</strong>{' '}
                    <RichInline text="आपके पास सक्षम प्राधिकारी से जारी झारखंड का वैध स्थानीय निवास प्रमाण पत्र हो, या डिप्लोमा के लिए झारखंड के मान्यता प्राप्त स्कूल से 10वीं पास की हो, या डिग्री और उच्च कोर्स के लिए झारखंड से 10वीं और 12वीं/डिप्लोमा पास किया हो। [Source 2] नोट: पोर्टल के पुराने FAQ में केवल झारखंड से पढ़ाई वाली शर्त दिखती है, जबकि About पृष्ठ में स्थानीय निवास प्रमाण पत्र का विकल्प भी है।" />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">आयु सीमा:</strong>{' '}
                    <RichInline text="आवेदन की तारीख को उम्र 40 वर्ष से अधिक न हो। [Source 2] [Source 4]" />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">प्रवेश पुष्टि:</strong>{' '}
                    <RichInline text="सूचीबद्ध पात्र संस्थान में मान्यता प्राप्त कोर्स में दाखिला पक्का हो चुका हो। [Source 2]" />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">आय और अंक सीमा:</strong>{' '}
                    <RichInline text="आवेदन के लिए कोई पारिवारिक आय सीमा या न्यूनतम अंक प्रतिशत शर्त नहीं है। [Source 4]" />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">सह-आवेदक:</strong>{' '}
                    <RichInline text="माता-पिता या कानूनी अभिभावक के साथ संयुक्त आवेदन अनिवार्य है, हालांकि सह-आवेदक की आय प्रमाण की आवश्यकता नहीं है। [Source 3] [Source 4] कोर्स के बीच में भी आवेदन हो सकता है बशर्ते उसी कोर्स के लिए पहले कोई अन्य शिक्षा लोन न लिया हो। [Source 4]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">Residence or Education in Jharkhand:</strong>{' '}
                    <RichInline text="You hold a valid Local Residence Certificate of Jharkhand issued by a competent authority, OR you passed Class 10 from a recognised school in Jharkhand (for Diploma courses), OR you passed both Class 10 and Class 12 (or Diploma) from a recognised school, college or university in Jharkhand (for Undergraduate, Postgraduate, Integrated, PhD or Post-Doctoral courses). [Source 2] [Source 4] Note: Older portal FAQ text reflects only the schooling criterion, whereas the About page reflects the Local Residence Certificate alternative." />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">Age Limit:</strong>{' '}
                    <RichInline text="You are not more than 40 years old on the date of application. [Source 2] [Source 4]" />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">Admission Secured:</strong>{' '}
                    <RichInline text="You have secured admission to an eligible course in an approved institution under the scheme. [Source 2] [Source 4]" />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">Income and Marks:</strong>{' '}
                    <RichInline text="There is no family income ceiling and no minimum marks percentage requirement. [Source 4]" />
                  </p>
                  <p>
                    <strong className="font-bold text-slate-900 dark:text-white">Co-applicant and Prior Loan:</strong>{' '}
                    <RichInline text="You apply jointly with a parent or legal guardian as co-applicant. Co-applicant income proof is not required. [Source 3] [Source 4] Students already enrolled in a course may apply mid-course if they have not taken another education loan for that same course. [Source 4]" />
                  </p>
                </>
              )}
            </div>

            {/* 13. Who cannot apply? */}
            <div
              id="who-cannot-apply"
              className="scroll-mt-20 p-5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/80 space-y-3"
            >
              <h3 className="text-base sm:text-lg font-bold text-rose-900 dark:text-rose-300 flex items-center gap-2">
                <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                <span>{isHi ? 'कौन आवेदन नहीं कर सकता?' : 'Who cannot apply?'}</span>
              </h3>
              <p className="text-sm text-slate-800 dark:text-slate-200">
                <RichInline text={isHi ? 'आप पात्र नहीं हैं यदि: [Source 2] [Source 4]' : 'You are not eligible if: [Source 2] [Source 4]'} />
              </p>
              <ul className="space-y-2 text-sm text-slate-800 dark:text-slate-200 leading-relaxed list-disc pl-5">
                {(isHi ? scheme.eligibility.notEligibleIf_hi : scheme.eligibility.notEligibleIf_en).map((item, idx) => (
                  <li key={idx}>
                    <RichInline
                      text={
                        isHi
                          ? idx === 0
                            ? 'आप पहले ही गुरुजी स्टूडेंट क्रेडिट कार्ड योजना का लाभ ले चुके हैं। [Source 2] [Source 4]'
                            : idx === 1
                            ? 'आवेदन के समय आपकी आयु 40 वर्ष से अधिक है। [Source 2]'
                            : idx === 2
                            ? 'आपने उसी कोर्स के लिए किसी बैंक से पहले से शिक्षा लोन ले रखा है और उसे बंद करने का अनापत्ति प्रमाण पत्र (NOC) नहीं है। [Source 2] [Source 4]'
                            : 'आपका कॉलेज योजना की पात्र श्रेणियों में नहीं आता। [Source 2]'
                          : idx === 0
                          ? 'You have already received a loan under the Guruji Student Credit Card Scheme. Prior beneficiaries cannot apply again. [Source 2] [Source 4]'
                          : idx === 1
                          ? 'You are over 40 years of age on the application date. [Source 2]'
                          : idx === 2
                          ? 'You already hold an active education loan from a bank for the same course without a No Objection Certificate (NOC) proving foreclosure. [Source 2] [Source 4]'
                          : "Your admission is in an institution outside the scheme's eligibility categories. [Source 2]"
                      }
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 14. Eligible college/course rules & 15. Missing-college procedure */}
          <section
            id="eligible-colleges"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{isHi ? 'क्या आपका कॉलेज और कोर्स पात्र है?' : 'Is your college and course eligible?'}</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'हाँ, यदि भारत के भीतर (झारखंड या बाहर) आपका संस्थान इनमें से किसी श्रेणी में आता है। [Source 2] [Source 5] [Source 6]'
                    : 'Yes, if your institution inside or outside Jharkhand (within India) meets at least one of these official criteria. [Source 2] [Source 5] [Source 6]'
                }
              />
            </p>
            <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 list-disc pl-5 leading-relaxed">
              {(isHi
                ? [
                    "NAAC से 'A' या उससे ऊँचा वैध ग्रेड प्राप्त संस्थान।",
                    'NIRF की ओवरऑल सूची में शीर्ष 200 या विषय-वार श्रेणी में शीर्ष 100 संस्थान।',
                    'भारत सरकार द्वारा अधिसूचित राष्ट्रीय महत्व के संस्थान (IIT, IIM, NIT, AIIMS, NLU आदि) और UGC के प्रतिष्ठित संस्थान।',
                    'IHM (होटल मैनेजमेंट), NIFT और NID संस्थान।',
                    'भारत सरकार द्वारा अधिसूचित सभी केंद्रीय विश्वविद्यालय (21 अक्टूबर 2026 के राजपत्र संशोधन से जोड़ा गया)। [Source 5]',
                    'झारखंड के नामित संस्थान: राज्य के सरकारी मेडिकल कॉलेज व डीम्ड विश्वविद्यालय, XISS राँची, NIAMT राँची, BIT सिंदरी, CIPET राँची और बिरसा कृषि विश्वविद्यालय राँची। [Source 2]',
                  ]
                : [
                    "Valid NAAC accreditation of Grade 'A' or above.",
                    'Ranked in the top 200 (Overall) or top 100 (Domain-specific) in NIRF Rankings.',
                    'Institutions of National Importance (IITs, IIMs, NITs, AIIMSs, IIESTs, ISIs, NLUs, etc.) or UGC/MoE Institutions of Eminence.',
                    'Institutes of Hotel Management (IHM), National Institutes of Fashion Technology (NIFT), or National Institutes of Design (NID).',
                    'All Central Universities notified by the Government of India (added by the 21 October 2026 Gazette amendment). [Source 5]',
                    'Listed Jharkhand institutions: Government Medical Colleges and Deemed Universities in Jharkhand, XISS Ranchi, NIAMT Ranchi, BIT Sindri Dhanbad, CIPET Ranchi, and Birsa Agricultural University Ranchi. [Source 2]',
                  ]
              ).map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? '7 दिसंबर 2026 को पोर्टल सूची में 1,813 संस्थान दर्ज हैं। [Source 6] डिप्लोमा, स्नातक, स्नातकोत्तर, इंटीग्रेटेड UG/PG, PhD और पोस्ट-डॉक्टरल शोध पाठ्यक्रम शामिल हैं। [Source 2] [Source 4]'
                    : 'As of 7 December 2026, 1,813 institutions across India are listed on the GSCC portal. [Source 6] Diploma, Undergraduate, Postgraduate, Integrated UG/PG, Research Scholar and Post-Doctoral programmes are eligible. [Source 2] [Source 4]'
                }
              />
            </p>

            {/* 15. Missing-college procedure */}
            <div
              id="missing-college"
              className="scroll-mt-20 p-5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-2"
            >
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {isHi
                  ? 'यदि आपका कॉलेज सूची में न हो तो क्या करें'
                  : 'What to do if the college is missing from the list'}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                <RichInline
                  text={
                    isHi
                      ? "यदि आपका संस्थान उपरोक्त पात्रता (जैसे NAAC 'A'+, NIRF रैंक या केंद्रीय विश्वविद्यालय) पूरी करता है पर पोर्टल की सूची में नहीं है, तो उसका नवीनतम मान्यता या रैंकिंग प्रमाण पत्र highereducationjharkhand@gmail.com पर भेजें और nepdhte.jharkhand@gmail.com को CC में रखें। [Source 6] ईमेल का विषय Inclusion of University / College under the Guruji Student Credit Card Scheme लिखें। [Source 6]"
                      : "If your university or college satisfies the official accreditation or ranking criteria above but does not appear on the portal's Institution List, send an email with its latest Accreditation Certificate or Ranking Proof to highereducationjharkhand@gmail.com with a copy (CC) to nepdhte.jharkhand@gmail.com, using the exact subject line: Inclusion of University / College under the Guruji Student Credit Card Scheme. [Source 6]"
                  }
                />
              </p>
            </div>
          </section>

          {/* 16. Required Documents Checklist */}
          <section
            id="documents"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="h-5 w-5 text-amber-600 shrink-0" />
                <span>{isHi ? 'आवश्यक दस्तावेज़' : 'Documents required'}</span>
              </h2>
              <button
                type="button"
                onClick={() => setSlipModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition-all hover:shadow cursor-pointer"
                title={isHi ? 'दस्तावेज़ चेकलिस्ट प्रिंट या PDF के रूप में डाउनलोड करें' : 'Print or download document checklist slip'}
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{isHi ? 'प्रिंट / डाउनलोड स्लिप' : 'Print / Download Slip'}</span>
              </button>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
              <RichInline
                text={
                  isHi
                    ? 'ऑनलाइन फॉर्म भरने से पहले ये दस्तावेज़ और जानकारियाँ तैयार रखें। [Source 2] [Source 4]'
                    : 'Before filling the online form at gscc.jharkhand.gov.in, keep these mandatory documents and details ready. [Source 2] [Source 4]'
                }
              />
            </p>
            <ul className="space-y-2.5">
              {docItems.map((doc, idx) => {
                const checked = !!checkedDocs[idx];
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleDoc(idx)}
                      aria-pressed={checked}
                      className="w-full text-left flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 hover:bg-slate-100/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      {checked ? (
                        <CheckSquare className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm sm:text-base leading-relaxed ${
                          checked ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <strong className={checked ? 'font-semibold' : 'font-bold text-slate-900 dark:text-white'}>
                          {doc.lead}
                        </strong>{' '}
                        <RichInline text={doc.body} />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* 17. How to apply online (6-step stepper) */}
          <section
            id="how-to-apply"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'ऑनलाइन आवेदन की प्रक्रिया' : 'How to apply online'}
            </h2>
            <ol className="relative border-l-2 border-amber-300 dark:border-amber-800 ml-3 space-y-5">
              {applySteps.map((step, idx) => (
                <li key={idx} className="pl-6 relative">
                  <span className="absolute -left-3.5 top-0 flex items-center justify-center h-6 w-6 rounded-full bg-amber-600 text-white text-xs font-bold">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="font-bold text-slate-900 dark:text-white">{step.head}</strong>{' '}
                    <RichInline text={step.body} />
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* 18. What happens after submission (5-stage timeline) */}
          <section
            id="after-submission"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'आवेदन जमा करने के बाद क्या होता है' : 'What happens after submission'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'आधिकारिक दस्तावेज़ों में स्वीकृति के लिए कोई तय दिन या समय-सीमा नहीं दी गई है। [Source 2] प्रक्रिया पाँच चरणों में आगे बढ़ती है।'
                    : 'The portal tracks five official stages in sequence. No guaranteed approval time or processing timeline is fixed in official documents. [Source 2]'
                }
              />
            </p>
            <ol className="space-y-3">
              {isHi
                ? STAGES_HI.map((stage, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                      <span className="h-6 w-6 rounded-full bg-slate-800 dark:bg-slate-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>
                        <RichInline text={stage} />
                      </span>
                    </li>
                  ))
                : STAGES_EN.map((stage, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
                      <span className="h-6 w-6 rounded-full bg-slate-800 dark:bg-slate-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>
                        <strong className="font-bold text-slate-900 dark:text-white">{stage.lead}</strong>{' '}
                        <RichInline text={stage.body} />
                      </span>
                    </li>
                  ))}
            </ol>
          </section>

          {/* 19. Application status */}
          <section
            id="status-check"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'आवेदन की स्थिति कैसे जाँचें' : 'How to check application status'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'gscc.jharkhand.gov.in के Track Application Status पृष्ठ पर जाएं और आवेदन रेफरेंस नंबर, पंजीकृत मोबाइल नंबर या ईमेल ID दर्ज करें। [Source 6] ईमेल पर आए 6-अंकीय OTP और कैप्चा से सत्यापन करने पर चार चरण (Submitted, Bank scrutiny, TPA, Disbursement) में आपकी फाइल की स्थिति दिख जाती है। [Source 6]'
                    : 'Visit the Track Application Status page on gscc.jharkhand.gov.in and enter your application reference number, registered mobile number or registered email ID. [Source 6] Verify using the 6-digit OTP sent to your registered email ID and captcha to see which of the four tracked stages (Submitted, Bank scrutiny, TPA or Disbursement) your file is currently at. [Source 6]'
                }
              />
            </p>
            <div>
              <a
                href="https://gscc.jharkhand.gov.in/Home/TrackStatus"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <span>{isHi ? 'स्टेटस ट्रैक पृष्ठ खोलें' : 'Open Track Application Status Page'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </section>

          {/* 20. Bank delay/refusal help */}
          <section
            id="bank-delay"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi
                ? 'बैंक द्वारा देरी या इनकार करने पर क्या करें'
                : 'What to do if the bank delays or refuses the file'}
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 list-disc pl-5 leading-relaxed">
              {(isHi
                ? [
                    'पोर्टल के Contact Us पृष्ठ पर दिए गए अपने बैंक के District Nodal Officer से संपर्क करें। समाधान न हो तो Regional या State Nodal Officer से बात करें। [Source 6]',
                    'छात्र लॉगिन में जाकर Grievance विकल्प से शिकायत दर्ज करें ताकि मामला बैंक शाखा से स्टेट नोडल अधिकारी और फिर विभाग तक ट्रैक हो सके। [Source 6]',
                    'कार्यदिवसों में सुबह 10 से शाम 6 बजे (सरकारी अवकाश छोड़कर) टोल-फ्री नंबर 1800-569-3311 पर कॉल करें, या nepdhte.jharkhand@gmail.com पर ईमेल करें, या लिखें: गुरुजी स्टूडेंट क्रेडिट कार्ड सेल, उच्च एवं तकनीकी शिक्षा विभाग, तृतीय तल, योजना भवन, नेपाल हाउस, डोरंडा, राँची – 834002। [Source 6]',
                  ]
                : [
                    "Contact the District Nodal Officer of your selected bank first. If unresolved, escalate to the bank's Regional or State Nodal Officer listed on the Contact Us page of gscc.jharkhand.gov.in. [Source 6]",
                    'Log in to the GSCC student portal and raise a tracked grievance ticket under the Grievance Redressal section so the portal routes it sequentially: Bank Branch Loan Processor → Bank State Nodal Officer → DHTE. [Source 6]',
                    'Call the toll-free helpline 1800-569-3311 (working days, 10:00 AM to 6:00 PM except government holidays) or write to the Guruji Student Credit Card Cell, Department of Higher and Technical Education, 3rd Floor, Yojana Bhawan, Nepal House, Doranda, Ranchi – 834002, or email nepdhte.jharkhand@gmail.com. [Source 6]',
                  ]
              ).map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
          </section>

          {/* 21. Safety warning */}
          <section
            id="caution"
            className="scroll-mt-20 bg-rose-50/70 dark:bg-rose-950/30 p-6 sm:p-8 rounded-2xl border border-rose-200 dark:border-rose-800/70 space-y-3"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-rose-950 dark:text-rose-200 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>{isHi ? 'एक ज़रूरी सावधानी' : 'A word of caution'}</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'पोर्टल पर आवेदन की प्रक्रिया पूरी तरह ऑनलाइन है और आधिकारिक FAQ के अनुसार लोन से पहले कोई प्रोसेसिंग शुल्क या समय-पूर्व भुगतान पर कोई जुर्माना नहीं है। [Source 4] जल्दी लोन पास कराने का झांसा देने वाले किसी भी बिचौलिये, एजेंट या अनधिकृत वेबसाइट को पैसे न दें। केवल gscc.jharkhand.gov.in पर प्रकाशित आधिकारिक संपर्कों और अपनी सूचीबद्ध बैंक शाखा पर भरोसा करें।'
                    : "Application and registration on gscc.jharkhand.gov.in are completely online. Official FAQs state there is zero loan processing fee before sanction and no prepayment penalty. [Source 4] Do not pay any middleman, cyber-cafe agent or unofficial portal promising faster bank sanction or guaranteed loan approval. Only trust the official contacts published on gscc.jharkhand.gov.in and your empanelled bank's branch staff. [Source 4]"
                }
              />
            </p>
          </section>

          {/* Jharkhand schemes summary link above FAQ */}
          <section className="bg-emerald-50/70 dark:bg-emerald-950/30 p-5 sm:p-6 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                {isHi ? 'झारखंड राज्य योजनाएँ' : 'Jharkhand State Schemes'}
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                {isHi
                  ? 'झारखंड की सभी मुख्य कल्याणकारी योजनाएँ एक ही पेज पर देखें'
                  : 'See all main Government of Jharkhand schemes on one page'}
              </p>
            </div>
            <Link
              href={
                isHi
                  ? '/hi/articles/jharkhand-government-schemes-list-pdf-download'
                  : '/articles/jharkhand-government-schemes-list-pdf-download'
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-colors shrink-0"
            >
              <span>{isHi ? 'झारखंड योजना सूची देखें' : 'View Jharkhand Schemes List'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>

          {/* 22. FAQs (all answers stay in DOM for SSR/crawlers) */}
          <section
            id="faq"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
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
                      <RichInline text={faq.a} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 23. Official sources */}
          <section
            id="sources"
            className="scroll-mt-20 bg-slate-100/70 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs sm:text-sm space-y-2.5"
          >
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {isHi ? 'आधिकारिक स्रोत' : 'Official Sources'}
            </h2>
            <ul className="space-y-2 text-slate-700 dark:text-slate-300 list-disc pl-5">
              {sources.map((src, idx) => (
                <li key={idx}>
                  <span>{src.label} </span>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-amber-700 dark:text-amber-400 hover:underline inline-flex items-center gap-1 break-all"
                  >
                    <span>{src.url}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* 24. Community callout & Related schemes */}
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

        {/* Clean Document Checklist Slip when browser Print (Ctrl+P / window.print) is invoked on this page */}
        <div className="hidden print:block bg-white text-slate-900 p-6 max-w-3xl mx-auto">
          <div className="flex items-start justify-between border-b-2 border-slate-900 pb-3 mb-4">
            <div>
              <div className="text-xl font-black text-slate-900">JanLabh (janlabh.in)</div>
              <div className="text-xs text-slate-600">{lastCheckedLine}</div>
            </div>
            <div className="text-right text-xs text-slate-700">
              <div className="font-bold">Official portal: gscc.jharkhand.gov.in</div>
              <div>Toll-free: 1800-569-3311</div>
            </div>
          </div>
          <h2 className="text-lg font-extrabold text-slate-900 mb-1">
            {isHi ? scheme.title_hi : scheme.title_en}
          </h2>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-3">
            {isHi ? 'आवश्यक दस्तावेज़ चेकलिस्ट' : 'Required Documents Checklist'}
          </p>
          <ul className="space-y-2 border-t border-b border-slate-300 py-3">
            {docItems.map((doc, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs leading-snug">
                <span className="inline-block w-3.5 h-3.5 border border-slate-900 rounded-[2px] mt-0.5 shrink-0" />
                <span>
                  <strong>{doc.lead}</strong> {doc.body}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-[10px] text-slate-600 text-center mt-3">{nonGovFooter}</p>
        </div>
      </main>

      <div className="print:hidden">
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
      </div>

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
        cleanPrepMode
        forceEmptyPrintBoxes
        lastCheckedLabel={lastCheckedLine}
        nonGovFooterText={nonGovFooter}
      />
    </div>
  );
}
