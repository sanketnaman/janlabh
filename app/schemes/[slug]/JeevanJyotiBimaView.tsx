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

interface JeevanJyotiBimaViewProps {
  scheme: Scheme;
  initialLang?: Language;
}

const OFFICIAL_DOMAINS = [
  'financialservices.gov.in',
  'jansuraksha.gov.in',
  'jansuraksha.in',
  'pib.gov.in',
  'indiapost.gov.in',
  'licindia.in',
];

/**
 * Every inline [Source N] tag resolves to a named, clickable official page.
 */
const SOURCE_LINKS: Record<string, { name: string; url: string; title: string }> = {
  '1': {
    name: 'DFS FAQ',
    url: 'https://financialservices.gov.in/pmjjby',
    title: 'PMJJBY — Department of Financial Services, Ministry of Finance (official FAQ, updated 5 January 2026)',
  },
  '2': {
    name: 'Jan Suraksha FAQ',
    url: 'https://www.jansuraksha.gov.in/Files/PMJJBY/ENGLISH/FAQ.pdf',
    title: 'FAQs on PMJJBY — Jan Suraksha, Department of Financial Services (PDF)',
  },
  '3': {
    name: 'Consent form',
    url: 'https://www.jansuraksha.gov.in/Files/PMJJBY/English/ApplicationForm.pdf',
    title: 'PMJJBY consent-cum-declaration and auto-debit form (PDF)',
  },
  '4': {
    name: 'Claim form',
    url: 'https://jansuraksha.gov.in/Files/PMJJBY/English/ClaimForm.pdf',
    title: 'PMJJBY claim-cum-discharge form (PDF)',
  },
  '5': {
    name: 'Jan Suraksha portal',
    url: 'https://www.jansuraksha.gov.in/',
    title: 'Jan Suraksha — national portal for PMJJBY and PMSBY enrolment, claims and grievances',
  },
  '6': {
    name: 'PIB · 12 Aug 2026',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298306',
    title: 'PIB backgrounder, 12 August 2026 — PMJJBY enrolments and claims as on 30 June 2026',
  },
  '7': {
    name: 'India Post',
    url: 'https://www.indiapost.gov.in/insurance-services/pmjjby',
    title: 'PMJJBY at India Post — consent form, claim form and FAQ for post office account holders',
  },
  '8': {
    name: 'LIC claims process',
    url: 'https://www.licindia.in/documents/d/guest/6-claim-settlement-process-1',
    title: 'PMJJBY claims procedure — LIC of India (documents, 7-day processing, legal heir rule)',
  },
};

/** Direct document links for the sources block, in the same order as the lists below. */
const SOURCE_DOCS = [
  'https://financialservices.gov.in/pmjjby',
  'https://www.jansuraksha.gov.in/Files/PMJJBY/ENGLISH/FAQ.pdf',
  'https://www.jansuraksha.gov.in/Files/PMJJBY/English/ApplicationForm.pdf',
  'https://jansuraksha.gov.in/Files/PMJJBY/English/ClaimForm.pdf',
  'https://www.jansuraksha.gov.in/',
  'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298306',
  'https://www.indiapost.gov.in/insurance-services/pmjjby',
  'https://www.licindia.in/documents/d/guest/6-claim-settlement-process-1',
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
  ['Life cover', '₹2 lakh on death due to any reason'],
  ['Who receives it', 'Your nominee, or your legal heirs if no nominee is named'],
  ['Premium', '₹436 a year, auto-debited in one instalment'],
  ['Part premium in the first year', '₹342, ₹228 or ₹114, depending on the month you join'],
  ['Entry age', '18 to 50 years'],
  ['Cover continues till', 'Age 55, if you keep renewing'],
  ['Waiting period at entry', '30 days for death other than by accident'],
  ['Policy year', '1 June to 31 May'],
  ['Where to join', 'Bank or post office branch, net banking, or the Jan Suraksha portal'],
  ['Claim processing', 'Insurer decides within 7 days of receiving the papers from your bank'],
];

const KEY_FACTS_HI = [
  ['जीवन बीमा कवर', 'किसी भी कारण से मृत्यु पर ₹2 लाख'],
  ['पैसा किसे मिलता है', 'आपका नॉमिनी, और नॉमिनी न हो तो कानूनी वारिस'],
  ['प्रीमियम', 'सालाना ₹436, एक ही किस्त में ऑटो-डेबिट'],
  ['पहले साल आंशिक प्रीमियम', '₹342, ₹228 या ₹114 — जिस महीने जुड़ें उसके हिसाब से'],
  ['प्रवेश की आयु', '18 से 50 वर्ष'],
  ['कवर कब तक चलता है', '55 वर्ष तक, बशर्ते हर साल नवीनीकरण करें'],
  ['शुरुआत में प्रतीक्षा अवधि', 'दुर्घटना के अलावा किसी कारण से मृत्यु पर 30 दिन'],
  ['पॉलिसी वर्ष', '1 जून से 31 मई'],
  ['कहाँ जुड़ें', 'बैंक या डाकघर शाखा, नेट बैंकिंग, या जन सुरक्षा पोर्टल'],
  ['क्लेम कितने दिन में', 'बैंक से कागज़ मिलने के 7 दिन के भीतर बीमा कंपनी निर्णय देती है'],
];

const PREMIUM_ROWS_EN = [
  ['Join in June, July or August', '₹436 — full annual premium'],
  ['Join in September, October or November', '₹342'],
  ['Join in December, January or February', '₹228'],
  ['Join in March, April or May', '₹114'],
  ['Every renewal', '₹436 — full annual premium'],
];

const PREMIUM_ROWS_HI = [
  ['जून, जुलाई या अगस्त में जुड़ें', '₹436 — पूरा सालाना प्रीमियम'],
  ['सितंबर, अक्टूबर या नवंबर में जुड़ें', '₹342'],
  ['दिसंबर, जनवरी या फरवरी में जुड़ें', '₹228'],
  ['मार्च, अप्रैल या मई में जुड़ें', '₹114'],
  ['हर नवीनीकरण पर', '₹436 — पूरा सालाना प्रीमियम'],
];

const APPROPRIATION_ROWS_EN = [
  ['Insurance premium passed to LIC or the insurer', '₹395'],
  ['Commission for Business Correspondents or agents (new enrolments only)', '₹30'],
  ['Administrative expenses kept by the bank or post office', '₹11'],
];

const APPROPRIATION_ROWS_HI = [
  ['बीमा कंपनी (LIC या अन्य) को प्रीमियम', '₹395'],
  ['बिज़नेस कॉरेस्पॉन्डेंट या एजेंट का कमीशन (सिर्फ नए नामांकन पर)', '₹30'],
  ['बैंक या डाकघर का प्रशासनिक खर्च', '₹11'],
];

const COVERED_EN = [
  'Death from illness, heart attack, cancer or any other disease. [Source 1]',
  'Death in an accident, including a road accident. [Source 1]',
  'Death in a natural calamity such as an earthquake or a flood. [Source 2]',
  'Death by suicide or murder — the scheme pays on death due to any reason. [Source 2]',
];

const COVERED_HI = [
  'बीमारी, हार्ट अटैक, कैंसर या किसी भी रोग से मृत्यु। [Source 1]',
  'दुर्घटना में मृत्यु, सड़क दुर्घटना सहित। [Source 1]',
  'भूकंप या बाढ़ जैसी प्राकृतिक आपदा में मृत्यु। [Source 2]',
  'आत्महत्या या हत्या से मृत्यु — योजना किसी भी कारण से मृत्यु पर भुगतान करती है। [Source 2]',
];

const NOT_COVERED_EN = [
  'Surviving the policy year. PMJJBY is pure term insurance, so there is no maturity amount, no money-back and no surrender value. [Source 2]',
  'A death other than by accident in the first 30 days after joining, rejoining or enrolling late. [Source 1]',
  'A year in which the premium could not be debited because the account balance was short or the account was closed. [Source 1]',
  'A second policy. If premium is somehow debited from two accounts, the cover stays at ₹2 lakh and the extra premium is forfeited. [Source 1]',
];

const NOT_COVERED_HI = [
  'पॉलिसी वर्ष पूरा होने पर जीवित रहना। यह शुद्ध टर्म बीमा है, इसलिए कोई मैच्योरिटी, मनी-बैक या सरेंडर वैल्यू नहीं। [Source 2]',
  'जुड़ने, दोबारा जुड़ने या देर से नामांकन के पहले 30 दिनों में दुर्घटना के अलावा किसी कारण से मृत्यु। [Source 1]',
  'वह साल जब खाते में बैलेंस कम होने या खाता बंद होने से प्रीमियम कट नहीं पाया। [Source 1]',
  'दूसरी पॉलिसी। अगर दो खातों से प्रीमियम कट जाए, तो कवर ₹2 लाख ही रहेगा और अतिरिक्त प्रीमियम ज़ब्त। [Source 1]',
];

const DOC_GROUPS_EN = [
  {
    title: 'To join, at the bank or post office',
    base: 0,
    items: [
      'Savings account passbook of the bank or post office where you will be enrolled (single or joint account).',
      'PMJJBY consent-cum-declaration form, signed, with the auto-debit mandate for ₹436.',
      'Nominee’s name, age and relationship, filled in the same form.',
      'Aadhaar number. The official claim form marks Aadhaar and PAN as optional, so quoting them is not a condition of joining.',
    ],
  },
  {
    title: 'For a claim, by the nominee',
    base: 4,
    items: [
      'Claim-cum-discharge form, filled and signed by the nominee or the claimant.',
      'Proof of death — the death certificate; if death was accidental within 30 days of joining, proof of accidental death.',
      'KYC document of the nominee or claimant, and the Aadhaar and PAN numbers of the member and the nominee.',
      'Nominee’s passbook first two pages, account statement or cancelled cheque, for the credit.',
      'If the nominee has died or no nominee was named, proof that the claimant is a legal heir.',
    ],
  },
];

const DOC_GROUPS_HI = [
  {
    title: 'जुड़ने के लिए, बैंक या डाकघर में',
    base: 0,
    items: [
      'उसी बैंक या डाकघर की बचत खाता पासबुक जहाँ नामांकन होगा (एकल या संयुक्त खाता)।',
      'PMJJBY सहमति-सह-घोषणा फॉर्म, हस्ताक्षर सहित, ₹436 के ऑटो-डेबिट के अधिकार के साथ।',
      'उसी फॉर्म में नॉमिनी का नाम, आयु और संबंध।',
      'आधार संख्या। आधिकारिक क्लेम फॉर्म पर आधार और पैन वैकल्पिक हैं, इसलिए ये देना जुड़ने की शर्त नहीं है।',
    ],
  },
  {
    title: 'क्लेम के लिए, नॉमिनी द्वारा',
    base: 4,
    items: [
      'क्लेम-सह-डिस्चार्ज फॉर्म, नॉमिनी या दावेदार के हस्ताक्षर सहित।',
      'मृत्यु का प्रमाण — मृत्यु प्रमाण पत्र; जुड़ने के 30 दिन के भीतर दुर्घटना से मृत्यु हुई हो तो दुर्घटना-मृत्यु का प्रमाण।',
      'नॉमिनी या दावेदार का केवाईसी दस्तावेज़, और सदस्य व नॉमिनी की आधार व पैन संख्या।',
      'राशि जमा होने के लिए नॉमिनी की पासबुक के पहले दो पृष्ठ, खाता विवरण या कैंसिल चेक।',
      'अगर नॉमिनी की मृत्यु हो गई या कोई नॉमिनी नहीं था, तो दावेदार के कानूनी वारिस होने का प्रमाण।',
    ],
  },
];

const STEPS_EN = [
  {
    head: 'Step 1. Fill the consent-cum-declaration form.',
    body: 'The form is the enrolment — there is no separate application. It authorises the bank or post office to debit ₹436, or the part premium for that quarter, from your account every year until you stop it. [Source 3]',
  },
  {
    head: 'Step 2. Add the nominee.',
    body: 'Name, age and relationship go in the same form. The ₹2 lakh is paid to the nominee, so an incomplete nomination is the most common reason a family struggles later. [Source 4]',
  },
  {
    head: 'Step 3. Submit it at the branch, on net banking, or on the portal.',
    body: 'Banks and post offices accept the form at the counter; most also offer the scheme in net banking or the mobile app, and the Jan Suraksha portal is the digital route. [Source 5] [Source 7]',
  },
  {
    head: 'Step 4. Confirm the debit and keep the record.',
    body: 'The premium is taken in one instalment, usually between 25 May and 1 June. Check the entry in your passbook or statement and keep the enrolment acknowledgement with your papers. [Source 3]',
  },
];

const STEPS_HI = [
  {
    head: 'चरण 1. सहमति-सह-घोषणा फॉर्म भरें।',
    body: 'यही फॉर्म नामांकन है, अलग से कोई आवेदन नहीं। इससे बैंक या डाकघर को अधिकार मिलता है कि वह हर साल आपके खाते से ₹436 या उस तिमाही का आंशिक प्रीमियम काटे, जब तक आप रोक न दें। [Source 3]',
  },
  {
    head: 'चरण 2. नॉमिनी का विवरण भरें।',
    body: 'नाम, आयु और संबंध उसी फॉर्म में लिखे जाते हैं। ₹2 लाख नॉमिनी को मिलते हैं, इसलिए अधूरी नॉमिनेशन आगे परिवार के लिए सबसे बड़ी परेशानी बनती है। [Source 4]',
  },
  {
    head: 'चरण 3. शाखा, नेट बैंकिंग या पोर्टल से जमा करें।',
    body: 'बैंक और डाकघर काउंटर पर फॉर्म लेते हैं; ज़्यादातर बैंक नेट बैंकिंग या मोबाइल ऐप में भी विकल्प देते हैं, और जन सुरक्षा पोर्टल डिजिटल रास्ता है। [Source 5] [Source 7]',
  },
  {
    head: 'चरण 4. कटौती जाँचें और रिकॉर्ड रखें।',
    body: 'प्रीमियम एक ही किस्त में कटता है, आम तौर पर 25 मई से 1 जून के बीच। पासबुक या स्टेटमेंट में एंट्री देखें और नामांकन की पावती कागज़ों के साथ रखें। [Source 3]',
  },
];

const CLAIM_STEPS_EN = [
  'The nominee fills and signs the claim-cum-discharge form and submits it at the same bank or post office branch where the member was enrolled and the premium was debited. [Source 4]',
  'Attach proof of death, the nominee’s KYC and the nominee’s account details. The form asks for submission preferably within 30 days of the death. [Source 4]',
  'The branch checks that the premium was received and the member was on the master policy, then forwards the papers to the insurer. [Source 8]',
  'The insurer processes the claim within seven days of receiving it from the bank, and the amount is credited to the nominee’s account. [Source 8]',
  'If there was no nominee, or the nominee died first, payment goes to the legal heirs on production of a succession or legal-heir certificate. [Source 8]',
];

const CLAIM_STEPS_HI = [
  'नॉमिनी क्लेम-सह-डिस्चार्ज फॉर्म भरकर हस्ताक्षर करता है और उसी बैंक या डाकघर शाखा में जमा करता है जहाँ सदस्य का नामांकन था और प्रीमियम कटता था। [Source 4]',
  'मृत्यु का प्रमाण, नॉमिनी का केवाईसी और नॉमिनी के खाते का विवरण लगाएँ। फॉर्म में मृत्यु के 30 दिन के भीतर जमा करने को कहा गया है। [Source 4]',
  'शाखा जाँचती है कि प्रीमियम मिला था और सदस्य मास्टर पॉलिसी में था, फिर कागज़ बीमा कंपनी को भेजती है। [Source 8]',
  'बीमा कंपनी बैंक से कागज़ मिलने के सात दिन के भीतर क्लेम निपटाती है और राशि नॉमिनी के खाते में जमा होती है। [Source 8]',
  'अगर नॉमिनी नहीं था या नॉमिनी पहले ही मृत्यु हो गई, तो सक्सेशन या लीगल हायर सर्टिफिकेट देने पर राशि कानूनी वारिस को मिलती है। [Source 8]',
];

const NUMBERS_ROWS_EN = [
  ['Gross enrolments', '27.78 crore', 'as on 30 June 2026'],
  ['Claims received', '11,31,505', 'as on 30 June 2026'],
  ['Claims disbursed', '10,97,751', 'as on 30 June 2026'],
];

const NUMBERS_ROWS_HI = [
  ['कुल नामांकन', '27.78 करोड़', '30 जून 2026 तक'],
  ['प्राप्त क्लेम', '11,31,505', '30 जून 2026 तक'],
  ['भुगतान किए गए क्लेम', '10,97,751', '30 जून 2026 तक'],
];

const MYTHS_EN = [
  '“The ₹2 lakh comes back if I survive the year.” PMJJBY has no maturity benefit and no surrender value; the premium buys cover for one year only. [Source 2]',
  '“Suicide is not covered for 45 days.” There is no 45-day rule. The only waiting period is 30 days, and it applies to death other than by accident; the scheme pays on death due to any reason otherwise. [Source 1] [Source 2]',
  '“The nominee must claim within 30 days or the money is lost.” The claim form asks for submission preferably within 30 days of the death, and the insurer’s timeline is seven days once the bank forwards the papers. [Source 4] [Source 8]',
  '“A medical test is needed.” The official enrolment is a consent-cum-declaration form and an auto-debit mandate; no medical examination step is part of it. [Source 3]',
  '“I can take ₹2 lakh from two banks.” You may join through only one account; a duplicate premium stays with the insurer and the cover is capped at ₹2 lakh. [Source 1]',
  '“PMJJBY and PMSBY are the same.” PMSBY is the ₹20 accident cover for ages 18 to 70, and it pays for accidental death or disability; PMJJBY is the ₹436 life cover for ages 18 to 50. [Source 6]',
];

const MYTHS_HI = [
  '“साल पूरा होने पर ₹2 लाख वापस मिल जाएँगे।” PMJJBY में कोई मैच्योरिटी लाभ या सरेंडर वैल्यू नहीं है; प्रीमियम सिर्फ एक साल का कवर खरीदता है। [Source 2]',
  '“आत्महत्या पर 45 दिन तक कवर नहीं मिलता।” ऐसा कोई 45 दिन का नियम नहीं है। एकमात्र प्रतीक्षा अवधि 30 दिन की है और वह दुर्घटना के अलावा मृत्यु पर लागू होती है; बाकी हर कारण से मृत्यु पर भुगतान होता है। [Source 1] [Source 2]',
  '“नॉमिनी 30 दिन में क्लेम न करे तो पैसा चला जाता है।” फॉर्म में मृत्यु के 30 दिन के भीतर जमा करने को कहा गया है, और बैंक से कागज़ भेजने के बाद बीमा कंपनी सात दिन में निपटाती है। [Source 4] [Source 8]',
  '“मेडिकल जाँच करानी पड़ती है।” आधिकारिक नामांकन सहमति-सह-घोषणा फॉर्म और ऑटो-डेबिट अधिकार है; इसमें कोई मेडिकल जाँच चरण नहीं है। [Source 3]',
  '“दो बैंकों से ₹2-2 लाख ले सकते हैं।” नामांकन सिर्फ एक खाते से हो सकता है; दोहरा प्रीमियम बीमा कंपनी के पास रहता है और कवर ₹2 लाख पर सीमित है। [Source 1]',
  '“PMJJBY और PMSBY एक ही हैं।” PMSBY ₹20 का दुर्घटना बीमा है (18 से 70 वर्ष) जो दुर्घटना-मृत्यु या विकलांगता पर भुगतान करता है; PMJJBY ₹436 का जीवन बीमा है (18 से 50 वर्ष)। [Source 6]',
];

const SOURCES_LIST_EN = [
  'PMJJBY — Department of Financial Services, Ministry of Finance (official FAQ on premium, part premium, eligibility, 30-day lien, termination at 55 and duplicate cover; updated 5 January 2026)',
  'FAQs on PMJJBY — Jan Suraksha, Department of Financial Services (PDF; death due to any reason, no maturity or surrender value, suicide and murder covered)',
  'PMJJBY consent-cum-declaration and auto-debit form — Jan Suraksha (PDF; ₹436 mandate, debit after 25 May and not later than 1 June)',
  'PMJJBY claim-cum-discharge form — Jan Suraksha (PDF; nominee details, proof of death, submission preferably within 30 days)',
  'Jan Suraksha national portal — enrolment, claims, policy search and grievances for PMJJBY and PMSBY',
  'Press Information Bureau backgrounder, 12 August 2026 (27.78 crore enrolments, 11,31,505 claims received and 10,97,751 disbursed as on 30 June 2026; 30-day waiting period)',
  'India Post — PMJJBY page with the consent form, claim form and FAQ for post office account holders',
  'PMJJBY claims procedure — LIC of India (documents the bank checks, claim processing within seven days, legal heir rule)',
];

const SOURCES_LIST_HI = [
  'PMJJBY — वित्तीय सेवाएँ विभाग, वित्त मंत्रालय (प्रीमियम, आंशिक प्रीमियम, पात्रता, 30 दिन की लियन अवधि, 55 वर्ष पर कवर समाप्ति और दोहरे कवर पर आधिकारिक FAQ; 5 जनवरी 2026 को अद्यतन)',
  'PMJJBY पर अक्सर पूछे जाने वाले सवाल — जन सुरक्षा, वित्तीय सेवाएँ विभाग (PDF; किसी भी कारण से मृत्यु, कोई मैच्योरिटी या सरेंडर वैल्यू नहीं, आत्महत्या व हत्या भी कवर)',
  'PMJJBY सहमति-सह-घोषणा और ऑटो-डेबिट फॉर्म — जन सुरक्षा (PDF; ₹436 का अधिकार, 25 मई के बाद और 1 जून से पहले कटौती)',
  'PMJJBY क्लेम-सह-डिस्चार्ज फॉर्म — जन सुरक्षा (PDF; नॉमिनी विवरण, मृत्यु का प्रमाण, 30 दिन के भीतर जमा करने की सलाह)',
  'जन सुरक्षा राष्ट्रीय पोर्टल — PMJJBY और PMSBY के नामांकन, क्लेम, पॉलिसी सर्च और शिकायत',
  'पत्र सूचना कार्यालय बैकग्राउंडर, 12 अगस्त 2026 (30 जून 2026 तक 27.78 करोड़ नामांकन, 11,31,505 क्लेम प्राप्त और 10,97,751 का भुगतान; 30 दिन की प्रतीक्षा अवधि)',
  'इंडिया पोस्ट — PMJJBY पेज, डाकघर खाताधारकों के लिए सहमति फॉर्म, क्लेम फॉर्म और FAQ',
  'PMJJBY क्लेम प्रक्रिया — भारतीय जीवन बीमा निगम (बैंक द्वारा जाँचे जाने वाले दस्तावेज़, सात दिन में क्लेम प्रक्रिया, कानूनी वारिस का नियम)',
];

export default function JeevanJyotiBimaView({ scheme, initialLang }: JeevanJyotiBimaViewProps) {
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
      (s.slug === 'pm-suraksha-bima-yojana-accidental-cover' || s.category === 'pension')
  ).slice(0, 3);

  const faqs = isHi ? scheme.faqs_hi : scheme.faqs_en;
  const keyFacts = isHi ? KEY_FACTS_HI : KEY_FACTS_EN;
  const premiumRows = isHi ? PREMIUM_ROWS_HI : PREMIUM_ROWS_EN;
  const appropriationRows = isHi ? APPROPRIATION_ROWS_HI : APPROPRIATION_ROWS_EN;
  const covered = isHi ? COVERED_HI : COVERED_EN;
  const notCovered = isHi ? NOT_COVERED_HI : NOT_COVERED_EN;
  const docGroups = isHi ? DOC_GROUPS_HI : DOC_GROUPS_EN;
  const steps = isHi ? STEPS_HI : STEPS_EN;
  const claimSteps = isHi ? CLAIM_STEPS_HI : CLAIM_STEPS_EN;
  const numbersRows = isHi ? NUMBERS_ROWS_HI : NUMBERS_ROWS_EN;
  const myths = isHi ? MYTHS_HI : MYTHS_EN;
  const sources = isHi ? SOURCES_LIST_HI : SOURCES_LIST_EN;
  const docCount = scheme.requiredDocuments_en?.length || 0;

  const tocItems = isHi
    ? [
        { id: 'premium', label: 'प्रीमियम ₹436 और पहले साल की किस्त' },
        { id: 'covered', label: 'क्या कवर है, क्या नहीं' },
        { id: 'eligibility', label: 'कौन जुड़ सकता है' },
        { id: 'waiting', label: '30 दिन की प्रतीक्षा अवधि' },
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
        { id: 'premium', label: 'The ₹436 premium and first-year part premium' },
        { id: 'covered', label: 'What is covered and what is not' },
        { id: 'eligibility', label: 'Who can join' },
        { id: 'waiting', label: 'The 30-day waiting period' },
        { id: 'how-to-join', label: 'How to join' },
        { id: 'documents', label: 'Documents and printable slip' },
        { id: 'renewal', label: 'Renewal and how cover lapses' },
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
                ? 'पीएम जीवन ज्योति बीमा योजना: ₹436 में ₹2 लाख का कवर और क्लेम का तरीका'
                : 'PMJJBY: ₹2 Lakh Life Cover for ₹436 a Year, and How to Claim'}
            </h1>

            <AuthorByline lang={isHi ? 'hi' : 'en'} />

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="प्रधानमंत्री जीवन ज्योति बीमा योजना में सालाना ₹436 देकर ₹2 लाख का जीवन बीमा मिलता है, और यह रकम मृत्यु के किसी भी कारण पर मिलती है — बीमारी, दुर्घटना, प्राकृतिक आपदा, आत्महत्या या हत्या। पैसा नॉमिनी के खाते में जाता है। [Source 1] [Source 2]" />
                  </p>
                  <p>
                    <RichInline text="यह शुद्ध टर्म बीमा है: साल बीत जाने पर कुछ वापस नहीं मिलता, कोई मैच्योरिटी या सरेंडर वैल्यू नहीं। प्रीमियम आपके बैंक या डाकघर खाते से साल में एक बार ऑटो-डेबिट होता है, और कवर 1 जून से 31 मई तक चलता है। [Source 2]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="PMJJBY gives you ₹2 lakh of life cover for ₹436 a year, and it pays on death due to any reason — illness, an accident, a natural calamity, suicide or murder. The money goes to your nominee. [Source 1] [Source 2]" />
                  </p>
                  <p>
                    <RichInline text="It is pure term insurance: nothing comes back if you outlive the year, and there is no maturity or surrender value. The premium is auto-debited once a year from your bank or post office account, and the cover runs from 1 June to 31 May. [Source 2]" />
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
                  ? 'जुड़ने के पहले 30 दिनों में दुर्घटना के अलावा किसी कारण से मृत्यु होने पर क्लेम नहीं मिलता। दुर्घटना से मृत्यु पर पहले दिन से कवर है।'
                  : 'A death other than by accident in the first 30 days after joining is not payable. Accidental death is covered from day one.'}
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

          {/* Premium */}
          <section id="premium" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'प्रीमियम ₹436 और पहले साल की आंशिक किस्त' : 'The ₹436 premium, and why your first payment may be less'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'पूरा सालाना प्रीमियम ₹436 है, यानी रोज़ का लगभग ₹1.20। जो लोग साल के बीच में पहली बार जुड़ते हैं, उनसे उस अवधि का हिस्सा ही लिया जाता है, क्योंकि कवर 31 मई को खत्म होता है। हर नवीनीकरण पर पूरे ₹436 देने होते हैं। [Source 1]'
                    : 'The full annual premium is ₹436, which works out to about ₹1.20 a day. Anyone joining for the first time in the middle of the policy year pays only a part of it, because the cover still ends on 31 May. Every renewal costs the full ₹436. [Source 1]'
                }
              />
            </p>

            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[420px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'कब जुड़े' : 'When you join'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'प्रीमियम' : 'Premium'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {premiumRows.map(([when, amount], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{when}</td>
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
                    ? 'आधिकारिक दस्तावेज़ में ₹436 कैसे बँटता है, यह भी दिया है। इससे पता चलता है कि प्रीमियम का बड़ा हिस्सा बीमा कंपनी के पास जाता है और कमीशन सिर्फ नए नामांकन पर लगता है। [Source 2]'
                    : 'The official documents also show how the ₹436 is split. Most of it goes to the insurer, and the agent commission is paid only on a new enrolment. [Source 2]'
                }
              />
            </p>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[420px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? '₹436 में से' : 'Out of ₹436'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'राशि' : 'Amount'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {appropriationRows.map(([label, amount], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{label}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Covered / not covered */}
          <section id="covered" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'क्या कवर है और क्या नहीं' : 'What is covered, and what is not'}
            </h2>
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
                    'बैंक या डाकघर का व्यक्तिगत बचत खाता हो — एकल या संयुक्त, दोनों चलेंगे, और संयुक्त खाते के सभी धारक अलग-अलग जुड़ सकते हैं।',
                    'नामांकन के समय आयु 18 से 50 वर्ष के बीच हो।',
                    'कई खाते हों तो भी नामांकन सिर्फ एक खाते से हो सकता है।',
                    'संस्थागत खाते पात्र नहीं हैं।',
                    'भारत में खाता रखने वाला NRI भी जुड़ सकता है, पर क्लेम का भुगतान केवल भारतीय रुपये में होगा।',
                    'सदस्यता 55 वर्ष की आयु तक चलती है, बशर्ते हर साल नवीनीकरण हो; 50 के बाद नया प्रवेश नहीं होता।',
                  ]
                : [
                    'You must hold an individual bank or post office account — single or joint. In a joint account, every holder can join separately.',
                    'You must be between 18 and 50 years old at enrolment.',
                    'If you hold accounts in more than one bank, you can join through only one of them.',
                    'Institutional accounts are not eligible.',
                    'An NRI with an account at a branch in India can join, but a claim is paid only in Indian rupees.',
                    'Membership continues up to age 55 with yearly renewal; entry closes after 50.',
                  ]
              ).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Waiting period */}
          <section id="waiting" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? '30 दिन की प्रतीक्षा अवधि (लियन)' : 'The 30-day waiting period'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'जोखिम प्रीमियम कटने की तारीख से शुरू होता है। लेकिन पहले 30 दिनों में दुर्घटना के अलावा किसी कारण से मृत्यु होने पर कवर नहीं मिलता, और ऐसे मामले में क्लेम मान्य नहीं होता। दुर्घटना से मृत्यु पर यह प्रतीक्षा लागू नहीं होती। [Source 1]'
                    : 'Risk starts on the date the premium is debited. But for the first 30 days, a death other than by accident is not covered and no claim is admissible. Accidental death has no such wait. [Source 1]'
                }
              />
            </p>
            <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300 list-disc pl-5">
              {(isHi
                ? [
                    'यह अवधि उन लोगों पर लागू होती है जो पहली बार जुड़ रहे हैं, जो पहले साल नहीं जुड़े और बाद में जुड़ रहे हैं, और जो बीच में निकलकर दोबारा जुड़ रहे हैं। [Source 1]',
                    'जो सदस्य बिना रुकावट हर साल नवीनीकरण कराते हैं, उन पर नई प्रतीक्षा अवधि नहीं लगती।',
                  ]
                : [
                    'It applies to first-time joiners, to those who join late in a later year, and to those who exit and re-join. [Source 1]',
                    'A member who renews every year without a break does not serve a fresh waiting period.',
                  ]
              ).map((item, idx) => (
                <li key={idx}>
                  <RichInline text={item} />
                </li>
              ))}
            </ul>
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
                    ? 'जुड़ने के लिए अलग आवेदन नहीं है — सहमति-सह-घोषणा फॉर्म ही आवेदन है। क्लेम के समय कागज़ अलग होते हैं, इसलिए दोनों सूचियाँ नीचे अलग दी गई हैं। [Source 3] [Source 4]'
                    : 'There is no separate application for joining — the consent-cum-declaration form is the enrolment. A claim needs its own set of papers, so both lists are below. [Source 3] [Source 4]'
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
                  ? 'पर्ची बटन दबाने पर सारे दस्तावेज़ों वाली A4 चेकलिस्ट खुलती है, जिसे आप प्रिंट कर सकते हैं या PDF में सेव कर सकते हैं। क्लेम फॉर्म और सहमति फॉर्म jansuraksha.gov.in पर उपलब्ध हैं।'
                  : 'The slip button opens a printable A4 checklist of all the documents, which you can print or save as a PDF. The consent form and the claim form are published on jansuraksha.gov.in.'}
              </p>
            </div>
          </section>

          {/* Renewal and lapse */}
          <section id="renewal" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'नवीनीकरण, और कवर कब टूटता है' : 'Renewal, and how the cover lapses'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'नवीनीकरण के लिए अलग फॉर्म नहीं भरना पड़ता; सहमति फॉर्म में दिया अधिकार ही काम करता है। आधिकारिक फॉर्म में लिखा है कि कटौती 25 मई के बाद और 1 जून से पहले की जाती है, और नवीनीकरण पर पूरे ₹436 लगते हैं। [Source 3]'
                    : 'Renewal needs no fresh form; the authorisation in your consent form does the work. The official form states that the debit is made after 25 May and not later than 1 June, and that renewal costs the full ₹436. [Source 3]'
                }
              />
            </p>
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/20 p-4 space-y-2">
              <p className="text-sm font-bold text-amber-950 dark:text-amber-200">
                {isHi ? 'कवर इन वजहों से रुक सकता है' : 'The cover stops in these situations'}
              </p>
              <ul className="space-y-2 text-sm text-slate-800 dark:text-slate-200 list-disc pl-5">
                {(isHi
                  ? [
                      '55 वर्ष की आयु पूरी होने पर (जन्मदिन के नज़दीक), चाहे नवीनीकरण चल रहा हो।',
                      'बैंक या डाकघर का खाता बंद हो जाने पर।',
                      'खाते में इतना बैलेंस न रहने पर कि प्रीमियम कट न सके।',
                      'एक ही व्यक्ति का दो खातों से कवर होने पर — कवर ₹2 लाख पर सीमित रहेगा और अतिरिक्त प्रीमियम ज़ब्त होगा।',
                    ]
                  : [
                      'On completing 55 years of age (age nearer birthday), even if you have been renewing.',
                      'If your bank or post office account is closed.',
                      'If the balance is too low for the premium to be debited.',
                      'If the same person is covered through two accounts — the cover is capped at ₹2 lakh and the extra premium is forfeited.',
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
                    ? 'ध्यान रखें: क्लेम उसी शाखा में जाता है जहाँ नामांकन था। दूसरी शाखा या दूसरे बैंक में जमा करने पर कागज़ आगे नहीं बढ़ते। [Source 4]'
                    : 'Note that the claim goes to the branch where the member was enrolled. Papers submitted at another branch or another bank do not move forward. [Source 4]'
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
                ? 'प्रीमियम और शर्तें दिसंबर 2026 में जाँची गईं। प्रीमियम सालाना क्लेम अनुभव के आधार पर बदल सकता है, इसलिए कटौती से पहले अपने बैंक से मौजूदा राशि पुष्टि कर लें।'
                : 'Premium and conditions were checked in December 2026. The premium can be revised on annual claims experience, so confirm the current amount with your bank before the debit.'}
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
                href="https://financialservices.gov.in/pmjjby"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>financialservices.gov.in/pmjjby</span>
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
