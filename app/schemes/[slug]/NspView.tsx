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
} from 'lucide-react';

interface NspViewProps {
  scheme: Scheme;
  initialLang?: Language;
}

const OFFICIAL_DOMAINS = [
  'scholarships.gov.in',
  'nsp.gov.in',
  'socialjustice.gov.in',
  'pfms.nic.in',
  'sansad.in',
];

const SOURCE_LINKS: Record<string, { name: string; url: string; title: string }> = {
  '1': {
    name: 'NSP students page',
    url: 'https://scholarships.gov.in/Students',
    title: 'National Scholarship Portal — students page: OTR, the one merit-based plus welfare-based rule and the AY 2026-27 opening',
  },
  '2': {
    name: 'Schemes on NSP',
    url: 'https://scholarships.gov.in/All-Scholarships',
    title: 'Schemes on NSP — every scheme with its student application, defective verification, institute and DNO/SNO/MNO closing dates',
  },
  '3': {
    name: 'OTR FAQ',
    url: 'https://scholarships.gov.in/public/FAQ/OTR%20FAQ%20v1.4.pdf',
    title: 'Frequently asked questions on One-Time Registration, version 1.4 — National Scholarship Portal (PDF)',
  },
  '4': {
    name: 'NSP dashboard',
    url: 'https://nsp.gov.in/dashboard',
    title: 'NSP dashboard for AY 2025-26 — ministries, onboarded schemes, institutes, applications and amount disbursed',
  },
  '5': {
    name: 'CSSS guidelines',
    url: 'https://scholarships.gov.in/public/schemeGuidelines/CSSS_GUIDLINES_07022024_updated.pdf',
    title: 'PM-USP Central Sector Scheme of Scholarship for College and University Students — Ministry of Education guidelines (PDF)',
  },
  '6': {
    name: 'NMMSS FAQ',
    url: 'https://scholarships.gov.in/public/FAQ/NMSSS_FAQ.pdf',
    title: 'National Means-cum-Merit Scholarship Scheme — frequently asked questions, Ministry of Education (PDF)',
  },
  '7': {
    name: 'Post-matric SC guidelines',
    url: 'https://socialjustice.gov.in/writereaddata/UploadFile/PMS_for_SCs_Scheme_Guidelines.pdf',
    title: 'Post-Matric Scholarship for SC students — scheme guidelines, Department of Social Justice and Empowerment (PDF)',
  },
  '8': {
    name: 'Pre-matric SC guidelines',
    url: 'https://socialjustice.gov.in/public/ckeditor/upload/90101653029266.pdf',
    title: 'Pre-Matric Scholarship Scheme for Scheduled Castes and Others — scheme guidelines (PDF)',
  },
  '9': {
    name: 'NSP helpdesk',
    url: 'https://scholarships.gov.in/nsphelpdesk',
    title: 'NSP helpdesk — telephone, email and PFMS payment helpline',
  },
  '10': {
    name: 'Lok Sabha reply',
    url: 'https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU1787_ILuZEf.pdf?source=lsapps',
    title: 'Lok Sabha unstarred question 1787, July 2026 — Ministry of Minority Affairs scholarship schemes after AY 2021-22 (PDF)',
  },
};

const SOURCE_DOCS = [
  'https://scholarships.gov.in/Students',
  'https://scholarships.gov.in/All-Scholarships',
  'https://scholarships.gov.in/public/FAQ/OTR%20FAQ%20v1.4.pdf',
  'https://nsp.gov.in/dashboard',
  'https://scholarships.gov.in/public/schemeGuidelines/CSSS_GUIDLINES_07022024_updated.pdf',
  'https://scholarships.gov.in/public/FAQ/NMSSS_FAQ.pdf',
  'https://socialjustice.gov.in/writereaddata/UploadFile/PMS_for_SCs_Scheme_Guidelines.pdf',
  'https://socialjustice.gov.in/public/ckeditor/upload/90101653029266.pdf',
  'https://scholarships.gov.in/nsphelpdesk',
  'https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU1787_ILuZEf.pdf?source=lsapps',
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
          const tag = part.match(/^\[Source (\d{1,2})\]$/);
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
  ['What it is', 'One portal for central, centrally sponsored and state scholarships'],
  ['OTR', '14-digit number, free, generated with Aadhaar face authentication'],
  ['Portal opened for AY 2026-27', '1 June 2026'],
  ['Student application, most schemes', '31 December 2026'],
  ['Defective and institute verification', '15 January 2027'],
  ['District, state or ministry verification', '31 January 2027'],
  ['Money route', 'DBT through PFMS into an Aadhaar-seeded account'],
  ['What it costs', 'Free on the portal; ₹30 at a CSC for OTR and the form'],
  ['Helpline', '0120-6619540, 8 am to 8 pm'],
];

const KEY_FACTS_HI = [
  ['यह क्या है', 'केंद्रीय, केंद्र-प्रायोजित और राज्य छात्रवृत्तियों के लिए एक पोर्टल'],
  ['OTR', '14 अंकों का नंबर, मुफ़्त, आधार फेस ऑथेंटिकेशन से बनता है'],
  ['2026-27 के लिए पोर्टल खुला', '1 जून 2026'],
  ['छात्र आवेदन, अधिकांश योजनाएँ', '31 दिसंबर 2026'],
  ['डिफेक्टिव व संस्थान सत्यापन', '15 जनवरी 2027'],
  ['जिला, राज्य या मंत्रालय सत्यापन', '31 जनवरी 2027'],
  ['पैसे का रास्ता', 'PFMS से DBT, आधार-सीडेड खाते में'],
  ['खर्च', 'पोर्टल पर मुफ़्त; CSC पर OTR व फॉर्म के ₹30'],
  ['हेल्पलाइन', '0120-6619540, सुबह 8 से रात 8 बजे'],
];

const TIMELINE_EN = [
  ['Portal opens', 'Applications for AY 2026-27 begin', '1 June 2026'],
  ['Student application', 'Fresh and renewal forms, most schemes', '31 December 2026'],
  ['Defective application', 'The institute sends a form back for correction', '15 January 2027'],
  ['Institute verification (L1)', 'The Institute Nodal Officer verifies the file', '15 January 2027'],
  ['District or state verification (L2)', 'DNO, SNO or ministry officer verifies', '31 January 2027'],
  ['Top Class Education, SC and PM YASASVI College', 'Student applications closed', '11 December 2026'],
  ['NMMS', 'Institute verification closed; student card shows 31 December 2026', '30 November 2026'],
];

const TIMELINE_HI = [
  ['पोर्टल खुला', '2026-27 के लिए आवेदन शुरू', '1 जून 2026'],
  ['छात्र आवेदन', 'नए व नवीनीकरण फॉर्म, अधिकांश योजनाएँ', '31 दिसंबर 2026'],
  ['डिफेक्टिव आवेदन', 'संस्थान सुधार के लिए फॉर्म लौटाता है', '15 जनवरी 2027'],
  ['संस्थान सत्यापन (L1)', 'संस्थान नोडल अधिकारी फाइल सत्यापित करता है', '15 जनवरी 2027'],
  ['जिला या राज्य सत्यापन (L2)', 'DNO, SNO या मंत्रालय अधिकारी सत्यापित करता है', '31 जनवरी 2027'],
  ['Top Class Education, SC और PM YASASVI College', 'छात्र आवेदन बंद', '11 दिसंबर 2026'],
  ['NMMS', 'संस्थान सत्यापन बंद; छात्र कार्ड पर 31 दिसंबर 2026', '30 नवंबर 2026'],
];

const SCHEME_ROWS_EN = [
  ['NMMSS', 'Classes IX to XII in a government, aided or local body school, after the Class VIII selection test', '₹3.5 lakh', '₹12,000 a year'],
  ['Pre-matric, SC (Classes IX and X)', 'SC students studying full time', '₹2.5 lakh', '₹3,500 day scholar, ₹7,000 hosteller'],
  ['Post-matric, SC', 'SC students after Class X', '₹2.5 lakh', 'Course fees plus ₹2,500 to ₹13,500'],
  ['PM-USP CSSS', 'Above the 80th percentile in Class XII, regular degree course', '₹4.5 lakh', '₹12,000 graduation, ₹20,000 post-graduation'],
  ['AICTE, UGC and disability schemes', 'Technical, North East and disability students', 'Scheme-specific', 'Scheme-specific'],
];

const SCHEME_ROWS_HI = [
  ['NMMSS', 'सरकारी, सहायता प्राप्त या स्थानीय निकाय स्कूल में कक्षा IX से XII, कक्षा VIII की चयन परीक्षा के बाद', '₹3.5 लाख', '₹12,000 प्रति वर्ष'],
  ['प्री-मैट्रिक, SC (कक्षा IX व X)', 'पूर्णकालिक पढ़ रहे SC छात्र', '₹2.5 लाख', 'डे स्कॉलर ₹3,500, हॉस्टलर ₹7,000'],
  ['पोस्ट-मैट्रिक, SC', 'कक्षा X के बाद पढ़ रहे SC छात्र', '₹2.5 लाख', 'पाठ्यक्रम शुल्क के अतिरिक्त ₹2,500 से ₹13,500'],
  ['PM-USP CSSS', 'कक्षा XII में 80वें पर्सेंटाइल से ऊपर, नियमित डिग्री पाठ्यक्रम', '₹4.5 लाख', 'स्नातक ₹12,000, परास्नातक ₹20,000'],
  ['AICTE, UGC व दिव्यांग योजनाएँ', 'तकनीकी, पूर्वोत्तर व दिव्यांग छात्र', 'योजना के अनुसार', 'योजना के अनुसार'],
];

const POST_MATRIC_ROWS_EN = [
  ['Degree and postgraduate professional courses', '₹13,500', '₹7,000'],
  ['Other professional courses leading to a degree, diploma or certificate', '₹9,500', '₹6,500'],
  ['Graduate and postgraduate courses not in the first two groups', '₹6,000', '₹3,000'],
  ['Post-matric non-degree courses', '₹4,000', '₹2,500'],
];

const POST_MATRIC_ROWS_HI = [
  ['डिग्री व परास्नातक स्तर के व्यावसायिक पाठ्यक्रम', '₹13,500', '₹7,000'],
  ['डिग्री, डिप्लोमा या सर्टिफिकेट देने वाले अन्य व्यावसायिक पाठ्यक्रम', '₹9,500', '₹6,500'],
  ['पहले दो समूहों से बाहर के स्नातक व परास्नातक पाठ्यक्रम', '₹6,000', '₹3,000'],
  ['पोस्ट-मैट्रिक गैर-डिग्री पाठ्यक्रम', '₹4,000', '₹2,500'],
];

const NUMBERS_ROWS_EN = [
  ['Schemes onboarded for AY 2025-26', '160'],
  ['Central ministries and departments', '16'],
  ['States and union territories onboarded', '23'],
  ['KYC-approved institutes', '2.95 lakh'],
  ['Applications received', '26,01,166'],
  ['Applications verified', '22,54,249'],
  ['Amount disbursed', '₹20,813.72 crore'],
];

const NUMBERS_ROWS_HI = [
  ['2025-26 सत्र के लिए जुड़ी योजनाएँ', '160'],
  ['केंद्रीय मंत्रालय व विभाग', '16'],
  ['जुड़े राज्य व केंद्रशासित प्रदेश', '23'],
  ['KYC-स्वीकृत संस्थान', '2.95 लाख'],
  ['प्राप्त आवेदन', '26,01,166'],
  ['सत्यापित आवेदन', '22,54,249'],
  ['वितरित राशि', '₹20,813.72 करोड़'],
];

const MYTHS_EN = [
  '“OTR costs money, so pay an agent.” Generating OTR is free on the portal; a CSC may charge ₹30 for the reference number, biometric authentication, OTR and the complete application form together. [Source 3]',
  '“Once OTR is made, my scholarship is sanctioned.” OTR only registers you; you still have to file the scheme’s application within its dates, and the institute and then the district or state officer still have to verify it. [Source 1] [Source 2]',
  '“I can hold two merit scholarships.” From AY 2026-27 a student may apply for one merit-based scheme and one or more welfare-based schemes, and CSSS separately bars any other merit scholarship, state scholarship, fee waiver or reimbursement. [Source 1] [Source 5]',
  '“The money can go to my father’s account.” The scholarship is paid by DBT into the student’s own Aadhaar-seeded account, and CSSS requires the account to be in the student’s name. [Source 5]',
  '“Once the school verifies the form, the money is cleared.” Verification runs at two levels — the institute first, then the district, state or ministry nodal officer — and payment is released only after both. [Source 5]',
  '“NSP pays one fixed amount to every student.” NSP is only the platform; each scheme carries its own rate, income ceiling and conditions. [Source 2]',
  '“The minority pre-matric and post-matric schemes are still open on NSP.” The Ministry of Minority Affairs schemes ran up to AY 2021-22 and were not approved beyond it, so do not pay anyone who promises them. [Source 10]',
];

const MYTHS_HI = [
  '“OTR पर पैसा लगता है, इसलिए एजेंट को दें।” पोर्टल पर OTR बनाना मुफ़्त है; CSC संदर्भ नंबर, बायोमेट्रिक प्रमाणीकरण, OTR और पूरा आवेदन फॉर्म मिलाकर ₹30 ले सकता है। [Source 3]',
  '“OTR बन गया तो छात्रवृत्ति मंज़ूर हो गई।” OTR केवल पंजीकरण है; योजना का आवेदन तय तिथि के भीतर भरना होता है, और संस्थान तथा उसके बाद जिला या राज्य अधिकारी को उसे सत्यापित करना होता है। [Source 1] [Source 2]',
  '“दो मेरिट छात्रवृत्तियाँ साथ ले सकते हैं।” 2026-27 से एक मेरिट-आधारित और एक या अधिक कल्याणकारी योजनाओं के लिए आवेदन हो सकता है, और CSSS अलग से किसी अन्य मेरिट छात्रवृत्ति, राज्य छात्रवृत्ति, फीस माफी या प्रतिपूर्ति को मना करता है। [Source 1] [Source 5]',
  '“पैसा पिता के खाते में जा सकता है।” छात्रवृत्ति DBT से छात्र के अपने आधार-सीडेड खाते में जाती है, और CSSS में खाता छात्र के नाम पर होना ज़रूरी है। [Source 5]',
  '“स्कूल ने सत्यापित कर दिया तो पैसा पक्का।” सत्यापन दो स्तरों पर होता है — पहले संस्थान, फिर जिला, राज्य या मंत्रालय का नोडल अधिकारी — और भुगतान दोनों के बाद जारी होता है। [Source 5]',
  '“NSP हर छात्र को एक तय रकम देता है।” NSP केवल प्लेटफॉर्म है; हर योजना की अपनी दर, आय सीमा और शर्तें हैं। [Source 2]',
  '“अल्पसंख्यक प्री-मैट्रिक व पोस्ट-मैट्रिक योजनाएँ NSP पर अब भी चल रही हैं।” अल्पसंख्यक कार्य मंत्रालय की योजनाएँ 2021-22 सत्र तक चलीं और उसके आगे स्वीकृत नहीं हुईं, इसलिए ऐसा वादा करने वाले किसी व्यक्ति को पैसे न दें। [Source 10]',
];

const DOC_GROUPS_EN = [
  {
    title: 'Before OTR can be generated',
    base: 0,
    items: [
      'An active mobile number, linked to your Aadhaar, for the OTP and for the face-authentication reference number.',
      'Your Aadhaar number; where none has been issued, the Aadhaar enrolment ID, or a parent’s or guardian’s Aadhaar if the student is a minor.',
      'An Android phone with the NSP OTR app and the AadhaarFaceRD app installed, or a visit to a CSC for biometric authentication.',
      'Bank passbook or statement showing the account number and IFSC, to check the Aadhaar seeding status in the OTR profile.',
    ],
  },
  {
    title: 'With the scholarship application',
    base: 4,
    items: [
      'Income certificate from the competent authority — Tehsildar, SDM or revenue officer — for the ceiling that applies: ₹2.5 lakh for most schemes, ₹3.5 lakh for NMMSS, ₹4.5 lakh for CSSS.',
      'Caste or category certificate for SC, ST, OBC, EBC or DNT, where you are applying in that category.',
      'Previous examination marksheet — the Class X or Class XII result for a fresh application, and the last annual result for renewal.',
      'Bonafide certificate and current fee receipt from the institute, whose UDISE+ or AISHE code must be registered on NSP.',
    ],
  },
  {
    title: 'Before verification and payment',
    base: 8,
    items: [
      'Passbook or cancelled cheque in the student’s own name, with the account active, not dormant, and seeded with Aadhaar for DBT.',
      'UDID card or disability certificate for the disability-specific schemes, and AICTE or institute proof where the scheme asks for it.',
    ],
  },
];

const DOC_GROUPS_HI = [
  {
    title: 'OTR बनाने से पहले',
    base: 0,
    items: [
      'सक्रिय मोबाइल नंबर, जो आधार से जुड़ा हो — OTP और फेस ऑथेंटिकेशन के संदर्भ नंबर के लिए।',
      'आपका आधार नंबर; न मिला हो तो आधार नामांकन आईडी (EID) या, नाबालिग छात्र के लिए, माता-पिता/अभिभावक का आधार।',
      'NSP OTR ऐप और AadhaarFaceRD ऐप वाला एंड्रॉयड फोन, या बायोमेट्रिक प्रमाणीकरण के लिए CSC पर जाना।',
      'बैंक पासबुक या स्टेटमेंट, जिसमें खाता संख्या और IFSC हो — OTR प्रोफाइल में आधार सीडिंग स्थिति देखने के लिए।',
    ],
  },
  {
    title: 'छात्रवृत्ति आवेदन के साथ',
    base: 4,
    items: [
      'सक्षम अधिकारी — तहसीलदार, SDM या राजस्व अधिकारी — से आय प्रमाण पत्र, उस सीमा के लिए जो लागू है: अधिकांश योजनाओं में ₹2.5 लाख, NMMSS में ₹3.5 लाख, CSSS में ₹4.5 लाख।',
      'जाति या श्रेणी प्रमाण पत्र — SC, ST, OBC, EBC या DNT — अगर उसी श्रेणी में आवेदन कर रहे हैं।',
      'पिछली परीक्षा की अंकतालिका — नए आवेदन में कक्षा X या XII का परिणाम, नवीनीकरण में पिछले वर्ष का परिणाम।',
      'संस्थान से बोनाफाइड प्रमाण पत्र और वर्तमान फीस रसीद, जिसका UDISE+ या AISHE कोड NSP पर पंजीकृत होना चाहिए।',
    ],
  },
  {
    title: 'सत्यापन और भुगतान से पहले',
    base: 8,
    items: [
      'छात्र के अपने नाम की पासबुक या कैंसिल चेक, खाता सक्रिय, डॉर्मेंट नहीं, और DBT के लिए आधार से सीडेड।',
      'दिव्यांगता से जुड़ी योजनाओं के लिए UDID कार्ड या दिव्यांगता प्रमाण पत्र, और जहाँ योजना माँगे वहाँ AICTE या संस्थान का प्रमाण।',
    ],
  },
];

const STEPS_EN = [
  {
    head: 'Step 1. Generate the OTR number.',
    body: 'Register an active mobile number on the NSP OTR page or app, complete Aadhaar e-KYC with the Aadhaar-linked mobile, and finish face authentication in the NSP OTR app with the AadhaarFaceRD service. The 14-digit OTR is generated only after that, and it stays valid for the whole academic career. [Source 1] [Source 3]',
  },
  {
    head: 'Step 2. Log in with the OTR and pick the scheme.',
    body: 'Your name, date of birth and photograph come from the OTR, so you only fill the scheme-specific part. Check the scheme card on the portal for its own dates before you start, because they are not the same for every scheme. [Source 2]',
  },
  {
    head: 'Step 3. Upload the papers and final submit.',
    body: 'Category, income and previous-result documents go in here, and the bank details must match the student’s own Aadhaar-seeded account. Once you final submit, the form moves to the institute and cannot be edited — before that, almost every field can still be changed. [Source 6]',
  },
  {
    head: 'Step 4. Institute verification at L1.',
    body: 'The Institute Nodal Officer verifies the file inside the institute window. If something is wrong the application is marked defective and sent back; it has to be corrected inside the defective-application window or the year is lost. [Source 2]',
  },
  {
    head: 'Step 5. District, state or ministry verification at L2.',
    body: 'The district nodal officer, state nodal officer or the ministry verifies next, and only after that does the scheme sanction the scholarship. Both stages show in your login, so you can see exactly where the file is sitting. [Source 2] [Source 5]',
  },
  {
    head: 'Step 6. Payment by DBT, and tracking it.',
    body: 'The sanctioned amount is credited through PFMS into the Aadhaar-seeded bank account. Track it with Know Your Payment on the PFMS portal, using the Aadhaar number, the bank account number or the NSP application ID. [Source 5] [Source 9]',
  },
];

const STEPS_HI = [
  {
    head: 'चरण 1. OTR नंबर बनाएँ।',
    body: 'NSP OTR पेज या ऐप पर सक्रिय मोबाइल नंबर पंजीकृत करें, आधार से जुड़े मोबाइल से आधार ई-केवाईसी पूरी करें, और NSP OTR ऐप में AadhaarFaceRD सेवा के साथ फेस ऑथेंटिकेशन करें। 14 अंकों का OTR इसके बाद ही बनता है और पूरे शैक्षणिक जीवन तक मान्य रहता है। [Source 1] [Source 3]',
  },
  {
    head: 'चरण 2. OTR से लॉगिन कर योजना चुनें।',
    body: 'नाम, जन्मतिथि और फोटो OTR से आ जाते हैं, इसलिए केवल योजना वाला हिस्सा भरना होता है। शुरू करने से पहले पोर्टल पर उस योजना की अपनी तिथियाँ देखें, क्योंकि सभी योजनाओं की तिथियाँ एक जैसी नहीं हैं। [Source 2]',
  },
  {
    head: 'चरण 3. दस्तावेज़ अपलोड कर फाइनल सबमिट करें।',
    body: 'श्रेणी, आय और पिछले परिणाम के दस्तावेज़ यहाँ लगते हैं, और बैंक विवरण छात्र के अपने आधार-सीडेड खाते से मेल खाना चाहिए। फाइनल सबमिट के बाद फॉर्म संस्थान के पास चला जाता है और उसमें बदलाव नहीं हो सकता — उससे पहले लगभग हर जानकारी बदली जा सकती है। [Source 6]',
  },
  {
    head: 'चरण 4. संस्थान सत्यापन, L1।',
    body: 'संस्थान नोडल अधिकारी तय अवधि में फाइल सत्यापित करता है। कुछ गलत मिलने पर आवेदन डिफेक्टिव चिह्नित होकर लौटता है; उसे डिफेक्टिव विंडो के भीतर ठीक करना होता है, वरना वह साल चला जाता है। [Source 2]',
  },
  {
    head: 'चरण 5. जिला, राज्य या मंत्रालय सत्यापन, L2।',
    body: 'इसके बाद जिला नोडल अधिकारी, राज्य नोडल अधिकारी या मंत्रालय सत्यापन करता है, और तभी योजना छात्रवृत्ति मंज़ूर करती है। दोनों स्तर आपके लॉगिन में दिखते हैं, इसलिए पता रहता है कि फाइल कहाँ रुकी है। [Source 2] [Source 5]',
  },
  {
    head: 'चरण 6. DBT से भुगतान, और उसकी ट्रैकिंग।',
    body: 'मंज़ूर राशि PFMS के जरिए आधार-सीडेड बैंक खाते में आती है। PFMS पोर्टल के Know Your Payment पर आधार नंबर, बैंक खाता संख्या या NSP आवेदन आईडी से उसे ट्रैक करें। [Source 5] [Source 9]',
  },
];

const ELIGIBLE_EN = [
  'Studying in a recognised school, college, ITI, polytechnic or university whose institute is registered on NSP with a UDISE+ or AISHE code. [Source 1]',
  'Meeting the chosen scheme’s own conditions — category, income ceiling, minimum marks and course type; NSP itself only hosts the schemes. [Source 2]',
  'Family income within the ceiling: ₹2.5 lakh for most pre-matric and post-matric schemes, ₹3.5 lakh for NMMSS and ₹4.5 lakh for CSSS. [Source 5] [Source 6] [Source 7]',
  'An Aadhaar number, or an Aadhaar enrolment ID where none has been issued, and an active mobile number linked to it. [Source 3]',
  'A bank account in the student’s own name, active and seeded with Aadhaar, for the DBT payment. [Source 5]',
  'For CSSS, above the 80th percentile of successful Class XII candidates in the relevant stream, and a regular degree course — not distance, correspondence or diploma. [Source 5]',
  'For renewal, a pass in the previous year and, under CSSS, at least 50% marks and 75% attendance. [Source 5]',
];

const ELIGIBLE_HI = [
  'मान्यता प्राप्त स्कूल, कॉलेज, आईटीआई, पॉलिटेक्निक या यूनिवर्सिटी में पढ़ाई, जिसका संस्थान NSP पर UDISE+ या AISHE कोड के साथ पंजीकृत हो। [Source 1]',
  'चुनी गई योजना की अपनी शर्तें पूरी हों — श्रेणी, आय सीमा, न्यूनतम अंक और पाठ्यक्रम का प्रकार; NSP तो केवल योजनाओं को होस्ट करता है। [Source 2]',
  'पारिवारिक आय सीमा के भीतर: अधिकांश प्री-मैट्रिक व पोस्ट-मैट्रिक योजनाओं में ₹2.5 लाख, NMMSS में ₹3.5 लाख और CSSS में ₹4.5 लाख। [Source 5] [Source 6] [Source 7]',
  'आधार नंबर, या न मिला हो तो आधार नामांकन आईडी, और उससे जुड़ा सक्रिय मोबाइल नंबर। [Source 3]',
  'DBT भुगतान के लिए छात्र के अपने नाम का बैंक खाता, जो सक्रिय और आधार से सीडेड हो। [Source 5]',
  'CSSS के लिए संबंधित स्ट्रीम में कक्षा XII के उत्तीर्ण छात्रों के 80वें पर्सेंटाइल से ऊपर, और नियमित डिग्री पाठ्यक्रम — दूरस्थ, पत्राचार या डिप्लोमा नहीं। [Source 5]',
  'नवीनीकरण के लिए पिछला वर्ष पास, और CSSS में कम से कम 50% अंक तथा 75% उपस्थिति। [Source 5]',
];

const NOT_ELIGIBLE_EN = [
  'No OTR number — the portal does not accept a scholarship application without one. [Source 1]',
  'Two merit-based scholarships in the same academic year; from AY 2026-27 one merit-based scheme plus one or more welfare-based schemes is allowed. [Source 1]',
  'Distance, correspondence or diploma study under CSSS, and students who took a drop after Class XII. [Source 5]',
  'Family income above the scheme’s ceiling, or no income certificate from the competent authority. [Source 5] [Source 6]',
  'Already holding another merit scholarship, state scholarship, fee waiver or fee reimbursement, where the scheme bars it. [Source 5]',
  'An application filed after the scheme’s closing date, or left unverified by the institute within its window. [Source 2]',
];

const NOT_ELIGIBLE_HI = [
  'OTR नंबर नहीं — पोर्टल उसके बिना छात्रवृत्ति आवेदन स्वीकार नहीं करता। [Source 1]',
  'एक ही सत्र में दो मेरिट-आधारित छात्रवृत्तियाँ; 2026-27 से एक मेरिट-आधारित और एक या अधिक कल्याणकारी योजनाएँ मान्य हैं। [Source 1]',
  'CSSS में दूरस्थ, पत्राचार या डिप्लोमा पढ़ाई, और कक्षा XII के बाद ड्रॉप लेने वाले छात्र। [Source 5]',
  'योजना की सीमा से अधिक पारिवारिक आय, या सक्षम अधिकारी से आय प्रमाण पत्र नहीं। [Source 5] [Source 6]',
  'पहले से कोई अन्य मेरिट छात्रवृत्ति, राज्य छात्रवृत्ति, फीस माफी या फीस प्रतिपूर्ति, जहाँ योजना उसे मना करती है। [Source 5]',
  'योजना की अंतिम तिथि के बाद भरा गया आवेदन, या जिसे संस्थान ने अपनी अवधि में सत्यापित नहीं किया। [Source 2]',
];

const SOURCES_LIST_EN = [
  'National Scholarship Portal — students page: OTR, the one merit-based plus welfare-based rule for AY 2026-27, and the portal opening date (scholarships.gov.in).',
  'NSP — Schemes on NSP: every scheme with its opening, student application, defective verification, institute and DNO/SNO/MNO closing dates (scholarships.gov.in/All-Scholarships).',
  'NSP — Frequently asked questions on One-Time Registration, version 1.4: OTR rules, face authentication, mobile number change and the ₹30 CSC charge (PDF).',
  'NSP dashboard, AY 2025-26: 16 ministries and departments, 160 onboarded schemes, 23 states and UTs, 2.95 lakh KYC-approved institutes, 26,01,166 applications received, 22,54,249 verified and ₹20,813.72 crore disbursed (nsp.gov.in/dashboard).',
  'Ministry of Education — PM-USP Central Sector Scheme of Scholarship for College and University Students: 82,000 fresh slots, ₹12,000 and ₹20,000 rates, ₹4.5 lakh income limit, 80th percentile and renewal conditions (PDF).',
  'Ministry of Education — National Means-cum-Merit Scholarship Scheme FAQ: ₹12,000 a year, ₹3.5 lakh income limit, Class VII marks, the MAT and SAT selection test and Classes IX to XII (PDF).',
  'Department of Social Justice and Empowerment — Post-Matric Scholarship for SC students: scheme guidelines with the course-group academic allowance table and the ₹2.5 lakh income ceiling (PDF).',
  'Department of Social Justice and Empowerment — Pre-Matric Scholarship for SCs and Others: component-wise eligibility and the ₹3,500, ₹7,000 and ₹8,000 academic allowances (PDF).',
  'NSP helpdesk — 0120-6619540 from 8 am to 8 pm and helpdesk@nsp.gov.in; PFMS payment helpline 1800 118 111 (scholarships.gov.in/nsphelpdesk).',
  'Ministry of Minority Affairs — Lok Sabha unstarred question 1787, July 2026: the pre-matric, post-matric and merit-cum-means minority schemes were not approved beyond AY 2021-22 (sansad.in, PDF).',
];

const SOURCES_LIST_HI = [
  'राष्ट्रीय छात्रवृत्ति पोर्टल — छात्र पेज: OTR, 2026-27 के लिए एक मेरिट-आधारित व कल्याणकारी योजना का नियम, और पोर्टल खुलने की तिथि (scholarships.gov.in)।',
  'NSP — Schemes on NSP: हर योजना के खुलने, छात्र आवेदन, डिफेक्टिव सत्यापन, संस्थान और DNO/SNO/MNO की अंतिम तिथियाँ (scholarships.gov.in/All-Scholarships)।',
  'NSP — वन-टाइम रजिस्ट्रेशन पर अक्सर पूछे जाने वाले सवाल, संस्करण 1.4: OTR नियम, फेस ऑथेंटिकेशन, मोबाइल नंबर बदलना और CSC का ₹30 शुल्क (PDF)।',
  'NSP डैशबोर्ड, सत्र 2025-26: 16 मंत्रालय व विभाग, 160 जुड़ी योजनाएँ, 23 राज्य व केंद्रशासित प्रदेश, 2.95 लाख KYC-स्वीकृत संस्थान, 26,01,166 प्राप्त आवेदन, 22,54,249 सत्यापित और ₹20,813.72 करोड़ वितरित (nsp.gov.in/dashboard)।',
  'शिक्षा मंत्रालय — PM-USP सेंट्रल सेक्टर स्कॉलरशिप फॉर कॉलेज एंड यूनिवर्सिटी स्टूडेंट्स: 82,000 नई सीटें, ₹12,000 व ₹20,000 की दरें, ₹4.5 लाख आय सीमा, 80वाँ पर्सेंटाइल और नवीनीकरण की शर्तें (PDF)।',
  'शिक्षा मंत्रालय — राष्ट्रीय साधन-सह-मेधा छात्रवृत्ति (NMMSS) FAQ: ₹12,000 प्रति वर्ष, ₹3.5 लाख आय सीमा, कक्षा VII के अंक, MAT व SAT चयन परीक्षा और कक्षा IX से XII (PDF)।',
  'सामाजिक न्याय एवं अधिकारिता विभाग — SC छात्रों के लिए पोस्ट-मैट्रिक छात्रवृत्ति: पाठ्यक्रम-समूह वाली शैक्षणिक भत्ता तालिका और ₹2.5 लाख आय सीमा के साथ दिशानिर्देश (PDF)।',
  'सामाजिक न्याय एवं अधिकारिता विभाग — SC व अन्य के लिए प्री-मैट्रिक छात्रवृत्ति: घटक-वार पात्रता और ₹3,500, ₹7,000 तथा ₹8,000 के शैक्षणिक भत्ते (PDF)।',
  'NSP हेल्पडेस्क — सुबह 8 से रात 8 बजे तक 0120-6619540 और helpdesk@nsp.gov.in; PFMS भुगतान हेल्पलाइन 1800 118 111 (scholarships.gov.in/nsphelpdesk)।',
  'अल्पसंख्यक कार्य मंत्रालय — लोकसभा अतारांकित प्रश्न 1787, जुलाई 2026: प्री-मैट्रिक, पोस्ट-मैट्रिक और मेरिट-कम-मीन्स अल्पसंख्यक योजनाएँ 2021-22 के आगे स्वीकृत नहीं हुईं (sansad.in, PDF)।',
];

export default function NspView({ scheme, initialLang }: NspViewProps) {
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
    (s) => s.id !== scheme.id && s.category === 'scholarships'
  ).slice(0, 3);

  const faqs = isHi ? scheme.faqs_hi : scheme.faqs_en;
  const keyFacts = isHi ? KEY_FACTS_HI : KEY_FACTS_EN;
  const timeline = isHi ? TIMELINE_HI : TIMELINE_EN;
  const schemeRows = isHi ? SCHEME_ROWS_HI : SCHEME_ROWS_EN;
  const postMatricRows = isHi ? POST_MATRIC_ROWS_HI : POST_MATRIC_ROWS_EN;
  const docGroups = isHi ? DOC_GROUPS_HI : DOC_GROUPS_EN;
  const steps = isHi ? STEPS_HI : STEPS_EN;
  const eligible = isHi ? ELIGIBLE_HI : ELIGIBLE_EN;
  const notEligible = isHi ? NOT_ELIGIBLE_HI : NOT_ELIGIBLE_EN;
  const numbersRows = isHi ? NUMBERS_ROWS_HI : NUMBERS_ROWS_EN;
  const myths = isHi ? MYTHS_HI : MYTHS_EN;
  const sources = isHi ? SOURCES_LIST_HI : SOURCES_LIST_EN;
  const problems = isHi ? scheme.commonProblems_hi : scheme.commonProblems_en;

  const tocItems = isHi
    ? [
        { id: 'dates', label: 'तिथियाँ और एक-योजना नियम' },
        { id: 'otr', label: 'OTR: सबसे पहले ज़रूरी नंबर' },
        { id: 'amounts', label: 'कौन सी योजना कितना देती है' },
        { id: 'eligibility', label: 'कौन पात्र है' },
        { id: 'how-to-apply', label: 'OTR से भुगतान तक' },
        { id: 'documents', label: 'दस्तावेज़ व प्रिंट पर्ची' },
        { id: 'stuck', label: 'पैसा कहाँ अटकता है' },
        { id: 'numbers', label: 'पोर्टल के आँकड़े' },
        { id: 'myths', label: 'जो बातें गलत बताई जाती हैं' },
        { id: 'faq', label: 'अक्सर पूछे जाने वाले सवाल' },
        { id: 'sources', label: 'स्रोत' },
      ]
    : [
        { id: 'dates', label: 'Dates and the one-scheme rule' },
        { id: 'otr', label: 'OTR: the number you need first' },
        { id: 'amounts', label: 'What each scheme pays' },
        { id: 'eligibility', label: 'Who is eligible' },
        { id: 'how-to-apply', label: 'From OTR to payment' },
        { id: 'documents', label: 'Documents and printable slip' },
        { id: 'stuck', label: 'Why the money gets stuck' },
        { id: 'numbers', label: 'Portal figures' },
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
                ? 'राष्ट्रीय छात्रवृत्ति पोर्टल: OTR, अंतिम तिथि, दस्तावेज़ और भुगतान स्थिति'
                : 'National Scholarship Portal: OTR, Last Date, Documents and Payment Status'}
            </h1>

            <AuthorByline lang={isHi ? 'hi' : 'en'} />

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="NSP केंद्रीय, केंद्र-प्रायोजित और राज्य छात्रवृत्तियों की एक खिड़की है: एक मुफ़्त 14 अंकों का OTR, एक आवेदन, दो स्तरों का सत्यापन, और आधार-सीडेड बैंक खाते में सीधा भुगतान। सत्र 2025-26 में इस पर 16 मंत्रालयों व विभागों की 160 योजनाएँ थीं। [Source 1] [Source 4]" />
                  </p>
                  <p>
                    <RichInline text="पैसा आएगा या नहीं, यह दो बातों से तय होता है — योजना के अपने नियम (श्रेणी, आय सीमा, अंक) और सबमिट के बाद की कागज़ी प्रक्रिया, क्योंकि संस्थान और उसके बाद जिला या राज्य नोडल अधिकारी को तय अवधि में फाइल सत्यापित करनी होती है। बिना सत्यापन वाला आवेदन रद्द नहीं होता, वह बस वहीं रुक जाता है। [Source 2] [Source 5]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="NSP is the single window for central, centrally sponsored and state scholarships: one free 14-digit OTR number, one application, two levels of verification and payment straight into an Aadhaar-seeded bank account. For AY 2025-26 it carried 160 schemes from 16 ministries and departments. [Source 1] [Source 4]" />
                  </p>
                  <p>
                    <RichInline text="Whether the money comes down to two things: the scheme’s own rules — category, income ceiling, marks — and the paperwork after you submit, because the institute and then the district or state nodal officer must verify the file inside fixed windows. An unverified application is not rejected; it simply stops. [Source 2] [Source 5]" />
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
                  ? 'तिथियाँ हर योजना में अलग हैं। कुछ योजनाएं 11 दिसंबर 2026 को छात्रों के लिए बंद हुईं, और NMMS में छात्र आवेदन 31 दिसंबर 2026 तक लिखा है लेकिन संस्थान सत्यापन 30 नवंबर 2026 को बंद हो गया है। कुछ भी तय करने से पहले पोर्टल पर अपनी योजना का कार्ड खोलें।'
                  : 'Dates differ by scheme. Some schemes closed for students on 11 December 2026, and NMMS shows 31 December 2026 for students but its institute verification closed on 30 November 2026. Open your scheme’s card on the portal before you plan anything.'}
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

          {/* Dates and rule */}
          <section id="dates" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'तिथियाँ: हर योजना की अपनी अलग' : 'Dates: each scheme keeps its own'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'सत्र 2026-27 के लिए पोर्टल 1 जून 2026 से खुला है। अधिकांश योजनाओं में छात्र आवेदन 31 दिसंबर 2026 तक, डिफेक्टिव आवेदन व संस्थान सत्यापन 15 जनवरी 2027 तक, और जिला/राज्य/मंत्रालय सत्यापन 31 जनवरी 2027 तक चलता है। [Source 1] [Source 2]'
                    : 'The portal has been open for AY 2026-27 since 1 June 2026. Most schemes take student applications until 31 December 2026, defective applications and institute verification run to 15 January 2027, and district, state or ministry verification to 31 January 2027. [Source 1] [Source 2]'
                }
              />
            </p>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[560px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'चरण' : 'Stage'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'क्या होता है' : 'What happens'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'तिथि' : 'Date'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {timeline.map(([stage, what, date], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{stage}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{what}</td>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white tabular-nums whitespace-nowrap">{date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed pt-1">
              <RichInline
                text={
                  isHi
                    ? '2026-27 से एक छात्र एक मेरिट-आधारित छात्रवृत्ति और एक या अधिक कल्याणकारी योजनाओं के लिए आवेदन कर सकता है, बशर्ते योजना की पात्रता पूरी हो। [Source 1] पोर्टल हर योजना पर यह लिखता है — जैसे CSSS, NMMSS और PM YASASVI मेरिट-आधारित हैं, वहीं AICTE Saksham और दिव्यांग योजनाएँ कल्याणकारी हैं। [Source 2]'
                    : 'From AY 2026-27 a student may apply for one merit-based scholarship and one or more welfare-based schemes, as per eligibility. [Source 1] The portal labels every scheme — CSSS, NMMSS and PM YASASVI are merit based, while AICTE Saksham and the disability schemes are welfare based. [Source 2]'
                }
              />
            </p>
          </section>

          {/* OTR */}
          <section id="otr" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'OTR: 14 अंकों का नंबर, जिसके बिना आवेदन नहीं' : 'OTR: the 14-digit number you cannot skip'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'NSP नए उपयोगकर्ता से सीधे छात्रवृत्ति फॉर्म नहीं लेता। पहले वन-टाइम रजिस्ट्रेशन नंबर बनता है — 14 अंक, आधार या आधार नामांकन आईडी पर जारी, पूरे शैक्षणिक जीवन के लिए मान्य और मुफ़्त। [Source 1] [Source 3]'
                    : 'NSP does not take a scholarship form from a new user. First you generate a One-Time Registration number — 14 digits, issued against your Aadhaar or Aadhaar enrolment ID, valid for the whole academic career and free. [Source 1] [Source 3]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'रास्ता यह है: सक्रिय मोबाइल नंबर और आधार से जुड़ा मोबाइल, OTR पेज या ऐप पर आधार ई-केवाईसी, और फिर NSP OTR ऐप में AadhaarFaceRD सेवा के साथ फेस ऑथेंटिकेशन। फेस ऑथेंटिकेशन सफल होने के बाद ही OTR बनता है; उससे पहले आपके पास केवल संदर्भ नंबर होता है। [Source 3]'
                    : 'The route is: an active mobile number and an Aadhaar-linked mobile, Aadhaar e-KYC on the OTR page or app, and then face authentication in the NSP OTR app with the AadhaarFaceRD service. OTR is generated only after the face authentication succeeds; until then you hold a reference number. [Source 3]'
                }
              />
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 list-disc pl-5">
              {(isHi
                ? [
                    'OTR सभी NSP सेवाओं के लिए अनिवार्य है, केवल छात्रवृत्ति के लिए नहीं; यही वह यूज़रनेम है जिससे लॉगिन होता है। [Source 3]',
                    'OTR का कोई शुल्क नहीं है। CSC पूरे काम का ₹30 ले सकता है — संदर्भ नंबर, बायोमेट्रिक प्रमाणीकरण, OTR और पूरा आवेदन फॉर्म। [Source 3]',
                    'अगर आधार में बायोमेट्रिक लॉक है तो फेस ऑथेंटिकेशन विफल होता है; mAadhaar या My Aadhaar में उसे अनलॉक करें और स्थिति Unlocked दिखने पर ही दोबारा कोशिश करें। [Source 1]',
                    'नाबालिग माता-पिता या अभिभावक के आधार पर पंजीकरण कर सकता है; 18 वर्ष पूरे होने पर अपना आधार अपडेट कर फिर ई-केवाईसी करना होता है, वरना स्थिति pending रहती है। [Source 3]',
                    'नामांकन आईडी (EID) से बने OTR में एक माह के भीतर आधार संख्या अपडेट करनी होती है, वरना OTR निलंबित हो सकता है। [Source 3]',
                    'OTR का मोबाइल नंबर आधार ओटीपी प्रमाणीकरण के बाद बदला जा सकता है; नाम व अन्य प्रोफाइल विवरण Update Profile में बदलते हैं। [Source 3]',
                  ]
                : [
                    'OTR is mandatory for all NSP services, not only for scholarships; it is the username you log in with. [Source 3]',
                    'There is no fee for OTR. A CSC may charge ₹30 for the entire job — reference number, biometric authentication, OTR and the complete application form. [Source 3]',
                    'If the biometrics are locked in your Aadhaar, face authentication fails; unlock them in mAadhaar or My Aadhaar and retry only when the status shows Unlocked. [Source 1]',
                    'A minor can register on a parent’s or guardian’s Aadhaar; on turning 18 the student must update their own Aadhaar and complete e-KYC again, or the status stays pending. [Source 3]',
                    'An OTR made on an enrolment ID must be updated with the Aadhaar number within a month, or the OTR can be suspended. [Source 3]',
                    'The mobile number on the OTR can be changed after Aadhaar OTP authentication; the name and other profile details are edited under Update Profile. [Source 3]',
                  ]
              ).map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
          </section>

          {/* Amounts */}
          <section id="amounts" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कौन सी योजना कितना देती है' : 'What each scheme pays'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'रकम योजना तय करती है, NSP नहीं। नीचे वही योजनाएँ हैं जिनके बारे में छात्र सबसे ज़्यादा पूछते हैं। [Source 5] [Source 6] [Source 7]'
                    : 'The scheme sets the amount, not NSP. These are the ones students ask about most. [Source 5] [Source 6] [Source 7]'
                }
              />
            </p>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[680px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'योजना' : 'Scheme'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'किसके लिए' : 'Who it is for'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'आय सीमा' : 'Income ceiling'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'कितना' : 'What it pays'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {schemeRows.map(([name, who, income, amount], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{name}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{who}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 whitespace-nowrap">{income}</td>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">{amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm font-bold text-slate-900 dark:text-white pt-2">
              {isHi ? 'पोस्ट-मैट्रिक SC: शुल्क के ऊपर शैक्षणिक भत्ता, प्रति वर्ष' : 'Post-matric SC: academic allowance on top of fees, per year'}
            </p>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[520px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'पाठ्यक्रम समूह' : 'Course group'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'हॉस्टलर' : 'Hosteller'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'डे स्कॉलर' : 'Day scholar'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {postMatricRows.map(([group, hosteller, day], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{group}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 tabular-nums">{hosteller}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 tabular-nums">{day}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'दिव्यांग छात्रों को 10% अतिरिक्त भत्ता मिलता है, और पत्राचार या ऑनलाइन पाठ्यक्रमों में शैक्षणिक भत्ता नहीं मिलता। पोस्ट-मैट्रिक SC में आय सीमा ₹2.5 लाख है। [Source 7]'
                    : 'Divyang students get a 10% extra allowance, and students in correspondence or online courses do not get the academic allowance. Post-matric SC has an income ceiling of ₹2.5 lakh. [Source 7]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'प्री-मैट्रिक SC, कक्षा IX व X में डे स्कॉलर को ₹3,500 और हॉस्टलर को ₹7,000 का एकीकृत शैक्षणिक भत्ता मिलता है। दूसरा घटक — मैनुअल स्कैवेंजर, चमड़ा कारीगर, कचरा बीनने वाले और खतरनाक सफाई कामगारों के बच्चों के लिए — बिना आय सीमा के है और कक्षा III से X तक ₹8,000 देता है। [Source 8]'
                    : 'Pre-matric for SC students in Classes IX and X pays a consolidated academic allowance of ₹3,500 to day scholars and ₹7,000 to hostellers. The second component — for children of manual scavengers, tanners, flayers, waste pickers and hazardous cleaning workers — has no income ceiling and pays ₹8,000 for Classes III to X. [Source 8]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'CSSS में हर साल 82,000 नई सीटें हैं, जिनमें आधी लड़कियों के लिए; स्नातक के पहले तीन वर्ष ₹12,000 प्रति वर्ष, परास्नातक में ₹20,000, और पाँच वर्षीय या इंटीग्रेटेड पाठ्यक्रम के चौथे-पाँचवें वर्ष ₹20,000। B.Tech और B.E. में तीन वर्ष ₹12,000 और चौथे वर्ष ₹20,000। [Source 5]'
                    : 'CSSS has 82,000 fresh slots a year, half reserved for girls; ₹12,000 a year for the first three years of graduation, ₹20,000 at post-graduation, and ₹20,000 in the fourth and fifth year of a five-year or integrated course. B.Tech and B.E. students get ₹12,000 for three years and ₹20,000 in the fourth. [Source 5]'
                }
              />
            </p>
          </section>

          {/* Eligibility */}
          <section id="eligibility" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कौन पात्र है, और कौन नहीं' : 'Who is eligible, and who is not'}
            </h2>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {isHi ? 'पात्रता की शर्तें' : 'Eligible if'}
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 list-disc pl-5">
              {eligible.map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
            <p className="text-sm font-bold text-slate-900 dark:text-white pt-2">
              {isHi ? 'जो पात्र नहीं हैं' : 'Not eligible'}
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 list-disc pl-5">
              {notEligible.map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60">
              <Info className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {isHi
                  ? 'कई योजनाओं में शर्तें राज्य तय करता है, खासकर प्री-मैट्रिक और पोस्ट-मैट्रिक में, क्योंकि वे केंद्र-प्रायोजित हैं। अपने राज्य का नोडल अधिकारी और योजना का कार्ड दोनों देखें। [Source 2]'
                  : 'For several schemes the state sets the conditions, especially the centrally sponsored pre-matric and post-matric schemes. Check both the scheme card and your state nodal officer. [Source 2]'}
              </p>
            </div>
          </section>

          {/* How to apply */}
          <section id="how-to-apply" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'OTR से भुगतान तक: पूरा रास्ता' : 'From OTR to payment: the full route'}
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
                  ? 'कागज़ की प्रति संस्थान में जमा करने की शर्त नहीं है — सत्यापन ऑनलाइन होता है और संस्थान का NSP पर पंजीकृत होना ज़रूरी है। आवेदन केवल scholarships.gov.in पर भरा जाता है। [Source 1]'
                  : 'There is no requirement to hand a paper copy to the institute — verification is online and the institute must be registered on NSP. The application is filed only on scholarships.gov.in. [Source 1]'}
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
                    ? 'कागज़ तीन चरणों में लगते हैं — OTR बनाने के लिए, आवेदन के साथ, और सत्यापन व भुगतान से पहले। सत्यापनकर्ता को वही दस्तावेज़ चाहिए जो योजना में लिखे हैं, इसलिए स्कैन साफ़ और मान्य अवधि का हो। [Source 5] [Source 6]'
                    : 'The papers come in three stages — to make the OTR, with the application, and before verification and payment. The verifier needs exactly the documents the scheme names, so keep scans clear and certificates current. [Source 5] [Source 6]'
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
                  ? 'पर्ची बटन दबाने पर सारे दस्तावेज़ों वाली A4 चेकलिस्ट खुलती है, जिसे आप प्रिंट कर सकते हैं या PDF में सेव कर सकते हैं। टिक किए गए दस्तावेज़ भी पर्ची में दिखते हैं।'
                  : 'The slip button opens a printable A4 checklist of all the documents, which you can print or save as a PDF. The items you have ticked are carried into the slip.'}
              </p>
            </div>
          </section>

          {/* Stuck */}
          <section id="stuck" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'पैसा कहाँ अटकता है' : 'Why the money gets stuck'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'लॉगिन में यह दिखता है कि फाइल संस्थान (L1) पर है, जिला या राज्य नोडल अधिकारी (L2) के पास गई है, मंज़ूर हुई या भुगतान के लिए भेजी गई है। भुगतान के लिए PFMS का Know Your Payment देखें — आधार नंबर, बैंक खाता संख्या या NSP आवेदन आईडी से। [Source 5] [Source 9]'
                    : 'Your login shows whether the file is with the institute (L1), has moved to the district or state nodal officer (L2), is sanctioned, or has been sent for payment. For the payment itself, use Know Your Payment on PFMS with the Aadhaar number, bank account number or NSP application ID. [Source 5] [Source 9]'
                }
              />
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {problems.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl border border-amber-200/80 dark:border-amber-900/60 bg-white dark:bg-slate-900 space-y-1">
                  <div className="text-xs font-bold text-rose-800 dark:text-rose-400 flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.problem}</span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 pl-5 leading-relaxed">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{isHi ? 'समाधान: ' : 'Solution: '}</span>
                    {item.solution}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              {isHi ? (
                <>
                  पैसा नहीं आया? पहले अपना आधार बैंक सीडिंग स्टेटस चेक करें।{' '}
                  <Link
                    href="/hi/articles/aadhaar-bank-seeding-status"
                    className="font-bold text-amber-800 dark:text-amber-300 underline underline-offset-2 hover:text-amber-900 dark:hover:text-amber-200"
                  >
                    कैसे चेक करें
                  </Link>
                </>
              ) : (
                <>
                  Money didn&apos;t arrive? First check your Aadhaar bank seeding status.{' '}
                  <Link
                    href="/articles/aadhaar-bank-seeding-status"
                    className="font-bold text-amber-800 dark:text-amber-300 underline underline-offset-2 hover:text-amber-900 dark:hover:text-amber-200"
                  >
                    Check how
                  </Link>
                </>
              )}
            </div>
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              {isHi ? (
                <>
                  NSP की अंतिम तिथि, OTR कैसे बनाएं और डिफेक्टिव फॉर्म कैसे ठीक करें?{' '}
                  <Link
                    href="/hi/articles/nsp-last-date-2026-27-otr-defective-application"
                    className="font-bold text-amber-800 dark:text-amber-300 underline underline-offset-2 hover:text-amber-900 dark:hover:text-amber-200"
                  >
                    पूरी गाइड पढ़ें
                  </Link>
                </>
              ) : (
                <>
                  NSP last date, how to make your OTR and how to fix a defective form?{' '}
                  <Link
                    href="/articles/nsp-last-date-2026-27-otr-defective-application"
                    className="font-bold text-amber-800 dark:text-amber-300 underline underline-offset-2 hover:text-amber-900 dark:hover:text-amber-200"
                  >
                    Read the full guide
                  </Link>
                </>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'पोर्टल या लॉगिन की तकनीकी समस्या के लिए NSP हेल्पडेस्क 0120-6619540 (सुबह 8 से रात 8 बजे) और helpdesk@nsp.gov.in; भुगतान की समस्या के लिए PFMS हेल्पलाइन 1800 118 111। [Source 9]'
                    : 'For a technical problem with the portal or login, the NSP helpdesk is 0120-6619540 from 8 am to 8 pm and helpdesk@nsp.gov.in; for payment problems, the PFMS helpline is 1800 118 111. [Source 9]'
                }
              />
            </p>
          </section>

          {/* Numbers */}
          <section id="numbers" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'पोर्टल के आँकड़े' : 'Portal figures'}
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
                    ? 'आँकड़े NSP डैशबोर्ड के सत्र 2025-26 के हैं। उस सत्र में 26,01,166 आवेदन आए, 22,54,249 सत्यापित हुए और ₹20,813.72 करोड़ वितरित हुए। [Source 4]'
                    : 'Figures are from the NSP dashboard for AY 2025-26. That year 26,01,166 applications came in, 22,54,249 were verified and ₹20,813.72 crore was disbursed. [Source 4]'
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
                ? 'तिथियाँ, दरें और सीमाएँ दिसंबर 2026 में जाँची गईं। योजना-वार तिथियाँ बदलती रहती हैं, इसलिए आवेदन से पहले पोर्टल पर अपनी योजना का कार्ड देखें।'
                : 'Dates, rates and limits were checked in December 2026. Scheme-wise dates keep changing, so read your scheme’s card on the portal before applying.'}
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
                href="https://scholarships.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>scholarships.gov.in</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://nsp.gov.in/dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>nsp.gov.in/dashboard</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://pfms.nic.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>pfms.nic.in</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="text-slate-500 dark:text-slate-400 flex items-start gap-1.5 pt-1">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <span>
                {isHi
                  ? 'जनलाभ सरकारी वेबसाइट नहीं है। OTR और छात्रवृत्ति आवेदन केवल scholarships.gov.in पर होते हैं; OTR मुफ़्त है और किसी एजेंट को पैसे देने की ज़रूरत नहीं।'
                  : 'JanLabh is not a government website. OTR and scholarship applications are filed only on scholarships.gov.in; OTR is free and no agent needs to be paid.'}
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
