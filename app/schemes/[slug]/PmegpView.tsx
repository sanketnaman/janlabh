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
  Ban,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  HelpCircle,
  Info,
  Landmark,
  Printer,
  ShieldAlert,
  Square,
  XCircle,
} from 'lucide-react';

interface PmegpViewProps {
  scheme: Scheme;
  initialLang?: Language;
}

const OFFICIAL_DOMAINS = [
  'kviconline.gov.in',
  'msme.gov.in',
  'pib.gov.in',
  'sansad.in',
  'dashboard.msme.gov.in',
  'master-msme.digifootprint.gov.in',
];

const SOURCE_LINKS: Record<string, { name: string; url: string; title: string }> = {
  '1': {
    name: 'Revised guidelines',
    url: 'https://master-msme.digifootprint.gov.in/static/uploads/2025/06/9a440310b5d789b2988e12f7769e15e0.pdf',
    title: 'PMEGP revised guidelines — Ministry of MSME office memorandum of 7 December 2023 (PDF)',
  },
  '2': {
    name: 'PMEGP FAQ',
    url: 'https://kviconline.gov.in/pmegpeportal/jsp/FAQ.jsp',
    title: 'Frequently asked questions on PMEGP — KVIC e-portal',
  },
  '3': {
    name: 'PMEGP portal',
    url: 'https://www.kviconline.gov.in/pmegpeportal',
    title: 'PMEGP online application portal — KVIC',
  },
  '4': {
    name: 'Ministry page',
    url: 'https://msme.gov.in/offerings/schemes-and-services/details/prime-minister-employment-generation-programme-and-other-credit-support-schemes-1-MDMzETMtQWa',
    title: 'PMEGP and other credit support schemes — Ministry of MSME',
  },
  '5': {
    name: 'PIB · 26 May 2026',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2265369',
    title: 'PIB release, 26 May 2026 — PMEGP units, subsidy and employment for 2025-26 and since inception',
  },
  '6': {
    name: 'PIB · 28 Oct 2026',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2329819',
    title: 'PIB release, 28 October 2026 — ₹1,000 crore margin money released to 11,333 micro enterprises',
  },
  '7': {
    name: 'Rajya Sabha reply',
    url: 'https://sansad.in/getFile/annex/271/AU1694_eNASPM.pdf?source=pqars',
    title: 'Rajya Sabha unstarred question 1694, August 2026 — PMEGP continuation beyond 31 March 2026',
  },
  '8': {
    name: 'MSME dashboard',
    url: 'https://dashboard.msme.gov.in/pmegp.aspx?st=2',
    title: 'MSME dashboard — PMEGP margin money subsidy disbursed, year by year',
  },
};

const SOURCE_DOCS = [
  'https://master-msme.digifootprint.gov.in/static/uploads/2025/06/9a440310b5d789b2988e12f7769e15e0.pdf',
  'https://kviconline.gov.in/pmegpeportal/jsp/FAQ.jsp',
  'https://www.kviconline.gov.in/pmegpeportal',
  'https://msme.gov.in/offerings/schemes-and-services/details/prime-minister-employment-generation-programme-and-other-credit-support-schemes-1-MDMzETMtQWa',
  'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2265369',
  'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2329819',
  'https://sansad.in/getFile/annex/271/AU1694_eNASPM.pdf?source=pqars',
  'https://dashboard.msme.gov.in/pmegp.aspx?st=2',
];

function RichInline({ text }: { text: string }) {
  const pattern = new RegExp(
    `(\\[[^\\]]+\\]|${OFFICIAL_DOMAINS.map((d) => d.replace(/\./g, '\\.')).join('|')})`,
    'g'
  );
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
  ['Maximum project cost', '₹50 lakh manufacturing, ₹20 lakh service'],
  ['Subsidy (margin money)', '15% urban and 25% rural for general category'],
  ['Special category subsidy', '25% urban and 35% rural'],
  ['Your own contribution', '10% of project cost, or 5% for special category'],
  ['Land cost', 'Not counted in the project cost'],
  ['Education', 'Class VIII pass if the project is above ₹10 lakh (manufacturing) or ₹5 lakh (service)'],
  ['EDP training', 'Not needed up to ₹2 lakh; 5 or 10 days above that'],
  ['Subsidy lock-in', '3 years in a TDR before it is adjusted into the loan'],
  ['Where to apply', 'Only online, on the PMEGP e-portal'],
];

const KEY_FACTS_HI = [
  ['अधिकतम परियोजना लागत', 'विनिर्माण ₹50 लाख, सेवा ₹20 लाख'],
  ['सब्सिडी (मार्जिन मनी)', 'सामान्य वर्ग: शहरी 15%, ग्रामीण 25%'],
  ['विशेष श्रेणी सब्सिडी', 'शहरी 25%, ग्रामीण 35%'],
  ['आपका स्वयं का अंशदान', 'परियोजना लागत का 10%, विशेष श्रेणी में 5%'],
  ['भूमि की लागत', 'परियोजना लागत में शामिल नहीं'],
  ['शिक्षा', '₹10 लाख (विनिर्माण) या ₹5 लाख (सेवा) से ऊपर की परियोजना पर 8वीं पास'],
  ['ईडीपी प्रशिक्षण', '₹2 लाख तक ज़रूरी नहीं; उससे ऊपर 5 या 10 दिन'],
  ['सब्सिडी लॉक-इन', '3 साल टीडीआर में, उसके बाद ऋण खाते में समायोजित'],
  ['कहाँ आवेदन', 'केवल ऑनलाइन, PMEGP ई-पोर्टल पर'],
];

const SUBSIDY_ROWS_EN = [
  ['General category', 'Urban', '10%', '15%'],
  ['General category', 'Rural', '10%', '25%'],
  ['Special category', 'Urban', '5%', '25%'],
  ['Special category', 'Rural', '5%', '35%'],
];

const SUBSIDY_ROWS_HI = [
  ['सामान्य वर्ग', 'शहरी', '10%', '15%'],
  ['सामान्य वर्ग', 'ग्रामीण', '10%', '25%'],
  ['विशेष श्रेणी', 'शहरी', '5%', '25%'],
  ['विशेष श्रेणी', 'ग्रामीण', '5%', '35%'],
];

const EXAMPLE_ROWS_EN = [
  ['General category, urban', '₹10,00,000', '₹1,00,000', '₹1,50,000', '₹9,00,000'],
  ['Special category, rural', '₹10,00,000', '₹50,000', '₹3,50,000', '₹9,50,000'],
];

const EXAMPLE_ROWS_HI = [
  ['सामान्य वर्ग, शहरी', '₹10,00,000', '₹1,00,000', '₹1,50,000', '₹9,00,000'],
  ['विशेष श्रेणी, ग्रामीण', '₹10,00,000', '₹50,000', '₹3,50,000', '₹9,50,000'],
];

const SPECIAL_EN = [
  'Scheduled Castes, Scheduled Tribes and Other Backward Classes. [Source 1]',
  'Minorities and women. [Source 1]',
  'Ex-servicemen, transgenders and differently abled applicants. [Source 1]',
  'Projects in the North Eastern Region, hill and border areas as notified, and aspirational districts. [Source 1]',
];

const SPECIAL_HI = [
  'अनुसूचित जाति, अनुसूचित जनजाति और अन्य पिछड़ा वर्ग। [Source 1]',
  'अल्पसंख्यक और महिलाएँ। [Source 1]',
  'भूतपूर्व सैनिक, ट्रांसजेंडर और दिव्यांग आवेदक। [Source 1]',
  'पूर्वोत्तर क्षेत्र, अधिसूचित पहाड़ी व सीमावर्ती क्षेत्र और आकांक्षी जिलों की परियोजनाएँ। [Source 1]',
];

const NEGATIVE_EN = [
  'Meat of slaughtered animals — processing, canning or serving it as food. Serving non-vegetarian food in a hotel or dhaba is allowed. [Source 1]',
  'Intoxicants such as beedi, pan, cigar and cigarette, a hotel or dhaba serving liquor, tobacco as a raw material, and toddy tapping for sale. [Source 1]',
  'Manufacture of polythene carry bags thinner than 75 microns. [Source 1]',
  'Activities prohibited by local authorities on environmental or socio-economic grounds, and plantation or cultivation activity, though value addition and farm-linked sericulture, horticulture and floriculture are allowed. [Source 1]',
];

const NEGATIVE_HI = [
  'कटे पशुओं का मांस — प्रसंस्करण, कैनिंग या भोजन के रूप में परोसना। होटल या ढाबे में मांसाहारी भोजन परोसना मान्य है। [Source 1]',
  'बीड़ी, पान, सिगार, सिगरेट जैसे नशीले उत्पाद, शराब परोसने वाला होटल या ढाबा, कच्चे तंबाकू का उत्पादन, और बिक्री के लिए ताड़ी निकालना। [Source 1]',
  '75 माइक्रोन से पतले पॉलिथीन कैरी बैग का निर्माण। [Source 1]',
  'पर्यावरण या सामाजिक-आर्थिक कारणों से स्थानीय प्रशासन द्वारा प्रतिबंधित गतिविधियाँ, और बागान/खेती गतिविधि — हालाँकि मूल्य संवर्धन तथा रेशम, बागवानी और पुष्प उत्पादन से जुड़ी कृषि-संबद्ध गतिविधियाँ मान्य हैं। [Source 1]',
];

const DOC_GROUPS_EN = [
  {
    title: 'With the online application',
    base: 0,
    items: [
      'Aadhaar number — mandatory, authenticated with UIDAI before the application can be filed; where no Aadhaar has been issued, an enrolment number or, in the North East and Jammu & Kashmir, PAN or another ID.',
      'Project report (DPR) with cost estimates; the portal publishes over 1,000 model project reports you can adapt.',
      'Caste certificate, if you are claiming the special category rate.',
      'Special category proof — disability certificate, ex-servicemen document, transgender ID, minority certificate, or proof of location for NER, hill, border or aspirational district.',
      'Rural area certificate, if the unit is in a village or an area under a Panchayati Raj institution, for the higher rural subsidy rate.',
      'Education certificate showing Class VIII pass or above, required for projects above ₹10 lakh in manufacturing and ₹5 lakh in service.',
      'EDP or skill development training certificate, if you already completed a course of 10 days or more.',
    ],
  },
  {
    title: 'Before the subsidy is adjusted',
    base: 7,
    items: [
      'Rent agreement or lease deed for the workshop, since up to three years of rent for a rented workshed can be included in the project cost.',
      'Udyam registration certificate — mandatory before physical verification of the unit and before the subsidy is adjusted in your loan account.',
      'Bank account passbook or cancelled cheque, plus proof of the own contribution deposit that the bank verifies before claiming the subsidy.',
    ],
  },
];

const DOC_GROUPS_HI = [
  {
    title: 'ऑनलाइन आवेदन के साथ',
    base: 0,
    items: [
      'आधार संख्या — अनिवार्य, आवेदन भरने से पहले UIDAI से प्रमाणित; आधार न मिला हो तो नामांकन संख्या या, पूर्वोत्तर व जम्मू-कश्मीर में, पैन या अन्य पहचान पत्र।',
      'लागत अनुमान के साथ परियोजना रिपोर्ट (DPR); पोर्टल पर 1,000 से अधिक मॉडल प्रोजेक्ट रिपोर्ट उपलब्ध हैं।',
      'जाति प्रमाण पत्र, अगर विशेष श्रेणी दर का दावा कर रहे हैं।',
      'विशेष श्रेणी का प्रमाण — दिव्यांगता प्रमाण पत्र, भूतपूर्व सैनिक दस्तावेज़, ट्रांसजेंडर आईडी, अल्पसंख्यक प्रमाण पत्र, या पूर्वोत्तर/पहाड़ी/सीमावर्ती/आकांक्षी जिले में स्थित होने का प्रमाण।',
      'ग्रामीण क्षेत्र प्रमाण पत्र, अगर इकाई गाँव या पंचायती राज संस्था के क्षेत्र में है, ताकि अधिक ग्रामीण सब्सिडी दर मिले।',
      '8वीं कक्षा पास या उससे अधिक का शैक्षणिक प्रमाण पत्र, जो विनिर्माण में ₹10 लाख और सेवा में ₹5 लाख से ऊपर की परियोजना पर ज़रूरी है।',
      'ईडीपी या कौशल विकास प्रशिक्षण प्रमाण पत्र, अगर 10 दिन या अधिक का प्रशिक्षण पहले पूरा कर चुके हैं।',
    ],
  },
  {
    title: 'सब्सिडी समायोजित होने से पहले',
    base: 7,
    items: [
      'कार्यशाला का किरायानामा या पट्टा, क्योंकि किराए की कार्यशाला का अधिकतम तीन साल का किराया परियोजना लागत में शामिल हो सकता है।',
      'उद्यम पंजीकरण प्रमाण पत्र — इकाई के भौतिक सत्यापन और ऋण खाते में सब्सिडी समायोजन से पहले अनिवार्य।',
      'बैंक खाता पासबुक या कैंसिल चेक, और स्वयं के अंशदान जमा होने का प्रमाण जिसे बैंक सब्सिडी क्लेम से पहले जाँचता है।',
    ],
  },
];

const STEPS_EN = [
  {
    head: 'Step 1. Register on the PMEGP e-portal and file the application.',
    body: 'Applications are accepted only online, on the PMEGP portal, with Aadhaar authentication at registration. You choose the implementing agency — KVIC, KVIB or the District Industries Centre — and the bank branch. [Source 1] [Source 3]',
  },
  {
    head: 'Step 2. Get a self-assessed score and an agency review.',
    body: 'The portal scores the application on project cost, per capita investment, own contribution, rural location and the negative list, and the agency contacts you within five working days before forwarding the file to the bank. [Source 1]',
  },
  {
    head: 'Step 3. The bank appraises and sanctions the loan.',
    body: 'Banks sanction 90% of the project cost for general category and 95% for special category — the remainder being your own contribution — and issue the sanction order online with copies to you and the agency. [Source 1]',
  },
  {
    head: 'Step 4. Complete EDP training and put in your own contribution.',
    body: 'EDP training is required for projects above ₹2 lakh and is compulsory for the subsidy; you also deposit your 5% or 10% share. Both are checked before the bank files the margin money claim. [Source 1]',
  },
  {
    head: 'Step 5. The bank claims the subsidy and it is parked for three years.',
    body: 'Once the first instalment is disbursed, the bank files the margin money claim online; KVIC validates it, the nodal bank transfers the money, and the branch keeps it in a TDR or subsidy reserve fund for three years. [Source 1]',
  },
  {
    head: 'Step 6. After three years and a physical verification, the subsidy is adjusted.',
    body: 'A third-party agency physically verifies the unit with geo-tagging; after a positive report and the three-year lock-in, the agency issues the adjustment letter and the bank writes the subsidy into your loan account. [Source 1]',
  },
];

const STEPS_HI = [
  {
    head: 'चरण 1. PMEGP ई-पोर्टल पर पंजीकरण कर आवेदन भरें।',
    body: 'आवेदन केवल ऑनलाइन, PMEGP पोर्टल पर लिए जाते हैं, और पंजीकरण पर आधार प्रमाणीकरण होता है। आप कार्यान्वयन एजेंसी — KVIC, KVIB या जिला उद्योग केंद्र — और बैंक शाखा चुनते हैं। [Source 1] [Source 3]',
  },
  {
    head: 'चरण 2. स्व-मूल्यांकन स्कोर और एजेंसी की जाँच।',
    body: 'पोर्टल परियोजना लागत, प्रति व्यक्ति निवेश, स्वयं के अंशदान, ग्रामीण स्थान और नेगेटिव लिस्ट के आधार पर स्कोर बनाता है, और एजेंसी पाँच कार्यदिवसों में आपसे संपर्क कर फाइल बैंक को भेजती है। [Source 1]',
  },
  {
    head: 'चरण 3. बैंक मूल्यांकन कर ऋण स्वीकृत करता है।',
    body: 'बैंक सामान्य वर्ग में परियोजना लागत का 90% और विशेष श्रेणी में 95% स्वीकृत करता है — बाकी आपका अंशदान होता है — और स्वीकृति आदेश ऑनलाइन जारी कर आपको व एजेंसी को प्रति भेजता है। [Source 1]',
  },
  {
    head: 'चरण 4. ईडीपी प्रशिक्षण पूरा करें और अपना अंशदान जमा करें।',
    body: '₹2 लाख से ऊपर की परियोजना पर ईडीपी प्रशिक्षण ज़रूरी है और सब्सिडी के लिए अनिवार्य है; साथ ही अपना 5% या 10% हिस्सा जमा करना होता है। दोनों बैंक द्वारा सब्सिडी क्लेम से पहले जाँचे जाते हैं। [Source 1]',
  },
  {
    head: 'चरण 5. बैंक सब्सिडी का क्लेम करता है और वह तीन साल के लिए रखी जाती है।',
    body: 'पहली किस्त जारी होने पर बैंक ऑनलाइन मार्जिन मनी क्लेम करता है; KVIC उसे सत्यापित करता है, नोडल बैंक राशि भेजता है, और शाखा उसे तीन साल के लिए टीडीआर या सब्सिडी रिज़र्व फंड में रखती है। [Source 1]',
  },
  {
    head: 'चरण 6. तीन साल और भौतिक सत्यापन के बाद सब्सिडी समायोजित होती है।',
    body: 'तृतीय-पक्ष एजेंसी जियो-टैगिंग के साथ इकाई का भौतिक सत्यापन करती है; सकारात्मक रिपोर्ट और तीन साल के लॉक-इन के बाद एजेंसी समायोजन पत्र जारी करती है और बैंक सब्सिडी आपके ऋण खाते में लिख देता है। [Source 1]',
  },
];

const SECOND_LOAN_EN = [
  ['Maximum project cost, manufacturing', '₹1 crore'],
  ['Maximum project cost, service or trading', '₹25 lakh'],
  ['Subsidy for all categories', '15% of project cost, and 20% in the North East and hill states'],
  ['Maximum subsidy, manufacturing', '₹15 lakh, and ₹20 lakh in the North East and hill states'],
  ['Maximum subsidy, service or trading', '₹3.75 lakh, and ₹5 lakh in the North East and hill states'],
  ['Your contribution', '10% of project cost'],
];

const SECOND_LOAN_HI = [
  ['अधिकतम परियोजना लागत, विनिर्माण', '₹1 करोड़'],
  ['अधिकतम परियोजना लागत, सेवा या व्यापार', '₹25 लाख'],
  ['सभी श्रेणियों के लिए सब्सिडी', 'परियोजना लागत का 15%, पूर्वोत्तर व पहाड़ी राज्यों में 20%'],
  ['अधिकतम सब्सिडी, विनिर्माण', '₹15 लाख, पूर्वोत्तर व पहाड़ी राज्यों में ₹20 लाख'],
  ['अधिकतम सब्सिडी, सेवा या व्यापार', '₹3.75 लाख, पूर्वोत्तर व पहाड़ी राज्यों में ₹5 लाख'],
  ['आपका अंशदान', 'परियोजना लागत का 10%'],
];

const NUMBERS_ROWS_EN = [
  ['Units set up in 2025-26', '66,494'],
  ['Margin money disbursed in 2025-26', '₹2,457 crore'],
  ['Bank loans for those units', '₹7,375 crore'],
  ['Employment generated in 2025-26', '7,31,434 people'],
  ['Units since 2008-09', '10,84,679'],
  ['Margin money since 2008-09', '₹29,623 crore'],
  ['Employment since 2008-09', 'about 97.95 lakh people'],
];

const NUMBERS_ROWS_HI = [
  ['2025-26 में स्थापित इकाइयाँ', '66,494'],
  ['2025-26 में वितरित मार्जिन मनी', '₹2,457 करोड़'],
  ['इन इकाइयों के लिए बैंक ऋण', '₹7,375 करोड़'],
  ['2025-26 में सृजित रोजगार', '7,31,434 लोग'],
  ['2008-09 से अब तक इकाइयाँ', '10,84,679'],
  ['2008-09 से अब तक मार्जिन मनी', '₹29,623 करोड़'],
  ['2008-09 से अब तक रोजगार', 'लगभग 97.95 लाख लोग'],
];

const MYTHS_EN = [
  '“The subsidy is paid to me in cash when the loan is sanctioned.” It is margin money: the bank keeps it in a TDR or subsidy reserve fund for three years, and it is written into your loan account only after physical verification and an adjustment letter from the implementing agency. [Source 1]',
  '“Everyone gets 35%.” 35% is only for special category units in rural areas. A general category unit in an urban area gets 15%. [Source 1]',
  '“Subsidy is calculated on ₹50 lakh whatever the project.” The percentage applies to the eligible project cost, land cost is excluded, and anything above ₹50 lakh in manufacturing or ₹20 lakh in service can be funded by the bank without any subsidy. [Source 1]',
  '“I have to visit the KVIC office with a file.” Applications are filed only on the PMEGP e-portal, and the sanction order is issued online. [Source 1] [Source 3]',
  '“My running business can also get PMEGP.” New units only; the route for an existing PMEGP, REGP or MUDRA unit is the separate second loan for upgradation, and only if the first loan was repaid and the earlier subsidy adjusted. [Source 1]',
  '“Two people from one family can each take a PMEGP loan.” Only one person per family, counting self and spouse. [Source 1]',
];

const MYTHS_HI = [
  '“ऋण स्वीकृत होते ही सब्सिडी नकद मिल जाती है।” यह मार्जिन मनी है: बैंक उसे तीन साल टीडीआर या सब्सिडी रिज़र्व फंड में रखता है, और भौतिक सत्यापन तथा कार्यान्वयन एजेंसी के समायोजन पत्र के बाद ही ऋण खाते में लिखता है। [Source 1]',
  '“सबको 35% मिलता है।” 35% केवल ग्रामीण क्षेत्र की विशेष श्रेणी इकाइयों के लिए है। शहरी क्षेत्र की सामान्य श्रेणी इकाई को 15% मिलता है। [Source 1]',
  '“परियोजना जो भी हो, सब्सिडी ₹50 लाख पर बनती है।” प्रतिशत पात्र परियोजना लागत पर लगता है, भूमि की लागत शामिल नहीं होती, और विनिर्माण में ₹50 लाख या सेवा में ₹20 लाख से ऊपर की राशि बैंक बिना सब्सिडी दे सकता है। [Source 1]',
  '“KVIC कार्यालय में फाइल लेकर जाना पड़ता है।” आवेदन केवल PMEGP ई-पोर्टल पर होते हैं और स्वीकृति आदेश ऑनलाइन जारी होता है। [Source 1] [Source 3]',
  '“मेरा चलता हुआ व्यवसाय भी PMEGP ले सकता है।” केवल नई इकाइयाँ; पहले से चल रही PMEGP, REGP या मुद्रा इकाई के लिए अलग दूसरा ऋण है, और वह भी तभी जब पहला ऋण चुका दिया हो और पुरानी सब्सिडी समायोजित हो चुकी हो। [Source 1]',
  '“एक परिवार के दो लोग अलग-अलग PMEGP ऋण ले सकते हैं।” परिवार में केवल एक व्यक्ति, जिसमें स्वयं और जीवनसाथी शामिल हैं। [Source 1]',
];

const SOURCES_LIST_EN = [
  'PMEGP revised guidelines — Ministry of MSME office memorandum of 7 December 2023 (PDF; project cost limits, subsidy and own contribution rates, eligibility, negative list, EDP, Udyam mandate, margin money claim and three-year lock-in)',
  'Frequently asked questions on PMEGP — KVIC e-portal (project cost components, rural area definition, age limit, financial agencies, land cost excluded)',
  'PMEGP online application portal — KVIC (registration, model project reports, application status, grievance)',
  'PMEGP and other credit support schemes — Ministry of MSME (scheme description, nature of assistance, guidelines downloads)',
  'Press Information Bureau, 26 May 2026 (66,494 units and ₹2,457 crore margin money in 2025-26; 10,84,679 units and ₹29,623 crore since 2008-09)',
  'Press Information Bureau, 28 October 2026 (₹1,000 crore margin money to 11,333 units, ₹3,260 crore bank credit, about 80% rural units, around 40% women-owned)',
  'Rajya Sabha unstarred question 1694, answered in August 2026 (PMEGP continuation approved up to 31 March 2026; continuation for the next five years before the Expenditure Finance Committee)',
  'MSME dashboard — PMEGP margin money subsidy disbursed (year-wise units assisted and amount, including 2026-27)',
];

const SOURCES_LIST_HI = [
  'PMEGP संशोधित दिशानिर्देश — सूक्ष्म, लघु व मध्यम उद्यम मंत्रालय का 7 दिसंबर 2023 का कार्यालय ज्ञापन (PDF; परियोजना लागत सीमा, सब्सिडी व अंशदान दरें, पात्रता, नेगेटिव लिस्ट, ईडीपी, उद्यम अनिवार्यता, मार्जिन मनी क्लेम व तीन साल का लॉक-इन)',
  'PMEGP पर अक्सर पूछे जाने वाले सवाल — KVIC ई-पोर्टल (परियोजना लागत के घटक, ग्रामीण क्षेत्र की परिभाषा, आयु सीमा, वित्तीय संस्थाएँ, भूमि लागत शामिल नहीं)',
  'PMEGP ऑनलाइन आवेदन पोर्टल — KVIC (पंजीकरण, मॉडल प्रोजेक्ट रिपोर्ट, आवेदन स्थिति, शिकायत)',
  'PMEGP व अन्य ऋण सहायता योजनाएँ — सूक्ष्म, लघु व मध्यम उद्यम मंत्रालय (योजना विवरण, सहायता का स्वरूप, दिशानिर्देश डाउनलोड)',
  'पत्र सूचना कार्यालय, 26 मई 2026 (2025-26 में 66,494 इकाइयाँ व ₹2,457 करोड़ मार्जिन मनी; 2008-09 से 10,84,679 इकाइयाँ व ₹29,623 करोड़)',
  'पत्र सूचना कार्यालय, 28 अक्टूबर 2026 (11,333 इकाइयों को ₹1,000 करोड़ मार्जिन मनी, ₹3,260 करोड़ बैंक ऋण, लगभग 80% ग्रामीण इकाइयाँ, करीब 40% महिला स्वामित्व)',
  'राज्यसभा अनस्टार्ड प्रश्न 1694, अगस्त 2026 में उत्तरित (PMEGP 31 मार्च 2026 तक स्वीकृत; अगले पाँच वर्षों के लिए निरंतरता व्यय वित्त समिति के समक्ष)',
  'MSME डैशबोर्ड — PMEGP मार्जिन मनी सब्सिडी वितरण (वर्ष-वार इकाइयाँ व राशि, 2026-27 सहित)',
];

export default function PmegpView({ scheme, initialLang }: PmegpViewProps) {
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
    (s) => s.id !== scheme.id && (s.category === 'employment' || s.slug === 'kisan-credit-card-kcc-scheme')
  ).slice(0, 3);

  const faqs = isHi ? scheme.faqs_hi : scheme.faqs_en;
  const keyFacts = isHi ? KEY_FACTS_HI : KEY_FACTS_EN;
  const subsidyRows = isHi ? SUBSIDY_ROWS_HI : SUBSIDY_ROWS_EN;
  const exampleRows = isHi ? EXAMPLE_ROWS_HI : EXAMPLE_ROWS_EN;
  const special = isHi ? SPECIAL_HI : SPECIAL_EN;
  const negative = isHi ? NEGATIVE_HI : NEGATIVE_EN;
  const docGroups = isHi ? DOC_GROUPS_HI : DOC_GROUPS_EN;
  const steps = isHi ? STEPS_HI : STEPS_EN;
  const secondLoan = isHi ? SECOND_LOAN_HI : SECOND_LOAN_EN;
  const numbersRows = isHi ? NUMBERS_ROWS_HI : NUMBERS_ROWS_EN;
  const myths = isHi ? MYTHS_HI : MYTHS_EN;
  const sources = isHi ? SOURCES_LIST_HI : SOURCES_LIST_EN;

  const tocItems = isHi
    ? [
        { id: 'subsidy', label: 'सब्सिडी दरें और उदाहरण' },
        { id: 'eligibility', label: 'कौन पात्र है' },
        { id: 'negative', label: 'कौन से काम मान्य नहीं' },
        { id: 'how-to-apply', label: 'आवेदन से सब्सिडी तक' },
        { id: 'documents', label: 'दस्तावेज़ व पर्ची' },
        { id: 'second-loan', label: 'विस्तार के लिए दूसरा ऋण' },
        { id: 'numbers', label: 'आँकड़े' },
        { id: 'status', label: 'योजना की वर्तमान स्थिति' },
        { id: 'myths', label: 'गलत जानकारी से बचें' },
        { id: 'faq', label: 'अक्सर पूछे जाने वाले सवाल' },
        { id: 'sources', label: 'स्रोत' },
      ]
    : [
        { id: 'subsidy', label: 'Subsidy rates and worked examples' },
        { id: 'eligibility', label: 'Who is eligible' },
        { id: 'negative', label: 'Businesses that are not allowed' },
        { id: 'how-to-apply', label: 'From application to subsidy' },
        { id: 'documents', label: 'Documents and printable slip' },
        { id: 'second-loan', label: 'Second loan for expansion' },
        { id: 'numbers', label: 'Scheme figures' },
        { id: 'status', label: 'Where the scheme stands now' },
        { id: 'myths', label: 'Claims that are wrong' },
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

          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                <Clock className="h-3.5 w-3.5" />
                <span>{isHi ? 'आखिरी बार जाँचा गया: दिसंबर 2026' : 'Last checked: December 2026'}</span>
              </span>
              <Link
                href={isHi ? `/hi/checker?scheme=${scheme.slug}` : `/checker?scheme=${scheme.slug}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{isHi ? 'पात्रता जांचें' : 'Check Eligibility'}</span>
              </Link>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              {isHi
                ? 'PMEGP: ₹50 लाख तक के ऋण पर 15% से 35% सब्सिडी, और असली नियम'
                : 'PMEGP: 15% to 35% Subsidy on a Project Loan of up to ₹50 Lakh'}
            </h1>

            <AuthorByline lang={isHi ? 'hi' : 'en'} />

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="प्रधानमंत्री रोजगार सृजन कार्यक्रम में नई सूक्ष्म इकाई लगाने पर परियोजना लागत का 15% (शहरी सामान्य वर्ग) से 35% (ग्रामीण विशेष श्रेणी) तक मार्जिन मनी सब्सिडी मिलती है। विनिर्माण में ₹50 लाख और सेवा या व्यापार में ₹20 लाख तक की परियोजना पर सब्सिडी मिल सकती है। [Source 1]" />
                  </p>
                  <p>
                    <RichInline text="सब्सिडी ऋण स्वीकृत होते ही हाथ में नहीं आती। बैंक उसे तीन साल टीडीआर में रखता है, भौतिक सत्यापन के बाद ही ऋण खाते में समायोजित करता है। आवेदन केवल ऑनलाइन पोर्टल पर होता है और अपना अंशदान 5% या 10% देना होता है। [Source 1] [Source 3]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="PMEGP pays margin money subsidy of 15% of project cost for a general category urban unit up to 35% for a special category rural unit, on projects of up to ₹50 lakh in manufacturing and ₹20 lakh in service or trading. [Source 1]" />
                  </p>
                  <p>
                    <RichInline text="The subsidy is not cash in hand at sanction. The bank holds it in a TDR for three years and adjusts it into your loan account only after a physical verification, and your own contribution is 5% or 10% of the project. Applications are accepted only on the online portal. [Source 1] [Source 3]" />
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
                  ? 'सब्सिडी परियोजना लागत का प्रतिशत है, कोई तय रकम नहीं। भूमि की लागत परियोजना लागत में नहीं गिनी जाती, और सीमा से ऊपर का हिस्सा बैंक बिना सब्सिडी दे सकता है।'
                  : 'The subsidy is a percentage of the eligible project cost, not a fixed amount. Land cost is not counted, and anything above the cost ceiling can be funded by the bank without any subsidy.'}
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

          {/* Subsidy rates */}
          <section id="subsidy" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'सब्सिडी दरें: श्रेणी और स्थान से तय होती हैं' : 'Subsidy rates: the category and the location decide'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'दर दो बातों पर निर्भर है — लाभार्थी विशेष श्रेणी में है या सामान्य में, और इकाई ग्रामीण क्षेत्र में है या शहरी। ग्रामीण क्षेत्र का मतलब राजस्व रिकॉर्ड के अनुसार गाँव, और पंचायती राज संस्थाओं के अंतर्गत आने वाला क्षेत्र। [Source 1] [Source 2]'
                    : 'The rate depends on two things — whether you are in the special category or the general category, and whether the unit is in a rural or urban area. A rural area is a village as per the revenue record, and any area under a Panchayati Raj institution. [Source 1] [Source 2]'
                }
              />
            </p>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[520px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'श्रेणी' : 'Category'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'क्षेत्र' : 'Area'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'आपका अंशदान' : 'Your contribution'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'सब्सिडी' : 'Subsidy'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {subsidyRows.map(([category, area, own, subsidy], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{category}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{area}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 tabular-nums">{own}</td>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-white tabular-nums">{subsidy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'विशेष श्रेणी में अनुसूचित जाति, जनजाति, अन्य पिछड़ा वर्ग, अल्पसंख्यक, महिलाएँ, भूतपूर्व सैनिक, ट्रांसजेंडर, दिव्यांग, पूर्वोत्तर क्षेत्र, अधिसूचित पहाड़ी व सीमावर्ती क्षेत्र और आकांक्षी जिले आते हैं। [Source 1]'
                    : 'The special category covers Scheduled Castes, Scheduled Tribes, Other Backward Classes, minorities, women, ex-servicemen, transgenders, differently abled applicants, and projects in the North Eastern Region, notified hill and border areas, and aspirational districts. [Source 1]'
                }
              />
            </p>

            <p className="text-sm font-bold text-slate-900 dark:text-white pt-2">
              {isHi ? '₹10 लाख की परियोजना पर हिसाब' : 'What ₹10 lakh of project cost works out to'}
            </p>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[620px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'स्थिति' : 'Situation'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'परियोजना लागत' : 'Project cost'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'आपका अंशदान' : 'Your contribution'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'सब्सिडी' : 'Subsidy'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'बैंक ऋण' : 'Bank loan'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {exampleRows.map(([situation, cost, own, subsidy, loan], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{situation}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 tabular-nums">{cost}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 tabular-nums">{own}</td>
                      <td className="py-3 px-4 font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">{subsidy}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 tabular-nums">{loan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'बैंक सामान्य वर्ग में परियोजना लागत का 90% और विशेष श्रेणी में 95% स्वीकृत करता है; सब्सिडी उसी ऋण के भीतर मार्जिन मनी के रूप में होती है, बाकी सामान्य ऋण। [Source 1]'
                    : 'The bank sanctions 90% of the project cost for the general category and 95% for the special category; the subsidy sits inside that loan as margin money and the rest is ordinary loan. [Source 1]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'परियोजना लागत में पूंजीगत व्यय और कार्यशील पूंजी का एक चक्र आता है, पर भूमि की लागत नहीं। किराए की कार्यशाला का अधिकतम तीन साल का किराया शामिल हो सकता है। [Source 1] [Source 2]'
                    : 'The project cost includes capital expenditure and one cycle of working capital, but not the cost of land. Up to three years of rent for a rented workshed can be included. [Source 1] [Source 2]'
                }
              />
            </p>
          </section>

          {/* Eligibility */}
          <section id="eligibility" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कौन पात्र है' : 'Who is eligible'}
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 list-disc pl-5">
              {(isHi
                ? [
                    '18 वर्ष से अधिक आयु का कोई भी व्यक्ति; आय की कोई अधिकतम सीमा नहीं।',
                    'विनिर्माण में ₹10 लाख और सेवा या व्यापार में ₹5 लाख से ऊपर की परियोजना के लिए कम से कम 8वीं पास।',
                    'केवल नई परियोजना, जो विशेष रूप से PMEGP के तहत स्वीकृत हो; पूंजीगत व्यय के बिना परियोजना पात्र नहीं।',
                    'जिन्होंने PMRY, REGP या किसी अन्य केंद्रीय/राज्य योजना से सब्सिडी ली है, वे पात्र नहीं।',
                    'परिवार में केवल एक व्यक्ति — स्वयं और जीवनसाथी सहित — पात्र है।',
                    'व्यापार या ट्रेडिंग गतिविधि सीमित है: केवल KVIC-प्रमाणित खादी व ग्रामोद्योग उत्पाद, PMEGP इकाइयों के उत्पाद और SFURTI क्लस्टर के उत्पाद, ₹20 लाख तक की परियोजना पर।',
                    'सहकारी समितियाँ, स्वयं सहायता समूह, ट्रस्ट और संस्थाएँ भी लाभार्थी हो सकती हैं।',
                  ]
                : [
                    'Any individual above 18 years of age, with no ceiling on family income.',
                    'At least Class VIII pass for a project above ₹10 lakh in manufacturing or above ₹5 lakh in service or trading.',
                    'A new project sanctioned specifically under PMEGP; a project with no capital expenditure is not eligible.',
                    'Applicants who have already taken a subsidy under PMRY, REGP or any other central or state scheme are not eligible.',
                    'Only one person per family, counting self and spouse.',
                    'Trading is restricted: only KVIC-certified khadi and village industry products, goods made by PMEGP units and SFURTI clusters, on a project of up to ₹20 lakh.',
                    'Co-operative societies, self help groups, trusts and institutions can also be beneficiaries.',
                  ]
              ).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60">
              <Info className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {isHi
                  ? 'आवेदन में आधार संख्या अनिवार्य है और UIDAI से प्रमाणित होती है। जिन्हें आधार नहीं मिला, वे नामांकन संख्या दे सकते हैं; पूर्वोत्तर व जम्मू-कश्मीर जैसे क्षेत्रों में पैन या अन्य पहचान भी चलती है। [Source 1]'
                  : 'The application needs an Aadhaar number, authenticated with UIDAI. Where no Aadhaar has been issued, an enrolment number is accepted, and in areas such as the North East and Jammu & Kashmir a PAN or other identification is allowed. [Source 1]'}
              </p>
            </div>
          </section>

          {/* Negative list */}
          <section id="negative" className="scroll-mt-20 bg-rose-50/50 dark:bg-rose-950/20 p-6 sm:p-8 rounded-2xl border border-rose-200 dark:border-rose-900/50 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-rose-950 dark:text-rose-200 flex items-center gap-2">
              <Ban className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>{isHi ? 'जो काम PMEGP में मान्य नहीं हैं' : 'Businesses that are not allowed'}</span>
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 list-disc pl-5">
              {negative.map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
          </section>

          {/* How to apply */}
          <section id="how-to-apply" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'आवेदन से सब्सिडी तक: पूरा रास्ता' : 'From application to subsidy: the full route'}
            </h2>
            <ol className="space-y-4">
              {steps.map((step, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/40 text-xs font-bold text-amber-800 dark:text-amber-300">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">{step.head}</p>
                    <p className="mt-1 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                      <RichInline text={step.body} />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <Landmark className="h-4 w-4 text-slate-500 dark:text-slate-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {isHi
                  ? 'सब्सिडी एक बार की सहायता है; ऋण सीमा बढ़ाने या परियोजना के विस्तार पर नई सब्सिडी नहीं मिलती, सिवाय दूसरे ऋण वाली इकाइयों के। दो अलग स्रोतों से वित्त पोषित परियोजना सब्सिडी के लिए पात्र नहीं। [Source 1]'
                  : 'The subsidy is one-time assistance; enhancing the credit limit or expanding the project does not bring a fresh subsidy, except through the second loan route. A project financed jointly from two sources is not eligible for the subsidy. [Source 1]'}
              </p>
            </div>
          </section>

          {/* Documents */}
          <section id="documents" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{isHi ? 'आवश्यक दस्तावेज़' : 'Documents you need'}</span>
              </h2>
              <button
                type="button"
                onClick={() => setSlipModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors cursor-pointer"
                title={isHi ? 'दस्तावेज़ पर्ची A4 प्रिंट करें या पीडीएफ सेव करें' : 'Print the document slip or save it as a PDF'}
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{isHi ? 'पर्ची प्रिंट / PDF सेव करें' : 'Print / Save PDF slip'}</span>
              </button>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'आवेदन के समय पहचान, परियोजना रिपोर्ट और श्रेणी से जुड़े दस्तावेज़ अपलोड होते हैं। उद्यम पंजीकरण और किरायानामा जैसे कागज़ बाद में, भौतिक सत्यापन और सब्सिडी समायोजन से पहले लगते हैं। [Source 1]'
                    : 'At application you upload identity, the project report and the papers for your category. Documents such as Udyam registration and the premises agreement come later, before physical verification and the subsidy adjustment. [Source 1]'
                }
              />
            </p>

            <div className="space-y-5">
              {docGroups.map((group) => (
                <div key={group.title} className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {group.title}
                  </p>
                  <ul className="space-y-1.5">
                    {group.items.map((item, idx) => {
                      const docIndex = group.base + idx;
                      const isChecked = !!checkedDocs[docIndex];
                      return (
                        <li key={docIndex}>
                          <button
                            type="button"
                            onClick={() => toggleDoc(docIndex)}
                            aria-pressed={isChecked}
                            className="w-full flex items-start gap-2.5 text-left p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                          >
                            {isChecked ? (
                              <Check className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Square className="h-4 w-4 shrink-0 mt-0.5 text-slate-400" />
                            )}
                            <span className={`text-sm leading-relaxed ${isChecked ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-800 dark:text-slate-200'}`}>
                              {item}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <Info className="h-4 w-4 text-slate-500 dark:text-slate-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {isHi
                  ? 'पर्ची बटन दबाने पर सारे दस्तावेज़ों वाली A4 चेकलिस्ट खुलती है, जिसे आप प्रिंट कर सकते हैं या PDF में सेव कर सकते हैं। मॉडल प्रोजेक्ट रिपोर्ट और आवेदन फॉर्म kviconline.gov.in पर हैं।'
                  : 'The slip button opens a printable A4 checklist of all the documents, which you can print or save as a PDF. Model project reports and the application form are on kviconline.gov.in.'}
              </p>
            </div>
          </section>

          {/* Second loan */}
          <section id="second-loan" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'विस्तार के लिए दूसरा ऋण' : 'Second loan for expansion'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? '2018-19 से चल रही PMEGP, REGP या मुद्रा इकाइयाँ अच्छे प्रदर्शन के आधार पर विस्तार के लिए दूसरा ऋण ले सकती हैं — बशर्ते पहला ऋण समय पर चुका दिया हो और पुरानी मार्जिन मनी तीन साल के लॉक-इन के बाद समायोजित हो चुकी हो। [Source 1]'
                    : 'Existing PMEGP, REGP or MUDRA units running since 2018-19 can take a second loan to expand, on the strength of good performance — provided the first loan was repaid on time and the earlier margin money has been adjusted after its three-year lock-in. [Source 1]'
                }
              />
            </p>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                {secondLoan.map(([label, value], idx) => (
                  <li key={idx} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-2.5 text-sm">
                    <span className="text-slate-600 dark:text-slate-400">{label}</span>
                    <span className="font-semibold text-slate-900 dark:text-white text-right">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Numbers */}
          <section id="numbers" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'योजना के आँकड़े' : 'Scheme figures'}
            </h2>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                {numbersRows.map(([label, value], idx) => (
                  <li key={idx} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-2.5 text-sm">
                    <span className="text-slate-600 dark:text-slate-400">{label}</span>
                    <span className="font-semibold text-slate-900 dark:text-white text-right tabular-nums">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'आँकड़े पत्र सूचना कार्यालय की 26 मई 2026 की विज्ञप्ति से। अक्टूबर 2026 में लगभग 80% इकाइयाँ ग्रामीण, करीब 40% महिला स्वामित्व वाली और लगभग आधी SC/ST/OBC श्रेणी की बताई गईं। [Source 5] [Source 6]'
                    : 'Figures are from the Press Information Bureau release of 26 May 2026. In October 2026 the ministry reported that about 80% of assisted units are rural, around 40% are women-owned and nearly half belong to SC, ST or OBC categories. [Source 5] [Source 6]'
                }
              />
            </p>
          </section>

          {/* Status */}
          <section id="status" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'योजना की वर्तमान स्थिति' : 'Where the scheme stands now'}
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 list-disc pl-5">
              {(isHi
                ? [
                    'PMEGP 15वें वित्त आयोग चक्र के लिए 2021-22 से 2025-26 तक स्वीकृत था, यानी 31 मार्च 2026 तक।',
                    'अगले पाँच वर्षों के लिए निरंतरता पर व्यय वित्त समिति (EFC) की बैठक हो चुकी है, और स्वीकृति के अधीन है।',
                    'इस बीच 2026-27 में सब्सिडी जारी रही: MSME डैशबोर्ड के अनुसार 2026-27 में 37,228 इकाइयों को ₹1,794.52 करोड़ की मार्जिन मनी दी गई।',
                    'अक्टूबर 2026 में केंद्रीय मंत्री ने 11,333 इकाइयों के लिए ₹1,000 करोड़ की मार्जिन मनी जारी की।',
                  ]
                : [
                    'PMEGP was approved for the 15th Finance Commission cycle, from 2021-22 to 2025-26, that is up to 31 March 2026.',
                    'The Expenditure Finance Committee has met on continuation for the next five years, and further releases are subject to that approval.',
                    'Subsidy releases continued in the meantime: the MSME dashboard shows 37,228 units and ₹1,794.52 crore of margin money for 2026-27.',
                    'In October 2026 the Union MSME Minister released ₹1,000 crore of margin money covering 11,333 units.',
                  ]
              ).map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <RichInline
                text={
                  isHi
                    ? 'इसलिए आवेदन करने से पहले पोर्टल पर मौजूदा दिशानिर्देश और सब्सिडी की उपलब्धता देख लें। [Source 7] [Source 8]'
                    : 'Check the current guidelines and subsidy availability on the portal before you apply. [Source 7] [Source 8]'
                }
              />
            </p>
          </section>

          {/* Myths */}
          <section id="myths" className="scroll-mt-20 bg-amber-50/60 dark:bg-amber-950/20 p-6 sm:p-8 rounded-2xl border border-amber-200 dark:border-amber-900/50 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-amber-950 dark:text-amber-200 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{isHi ? 'जो बातें गलत बताई जाती हैं' : 'Claims that are wrong'}</span>
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 list-disc pl-5">
              {myths.map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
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
                ? 'दरें और सीमाएँ दिसंबर 2026 में जाँची गईं। PMEGP की शर्तें केंद्र सरकार समय-समय पर संशोधित करती है, इसलिए आवेदन से पहले पोर्टल के ताज़ा दिशानिर्देश देखें।'
                : 'Rates and limits were checked in December 2026. The central government revises PMEGP terms from time to time, so read the current guidelines on the portal before applying.'}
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
              {isHi ? 'आधिकारिक पोर्टल' : 'Official portals'}
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              <a
                href="https://www.kviconline.gov.in/pmegpeportal"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>kviconline.gov.in/pmegpeportal</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://msme.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>msme.gov.in</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="text-slate-500 dark:text-slate-400 flex items-start gap-1.5 pt-1">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <span>
                {isHi
                  ? 'जनलाभ सरकारी वेबसाइट नहीं है। सब्सिडी के लिए आवेदन केवल PMEGP पोर्टल पर होता है; किसी एजेंट को पैसे न दें।'
                  : 'JanLabh is not a government website. PMEGP applications are filed only on the PMEGP portal; do not pay an agent to submit one.'}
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
