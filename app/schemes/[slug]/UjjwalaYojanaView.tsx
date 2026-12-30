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

interface UjjwalaYojanaViewProps {
  scheme: Scheme;
  initialLang?: Language;
}

const OFFICIAL_DOMAINS = [
  'pmuy.gov.in',
  'mopng.gov.in',
  'pib.gov.in',
  'sansad.in',
  'iocl.com',
  'ppac.gov.in',
  'hindustanpetroleum.com',
  'ebharatgas.com',
];

/**
 * Every inline [Source N] tag resolves to a named, clickable official homepage.
 */
const SOURCE_LINKS: Record<string, { name: string; url: string; title: string }> = {
  '1': {
    name: 'PMUY portal',
    url: 'https://pmuy.gov.in/',
    title: 'Pradhan Mantri Ujjwala Yojana portal — benefits, eligibility, documents (Ministry of Petroleum and Natural Gas)',
  },
  '2': {
    name: 'PMUY FAQ',
    url: 'https://pmuy.gov.in/faq.html',
    title: 'PMUY Frequently Asked Questions — Ministry of Petroleum and Natural Gas',
  },
  '3': {
    name: 'PIB · 7 Jun 2026',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2269944',
    title: 'PIB, 7 June 2026 — ₹300 a cylinder on the first four refills each year',
  },
  '4': {
    name: 'Lok Sabha · USQ 3151',
    url: 'https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU3151_0ZImcK.pdf',
    title: 'Lok Sabha Unstarred Question No. 3151, answered 6 August 2026 — four-refill cap',
  },
  '5': {
    name: 'PIB · 8 Aug 2025',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2154117',
    title: 'PIB, 8 August 2025 — Cabinet approval, ₹300 for up to nine refills in FY 2025-26',
  },
  '6': {
    name: 'PIB · 7 Mar 2024',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2012354',
    title: 'PIB, 7 March 2024 — subsidy history from May 2022 and October 2023',
  },
  '7': {
    name: 'IOCL charter',
    url: 'https://iocl.com/download/CitizenCharterofLPG21092026.pdf',
    title: 'Citizen Charter for LPG — Indian Oil Corporation Limited, 21 September 2026',
  },
  '8': {
    name: 'PPAC report',
    url: 'https://ppac.gov.in/download.php?file=rep_studies/1794560760_LPG_Profile_Report_H1_FY_2026-27_Web_Version.pdf',
    title: 'LPG Profile Report — Petroleum Planning and Analysis Cell, 13 November 2026',
  },
};

/** Direct document links for the sources block, in the same order as the lists below. */
const SOURCE_DOCS = [
  'https://pmuy.gov.in/',
  'https://pmuy.gov.in/faq.html',
  'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2269944',
  'https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU3151_0ZImcK.pdf',
  'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2154117',
  'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2012354',
  'https://iocl.com/download/CitizenCharterofLPG21092026.pdf',
  'https://ppac.gov.in/download.php?file=rep_studies/1794560760_LPG_Profile_Report_H1_FY_2026-27_Web_Version.pdf',
];

/**
 * Renders prose with muted square-bracket source tags and clickable official homepages.
 */
function RichInline({ text }: { text: string }) {
  const pattern = new RegExp(`(\\[[^\\]]+\\]|${OFFICIAL_DOMAINS.map((d) => d.replace(/\./g, '\\.')).join('|')})`, 'g');
  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith('[') && part.endsWith(']')) {
          const tag = part.match(/^\[Source (\d)\]$/);
          const source = tag ? SOURCE_LINKS[tag[1]] : undefined;
          if (tag && source) {
            return (
              <a
                key={idx}
                href={'#source-' + tag[1]}
                title={source.title}
                aria-label={'Source ' + tag[1] + ': ' + source.title}
                className="text-[0.7rem] align-baseline font-normal whitespace-nowrap text-slate-500 dark:text-slate-400 underline underline-offset-2 decoration-dotted hover:text-slate-700 dark:hover:text-slate-200"
              >
                {part}
              </a>
            );
          }
          return (
            <span key={idx} className="text-xs text-slate-500 dark:text-slate-400 font-normal">
              {part}
            </span>
          );
        }
        if (OFFICIAL_DOMAINS.includes(part)) {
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

const KEY_FACTS_EN = [
  ['You pay for the connection', '₹0'],
  ['First filled cylinder', 'Free'],
  ['Stove', 'Free, two-burner'],
  ['Subsidy on the first 4 refills', '₹300 each'],
  ['Refills that get the ₹300 subsidy', 'First 4 in a year'],
  ['Most you can receive in a year', '₹1,200'],
  ['Who can apply', 'Adult woman, 18+, no LPG connection in the household'],
];

const KEY_FACTS_HI = [
  ['कनेक्शन के लिए आपको देना है', '₹0'],
  ['पहला भरा सिलेंडर', 'मुफ्त'],
  ['चूल्हा', 'मुफ्त, दो-बर्नर'],
  ['4 रिफिल पर कुल सब्सिडी', '₹300 प्रति रिफिल'],
  ['जिन रिफिल पर ₹300 सब्सिडी मिलती है', 'साल की पहली 4'],
  ['साल में ज़्यादा से ज़्यादा', '₹1,200'],
  ['कौन आवेदन कर सकता है', '18+ की वयस्क महिला, घर में कोई LPG कनेक्शन न हो'],
];

const CONNECTION_ROWS_EN = [
  ['Security deposit of the cylinder', '₹1,700 (14.2 kg) / ₹950 (5 kg)'],
  ['Pressure regulator', '₹150'],
  ['Suraksha hose', '₹100'],
  ['Domestic Gas Consumer Card booklet', '₹25'],
  ['Inspection, installation and demonstration', '₹75'],
  ['Total government support, 14.2 kg connection', '₹2,050'],
  ['Total government support, 5 kg connection', '₹1,300'],
];

const CONNECTION_ROWS_HI = [
  ['सिलेंडर का सिक्योरिटी डिपॉजिट', '₹1,700 (14.2 किग्रा) / ₹950 (5 किग्रा)'],
  ['प्रेशर रेगुलेटर', '₹150'],
  ['सुरक्षा होज़', '₹100'],
  ['डोमेस्टिक गैस कंज्यूमर कार्ड (DGCC) बुकलेट', '₹25'],
  ['इंस्पेक्शन, इंस्टॉलेशन और डेमोंस्ट्रेशन', '₹75'],
  ['14.2 किग्रा कनेक्शन पर कुल सरकारी सहायता', '₹2,050'],
  ['5 किग्रा कनेक्शन पर कुल सरकारी सहायता', '₹1,300'],
];

const SUBSIDY_HISTORY_EN = [
  ['May 2022', '₹200 per cylinder'],
  ['October 2023', '₹300 per cylinder'],
  ['FY 2025-26', '₹300 per cylinder, up to 9 refills'],
  ['Since 2026', '₹300 per cylinder, up to 4 refills'],
];

const SUBSIDY_HISTORY_HI = [
  ['मई 2022', '₹200 प्रति सिलेंडर'],
  ['अक्टूबर 2023', '₹300 प्रति सिलेंडर'],
  ['वित्त वर्ष 2025-26', '₹300 प्रति सिलेंडर, 9 रिफिल तक'],
  ['2026 से', '₹300 प्रति सिलेंडर, 4 रिफिल तक'],
];

const DOCS_EN = [
  'KYC application form, with your photograph and signature. [Source 2]',
  'A copy of your Aadhaar card, as proof of identity. [Source 2]',
  'Aadhaar copies of every adult family member named in the family composition document. [Source 2]',
  'Proof of address. If the address on your Aadhaar is where you want the connection, the Aadhaar is enough. [Source 2]',
  'Bank account details with a passbook copy or cancelled cheque, for the subsidy transfer. [Source 2]',
  'Latest ration card for family composition. [Source 2]',
  'If the ration card does not show family composition, a family composition document from a Central or State Government office. [Source 2]',
  'Deprivation declaration, signed by you, in the prescribed format. [Source 2]',
  'Self-declaration in Annexure I, only if you are a migrant applicant. [Source 1]',
];

const DOCS_HI = [
  'KYC आवेदन फॉर्म, जिस पर आपकी फोटो और हस्ताक्षर हों। [Source 2]',
  'पहचान के लिए आपके आधार कार्ड की कॉपी। [Source 2]',
  'परिवार के जिन वयस्क सदस्यों के नाम परिवार दस्तावेज़ में हैं, उन सबके आधार की कॉपी। [Source 2]',
  'पते का प्रमाण। अगर आधार पर लिखा पता वही है जहाँ कनेक्शन चाहिए, तो आधार ही काफी है। [Source 2]',
  'सब्सिडी के लिए बैंक खाते का विवरण, पासबुक कॉपी या कैंसिल चेक के साथ। [Source 2]',
  'परिवार की जानकारी के लिए नया राशन कार्ड। [Source 2]',
  'अगर राशन कार्ड में परिवार के सदस्य नहीं लिखे हैं, तो केंद्र या राज्य सरकार के दफ्तर से परिवार संरचना का दस्तावेज़। [Source 2]',
  'गरीब परिवार की घोषणा (Deprivation Declaration), तय फॉर्मैट में आपके हस्ताक्षर के साथ। [Source 2]',
  'सिर्फ प्रवासी आवेदकों के लिए, Annexure I की स्व-घोषणा। [Source 1]',
];

const STEPS_EN = [
  {
    head: 'Step 1. Pick how you will apply.',
    body: 'Apply through the oil company portal or app, at a Common Service Centre, or at an LPG distributor. Applying yourself is free; a CSC centre charges ₹20. [Source 2]',
  },
  {
    head: 'Step 2. Fill the KYC form and the deprivation declaration.',
    body: 'Both forms are on the PMUY portal and with the distributor. The deprivation declaration is what establishes that yours is a poor household, so sign it yourself and fill it truthfully. [Source 1]',
  },
  {
    head: 'Step 3. Attach the documents.',
    body: 'Carry the Aadhaar of every adult member in the family document, the family proof and your bank details. If your Aadhaar address is old, carry a separate address proof. [Source 2]',
  },
  {
    head: 'Step 4. The distributor checks for an existing connection.',
    body: 'Oil companies run a de-duplication check across their databases. If anyone in your household already holds a connection, the application will not go through. [Source 1]',
  },
  {
    head: 'Step 5. Complete biometric Aadhaar authentication and the home inspection.',
    body: 'Biometric authentication is done by the distributor and is mandatory. A pre-installation inspection also happens at your home. [Source 2]',
  },
  {
    head: 'Step 6. Take delivery of the connection, first refill and stove.',
    body: 'You should not pay for the cylinder, regulator, hose, card, installation, first refill or stove. Ask for the subscription voucher and keep it. [Source 1]',
  },
];

const STEPS_HI = [
  {
    head: 'चरण 1. तय करें कि आवेदन कैसे करेंगे।',
    body: 'आप ऑयल कंपनी के पोर्टल या ऐप से, CSC केंद्र पर, या LPG वितरक के पास जाकर आवेदन कर सकते हैं। खुद आवेदन करने पर कोई शुल्क नहीं है; CSC केंद्र ₹20 लेता है। [Source 2]',
  },
  {
    head: 'चरण 2. KYC फॉर्म और गरीबी की घोषणा भरें।',
    body: 'दोनों फॉर्म PMUY पोर्टल पर और वितरक के पास मिलते हैं। गरीब परिवार होने का आधार यही घोषणा है, इसलिए इसे खुद भरें और सही जानकारी दें। [Source 1]',
  },
  {
    head: 'चरण 3. कागज़ साथ लगाएँ।',
    body: 'परिवार दस्तावेज़ में दर्ज हर वयस्क सदस्य का आधार, परिवार का प्रमाण और बैंक विवरण ले जाएँ। अगर आधार पर पुराना पता है, तो अलग पता प्रमाण भी ले जाएँ। [Source 2]',
  },
  {
    head: 'चरण 4. वितरक पहले से कनेक्शन की जाँच करता है।',
    body: 'ऑयल कंपनियाँ अपने डेटाबेस में डुप्लीकेट जाँच करती हैं। अगर घर में किसी के नाम पहले से LPG कनेक्शन है, तो आवेदन आगे नहीं बढ़ेगा। [Source 1]',
  },
  {
    head: 'चरण 5. बायोमेट्रिक आधार प्रमाणीकरण और घर का निरीक्षण।',
    body: 'बायोमेट्रिक प्रमाणीकरण वितरक करता है और यह अनिवार्य है। घर पर इंस्पेक्शन भी होता है। [Source 2]',
  },
  {
    head: 'चरण 6. कनेक्शन, पहली रिफिल और चूल्हा लें।',
    body: 'सिलेंडर, रेगुलेटर, होज़, कार्ड, इंस्टॉलेशन, पहली रिफिल या चूल्हे के पैसे आपसे नहीं लिए जाने चाहिए। सब्सक्रिप्शन वाउचर ज़रूर माँगें और संभालकर रखें। [Source 1]',
  },
];

const REJECTIONS_EN = [
  'Someone in the household already has an LPG connection, from any oil company. [Source 1]',
  'The Aadhaar of an adult family member is missing, or a name or age does not match the family document. [Source 2]',
  'The ration card does not establish family composition and no government family document was given. [Source 2]',
  'The deprivation declaration is unsigned or incomplete. [Source 1]',
  'Biometric Aadhaar authentication was not completed. [Source 2]',
  'Information given in the application is found to be incorrect, in which case the connection can be cancelled. [Source 7]',
];

const REJECTIONS_HI = [
  'घर में किसी के नाम पहले से किसी भी कंपनी का LPG कनेक्शन है। [Source 1]',
  'परिवार के किसी वयस्क सदस्य का आधार नहीं है, या नाम या उम्र परिवार दस्तावेज़ से नहीं मिलती। [Source 2]',
  'राशन कार्ड से परिवार के सदस्य साफ नहीं होते और सरकारी परिवार दस्तावेज़ नहीं दिया गया। [Source 2]',
  'गरीबी की घोषणा पर हस्ताक्षर नहीं हैं या वह अधूरी है। [Source 1]',
  'बायोमेट्रिक आधार प्रमाणीकरण पूरा नहीं हुआ। [Source 2]',
  'आवेदन में दी जानकारी गलत पाई जाए, तो कनेक्शन रद्द भी हो सकता है। [Source 7]',
];

const SOURCES_LIST_EN = [
  'PMUY portal — Ministry of Petroleum and Natural Gas, pmuy.gov.in (benefits, eligibility, documents, helplines; figures as on 23 September 2026)',
  'PMUY Frequently Asked Questions — Ministry of Petroleum and Natural Gas, pmuy.gov.in',
  'Press Information Bureau — Ministry of Petroleum and Natural Gas, 7 June 2026 (₹300 on the first four refills each year)',
  'Lok Sabha Unstarred Question No. 3151 — Ministry of Petroleum and Natural Gas, answered 6 August 2026 (four-refill cap)',
  'Press Information Bureau — Cabinet decision of 8 August 2025 (₹300 for up to nine refills in FY 2025-26; free first refill and stove)',
  'Press Information Bureau — Cabinet decision of 7 March 2024 (subsidy history from May 2022 and October 2023)',
  'Citizen Charter for LPG — Indian Oil Corporation Limited, 21 September 2026 (service standards, e-KYC, cancellation)',
  'LPG Profile Report — Petroleum Planning and Analysis Cell, 13 November 2026 (25 lakh extension)',
];

const SOURCES_LIST_HI = [
  'PMUY पोर्टल — पेट्रोलियम एवं प्राकृतिक गैस मंत्रालय, pmuy.gov.in (लाभ, पात्रता, दस्तावेज़, हेल्पलाइन; आँकड़े 23 सितंबर 2026 के)',
  'PMUY अक्सर पूछे जाने वाले सवाल — पेट्रोलियम एवं प्राकृतिक गैस मंत्रालय, pmuy.gov.in',
  'पत्र सूचना कार्यालय — पेट्रोलियम एवं प्राकृतिक गैस मंत्रालय, 7 जून 2026 (हर साल पहली चार रिफिल पर ₹300)',
  'लोकसभा अतारांकित प्रश्न संख्या 3151 — पेट्रोलियम एवं प्राकृतिक गैस मंत्रालय, 6 अगस्त 2026 का उत्तर (चार रिफिल की सीमा)',
  'पत्र सूचना कार्यालय — 8 अगस्त 2025 का कैबिनेट फैसला (वित्त वर्ष 2025-26 में नौ रिफिल तक ₹300; मुफ्त पहली रिफिल व चूल्हा)',
  'पत्र सूचना कार्यालय — 7 मार्च 2024 का कैबिनेट फैसला (मई 2022 और अक्टूबर 2023 का सब्सिडी इतिहास)',
  'LPG के लिए नागरिक चार्टर — इंडियन ऑयल कॉर्पोरेशन लिमिटेड, 21 सितंबर 2026 (सेवा समय, e-KYC, रद्द होना)',
  'LPG प्रोफाइल रिपोर्ट — पेट्रोलियम योजना एवं विश्लेषण प्रकोष्ठ, 13 नवंबर 2026 (25 लाख का विस्तार)',
];

export default function UjjwalaYojanaView({ scheme, initialLang }: UjjwalaYojanaViewProps) {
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
    (s) => s.id !== scheme.id && (s.category === 'women' || s.state === 'all-india')
  ).slice(0, 3);

  const faqs = isHi ? scheme.faqs_hi : scheme.faqs_en;
  const keyFacts = isHi ? KEY_FACTS_HI : KEY_FACTS_EN;
  const connectionRows = isHi ? CONNECTION_ROWS_HI : CONNECTION_ROWS_EN;
  const subsidyHistory = isHi ? SUBSIDY_HISTORY_HI : SUBSIDY_HISTORY_EN;
  const docsList = isHi ? DOCS_HI : DOCS_EN;
  const stepsList = isHi ? STEPS_HI : STEPS_EN;
  const rejections = isHi ? REJECTIONS_HI : REJECTIONS_EN;
  const sources = isHi ? SOURCES_LIST_HI : SOURCES_LIST_EN;

  const tocItems = isHi
    ? [
        { id: 'free-and-paid', label: 'क्या मुफ्त है, क्या नहीं' },
        { id: 'what-you-get', label: 'योजना में क्या मिलता है' },
        { id: 'eligibility', label: 'कौन आवेदन कर सकता है' },
        { id: 'not-eligible', label: 'कौन आवेदन नहीं कर सकता' },
        { id: 'documents', label: 'कौन से कागज़ चाहिए' },
        { id: 'how-to-apply', label: 'आवेदन कैसे करें' },
        { id: 'status', label: 'आवेदन की स्थिति' },
        { id: 'refills', label: 'पहली रिफिल, चूल्हा और बाद की रिफिल' },
        { id: 'subsidy', label: 'सब्सिडी के नियम' },
        { id: 'subsidy-missing', label: 'सब्सिडी न आए तो' },
        { id: 'migrant', label: 'प्रवासी आवेदक' },
        { id: 'ekyc', label: 'e-KYC' },
        { id: 'rejections', label: 'आवेदन रुकने की वजह' },
        { id: 'safety', label: 'सावधानी' },
        { id: 'faq', label: 'अक्सर पूछे जाने वाले सवाल' },
        { id: 'sources', label: 'स्रोत' },
      ]
    : [
        { id: 'free-and-paid', label: 'What is free and what is not' },
        { id: 'what-you-get', label: 'What the scheme provides' },
        { id: 'eligibility', label: 'Who can apply' },
        { id: 'not-eligible', label: 'Who cannot apply' },
        { id: 'documents', label: 'Documents you need' },
        { id: 'how-to-apply', label: 'How to apply' },
        { id: 'status', label: 'Checking your application' },
        { id: 'refills', label: 'First refill, stove and later refills' },
        { id: 'subsidy', label: 'LPG subsidy rules' },
        { id: 'subsidy-missing', label: 'If the subsidy does not arrive' },
        { id: 'migrant', label: 'Migrant applicants' },
        { id: 'ekyc', label: 'e-KYC' },
        { id: 'rejections', label: 'Why applications get held up' },
        { id: 'safety', label: 'A word of caution' },
        { id: 'faq', label: 'Frequently asked questions' },
        { id: 'sources', label: 'Sources' },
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

          {/* H1, last checked, opening paragraphs, key facts */}
          <section id="free-and-paid" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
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
                ? 'पीएम उज्ज्वला योजना: मुफ्त कनेक्शन, पहली रिफिल और ₹300 सब्सिडी'
                : 'PM Ujjwala Yojana: Deposit-Free Connection, First Refill and the ₹300 Subsidy'}
            </h1>

            <AuthorByline lang={isHi ? 'hi' : 'en'} />

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="उज्ज्वला का कनेक्शन लेते समय आपको कुछ नहीं देना पड़ता। सिलेंडर, प्रेशर रेगुलेटर, सुरक्षा होज़, उपभोक्ता कार्ड और दो-बर्नर चूल्हा कंपनी देती है, और पहला भरा सिलेंडर भी मुफ्त मिलता है। इसका पैसा सरकार देती है, आप नहीं। [Source 1]" />
                  </p>
                  <p>
                    <RichInline text="पहले भरे हुए सिलेंडर के बाद हर रिफिल का पैसा देना होता है। उज्ज्वला उपभोक्ता को साल की पहली चार 14.2 किलो रिफिल पर हर रिफिल के ₹300 सीधे बैंक खाते में मिलते हैं, यानी साल में ज़्यादा से ज़्यादा ₹1,200। पाँचवीं रिफिल से पूरा बाज़ार भाव देना होता है, जो हर शहर में अलग होता है। [Source 3] [Source 4]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="A Ujjwala connection costs you nothing at the counter. The oil company gives you the cylinder, the pressure regulator, a Suraksha hose, a consumer card and a two-burner stove, installs them, and hands over the first filled cylinder free. The Government pays for this, not you. [Source 1]" />
                  </p>
                  <p>
                    <RichInline text="Every refill after that first cylinder is paid. For a Ujjwala consumer, the Government transfers ₹300 into the bank account on each of the first four 14.2 kg refills in a year, up to ₹1,200 a year. From the fifth refill onward, you pay the full market price, which is different in each city. [Source 3] [Source 4]" />
                  </p>
                </>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {isHi ? 'मुख्य तथ्य' : 'Key facts'}
              </div>
              <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                {keyFacts.map(([label, value], idx) => (
                  <li key={idx} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-2.5 text-sm">
                    <span className="text-slate-600 dark:text-slate-400">{label}</span>
                    <span className="font-semibold text-slate-900 dark:text-white text-right">{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800/70">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
                {isHi
                  ? 'बिना डिपॉजिट कनेक्शन का मतलब यह नहीं है कि रिफिल मुफ्त हैं। सिर्फ पहला सिलेंडर मुफ्त है। इसके बाद हर सिलेंडर का पैसा लगता है, सब्सिडी उसमें से कुछ हिस्सा वापस दिलाती है।'
                  : 'A deposit-free connection does not mean free refills. Only the first cylinder is free. Every cylinder after that is paid for, and the subsidy returns part of that cost.'}
              </p>
            </div>
          </section>

          <nav aria-label={isHi ? 'विषय सूची' : 'Table of contents'} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400 hover:underline font-medium">
                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* What the scheme provides */}
          <section id="what-you-get" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'योजना में क्या मिलता है' : 'What the scheme provides'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {<RichInline text={isHi
                ? 'सरकार कंपनी को कनेक्शन का खर्च देती है। यह पैसा आपके हाथ में नहीं आता, यह सीधे ऑयल कंपनी को जाता है। 14.2 किग्रा कनेक्शन पर यह सहायता ₹2,050 है और 5 किग्रा कनेक्शन पर ₹1,300। [Source 1]'
                : 'The Government pays the oil company for the connection hardware. This is not cash in your hand; it goes to the company. For a 14.2 kg connection the support is ₹2,050, and for a 5 kg connection it is ₹1,300. [Source 1]'} />}
            </p>

            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[420px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'मद' : 'Item'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'राशि' : 'Amount'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {connectionRows.map(([item, amount], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{item}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'इसके साथ ही कंपनी पहली रिफिल और दो-बर्नर चूल्हा मुफ्त देती है। उज्ज्वला 2.0 अगस्त 2021 में शुरू हुआ था, और तब से यह दोनों सभी लाभार्थियों को मिलते हैं। [Source 5]'
                    : 'On top of this, the oil company gives the first refill and a two-burner stove free. Ujjwala 2.0 began in August 2021, and since then both have been given to all beneficiaries. [Source 5]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? '₹2,050 रकम 14.2 किग्रा कनेक्शन पर सरकारी सहायता है। पोर्टल के कुछ पेजों पर पुरानी दर अब भी दिखती है। यह पैसा ऑयल कंपनी को जाता है, आवेदक को नहीं। [Source 1] [Source 4]'
                    : 'The ₹2,050 figure is the government support for a 14.2 kg connection. Some pages of the portal still show the older rate. That money goes to the oil company, never to the applicant. [Source 1] [Source 4]'
                }
              />
            </p>
          </section>

          {/* Eligibility */}
          <section id="eligibility" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कौन आवेदन कर सकता है' : 'Who can apply'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
              <RichInline text={isHi ? 'तीन शर्तें पूरी होनी चाहिए। [Source 1]' : 'Three conditions must be met. [Source 1]'} />
            </p>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 list-disc pl-5">
              {(isHi
                ? [
                    'आवेदक महिला हो और उसकी उम्र 18 साल या ज़्यादा हो। [Source 1]',
                    'उसी घर में किसी भी ऑयल कंपनी का LPG कनेक्शन न हो। घर का मतलब परिवार दस्तावेज़ में दर्ज सदस्य हैं, इसलिए किसी भी सदस्य के नाम कनेक्शन नहीं होना चाहिए। [Source 1] [Source 2]',
                    'वह गरीब परिवार से हो, और तय फॉर्मैट में घोषणा (Deprivation Declaration) भरे। [Source 1]',
                  ]
                : [
                    'The applicant must be a woman aged 18 or above. [Source 1]',
                    'There must be no LPG connection from any oil company in the same household, including in the name of any family member listed in the family document. [Source 1] [Source 2]',
                    'She must belong to a poor household, established by a signed deprivation declaration in the prescribed format. [Source 1]',
                  ]
              ).map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
            <div className="p-4 rounded-xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/70">
              <p className="text-xs sm:text-sm text-sky-950 dark:text-sky-200 leading-relaxed">
                <RichInline
                  text={
                    isHi
                      ? 'कई पुराने पेजों पर SC/ST, MBC, चाय बागान, द्वीप और वनवासी जैसी श्रेणियाँ लिखी हैं। PMUY पोर्टल के सवाल-जवाब में साफ लिखा है कि अब ये अलग श्रेणियाँ नहीं हैं। KYC फॉर्म में आप General, SC, ST या अन्य में से एक चुन सकती हैं, और जाति प्रमाण पत्र की ज़रूरत नहीं है। [Source 2]'
                      : 'Many older pages list categories such as SC/ST, MBC, tea garden, island and forest dweller households. The PMUY portal\'s own questions and answers state that these are not separate categories now. The KYC form lets you tick General, SC, ST or other, and no caste certificate is required. [Source 2]'
                  }
                />
              </p>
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

          {/* Not eligible */}
          <section id="not-eligible" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कौन आवेदन नहीं कर सकता' : 'Who cannot apply'}
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 list-disc pl-5">
              {(isHi
                ? [
                    'जिस घर में पहले से किसी भी कंपनी का LPG कनेक्शन है। [Source 1]',
                    'पुरुष आवेदक। कनेक्शन सिर्फ वयस्क महिला के नाम पर मिलता है। [Source 2]',
                    'जिस घर में कोई वयस्क महिला नहीं है, या सिर्फ नाबालिग लड़की है। [Source 2]',
                    'जिस महिला की मृत्यु हो चुकी है, उनका नाम सिर्फ राशन कार्ड में होने से कनेक्शन नहीं मिल सकता। [Source 2]',
                  ]
                : [
                    'A household that already has an LPG connection from any oil company. [Source 1]',
                    'A male applicant. The connection is released only in the name of an adult woman. [Source 2]',
                    'A household with no adult woman, or where the only female member is a minor. [Source 2]',
                    'A woman who has died, even if her name still appears on the ration card. [Source 2]',
                  ]
              ).map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
          </section>

          {/* Documents */}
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
                    ? 'यह सूची PMUY पोर्टल के सवाल-जवाब से है। [Source 2]'
                    : 'This list comes from the PMUY portal\'s own questions and answers. [Source 2]'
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
                          checked ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-200'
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
                    ? 'राशन कार्ड सिर्फ परिवार की जानकारी के लिए चाहिए। अगर वह नहीं है, तो राज्य या केंद्र सरकार का परिवार दस्तावेज़ चलेगा, और राज्य पोर्टल का प्रिंट भी राशन कार्ड की जगह लिया जा सकता है। [Source 2]'
                    : 'A ration card is required only to establish family composition. Without one, a State or Central Government family document is accepted, and a state portal printout can replace the card. [Source 2]'
                }
              />
            </p>
          </section>

          {/* How to apply */}
          <section id="how-to-apply" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'आवेदन कैसे करें' : 'How to apply'}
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
            <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70">
              <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 leading-relaxed">
                <RichInline
                  text={
                    isHi
                      ? 'कनेक्शन में कितना समय लगेगा, इस पर सरकारी सेवा मानक मौजूद है। इंडियन ऑयल का नागरिक चार्टर नया कनेक्शन सात कार्यदिवसों के भीतर देने की कोशिश करता है, बशर्ते KYC जाँच और डुप्लीकेट जाँच पूरी हो जाए। यह लक्ष्य है, वादा नहीं। [Source 7]'
                      : 'There is an official service standard for release of a connection. Indian Oil\'s citizen charter aims to release a new connection within seven working days, subject to KYC verification and the de-duplication check. That is a target, not a promise. [Source 7]'
                  }
                />
              </p>
            </div>
          </section>

          {/* Status */}
          <section id="status" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'आवेदन की स्थिति कैसे जानें' : 'Checking your application'}
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>
                <RichInline
                  text={
                    isHi
                      ? 'PMUY पोर्टल पर आवेदन ट्रैक करने की सुविधा नहीं है। स्थिति अपने LPG वितरक से पूछें, या उज्ज्वला हेल्पलाइन 14438 (1800 266 6696) पर कॉल करें। [Source 2]'
                      : 'The PMUY portal does not have an online application tracker. Ask your LPG distributor, or call the Ujjwala helpline on 14438 (1800 266 6696). [Source 2]'
                  }
                />
              </p>
              <p>
                <RichInline
                  text={
                    isHi
                      ? 'आम LPG शिकायतों के लिए 14428 या 1800 2333 555 है। गैस लीक की इमरजेंसी में 1906 पर कॉल करें, जो चौबीसों घंटे चलता है। [Source 1] [Source 7]'
                      : 'For general LPG complaints, use 14428 or 1800 2333 555. For a gas leak, call 1906, which runs round the clock. [Source 1] [Source 7]'
                  }
                />
              </p>
            </div>
          </section>

          {/* Refills */}
          <section id="refills" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'पहली रिफिल, चूल्हा और बाद की रिफिल' : 'First refill, stove and later refills'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'इन तीनों को अलग-अलग समझना ज़रूरी है, क्योंकि इनके नियम अलग हैं।'
                    : 'These three need to be kept separate, because the rules differ.'
                }
              />
            </p>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70">
                <h3 className="text-sm font-bold text-emerald-950 dark:text-emerald-200">
                  {isHi ? 'कनेक्शन के समय' : 'At the time of the connection'}
                </h3>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <RichInline
                    text={
                      isHi
                        ? 'सिलेंडर, रेगुलेटर, होज़, कार्ड, इंस्टॉलेशन, पहली रिफिल और दो-बर्नर चूल्हा — इन सबका खर्च सरकार और कंपनी उठाते हैं। वितरक को इनमें से किसी के पैसे नहीं देने होते। [Source 1]'
                        : 'Cylinder, regulator, hose, card, installation, the first refill and a two-burner stove are all borne by the Government and the oil company. You do not pay the distributor for any of them. [Source 1]'
                    }
                  />
                </p>
              </div>
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70">
                <h3 className="text-sm font-bold text-amber-950 dark:text-amber-200">
                  {isHi ? 'साल की पहली चार रिफिल' : 'The first four refills in a year'}
                </h3>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <RichInline
                    text={
                      isHi
                        ? 'आप दुकान पर पूरी कीमत देते हैं, और सरकार पहली चार रिफिल पर हर बार ₹300 आपके बैंक खाते में भेजती है, यानी साल में ज़्यादा से ज़्यादा ₹1,200। [Source 3]'
                        : 'You pay the full price at the counter, and the Government sends ₹300 to your bank account for each of the first four refills, up to ₹1,200 a year. [Source 3]'
                    }
                  />
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {isHi ? 'पाँचवीं रिफिल और उसके बाद' : 'The fifth refill onwards'}
                </h3>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <RichInline
                    text={
                      isHi
                        ? 'उज्ज्वला की ₹300 सब्सिडी नहीं मिलती। आप पूरा बाज़ार भाव देते हैं, जो हर शहर में अलग होता है। सिलेंडर तब भी मिलता है, बस उस पर यह सब्सिडी नहीं है। [Source 3] [Source 4]'
                        : 'The ₹300 Ujjwala subsidy does not apply. You pay the full market price, which is different in each city. You can still buy the cylinder; it simply does not carry this subsidy. [Source 3] [Source 4]'
                    }
                  />
                </p>
              </div>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? '5 किग्रा कनेक्शन पर सब्सिडी उसी अनुपात में मिलती है, यानी चार 5 किग्रा रिफिल तक। [Source 4]'
                    : 'On a 5 kg connection, the subsidy is pro-rated, which works out to four 5 kg refills. [Source 4]'
                }
              />
            </p>
          </section>

          {/* Subsidy */}
          <section id="subsidy" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'सब्सिडी के नियम' : 'LPG subsidy rules'}
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 list-disc pl-5">
              {(isHi
                ? [
                    'रकम ₹300 प्रति 14.2 किग्रा सिलेंडर है। यह तय रकम है, कीमत का प्रतिशत नहीं, इसलिए बाजार भाव से नहीं बदलती। [Source 3]',
                    'यह साल की पहली चार रिफिल पर मिलती है, यानी साल में ज़्यादा से ज़्यादा ₹1,200। [Source 3]',
                    'पैसा सीधे बैंक खाते में आता है, इसलिए खाता आधार से जुड़ा होना चाहिए और NPCI मैपिंग सही होनी चाहिए। [Source 1]',
                    'सब्सिडी हर साल नए फैसले से मंजूर होती है: 2025-26 में नौ रिफिल, 2026 में चार। [Source 5] [Source 3]',
                  ]
                : [
                    'The amount is ₹300 per 14.2 kg cylinder. It is fixed, not a percentage of the price, so it does not move with the market. [Source 3]',
                    'It applies to the first four refills in a year, which caps the benefit at ₹1,200 a year. [Source 3]',
                    'The money comes into the bank account, so the account must be Aadhaar-seeded and correctly mapped in the NPCI mapper. [Source 1]',
                    'The subsidy is approved afresh each year: nine refills in FY 2025-26, four in 2026. [Source 5] [Source 3]',
                  ]
              ).map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>

            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[420px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'कब से' : 'Since'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'रकम' : 'Amount'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {subsidyHistory.map(([when, amount], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{when}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/70 space-y-2">
              <p className="text-xs sm:text-sm text-sky-950 dark:text-sky-200 leading-relaxed font-semibold">
                {isHi ? 'राज्य की योजना अलग होती है' : 'State schemes are separate'}
              </p>
              <p className="text-xs sm:text-sm text-sky-950 dark:text-sky-200 leading-relaxed">
                <RichInline
                  text={
                    isHi
                      ? 'कुछ राज्य अपनी तरफ से सिलेंडर पर अलग सहायता देते हैं। वह पैसा राज्य सरकार देती है, उसके नियम अलग हैं, और वह पीएम उज्ज्वला का हिस्सा नहीं है। दोनों को एक में मिलाकर न पढ़ें। अपने राज्य की योजना का नियम अलग से देखें। [Source 3]'
                      : 'Some states add their own support on top of the cylinder price. That money comes from the state government, follows its own rules, and is not part of PM Ujjwala. Do not read the two as one scheme. Check your state scheme separately. [Source 3]'
                  }
                />
              </p>
            </div>
          </section>

          {/* Subsidy missing */}
          <section id="subsidy-missing" className="scroll-mt-20 bg-emerald-50/70 dark:bg-emerald-950/30 p-6 sm:p-8 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'अगर सब्सिडी खाते में न आए' : 'If the subsidy does not arrive'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'ज़्यादातर मामलों में दिक्कत योजना में नहीं, आधार सीडिंग में होती है। सब्सिडी उसी खाते में जाती है जो NPCI ने आपके आधार से जोड़ा है, और वह ज़रूरी नहीं कि वही खाता हो जहाँ आप चाहते हैं। पहले दो चीज़ें देखें: आधार बैंक से जुड़ा है या नहीं, और NPCI मैपर में सही चालू खाता है या नहीं। [Source 2]'
                    : 'In most cases the problem is not the scheme but Aadhaar seeding. The subsidy lands in the account that NPCI has mapped to your Aadhaar, which may not be the account you want. Check two things first: whether your Aadhaar is seeded with the bank, and whether the NPCI mapper holds the correct, active account. [Source 2]'
                }
              />
            </p>
            <p className="text-sm sm:text-base">
              <Link
                href={isHi ? '/hi/articles/aadhaar-bank-seeding-status' : '/articles/aadhaar-bank-seeding-status'}
                className="font-semibold text-emerald-800 dark:text-emerald-300 underline underline-offset-2 hover:text-emerald-900 dark:hover:text-emerald-200"
              >
                {isHi
                  ? 'आधार बैंक सीडिंग की स्थिति जांचें और ज़रूरत हो तो बदलवाएँ।'
                  : 'Check your Aadhaar bank seeding status and change it if needed.'}
              </Link>
            </p>
          </section>

          {/* Migrant */}
          <section id="migrant" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'प्रवासी आवेदक' : 'Migrant applicants'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'जो लोग काम के लिए दूसरे राज्य में रहते हैं, उनके लिए पोर्टल पर अलग व्यवस्था है। वे Annexure I की स्व-घोषणा देकर पते का प्रमाण और परिवार की जानकारी दोनों पूरी कर सकते हैं, स्थानीय राशन कार्ड की ज़रूरत नहीं पड़ती। [Source 1]'
                    : 'People living in another state for work have a separate route on the portal. A self-declaration in Annexure I covers both proof of address and family composition, so a local ration card is not needed. [Source 1]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'यह छूट सिर्फ पते और परिवार के दस्तावेज़ पर है। आधार, बैंक खाता और घर में कनेक्शन न होने की शर्त वैसी ही रहती है। [Source 2]'
                    : 'The relaxation covers only the address and family documents. Aadhaar, bank details and the no-existing-connection condition stay the same. [Source 2]'
                }
              />
            </p>
          </section>

          {/* e-KYC */}
          <section id="ekyc" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'e-KYC कैसे होता है' : 'How e-KYC works'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'कनेक्शन लेते समय बायोमेट्रिक आधार प्रमाणीकरण अनिवार्य है, और यह वितरक करता है। यह ओटीपी वाला काम नहीं है, उँगली या चेहरे से पहचान होती है। [Source 2]'
                    : 'Biometric Aadhaar authentication is mandatory at enrolment, and the distributor performs it. This is not an OTP step; identity is confirmed by fingerprint or face. [Source 2]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'बाद में भी e-KYC करना पड़ सकता है। इसके तीन रास्ते हैं और तीनों मुफ्त हैं: सिलेंडर डिलीवरी के समय डिलीवरी कर्मचारी से, वितरक के शोरूम पर, या कंपनी के ऐप से खुद। खुद करने के लिए कंपनी का ऐप और आधार FaceRD ऐप दोनों चाहिए। [Source 7]'
                    : 'You may be asked to complete e-KYC again later. There are three routes and all are free: at cylinder delivery through the delivery person, at the distributor showroom, or yourself through the oil company app. Doing it yourself needs both the company app and the Aadhaar FaceRD app. [Source 7]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'e-KYC पूरा न करने पर सब्सिडी रुक सकती है, इसलिए वितरक का संदेश आए तो टालें नहीं। [Source 1]'
                    : 'Skipping e-KYC can hold up your subsidy, so do not postpone it when the distributor messages you. [Source 1]'
                }
              />
            </p>
          </section>

          {/* Rejections */}
          <section id="rejections" className="scroll-mt-20 bg-amber-50/60 dark:bg-amber-950/20 p-6 sm:p-8 rounded-2xl border border-amber-200 dark:border-amber-900/50 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-amber-950 dark:text-amber-200 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{isHi ? 'आवेदन रुकने की आम वजह' : 'Why applications get held up'}</span>
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-800 dark:text-slate-200 list-disc pl-5">
              {rejections.map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
          </section>

          {/* Safety */}
          <section id="safety" className="scroll-mt-20 bg-rose-50/70 dark:bg-rose-950/30 p-6 sm:p-8 rounded-2xl border border-rose-200 dark:border-rose-800/70 space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-rose-950 dark:text-rose-200 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>{isHi ? 'एक ज़रूरी सावधानी' : 'A word of caution'}</span>
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              <p>
                <RichInline
                  text={
                    isHi
                      ? 'उज्ज्वला कनेक्शन के लिए किसी एजेंट को पैसे देने की ज़रूरत नहीं है। खुद आवेदन करना मुफ्त है, और अगर आप CSC केंद्र से आवेदन करवाते हैं तो ₹20 का शुल्क बनता है। इसके अलावा कोई फीस नहीं है। [Source 2]'
                      : 'No agent needs to be paid for a Ujjwala connection. Applying yourself is free, and if you use a CSC centre the charge is ₹20. There is no other fee. [Source 2]'
                  }
                />
              </p>
              <p>
                <RichInline
                  text={
                    isHi
                      ? 'e-KYC मुफ्त है। कोई पैसे माँगे तो मना करें। आवेदन सिर्फ pmuy.gov.in, ऑयल कंपनी के पोर्टल या ऐप, CSC केंद्र या वितरक के पास ही होता है। मिलते-जुलते नाम वाली वेबसाइट फीस माँगे या OTP माँगे, तो वह आधिकारिक नहीं है। [Source 7]'
                      : 'e-KYC is free. Refuse anyone who asks for money for it. Applications are made only through pmuy.gov.in, the oil company portal or app, a CSC centre, or the distributor. A lookalike website that asks for a fee or an OTP is not official. [Source 7]'
                  }
                />
              </p>
              <p>
                {isHi
                  ? 'OTP किसी को न बताएँ, और सिलेंडर डिलीवरी का OTP भी डिलीवरी कर्मचारी को सिलेंडर मिलने के बाद ही दें।'
                  : 'Never share an OTP, and give the delivery OTP to the delivery person only after the cylinder is in your hands.'}
              </p>
            </div>
          </section>

          {/* FAQ */}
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
                      <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`mt-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed ${isOpen ? 'block' : 'hidden'}`}>
                      <RichInline text={faq.a} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Sources */}
          <section id="sources" className="scroll-mt-20 bg-slate-100/70 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs sm:text-sm space-y-3">
            <h2 className="font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {isHi ? 'स्रोत' : 'Sources'}
            </h2>
            <ol className="space-y-1.5 text-slate-700 dark:text-slate-300 list-decimal pl-5">
              {sources.map((src, idx) => (
                <li key={idx} id={'source-' + (idx + 1)} className="scroll-mt-24">
                  <RichInline text={src} />{' '}
                  <a
                    href={SOURCE_DOCS[idx]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 font-medium whitespace-nowrap"
                  >
                    <span>{isHi ? 'दस्तावेज़ खोलें' : 'Open document'}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-2">
              {isHi
                ? 'तारीखों और रकमों का मिलान दिसंबर 2026 में किया गया। सब्सिडी हर साल के फैसले से चलती है, इसलिए रिफिल से पहले वितरक से मौजूदा सीमा पूछ लें।'
                : 'Dates and amounts were checked in December 2026. The subsidy runs on a yearly decision, so confirm the current refill limit with your distributor before you book.'}
            </p>
          </section>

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
                        <span className="sr-only">{isHi ? `: ${rel.shortTitle_hi}` : ` about ${rel.shortTitle_en}`}</span>
                      </span>
                      <ChevronRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="bg-slate-100/70 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs space-y-2">
            <div className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {isHi ? 'आधिकारिक पोर्टल' : 'Official portal'}
            </div>
            <a
              href="https://pmuy.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>pmuy.gov.in</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <p className="text-slate-500 dark:text-slate-400 flex items-start gap-1.5 pt-1">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <span>
                {isHi
                  ? 'जनलाभ सरकारी वेबसाइट नहीं है। यह लेख जानकारी के लिए है, आवेदन आधिकारिक पोर्टल से ही करें।'
                  : 'JanLabh is not a government website. This article is for information; apply only through the official portal.'}
              </span>
            </p>
          </section>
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
