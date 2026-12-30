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
  Printer,
  ShieldAlert,
  Square,
  XCircle,
} from 'lucide-react';

interface SurakshaBimaViewProps {
  scheme: Scheme;
  initialLang?: Language;
}

const OFFICIAL_DOMAINS = [
  'financialservices.gov.in',
  'jansuraksha.gov.in',
  'jansuraksha.in',
  'pib.gov.in',
  'indiapost.gov.in',
  'nationalinsurance.nic.co.in',
];

/**
 * Every inline [Source N] tag resolves to a named, clickable official page.
 */
const SOURCE_LINKS: Record<string, { name: string; url: string; title: string }> = {
  '1': {
    name: 'DFS FAQ',
    url: 'https://financialservices.gov.in/pmsby',
    title: 'PMSBY — Department of Financial Services, Ministry of Finance (official FAQ, updated 5 January 2026)',
  },
  '2': {
    name: 'Jan Suraksha FAQ',
    url: 'https://www.jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf',
    title: 'FAQs on PMSBY — Jan Suraksha, Department of Financial Services (PDF)',
  },
  '3': {
    name: 'Consent form',
    url: 'https://www.jansuraksha.gov.in/Files/PMSBY/English/ApplicationForm.pdf',
    title: 'PMSBY consent-cum-declaration and auto-debit form with the KYC list (PDF)',
  },
  '4': {
    name: 'Claim form',
    url: 'https://jansuraksha.gov.in/Files/PMSBY/English/ClaimForm.pdf',
    title: 'PMSBY claim-cum-discharge form (PDF)',
  },
  '5': {
    name: 'Jan Suraksha portal',
    url: 'https://www.jansuraksha.gov.in/',
    title: 'Jan Suraksha — national portal for PMSBY and PMJJBY enrolment, claims and grievances',
  },
  '6': {
    name: 'PIB · 12 Aug 2026',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298306',
    title: 'PIB backgrounder, 12 August 2026 — PMSBY enrolments and claims as on 30 June 2026',
  },
  '7': {
    name: 'Insurer procedure',
    url: 'https://nationalinsurance.nic.co.in/sites/default/files/2024-08/PMSBY%20Claim%20procedure.pdf',
    title: 'PMSBY claim procedure — National Insurance Company (documents, verification, one-claim rule)',
  },
};

/** Direct document links for the sources block, in the same order as the lists below. */
const SOURCE_DOCS = [
  'https://financialservices.gov.in/pmsby',
  'https://www.jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf',
  'https://www.jansuraksha.gov.in/Files/PMSBY/English/ApplicationForm.pdf',
  'https://jansuraksha.gov.in/Files/PMSBY/English/ClaimForm.pdf',
  'https://www.jansuraksha.gov.in/',
  'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298306',
  'https://nationalinsurance.nic.co.in/sites/default/files/2024-08/PMSBY%20Claim%20procedure.pdf',
];

/**
 * Renders prose with muted square-bracket source tags and clickable official domains.
 */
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
  ['Accidental death', '₹2 lakh to the nominee'],
  ['Total disability', '₹2 lakh'],
  ['Partial disability', '₹1 lakh'],
  ['Premium', '₹20 a year, auto-debited in one instalment'],
  ['Entry age', '18 to 70 years'],
  ['Cover ends', 'At age 70, or if the premium cannot be debited'],
  ['Waiting period', 'None — risk starts on the date of the auto-debit'],
  ['Policy year', '1 June to 31 May'],
  ['Claims allowed', 'One, through the account used for enrolment'],
  ['Where to join', 'Bank or post office branch, net banking, or the Jan Suraksha portal'],
];

const KEY_FACTS_HI = [
  ['दुर्घटना में मृत्यु', 'नॉमिनी को ₹2 लाख'],
  ['पूर्ण दिव्यांगता', '₹2 लाख'],
  ['आंशिक दिव्यांगता', '₹1 लाख'],
  ['प्रीमियम', 'सालाना ₹20, एक ही किस्त में ऑटो-डेबिट'],
  ['प्रवेश की आयु', '18 से 70 वर्ष'],
  ['कवर कब खत्म', '70 वर्ष की आयु पर, या प्रीमियम कट न पाने पर'],
  ['प्रतीक्षा अवधि', 'कोई नहीं — जोखिम ऑटो-डेबिट की तारीख से शुरू'],
  ['पॉलिसी वर्ष', '1 जून से 31 मई'],
  ['क्लेम', 'एक ही, उसी खाते से जिससे नामांकन हुआ'],
  ['कहाँ जुड़ें', 'बैंक या डाकघर शाखा, नेट बैंकिंग, या जन सुरक्षा पोर्टल'],
];

const BENEFIT_ROWS_EN = [
  ['Death due to an accident', '₹2 lakh'],
  [
    'Total and irrecoverable loss of both eyes, or loss of use of both hands or both feet, or loss of sight of one eye together with loss of use of one hand or one foot',
    '₹2 lakh',
  ],
  ['Total and irrecoverable loss of sight of one eye, or loss of use of one hand or one foot', '₹1 lakh'],
  ['Any other injury, including a partial disability that does not meet the two rows above', 'No benefit'],
];

const BENEFIT_ROWS_HI = [
  ['दुर्घटना में मृत्यु', '₹2 लाख'],
  [
    'दोनों आंखों की पूर्ण और अपूरणीय क्षति, या दोनों हाथ या दोनों पैर के उपयोग की क्षति, या एक आंख की दृष्टि और एक हाथ या पैर के उपयोग की क्षति',
    '₹2 लाख',
  ],
  ['एक आंख की दृष्टि की पूर्ण और अपूरणीय क्षति, या एक हाथ या एक पैर के उपयोग की क्षति', '₹1 लाख'],
  ['कोई अन्य चोट, जिसमें ऊपर की दो श्रेणियों में न आने वाली आंशिक दिव्यांगता भी शामिल है', 'कोई लाभ नहीं'],
];

const PREMIUM_ROWS_EN = [
  ['What you pay', '₹20 a year'],
  ['Premium passed to the insurer', '₹20'],
  ['Commission to a Business Correspondent or agent, paid by the insurer and only on a new enrolment', '₹1'],
  ['Administration charge paid by the insurer to the bank or post office', '₹1'],
];

const PREMIUM_ROWS_HI = [
  ['आप देते हैं', 'सालाना ₹20'],
  ['बीमा कंपनी को प्रीमियम', '₹20'],
  ['बिज़नेस कॉरेस्पॉन्डेंट या एजेंट का कमीशन, बीमा कंपनी देती है और सिर्फ नए नामांकन पर', '₹1'],
  ['बैंक या डाकघर को प्रशासनिक शुल्क, बीमा कंपनी देती है', '₹1'],
];

const COVERED_EN = [
  'Death caused by an accident, including a road or rail accident. [Source 1]',
  'Death or disability from a natural calamity such as an earthquake or a flood, because such events count as accidents. [Source 1]',
  'Death by murder. [Source 1]',
  'The disability definitions in the benefit table, and nothing less than them. [Source 2]',
];

const COVERED_HI = [
  'दुर्घटना से मृत्यु, सड़क या रेल दुर्घटना सहित। [Source 1]',
  'भूकंप या बाढ़ जैसी प्राकृतिक आपदा से मृत्यु या दिव्यांगता, क्योंकि ऐसी घटनाएँ दुर्घटना में गिनी जाती हैं। [Source 1]',
  'हत्या से मृत्यु। [Source 1]',
  'लाभ तालिका में दी गई दिव्यांगता की परिभाषाएँ, और उनसे कम कुछ भी नहीं। [Source 2]',
];

const NOT_COVERED_EN = [
  'Death by suicide. The scheme pays only for accidental death. [Source 2]',
  'Death or illness that is not caused by an accident. [Source 1]',
  'Hospital bills, treatment costs or any medical expense after an accident. [Source 2]',
  'A disability smaller than the listed total loss of an eye or loss of use of a hand or foot. [Source 2]',
  'A missing person whose death is not confirmed by documents. [Source 2]',
];

const NOT_COVERED_HI = [
  'आत्महत्या से मृत्यु। योजना केवल दुर्घटना-मृत्यु पर भुगतान करती है। [Source 2]',
  'दुर्घटना से न होने वाली मृत्यु या बीमारी। [Source 1]',
  'अस्पताल का बिल, इलाज का खर्च या दुर्घटना के बाद कोई भी मेडिकल खर्च। [Source 2]',
  'सूची में दी गई आंख की पूर्ण क्षति या हाथ/पैर के उपयोग की क्षति से कम दिव्यांगता। [Source 2]',
  'लापता व्यक्ति, जिसकी मृत्यु दस्तावेज़ों से पुष्ट न हो। [Source 2]',
];

const DOC_GROUPS_EN = [
  {
    title: 'To join, at the bank or post office',
    base: 0,
    items: [
      'Savings account passbook of the bank or post office where you will be enrolled (single or joint account).',
      'PMSBY consent-cum-declaration form, signed, with the ₹20 auto-debit mandate.',
      'One KYC document — Aadhaar, voter ID (EPIC), MGNREGA card, driving licence, PAN card or passport; the form lists these as acceptable.',
      'Nominee’s name, address, date of birth and relationship; if the nominee is a minor, the guardian’s details.',
      'The acknowledgement slip cum certificate of insurance that the branch gives you after enrolling — keep it safe.',
    ],
  },
  {
    title: 'For a claim, by the insured or the nominee',
    base: 5,
    items: [
      'Claim-cum-discharge form, filled and signed by the insured member for disability, or by the nominee for death.',
      'Proof of permanent disability, or proof of death due to an accident with the police report and death certificate.',
      'Nominee’s or claimant’s KYC document, and the passbook first two pages or a cancelled cheque for the credit.',
      'Proof of being a legal heir, if the claimant is not the nominee or appointee.',
    ],
  },
];

const DOC_GROUPS_HI = [
  {
    title: 'जुड़ने के लिए, बैंक या डाकघर में',
    base: 0,
    items: [
      'उसी बैंक या डाकघर की बचत खाता पासबुक जहाँ नामांकन होगा (एकल या संयुक्त खाता)।',
      'PMSBY सहमति-सह-घोषणा फॉर्म, हस्ताक्षर सहित, ₹20 के ऑटो-डेबिट अधिकार के साथ।',
      'एक केवाईसी दस्तावेज़ — आधार, वोटर आईडी (EPIC), मनरेगा कार्ड, ड्राइविंग लाइसेंस, पैन कार्ड या पासपोर्ट; फॉर्म में ये मान्य बताए गए हैं।',
      'नॉमिनी का नाम, पता, जन्मतिथि और संबंध; नॉमिनी नाबालिग हो तो अभिभावक का विवरण।',
      'नामांकन के बाद शाखा से मिलने वाली पावती-सह-बीमा प्रमाणपत्र पर्ची — इसे संभालकर रखें।',
    ],
  },
  {
    title: 'क्लेम के लिए, बीमित सदस्य या नॉमिनी द्वारा',
    base: 5,
    items: [
      'क्लेम-सह-डिस्चार्ज फॉर्म — दिव्यांगता पर बीमित सदस्य के हस्ताक्षर, मृत्यु पर नॉमिनी के हस्ताक्षर।',
      'स्थायी दिव्यांगता का प्रमाण, या दुर्घटना-मृत्यु का प्रमाण — पुलिस रिपोर्ट और मृत्यु प्रमाण पत्र के साथ।',
      'नॉमिनी या दावेदार का केवाईसी दस्तावेज़, और राशि जमा होने के लिए पासबुक के पहले दो पृष्ठ या कैंसिल चेक।',
      'अगर दावेदार नॉमिनी या अपॉइंटी नहीं है, तो कानूनी वारिस होने का प्रमाण।',
    ],
  },
];

const STEPS_EN = [
  {
    head: 'Step 1. Fill the consent-cum-declaration form.',
    body: 'This one form is the enrolment. It authorises the bank or post office to debit ₹20 every year and to share your details with the insurer for admission to the group policy. [Source 3]',
  },
  {
    head: 'Step 2. Attach the KYC document and name a nominee.',
    body: 'The form accepts Aadhaar, voter ID, MGNREGA card, driving licence, PAN or passport as KYC, and asks for the nominee’s details, with a guardian if the nominee is a minor. [Source 3]',
  },
  {
    head: 'Step 3. Submit it at the branch, on net banking, or on the portal.',
    body: 'Banks and post offices take the form at the counter; most banks also offer PMSBY in net banking or the app, and the Jan Suraksha portal is the digital route. [Source 5]',
  },
  {
    head: 'Step 4. Collect the acknowledgement and check the ₹20 debit.',
    body: 'The branch gives an acknowledgement slip cum certificate of insurance. Keep it, and confirm the ₹20 entry in your passbook — the cover starts from the date of that debit. [Source 3]',
  },
];

const STEPS_HI = [
  {
    head: 'चरण 1. सहमति-सह-घोषणा फॉर्म भरें।',
    body: 'यही एक फॉर्म नामांकन है। यह बैंक या डाकघर को हर साल ₹20 काटने और समूह पॉलिसी में शामिल करने के लिए आपका विवरण बीमा कंपनी को देने का अधिकार देता है। [Source 3]',
  },
  {
    head: 'चरण 2. केवाईसी दस्तावेज़ लगाएँ और नॉमिनी का नाम दें।',
    body: 'फॉर्म पर आधार, वोटर आईडी, मनरेगा कार्ड, ड्राइविंग लाइसेंस, पैन या पासपोर्ट केवाईसी के रूप में मान्य हैं, और नॉमिनी का विवरण माँगा जाता है — नॉमिनी नाबालिग हो तो अभिभावक का भी। [Source 3]',
  },
  {
    head: 'चरण 3. शाखा, नेट बैंकिंग या पोर्टल से जमा करें।',
    body: 'बैंक और डाकघर काउंटर पर फॉर्म लेते हैं; ज़्यादातर बैंक नेट बैंकिंग या ऐप में भी विकल्प देते हैं, और जन सुरक्षा पोर्टल डिजिटल रास्ता है। [Source 5]',
  },
  {
    head: 'चरण 4. पावती लें और ₹20 की कटौती जाँचें।',
    body: 'शाखा पावती-सह-बीमा प्रमाणपत्र देती है। इसे संभालकर रखें और पासबुक में ₹20 की एंट्री देखें — कवर उसी कटौती की तारीख से शुरू होता है। [Source 3]',
  },
];

const CLAIM_STEPS_EN = [
  'For a disability claim, the insured member fills the claim-cum-discharge form; for a death claim, the nominee or legal heir fills it. It is submitted at the branch where the account and enrolment exist. [Source 4]',
  'Attach proof of permanent disability, or proof of accidental death. In road, rail or drowning cases and in deaths involving a crime, the accident has to be reported to the police; for a snake bite or a fall from a tree, the immediate hospital record supports the cause. [Source 1]',
  'The branch forwards the papers to the insurer linked to that bank, which checks that the premium was received and that the member was on the master policy. [Source 7]',
  'A disability claim is credited to the insured member’s own account, and a death claim to the nominee’s or legal heir’s account. [Source 2]',
  'Only one claim is allowed, even if premium was debited by more than one bank. [Source 2]',
];

const CLAIM_STEPS_HI = [
  'दिव्यांगता के क्लेम में बीमित सदस्य क्लेम-सह-डिस्चार्ज फॉर्म भरता है; मृत्यु के क्लेम में नॉमिनी या कानूनी वारिस। फॉर्म उसी शाखा में जमा होता है जहाँ खाता और नामांकन है। [Source 4]',
  'स्थायी दिव्यांगता का प्रमाण, या दुर्घटना-मृत्यु का प्रमाण लगाएँ। सड़क, रेल, डूबने की घटनाओं और अपराध वाली मौतों में दुर्घटना की सूचना पुलिस को देनी होती है; साँप काटने या पेड़ से गिरने जैसी घटनाओं में तुरंत का अस्पताल रिकॉर्ड कारण का प्रमाण बनता है। [Source 1]',
  'शाखा कागज़ उस बैंक से जुड़ी बीमा कंपनी को भेजती है, जो जाँचती है कि प्रीमियम मिला था और सदस्य मास्टर पॉलिसी में था। [Source 7]',
  'दिव्यांगता की राशि बीमित सदस्य के अपने खाते में आती है, और मृत्यु की राशि नॉमिनी या कानूनी वारिस के खाते में। [Source 2]',
  'एक ही क्लेम मान्य है, चाहे प्रीमियम एक से अधिक बैंकों से कट गया हो। [Source 2]',
];

const NUMBERS_ROWS_EN = [
  ['Gross enrolments', '58.66 crore', 'as on 30 June 2026'],
  ['Claims received', '2,56,526', 'as on 30 June 2026'],
  ['Claims disbursed', '1,89,057', 'as on 30 June 2026'],
];

const NUMBERS_ROWS_HI = [
  ['कुल नामांकन', '58.66 करोड़', '30 जून 2026 तक'],
  ['प्राप्त क्लेम', '2,56,526', '30 जून 2026 तक'],
  ['भुगतान किए गए क्लेम', '1,89,057', '30 जून 2026 तक'],
];

const MYTHS_EN = [
  '“PMSBY pays hospital bills after an accident.” It does not. The official FAQ says there is no provision for reimbursement of hospitalisation expenses. [Source 2]',
  '“Any death gets ₹2 lakh.” Only accidental death is covered. Death by suicide is excluded, and illness is not an accident. [Source 2]',
  '“Any injury gets some money.” Payment follows only the listed definitions: ₹2 lakh for the total losses named, ₹1 lakh for loss of sight of one eye or loss of use of one hand or foot, and nothing for anything smaller. [Source 2]',
  '“PMSBY also has a 30-day waiting period.” It does not. Risk cover starts from the date the premium is auto-debited, even for a late joiner or someone who re-joins. [Source 2] [Source 3]',
  '“Aadhaar is compulsory.” The form accepts Aadhaar, voter ID, MGNREGA card, driving licence, PAN or passport as KYC. [Source 3]',
  '“The cover runs for life.” It ends at age 70, or earlier if the account is closed or the balance is too low for the debit. [Source 1]',
];

const MYTHS_HI = [
  '“PMSBY दुर्घटना के बाद अस्पताल का बिल देता है।” नहीं। आधिकारिक FAQ के मुताबिक अस्पताल में भर्ती होने के खर्च की कोई प्रतिपूर्ति नहीं है। [Source 2]',
  '“किसी भी मृत्यु पर ₹2 लाख मिलते हैं।” सिर्फ दुर्घटना-मृत्यु कवर है। आत्महत्या से मृत्यु शामिल नहीं, और बीमारी दुर्घटना नहीं है। [Source 2]',
  '“किसी भी चोट पर कुछ पैसे मिल जाते हैं।” भुगतान सिर्फ तय परिभाषाओं पर होता है: बताई गई पूर्ण क्षतियों पर ₹2 लाख, एक आंख की दृष्टि या एक हाथ/पैर के उपयोग की क्षति पर ₹1 लाख, और उससे कम पर कुछ नहीं। [Source 2]',
  '“PMSBY में भी 30 दिन की प्रतीक्षा अवधि है।” नहीं। जोखिम कवर प्रीमियम के ऑटो-डेबिट की तारीख से शुरू होता है, देर से जुड़ने या दोबारा जुड़ने पर भी। [Source 2] [Source 3]',
  '“आधार अनिवार्य है।” फॉर्म पर आधार, वोटर आईडी, मनरेगा कार्ड, ड्राइविंग लाइसेंस, पैन या पासपोर्ट केवाईसी के रूप में मान्य हैं। [Source 3]',
  '“कवर जीवनभर चलता है।” यह 70 वर्ष की आयु पर समाप्त हो जाता है, या उससे पहले भी अगर खाता बंद हो जाए या कटौती के लिए बैलेंस कम हो। [Source 1]',
];

const SOURCES_LIST_EN = [
  'PMSBY — Department of Financial Services, Ministry of Finance (official FAQ on benefits, disability definitions, eligibility 18–70, termination at 70, suicide and murder, FIR requirement, one-claim rule; updated 5 January 2026)',
  'FAQs on PMSBY — Jan Suraksha, Department of Financial Services (PDF; benefit table, accident definition, no hospital expense cover, partial disability paying nil, risk starting on the debit date)',
  'PMSBY consent-cum-declaration form — Jan Suraksha (PDF; ₹20 mandate debited after 25 May and not later than 1 June, KYC list, nominee details, acknowledgement slip cum certificate of insurance)',
  'PMSBY claim-cum-discharge form — Jan Suraksha (PDF; submission preferably within 30 days of the accident, nominee and legal heir fields)',
  'Jan Suraksha national portal — enrolment, claims, policy search and grievances for PMSBY and PMJJBY',
  'Press Information Bureau backgrounder, 12 August 2026 (58.66 crore enrolments, 2,56,526 claims received and 1,89,057 disbursed as on 30 June 2026)',
  'PMSBY claim procedure — National Insurance Company (documents the bank checks, insurer verification, one claim per member)',
];

const SOURCES_LIST_HI = [
  'PMSBY — वित्तीय सेवाएँ विभाग, वित्त मंत्रालय (लाभ, दिव्यांगता की परिभाषा, 18-70 पात्रता, 70 पर कवर समाप्ति, आत्महत्या व हत्या, FIR की शर्त, एक ही क्लेम का नियम; 5 जनवरी 2026 को अद्यतन)',
  'PMSBY पर अक्सर पूछे जाने वाले सवाल — जन सुरक्षा, वित्तीय सेवाएँ विभाग (PDF; लाभ तालिका, दुर्घटना की परिभाषा, अस्पताल खर्च कवर नहीं, आंशिक दिव्यांगता पर शून्य, जोखिम कटौती की तारीख से)',
  'PMSBY सहमति-सह-घोषणा फॉर्म — जन सुरक्षा (PDF; ₹20 का अधिकार जो 25 मई के बाद और 1 जून से पहले कटता है, केवाईसी सूची, नॉमिनी विवरण, पावती-सह-बीमा प्रमाणपत्र)',
  'PMSBY क्लेम-सह-डिस्चार्ज फॉर्म — जन सुरक्षा (PDF; दुर्घटना के 30 दिन के भीतर जमा करने की सलाह, नॉमिनी और कानूनी वारिस के कॉलम)',
  'जन सुरक्षा राष्ट्रीय पोर्टल — PMSBY और PMJJBY के नामांकन, क्लेम, पॉलिसी सर्च और शिकायत',
  'पत्र सूचना कार्यालय बैकग्राउंडर, 12 अगस्त 2026 (30 जून 2026 तक 58.66 करोड़ नामांकन, 2,56,526 क्लेम प्राप्त और 1,89,057 का भुगतान)',
  'PMSBY क्लेम प्रक्रिया — नेशनल इंश्योरेंस कंपनी (बैंक द्वारा जाँचे जाने वाले दस्तावेज़, बीमा कंपनी का सत्यापन, प्रति सदस्य एक ही क्लेम)',
];

export default function SurakshaBimaView({ scheme, initialLang }: SurakshaBimaViewProps) {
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
    (s) =>
      s.id !== scheme.id &&
      (s.slug === 'pm-jeevan-jyoti-bima-yojana-life-cover' || s.category === 'health')
  ).slice(0, 3);

  const faqs = isHi ? scheme.faqs_hi : scheme.faqs_en;
  const keyFacts = isHi ? KEY_FACTS_HI : KEY_FACTS_EN;
  const benefitRows = isHi ? BENEFIT_ROWS_HI : BENEFIT_ROWS_EN;
  const premiumRows = isHi ? PREMIUM_ROWS_HI : PREMIUM_ROWS_EN;
  const covered = isHi ? COVERED_HI : COVERED_EN;
  const notCovered = isHi ? NOT_COVERED_HI : NOT_COVERED_EN;
  const docGroups = isHi ? DOC_GROUPS_HI : DOC_GROUPS_EN;
  const steps = isHi ? STEPS_HI : STEPS_EN;
  const claimSteps = isHi ? CLAIM_STEPS_HI : CLAIM_STEPS_EN;
  const numbersRows = isHi ? NUMBERS_ROWS_HI : NUMBERS_ROWS_EN;
  const myths = isHi ? MYTHS_HI : MYTHS_EN;
  const sources = isHi ? SOURCES_LIST_HI : SOURCES_LIST_EN;

  const tocItems = isHi
    ? [
        { id: 'benefits', label: '₹2 लाख और ₹1 लाख का हिसाब' },
        { id: 'premium', label: '₹20 प्रीमियम' },
        { id: 'accident', label: 'दुर्घटना क्या है, क्या कवर नहीं' },
        { id: 'eligibility', label: 'कौन जुड़ सकता है' },
        { id: 'how-to-join', label: 'कैसे जुड़ें' },
        { id: 'documents', label: 'आवश्यक दस्तावेज़ व पर्ची' },
        { id: 'renewal', label: 'नवीनीकरण और कवर टूटना' },
        { id: 'claim', label: 'क्लेम कैसे करें' },
        { id: 'numbers', label: 'नामांकन और क्लेम के आँकड़े' },
        { id: 'myths', label: 'गलत जानकारी से बचें' },
        { id: 'faq', label: 'अक्सर पूछे जाने वाले सवाल' },
        { id: 'sources', label: 'स्रोत' },
      ]
    : [
        { id: 'benefits', label: 'What ₹2 lakh and ₹1 lakh actually mean' },
        { id: 'premium', label: 'The ₹20 premium' },
        { id: 'accident', label: 'What counts as an accident, and what is excluded' },
        { id: 'eligibility', label: 'Who can join' },
        { id: 'how-to-join', label: 'How to join' },
        { id: 'documents', label: 'Documents and printable slip' },
        { id: 'renewal', label: 'Renewal and how cover ends' },
        { id: 'claim', label: 'How a claim is made' },
        { id: 'numbers', label: 'Enrolment and claim figures' },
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
                ? 'पीएम सुरक्षा बीमा योजना: ₹20 में ₹2 लाख का दुर्घटना कवर और क्लेम के नियम'
                : 'PMSBY: ₹2 Lakh Accident Cover for ₹20 a Year, and the Claim Rules'}
            </h1>

            <AuthorByline lang={isHi ? 'hi' : 'en'} />

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="प्रधानमंत्री सुरक्षा बीमा योजना में सालाना ₹20 देकर दुर्घटना से मृत्यु या स्थायी दिव्यांगता पर ₹2 लाख का कवर मिलता है, और एक आंख या एक हाथ/पैर की पूर्ण क्षति पर ₹1 लाख। प्रीमियम बैंक या डाकघर खाते से साल में एक बार ऑटो-डेबिट होता है। [Source 1]" />
                  </p>
                  <p>
                    <RichInline text="यह सिर्फ दुर्घटना का बीमा है — बीमारी, अस्पताल का बिल या आत्महत्या इसमें कवर नहीं। इसके लिए कोई प्रतीक्षा अवधि नहीं; जोखिम उसी दिन से शुरू होता है जिस दिन प्रीमियम कटता है, और कवर 70 वर्ष की आयु तक चलता है। [Source 2]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="PMSBY gives you ₹2 lakh for accidental death or total disability for ₹20 a year, and ₹1 lakh for the total loss of sight of one eye or loss of use of one hand or foot. The premium is auto-debited once a year from your bank or post office account. [Source 1]" />
                  </p>
                  <p>
                    <RichInline text="It is accident cover only — illness, hospital bills and suicide are not covered. There is no waiting period: risk starts on the date the premium is debited, and the cover can run until you turn 70. [Source 2]" />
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
                  ? '₹20 का कवर सिर्फ दुर्घटना पर है। बीमारी से मृत्यु, अस्पताल के खर्च या आत्महत्या पर इस योजना से कुछ नहीं मिलता।'
                  : 'The ₹20 cover is for accidents only. Death from illness, hospital expenses and suicide are not payable under this scheme.'}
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

          {/* Benefits */}
          <section id="benefits" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? '₹2 लाख और ₹1 लाख का हिसाब' : 'What ₹2 lakh and ₹1 lakh actually mean'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'रकम इस बात पर निर्भर है कि दुर्घटना में क्या क्षति हुई। नीचे दी गई तालिका आधिकारिक लाभ तालिका है, और इसमें तीसरी श्रेणी से कम किसी भी चोट पर भुगतान नहीं होता। [Source 1]'
                    : 'The amount depends on exactly what the accident caused. The table below is the official benefit table, and anything smaller than its third row pays nothing. [Source 1]'
                }
              />
            </p>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[520px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'क्या हुआ' : 'What happened'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'भुगतान' : 'Payment'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {benefitRows.map(([what, amount], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200 align-top">{what}</td>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white align-top whitespace-nowrap">{amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'यानी अगर दुर्घटना में सिर्फ एक उँगली, एक दाँत या कोई छोटी चोट लगी और दृष्टि या अंग के उपयोग की पूर्ण क्षति नहीं हुई, तो कुछ नहीं मिलेगा। [Source 2]'
                    : 'So if an accident costs you a finger, a tooth or any smaller injury without total loss of sight or loss of use of a limb, nothing is payable. [Source 2]'
                }
              />
            </p>
          </section>

          {/* Premium */}
          <section id="premium" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? '₹20 प्रीमियम: कितना और किसे जाता है' : 'The ₹20 premium, and where it goes'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'प्रीमियम सालाना ₹20 है, जो एक ही किस्त में ऑटो-डेबिट होता है। सहमति फॉर्म में लिखा है कि यह कटौती 25 मई के बाद और 1 जून से पहले की जाती है, क्योंकि पॉलिसी वर्ष 1 जून से 31 मई तक चलता है। [Source 3]'
                    : 'The premium is ₹20 a year, auto-debited in one instalment. The consent form states that the debit is made after 25 May and not later than 1 June, because the policy year runs from 1 June to 31 May. [Source 3]'
                }
              />
            </p>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[460px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'मद' : 'Item'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'राशि' : 'Amount'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {premiumRows.map(([label, amount], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{label}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 whitespace-nowrap">{amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'अगर आप खुद ऑनलाइन (नेट बैंकिंग या पोर्टल से) जुड़ते हैं, तो बचाया गया कमीशन आपको प्रीमियम में छूट के रूप में मिलना चाहिए। [Source 1]'
                    : 'If you enrol yourself online through net banking or the portal, the commission saved is meant to be passed on to you as a reduction in the premium. [Source 1]'
                }
              />
            </p>
          </section>

          {/* Accident definition + exclusions */}
          <section id="accident" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'दुर्घटना क्या है, और क्या कवर नहीं है' : 'What counts as an accident, and what is excluded'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'आधिकारिक परिभाषा: दुर्घटना का मतलब है ऐसी घटना जो अचानक, अनपेक्षित और अनैच्छिक हो, और जो बाहरी, हिंसक व दृश्य साधनों से हुई हो। इसी वजह से बीमारी या उम्र से होने वाली मृत्यु इसमें नहीं आती। [Source 1]'
                    : 'The official definition: an accident is a sudden, unforeseen and involuntary event caused by external, violent and visible means. That is why death from illness or old age does not qualify. [Source 1]'
                }
              />
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20 p-4 space-y-2">
                <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{isHi ? 'कवर है' : 'Covered'}</span>
                </p>
                <ul className="space-y-2 text-sm text-slate-800 dark:text-slate-200 list-disc pl-5">
                  {covered.map((item, idx) => (
                    <li key={idx}>
                      <RichInline text={item} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/20 p-4 space-y-2">
                <p className="text-sm font-bold text-rose-900 dark:text-rose-200 flex items-center gap-2">
                  <XCircle className="h-4 w-4 shrink-0" />
                  <span>{isHi ? 'कवर नहीं है' : 'Not covered'}</span>
                </p>
                <ul className="space-y-2 text-sm text-slate-800 dark:text-slate-200 list-disc pl-5">
                  {notCovered.map((item, idx) => (
                    <li key={idx}>
                      <RichInline text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Eligibility */}
          <section id="eligibility" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कौन जुड़ सकता है' : 'Who can join'}
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 list-disc pl-5">
              {(isHi
                ? [
                    'बैंक या डाकघर का व्यक्तिगत बचत खाता हो — एकल या संयुक्त। संयुक्त खाते के हर धारक को ₹20 प्रति व्यक्ति देकर अलग से जुड़ना होता है।',
                    'नामांकन के समय आयु 18 से 70 वर्ष के बीच हो।',
                    'कई खाते हों तो भी नामांकन सिर्फ एक खाते से हो सकता है।',
                    'संस्थागत खाते पात्र नहीं हैं।',
                    'भारत में खाता रखने वाला NRI भी जुड़ सकता है, पर क्लेम केवल भारतीय रुपये में मिलेगा।',
                    'कवर 70 वर्ष की आयु तक चलता है; उसके बाद नवीनीकरण नहीं होता।',
                  ]
                : [
                    'You must hold an individual bank or post office account — single or joint. In a joint account each holder joins separately by paying ₹20.',
                    'You must be between 18 and 70 years old at enrolment.',
                    'If you hold accounts in more than one bank, you can join through only one of them.',
                    'Institutional accounts are not eligible.',
                    'An NRI with an account at a branch in India can join, but a claim is paid only in Indian rupees.',
                    'The cover can run until age 70, after which it cannot be renewed.',
                  ]
              ).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60">
              <Info className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {isHi
                  ? 'PMSBY में कोई प्रतीक्षा अवधि नहीं है। जोखिम कवर प्रीमियम कटने की तारीख से शुरू होता है, चाहे आप पहली बार जुड़ रहे हों, देर से जुड़ रहे हों या दोबारा जुड़ रहे हों। [Source 2]'
                  : 'PMSBY has no waiting period. Risk cover starts from the date the premium is debited, whether you are joining for the first time, joining late or re-joining. [Source 2]'}
              </p>
            </div>
          </section>

          {/* How to join */}
          <section id="how-to-join" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कैसे जुड़ें: चरण दर चरण' : 'How to join, step by step'}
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
          </section>

          {/* Documents + printable slip */}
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
                    ? 'जुड़ने के लिए सहमति फॉर्म और एक केवाईसी दस्तावेज़ काफी है। क्लेम के समय अलग कागज़ लगते हैं — दिव्यांगता में दिव्यांगता का प्रमाण, और मृत्यु में पुलिस रिपोर्ट व मृत्यु प्रमाण पत्र। [Source 3] [Source 4]'
                    : 'Joining needs the consent form and one KYC document. A claim needs a different set — proof of disability for a disability claim, and the police report with the death certificate for a death claim. [Source 3] [Source 4]'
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
                  ? 'पर्ची बटन दबाने पर सारे दस्तावेज़ों वाली A4 चेकलिस्ट खुलती है, जिसे आप प्रिंट कर सकते हैं या PDF में सेव कर सकते हैं। सहमति फॉर्म और क्लेम फॉर्म jansuraksha.gov.in पर हैं।'
                  : 'The slip button opens a printable A4 checklist of all the documents, which you can print or save as a PDF. The consent form and the claim form are published on jansuraksha.gov.in.'}
              </p>
            </div>
          </section>

          {/* Renewal and termination */}
          <section id="renewal" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'नवीनीकरण, और कवर कब खत्म होता है' : 'Renewal, and when the cover ends'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'हर साल अलग फॉर्म नहीं भरना पड़ता; सहमति फॉर्म का अधिकार ही नवीनीकरण करता है। पॉलिसी वर्ष 1 जून से 31 मई तक चलता है, इसलिए ₹20 आम तौर पर 25 मई के बाद और 1 जून से पहले कटता है। [Source 3]'
                    : 'No fresh form is needed each year; the authorisation in your consent form renews the cover. The policy year runs from 1 June to 31 May, so the ₹20 is usually debited after 25 May and not later than 1 June. [Source 3]'
                }
              />
            </p>
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/20 p-4 space-y-2">
              <p className="text-sm font-bold text-amber-950 dark:text-amber-200">
                {isHi ? 'कवर इन वजहों से खत्म होता है' : 'The cover ends in these situations'}
              </p>
              <ul className="space-y-2 text-sm text-slate-800 dark:text-slate-200 list-disc pl-5">
                {(isHi
                  ? [
                      '70 वर्ष की आयु पूरी होने पर (जन्मदिन के नज़दीक)।',
                      'बैंक या डाकघर का खाता बंद हो जाने पर।',
                      'खाते में प्रीमियम काटने लायक बैलेंस न रहने पर।',
                      'एक ही व्यक्ति का दो खातों से कवर होने पर — कवर एक ही खाते तक सीमित रहेगा और अतिरिक्त प्रीमियम ज़ब्त।',
                    ]
                  : [
                      'On attaining age 70 (age nearer birthday).',
                      'If your bank or post office account is closed.',
                      'If the balance is too low for the ₹20 debit.',
                      'If the same person is covered through more than one account — the cover stays with one account and the extra premium is forfeited.',
                    ]
              ).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            </div>
          </section>

          {/* Claim */}
          <section id="claim" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'क्लेम कैसे होता है' : 'How a claim is made'}
            </h2>
            <ol className="space-y-3">
              {claimSteps.map((step, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    <RichInline text={step} />
                  </p>
                </li>
              ))}
            </ol>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'क्लेम फॉर्म में दुर्घटना के 30 दिन के भीतर आवेदन करने की सलाह दी गई है, इसलिए घटना के बाद जल्दी कागज़ जमा करें। [Source 4]'
                    : 'The claim form asks for submission preferably within 30 days of the accident, so file the papers soon after the event. [Source 4]'
                }
              />
            </p>
          </section>

          {/* Numbers */}
          <section id="numbers" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'नामांकन और क्लेम के आँकड़े' : 'Enrolment and claim figures'}
            </h2>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[460px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'मद' : 'Item'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'आँकड़ा' : 'Figure'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'तारीख' : 'As on'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {numbersRows.map(([label, value, date], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{label}</td>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white tabular-nums">{value}</td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              <RichInline
                text={
                  isHi
                    ? 'आँकड़े पत्र सूचना कार्यालय के 12 अगस्त 2026 के बैकग्राउंडर से, जो 30 जून 2026 की स्थिति बताता है। [Source 6]'
                    : 'These figures come from the Press Information Bureau backgrounder of 12 August 2026, which reports the position as on 30 June 2026. [Source 6]'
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
                ? 'प्रीमियम और शर्तें दिसंबर 2026 में जाँची गईं। प्रीमियम और लाभ तालिका समय-समय पर बदल सकते हैं, इसलिए कटौती से पहले अपने बैंक से मौजूदा राशि पुष्टि कर लें।'
                : 'Premium and conditions were checked in December 2026. The premium and the benefit table can be revised from time to time, so confirm the current amount with your bank before the debit.'}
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
                href="https://financialservices.gov.in/pmsby"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>financialservices.gov.in/pmsby</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://www.jansuraksha.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>jansuraksha.gov.in</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="text-slate-500 dark:text-slate-400 flex items-start gap-1.5 pt-1">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <span>
                {isHi
                  ? 'जनलाभ सरकारी वेबसाइट नहीं है। यह लेख जानकारी के लिए है; नामांकन और क्लेम अपने बैंक या डाकघर से ही कराएँ।'
                  : 'JanLabh is not a government website. This article is for information; enrol and claim through your own bank or post office.'}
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
