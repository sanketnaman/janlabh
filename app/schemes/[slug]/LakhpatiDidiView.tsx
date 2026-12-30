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
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  HelpCircle,
  Info,
  ShieldAlert,
  TrendingUp,
  XCircle,
} from 'lucide-react';

interface LakhpatiDidiViewProps {
  scheme: Scheme;
  initialLang?: Language;
}

const OFFICIAL_DOMAINS = [
  'lakhpatididi.gov.in',
  'pib.gov.in',
  'sansad.in',
  'nrlm.gov.in',
  'mord.gov.in',
];

/**
 * Every inline [Source N] tag resolves to a named, clickable official page.
 */
const SOURCE_LINKS: Record<string, { name: string; url: string; title: string }> = {
  '1': {
    name: 'Lakhpati Didi portal',
    url: 'https://lakhpatididi.gov.in/about-lakhpati-didi/',
    title: 'About Lakhpati Didi — Ministry of Rural Development (definition and income test)',
  },
  '2': {
    name: 'How do I become one',
    url: 'https://lakhpatididi.gov.in/how-do-i-become-a-lakhpati-didi/',
    title: 'How do I become a Lakhpati Didi — identification criteria, implementation plan, financial support',
  },
  '3': {
    name: 'Financial assistance',
    url: 'https://lakhpatididi.gov.in/financial-assistance/',
    title: 'Financial Assistance — Revolving Fund, CIF, bank linkage, SVEP, OSF, MED, clusters, incubators',
  },
  '4': {
    name: 'PIB · 22 Jul 2025',
    url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2146870',
    title: 'PIB, 22 July 2025 — no separate budget; 1,48,32,258 Lakhpati Didis; State/UT annexure',
  },
  '5': {
    name: 'PIB · 28 Jul 2026',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290658',
    title: 'PIB, 28 July 2026 — action plan, 92 lakh SHGs, 3.46 crore Lakhpati Didis, SVEP enterprises, market linkages',
  },
  '6': {
    name: 'Lok Sabha · 27 Jul 2026',
    url: 'https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AS123_3PK8V5.pdf',
    title: 'Lok Sabha annexure, 27 July 2026 — 3.46 crore as on 31 March 2026 and the 6 crore target',
  },
  '7': {
    name: 'Rajya Sabha · 18 Mar 2026',
    url: 'https://www.sansad.in/getFile/annex/270/AU3029_YErb7m.pdf',
    title: 'Rajya Sabha Unstarred Question 3029, 18 March 2026 — no certified technical training; Namo Drone Didi is separate',
  },
  '8': {
    name: 'Portal dashboard',
    url: 'https://lakhpatididi.gov.in/',
    title: 'Lakhpati Didi portal — live dashboard: Lakhpati Didis, potential Didis, Digital Aajeevika Register',
  },
};

/** Direct document links for the sources block, in the same order as the lists below. */
const SOURCE_DOCS = [
  'https://lakhpatididi.gov.in/about-lakhpati-didi/',
  'https://lakhpatididi.gov.in/how-do-i-become-a-lakhpati-didi/',
  'https://lakhpatididi.gov.in/financial-assistance/',
  'https://pib.gov.in/PressReleasePage.aspx?PRID=2146870',
  'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290658',
  'https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AS123_3PK8V5.pdf',
  'https://www.sansad.in/getFile/annex/270/AU3029_YErb7m.pdf',
  'https://lakhpatididi.gov.in/',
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
  ['Cash paid into your account', 'None — no stipend, no transfer'],
  ['Income goal for a Lakhpati Didi', '₹1,00,000 a year'],
  ['Average monthly income needed', '₹10,000 or more'],
  ['How long the income must hold', 'At least 4 agricultural seasons or business cycles'],
  ['Who runs the initiative', 'Ministry of Rural Development, under DAY-NRLM'],
  ['Who gets identified', 'Women already in a DAY-NRLM Self-Help Group'],
  ['Membership needed before identification', '2 years in the SHG, with CIF availed'],
  ['Largest credit line for a group', '₹20 lakh collateral-free bank loan per SHG'],
  ['Where you go to be included', 'Your SHG, Village Organisation or Cluster Level Federation'],
];

const KEY_FACTS_HI = [
  ['सीधे खाते में मिलने वाला पैसा', 'कुछ नहीं — कोई स्टाइपेंड या ट्रांसफर नहीं'],
  ['लखपति दीदी बनने का आय लक्ष्य', 'सालाना ₹1,00,000'],
  ['औसत मासिक आय चाहिए', '₹10,000 या ज़्यादा'],
  ['आय कितने समय टिकनी चाहिए', 'कम से कम 4 कृषि सीज़न या बिज़नेस साइकिल'],
  ['योजना किस मंत्रालय की है', 'ग्रामीण विकास मंत्रालय, DAY-NRLM के तहत'],
  ['किसे लखपति दीदी चुना जाता है', 'DAY-NRLM के स्वयं सहायता समूह की महिला सदस्य'],
  ['चुने जाने से पहले सदस्यता', 'समूह में 2 साल पूरे, और CIF लिया हो'],
  ['समूह के लिए सबसे बड़ा ऋण', '₹20 लाख तक बिना गारंटी बैंक लोन, प्रति SHG'],
  ['जुड़ने के लिए कहाँ जाएँ', 'अपना SHG, ग्राम संगठन (VO) या CLF'],
];

const SUPPORT_ROWS_EN = [
  ['Revolving Fund (RF), per SHG', '₹20,000 to ₹30,000, for lending inside the group'],
  ['Community Investment Fund (CIF), per SHG', 'Up to ₹2.50 lakh, routed through the CLF against a micro-credit plan'],
  ['Collateral-free bank loan, per SHG', 'Up to ₹20 lakh'],
  ['Interest subvention, per SHG', 'Lending rate brought down to 7%, on credit up to ₹3 lakh'],
  ['Overdraft for a Jan-Dhan account', '₹5,000 per woman member'],
  ['Credit guarantee for one woman’s enterprise', 'Loans up to ₹5 lakh, for up to 5 years (Women Enterprise Acceleration Fund)'],
  ['Extra 2% interest subvention on prompt repayment', 'Loans up to ₹1.5 lakh, for up to 3 years'],
  ['Collateral for enterprise collectives and FPOs', 'Up to 50% of the credit, or ₹2 crore, whichever is less'],
  ['Producer Group (PG) support', '₹2 lakh per PG, for working capital and infrastructure'],
  ['Equity grant to a women’s FPO', '₹15 lakh per FPO over three years'],
  ['Start-up Village Entrepreneurship Programme (SVEP)', '₹6.5 crore earmarked per block, with a Block Resource Centre and CRP-EP support'],
  ['One Stop Facility (OSF)', '₹2.5 lakh for an individual enterprise, ₹5 lakh for a group, 10% contributed by the entrepreneur'],
  ['Micro Enterprise Development (MED)', '₹20 lakh per block, for at least 200 enterprises'],
  ['Cluster promotion', '₹5 crore per cluster, engaging at least 100 micro-enterprises'],
  ['Incubator support', '₹10.70 crore per State or UT'],
  ['Aajeevika Grameen Express Yojana (AGEY) transport loan', 'Up to ₹6.5 lakh for an individual, ₹8.5 lakh for a group'],
  ['Vulnerability Reduction Fund (VRF), per Village Organisation', '₹1.50 lakh'],
];

const SUPPORT_ROWS_HI = [
  ['रिवॉल्विंग फंड (RF), प्रति SHG', '₹20,000 से ₹30,000, समूह के अंदर लोन देने के लिए'],
  ['कम्युनिटी इन्वेस्टमेंट फंड (CIF), प्रति SHG', '₹2.50 लाख तक, माइक्रो-क्रेडिट प्लान पर CLF के ज़रिए'],
  ['बिना गारंटी बैंक लोन, प्रति SHG', '₹20 लाख तक'],
  ['ब्याज सब्सिडी, प्रति SHG', '₹3 लाख तक के ऋण पर ब्याज दर 7% तक लाई जाती है'],
  ['जन-धन खाते पर ओवरड्राफ्ट', '₹5,000 प्रति महिला सदस्य'],
  ['एक महिला के उद्यम पर क्रेडिट गारंटी', '₹5 लाख तक का लोन, 5 साल तक (विमेन एंटरप्राइज़ एक्सेलरेशन फंड)'],
  ['समय पर चुकाने पर 2% अतिरिक्त ब्याज सब्सिडी', '₹1.5 लाख तक का लोन, 3 साल तक'],
  ['एंटरप्राइज़ कलेक्टिव और FPO के लिए गारंटी', 'कुल ऋण का 50% तक, या ₹2 करोड़, जो कम हो'],
  ['प्रोड्यूसर ग्रुप (PG) सहायता', '₹2 लाख प्रति PG, वर्किंग कैपिटल और इंफ्रास्ट्रक्चर के लिए'],
  ['महिला FPO को इक्विटी ग्रांट', '₹15 लाख प्रति FPO, तीन साल में'],
  ['स्टार्ट-अप विलेज एंटरप्रेन्योरशिप प्रोग्राम (SVEP)', '₹6.5 करोड़ प्रति ब्लॉक, ब्लॉक रिसोर्स सेंटर और CRP-EP सहायता के साथ'],
  ['वन स्टॉप फैसिलिटी (OSF)', 'व्यक्तिगत उद्यम ₹2.5 लाख, समूह उद्यम ₹5 लाख, 10% योगदान उद्यमी का'],
  ['माइक्रो एंटरप्राइज़ डेवलपमेंट (MED)', '₹20 लाख प्रति ब्लॉक, कम से कम 200 उद्यमों के लिए'],
  ['क्लस्टर विकास', '₹5 करोड़ प्रति क्लस्टर, कम से कम 100 सूक्ष्म उद्यम जुड़ते हैं'],
  ['इनक्यूबेटर सहायता', '₹10.70 करोड़ प्रति राज्य या केंद्र शासित प्रदेश'],
  ['आजीविका ग्रामीण एक्सप्रेस योजना (AGEY) वाहन ऋण', 'व्यक्ति के लिए ₹6.5 लाख तक, समूह के लिए ₹8.5 लाख तक'],
  ['वल्नरेबिलिटी रिडक्शन फंड (VRF), प्रति ग्राम संगठन', '₹1.50 लाख'],
];

const STEPS_EN = [
  {
    head: 'Step 1. Join a DAY-NRLM Self-Help Group and stay active.',
    body: 'The group is the entry point. Planning, implementation and monitoring all run through the SHG, the Village Organisation and the Cluster Level Federation, even though the Lakhpati Didi herself is counted as an individual. [Source 4]',
  },
  {
    head: 'Step 2. Complete two years in the group and take the CIF.',
    body: 'The official identification criteria begin with a member who has completed at least two years and has availed the Community Investment Fund. [Source 2]',
  },
  {
    head: 'Step 3. Get your name on the potential Lakhpati Didi list.',
    body: 'The list is prepared through the SHG federation and the block mission team. States and UTs can add their own criteria, so the district and block decide the final names. [Source 2]',
  },
  {
    head: 'Step 4. Attend the training and pick a livelihood model.',
    body: 'Training is cascaded from master trainers to Community Resource Persons and then to the Didis, and the aim is to have at least two livelihood activities running in the household. [Source 2]',
  },
  {
    head: 'Step 5. Prepare a Lakhpati Plan with your CRP.',
    body: 'The plan is made on a digital tool and covers the activity, the money it needs and the market for it. Plans are then grouped into product or service clusters and linked to government schemes. [Source 2]',
  },
  {
    head: 'Step 6. Take the money as credit and record the income.',
    body: 'The money arrives as CIF or a bank loan, with interest subvention, not as a grant. Income and activity are reported in the Aajeevika Register every six months, which is how the ₹1 lakh is verified. [Source 2] [Source 3]',
  },
];

const STEPS_HI = [
  {
    head: 'चरण 1. DAY-NRLM के स्वयं सहायता समूह से जुड़ें और सक्रिय रहें।',
    body: 'शुरुआत समूह से होती है। योजना बनाना, लागू करना और निगरानी, सब SHG, ग्राम संगठन और CLF के ज़रिए होता है, भले ही लखपति दीदी की गिनती व्यक्तिगत रूप से होती है। [Source 4]',
  },
  {
    head: 'चरण 2. समूह में दो साल पूरे करें और CIF लें।',
    body: 'आधिकारिक पहचान की शर्त यहीं से शुरू होती है — सदस्य के रूप में कम से कम दो साल पूरे हों और कम्युनिटी इन्वेस्टमेंट फंड लिया गया हो। [Source 2]',
  },
  {
    head: 'चरण 3. संभावित लखपति दीदी की सूची में नाम आए।',
    body: 'सूची SHG फेडरेशन और प्रखंड मिशन टीम के ज़रिए बनती है। राज्य अपनी शर्तें जोड़ सकते हैं, इसलिए अंतिम नाम जिला और प्रखंड तय करते हैं। [Source 2]',
  },
  {
    head: 'चरण 4. प्रशिक्षण लें और आजीविका मॉडल चुनें।',
    body: 'प्रशिक्षण मास्टर ट्रेनर से कम्युनिटी रिसोर्स पर्सन और वहाँ से दीदी तक पहुँचता है। लक्ष्य यह है कि घर में कम से कम दो आजीविका गतिविधियाँ चलें। [Source 2]',
  },
  {
    head: 'चरण 5. अपने CRP के साथ लखपति प्लान बनाएँ।',
    body: 'यह प्लान डिजिटल टूल पर बनता है और इसमें गतिविधि, उसके लिए चाहिए पैसा और बाज़ार शामिल होता है। फिर इन प्लानों को क्लस्टर में जोड़कर सरकारी योजनाओं से जोड़ा जाता है। [Source 2]',
  },
  {
    head: 'चरण 6. पैसा ऋण के रूप में लें और आय दर्ज करें।',
    body: 'पैसा CIF या बैंक लोन के रूप में आता है, ब्याज सब्सिडी के साथ — ग्रांट के रूप में नहीं। हर छह महीने में आजीविका रजिस्टर में आय और गतिविधि दर्ज होती है, और उसी से ₹1 लाख की पुष्टि होती है। [Source 2] [Source 3]',
  },
];

const PROGRESS_ROWS_EN = [
  ['22 July 2025', '1,48,32,258 Lakhpati Didis', 'Source 4'],
  ['31 March 2026', 'Over 3.46 crore Lakhpati Didis', 'Source 6'],
  ['December 2026, portal dashboard', '3.76 crore Lakhpati Didis, against 6.46 crore potential', 'Source 8'],
  ['Target', '6 crore Lakhpati Didis; an extra 4.10 crore target shared across States and UTs', 'Source 6'],
  ['Households in the mission', '10.08 crore rural households in about 92 lakh SHGs', 'Source 5'],
  ['Enterprises under SVEP', '4.32 lakh supported till June 2026', 'Source 5'],
];

const PROGRESS_ROWS_HI = [
  ['22 जुलाई 2025', '1,48,32,258 लखपति दीदी', 'Source 4'],
  ['31 मार्च 2026', '3.46 करोड़ से ज़्यादा लखपति दीदी', 'Source 6'],
  ['दिसंबर 2026, पोर्टल डैशबोर्ड', '3.76 करोड़ लखपति दीदी, जबकि संभावित 6.46 करोड़', 'Source 8'],
  ['लक्ष्य', '6 करोड़ लखपति दीदी; 4.10 करोड़ का अतिरिक्त लक्ष्य राज्यों में बाँटा गया', 'Source 6'],
  ['मिशन से जुड़े परिवार', '10.08 करोड़ ग्रामीण परिवार, करीब 92 लाख SHG में', 'Source 5'],
  ['SVEP के तहत उद्यम', 'जून 2026 तक 4.32 लाख उद्यमों को सहायता', 'Source 5'],
];

const STATE_ROWS_EN: [string, string][] = [
  ['Andaman and Nicobar', '411'],
  ['Andhra Pradesh', '17,41,362'],
  ['Arunachal Pradesh', '7,680'],
  ['Assam', '5,58,829'],
  ['Bihar', '14,47,750'],
  ['Chhattisgarh', '4,32,303'],
  ['DNH and Daman Diu', '1,872'],
  ['Goa', '1,556'],
  ['Gujarat', '6,06,805'],
  ['Haryana', '58,577'],
  ['Himachal Pradesh', '82,176'],
  ['Jammu and Kashmir', '52,203'],
  ['Jharkhand', '4,81,940'],
  ['Karnataka', '2,54,698'],
  ['Kerala', '4,12,441'],
  ['Ladakh', '51,736'],
  ['Lakshadweep', '—'],
  ['Madhya Pradesh', '12,84,957'],
  ['Maharashtra', '22,69,981'],
  ['Manipur', '13,302'],
  ['Meghalaya', '44,324'],
  ['Mizoram', '17,161'],
  ['Nagaland', '11,000'],
  ['Odisha', '7,80,996'],
  ['Puducherry', '7,238'],
  ['Punjab', '31,191'],
  ['Rajasthan', '4,27,865'],
  ['Sikkim', '7,847'],
  ['Tamil Nadu', '5,63,242'],
  ['Telangana', '8,00,407'],
  ['Tripura', '61,478'],
  ['Uttar Pradesh', '11,15,982'],
  ['Uttarakhand', '43,266'],
  ['West Bengal', '11,59,682'],
  ['Total', '1,48,32,258'],
];

const STATE_ROWS_HI: [string, string][] = [
  ['अंडमान और निकोबार', '411'],
  ['आंध्र प्रदेश', '17,41,362'],
  ['अरुणाचल प्रदेश', '7,680'],
  ['असम', '5,58,829'],
  ['बिहार', '14,47,750'],
  ['छत्तीसगढ़', '4,32,303'],
  ['दमन-दीव और दादरा-नगर हवेली', '1,872'],
  ['गोवा', '1,556'],
  ['गुजरात', '6,06,805'],
  ['हरियाणा', '58,577'],
  ['हिमाचल प्रदेश', '82,176'],
  ['जम्मू और कश्मीर', '52,203'],
  ['झारखंड', '4,81,940'],
  ['कर्नाटक', '2,54,698'],
  ['केरल', '4,12,441'],
  ['लद्दाख', '51,736'],
  ['लक्षद्वीप', '—'],
  ['मध्य प्रदेश', '12,84,957'],
  ['महाराष्ट्र', '22,69,981'],
  ['मणिपुर', '13,302'],
  ['मेघालय', '44,324'],
  ['मिज़ोरम', '17,161'],
  ['नागालैंड', '11,000'],
  ['ओडिशा', '7,80,996'],
  ['पुदुचेरी', '7,238'],
  ['पंजाब', '31,191'],
  ['राजस्थान', '4,27,865'],
  ['सिक्किम', '7,847'],
  ['तमिलनाडु', '5,63,242'],
  ['तेलंगाना', '8,00,407'],
  ['त्रिपुरा', '61,478'],
  ['उत्तर प्रदेश', '11,15,982'],
  ['उत्तराखंड', '43,266'],
  ['पश्चिम बंगाल', '11,59,682'],
  ['कुल', '1,48,32,258'],
];

const MYTHS_EN = [
  '“₹1 lakh will come into my account.” The ₹1 lakh is an income target your household has to earn from a livelihood activity; it is not an amount the government pays. [Source 1] [Source 4]',
  '“I have to fill an online form on lakhpatididi.gov.in.” The portal publishes guidelines, advisories, training material and a dashboard. Identification is done through the SHG federation and the block mission team, not by an online application. [Source 2]',
  '“Lakhpati Didi is the same as Drone Didi.” No. Namo Drone Didi is run by the Ministry of Agriculture and Farmers Welfare and supplies drones as a package with 15 days of training to one SHG member. The Lakhpati Didi initiative itself gives no certified technical training. [Source 7]',
  '“Every woman gets ₹5 lakh.” ₹5 lakh is the credit guarantee ceiling for a loan taken by one woman entrepreneur under the Women Enterprise Acceleration Fund. It is a bank loan that is repaid, with an interest benefit, not a grant. [Source 2]',
  '“It is a State scheme, so the rules change every year.” DAY-NRLM is a Centrally Sponsored Scheme run with States and UTs, except Chandigarh and Delhi; States can add identification criteria, which is why the block-level list looks different from place to place. [Source 4] [Source 2]',
  '“I can become a Lakhpati Didi without joining a group.” Only Self-Help Group members are identified, and the two-year membership plus CIF condition is the starting point. [Source 2]',
];

const MYTHS_HI = [
  '“₹1 लाख सीधे खाते में आ जाएँगे।” ₹1 लाख वह आय लक्ष्य है जो परिवार को आजीविका से कमाना है; सरकार यह रकम नहीं देती। [Source 1] [Source 4]',
  '“lakhpatididi.gov.in पर ऑनलाइन फॉर्म भरना होता है।” पोर्टल पर दिशानिर्देश, एडवाइज़री, प्रशिक्षण सामग्री और डैशबोर्ड हैं। पहचान SHG फेडरेशन और प्रखंड मिशन टीम करती है, किसी ऑनलाइन आवेदन से नहीं। [Source 2]',
  '“लखपति दीदी और ड्रोन दीदी एक ही हैं।” नहीं। नमो ड्रोन दीदी कृषि एवं किसान कल्याण मंत्रालय की योजना है, जिसमें ड्रोन के साथ समूह की एक सदस्य को 15 दिन का प्रशिक्षण मिलता है। लखपति दीदी के तहत अपना कोई प्रमाणित तकनीकी प्रशिक्षण नहीं दिया जाता। [Source 7]',
  '“हर महिला को ₹5 लाख मिलते हैं।” ₹5 लाख विमेन एंटरप्राइज़ एक्सेलरेशन फंड के तहत एक महिला उद्यमी के लोन पर क्रेडिट गारंटी की सीमा है। यह बैंक लोन है, जिसे ब्याज सहायता के साथ चुकाना होता है — ग्रांट नहीं। [Source 2]',
  '“यह राज्य की योजना है, इसलिए नियम हर साल बदलते हैं।” DAY-NRLM केंद्र प्रायोजित योजना है जो राज्यों के साथ चलती है (चंडीगढ़ और दिल्ली को छोड़कर)। राज्य अपनी पहचान-शर्तें जोड़ सकते हैं, इसलिए हर प्रखंड की सूची अलग दिखती है। [Source 4] [Source 2]',
  '“समूह से जुड़े बिना भी लखपति दीदी बना जा सकता है।” पहचान सिर्फ स्वयं सहायता समूह की सदस्य की होती है, और दो साल की सदस्यता व CIF की शर्त शुरुआती बिंदु है। [Source 2]',
];

const SOURCES_LIST_EN = [
  'About Lakhpati Didi — Ministry of Rural Development, lakhpatididi.gov.in (definition, income test and the four-season condition)',
  'How do I become a Lakhpati Didi — Ministry of Rural Development, lakhpatididi.gov.in (identification criteria, implementation plan, training, Lakhpati Plan, Aajeevika Register)',
  'Financial Assistance — Ministry of Rural Development, lakhpatididi.gov.in (Revolving Fund, CIF, VRF, bank linkage, Producer Groups, FPOs, SVEP, OSF, MED, clusters, incubators, AGEY, Women Enterprise Acceleration Fund, marketing support)',
  'Press Information Bureau — Ministry of Rural Development, 22 July 2025 (no separate budget; 1,48,32,258 Lakhpati Didis; State/UT-wise annexure)',
  'Press Information Bureau — Ministry of Rural Development, 28 July 2026 (action plan, 92 lakh SHGs, 3.46 crore Lakhpati Didis, SVEP enterprises, eSaras and market platforms)',
  'Lok Sabha annexure — Ministry of Rural Development, 27 July 2026 (3.46 crore Lakhpati Didis as on 31 March 2026; target of 6 crore and the extra 4.10 crore target)',
  'Rajya Sabha Unstarred Question No. 3029 — Ministry of Women and Child Development, answered 18 March 2026 (no certified technical training under Lakhpati Didi; Namo Drone Didi is a separate scheme)',
  'Lakhpati Didi portal dashboard — lakhpatididi.gov.in (3.76 crore Lakhpati Didis, 6.46 crore potential, Digital Aajeevika Register; figures as on December 2026)',
];

const SOURCES_LIST_HI = [
  'अबाउट लखपति दीदी — ग्रामीण विकास मंत्रालय, lakhpatididi.gov.in (परिभाषा, आय की शर्त और चार सीज़न की शर्त)',
  'हाउ डू आई बिकम ए लखपति दीदी — ग्रामीण विकास मंत्रालय, lakhpatididi.gov.in (पहचान की शर्तें, क्रियान्वयन योजना, प्रशिक्षण, लखपति प्लान, आजीविका रजिस्टर)',
  'फाइनेंशियल असिस्टेंस — ग्रामीण विकास मंत्रालय, lakhpatididi.gov.in (रिवॉल्विंग फंड, CIF, VRF, बैंक लिंकेज, प्रोड्यूसर ग्रुप, FPO, SVEP, OSF, MED, क्लस्टर, इनक्यूबेटर, AGEY, विमेन एंटरप्राइज़ एक्सेलरेशन फंड, मार्केटिंग सहायता)',
  'पत्र सूचना कार्यालय — ग्रामीण विकास मंत्रालय, 22 जुलाई 2025 (अलग बजट नहीं; 1,48,32,258 लखपति दीदी; राज्यवार अनुलग्नक)',
  'पत्र सूचना कार्यालय — ग्रामीण विकास मंत्रालय, 28 जुलाई 2026 (एक्शन प्लान, 92 लाख SHG, 3.46 करोड़ लखपति दीदी, SVEP उद्यम, eSaras और बाज़ार मंच)',
  'लोकसभा अनुलग्नक — ग्रामीण विकास मंत्रालय, 27 जुलाई 2026 (31 मार्च 2026 तक 3.46 करोड़ लखपति दीदी; 6 करोड़ का लक्ष्य और 4.10 करोड़ का अतिरिक्त लक्ष्य)',
  'राज्यसभा अतारांकित प्रश्न संख्या 3029 — महिला एवं बाल विकास मंत्रालय, 18 मार्च 2026 का उत्तर (लखपति दीदी में कोई प्रमाणित तकनीकी प्रशिक्षण नहीं; नमो ड्रोन दीदी अलग योजना है)',
  'लखपति दीदी पोर्टल डैशबोर्ड — lakhpatididi.gov.in (3.76 करोड़ लखपति दीदी, 6.46 करोड़ संभावित, डिजिटल आजीविका रजिस्टर; आँकड़े दिसंबर 2026 के)',
];

export default function LakhpatiDidiView({ scheme, initialLang }: LakhpatiDidiViewProps) {
  const router = useRouter();
  const { isDark, toggleTheme } = useTheme();
  const isHi = (initialLang || 'en') === 'hi';
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [checkedDocs] = useState<Record<number, boolean>>({});
  const [slipModalOpen, setSlipModalOpen] = useState(false);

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
    (s) => s.id !== scheme.id && (s.category === 'women' || s.id === 'pm-vishwakarma-yojana')
  ).slice(0, 3);

  const faqs = isHi ? scheme.faqs_hi : scheme.faqs_en;
  const keyFacts = isHi ? KEY_FACTS_HI : KEY_FACTS_EN;
  const supportRows = isHi ? SUPPORT_ROWS_HI : SUPPORT_ROWS_EN;
  const steps = isHi ? STEPS_HI : STEPS_EN;
  const progressRows = isHi ? PROGRESS_ROWS_HI : PROGRESS_ROWS_EN;
  const stateRows = isHi ? STATE_ROWS_HI : STATE_ROWS_EN;
  const myths = isHi ? MYTHS_HI : MYTHS_EN;
  const sources = isHi ? SOURCES_LIST_HI : SOURCES_LIST_EN;

  const tocItems = isHi
    ? [
        { id: 'cash', label: 'सीधे पैसे मिलते हैं या नहीं' },
        { id: 'who-is', label: 'लखपति दीदी किसे कहते हैं' },
        { id: 'eligibility', label: 'किसे चुना जाता है' },
        { id: 'support', label: 'कौन-कौन सी आर्थिक सहायता' },
        { id: 'how-to-join', label: 'कैसे जुड़ें' },
        { id: 'progress', label: 'कितनी महिलाएँ, कौन-सा राज्य' },
        { id: 'myths', label: 'गलत जानकारी से बचें' },
        { id: 'faq', label: 'अक्सर पूछे जाने वाले सवाल' },
        { id: 'sources', label: 'स्रोत' },
      ]
    : [
        { id: 'cash', label: 'Is any money paid?' },
        { id: 'who-is', label: 'Who is a Lakhpati Didi' },
        { id: 'eligibility', label: 'Who gets identified' },
        { id: 'support', label: 'What financial support exists' },
        { id: 'how-to-join', label: 'How to join' },
        { id: 'progress', label: 'How many women, which State' },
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
                ? 'लखपति दीदी योजना: ₹1 लाख आय का लक्ष्य, ऋण और जुड़ने का तरीका'
                : 'Lakhpati Didi Yojana: ₹1 Lakh Income Target, Loans and How to Join'}
            </h1>

            <AuthorByline lang={isHi ? 'hi' : 'en'} />

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="लखपति दीदी कोई नकद योजना नहीं है। यह दीनदयाल अंत्योदय योजना-राष्ट्रीय ग्रामीण आजीविका मिशन (DAY-NRLM) के तहत चलने वाली आजीविका पहल है, जो उन्हीं महिलाओं के साथ काम करती है जो पहले से स्वयं सहायता समूह की सदस्य हैं। इसका लक्ष्य है कि परिवार की सालाना आय कम से कम ₹1,00,000 हो जाए। [Source 1] [Source 4]" />
                  </p>
                  <p>
                    <RichInline text="सहायता ऋण, प्रशिक्षण और बाज़ार तक पहुँच के रूप में मिलती है: समूह के लिए रिवॉल्विंग फंड और कम्युनिटी इन्वेस्टमेंट फंड, हर SHG को ₹20 लाख तक बिना गारंटी बैंक लोन, ब्याज दर 7% पर लाने की सब्सिडी, और एक महिला उद्यमी के ₹5 लाख तक के लोन पर क्रेडिट गारंटी। [Source 2] [Source 3]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="Lakhpati Didi is not a cash scheme. It is a livelihood initiative under Deendayal Antyodaya Yojana–National Rural Livelihoods Mission (DAY-NRLM) that works with women who are already members of a Self-Help Group, and its goal is a household income of at least ₹1,00,000 a year. [Source 1] [Source 4]" />
                  </p>
                  <p>
                    <RichInline text="The support arrives as credit, training and market access: a Revolving Fund and Community Investment Fund for the group, collateral-free bank loans up to ₹20 lakh per SHG, interest subvention that brings the effective rate down to 7%, and a credit guarantee on loans up to ₹5 lakh for an individual woman entrepreneur. [Source 2] [Source 3]" />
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
                  ? 'इस योजना में कोई रकम सीधे खाते में नहीं आती। ₹1 लाख वह आय है जो आपको कमानी है, और पैसा ऋण के रूप में मिलता है जिसे चुकाना होता है।'
                  : 'No amount is credited to your account under this initiative. The ₹1 lakh is income you have to earn, and the money you receive is credit that has to be repaid.'}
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

          {/* Does any money get paid */}
          <section id="cash" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'क्या लखपति दीदी में सीधे पैसे मिलते हैं?' : 'Does the government pay money to a Lakhpati Didi?'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'नहीं। लखपति दीदी पहल के लिए अलग बजट नहीं है, और किसी महिला को सिर्फ लखपति दीदी कहे जाने पर कोई रकम नहीं भेजी जाती। प्रशिक्षण, क्षमता निर्माण और सीड फंडिंग सहित सारी गतिविधियाँ DAY-NRLM के तहत ही वित्तपोषित होती हैं। इससे आगे जो सहायता मिलती है वह बैंक लोन या CIF लोन होती है, जिसे सदस्य चुकाती है। [Source 4]'
                    : 'No. There is no separate budget for the Lakhpati Didi initiative, and no money is transferred to a woman because she is called a Lakhpati Didi. Training, capacity building and seed funding are all financed under DAY-NRLM. Anything beyond that comes as a CIF or bank loan, which the member repays. [Source 4]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'इसीलिए आपको किसी लखपति दीदी के खाते में ₹10,000 या ₹1 लाख जमा होने की खबर नहीं मिलेगी। ₹1 लाख वह आय है जो आजीविका से कमाई जानी है, सरकार की ओर से दी जाने वाली रकम नहीं। [Source 1]'
                    : 'This is why you will never see ₹10,000 or ₹1 lakh credited to a Lakhpati Didi’s account. The ₹1 lakh figure is income earned from a livelihood activity, not an amount paid by the government. [Source 1]'
                }
              />
            </p>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {isHi ? 'इसका मतलब यह है' : 'What this means in practice'}
              </p>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                {(isHi
                  ? [
                      'कोई स्टाइपेंड, कोई एकमुश्त राशि और कोई “लखपति दीदी कार्ड” नहीं है; पहचान आय से बनती है और रिकॉर्ड आजीविका रजिस्टर में रहता है।',
                      'पैसा समूह के ज़रिए आता है — पहले CIF, फिर बैंक लिंकेज — और उसे लौटाना होता है।',
                      'अगर कोई वेबसाइट या एजेंट “रजिस्ट्रेशन” के पैसे माँगे, तो वह आधिकारिक नहीं है; पहचान आपके SHG फेडरेशन से होती है।',
                    ]
                  : [
                      'There is no stipend, no lump sum and no “Lakhpati Didi card”; the status comes from income, and the record sits in the Aajeevika Register.',
                      'Money reaches you through the group — first CIF, then bank linkage — and it has to be repaid.',
                      'No official document describes an application fee. Identification happens through your SHG federation, so a website or agent charging for “registration” is not official.',
                    ]
                ).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Who is a Lakhpati Didi */}
          <section id="who-is" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'लखपति दीदी किसे कहते हैं' : 'Who is a Lakhpati Didi'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'आधिकारिक परिभाषा के मुताबिक लखपति दीदी वह स्वयं सहायता समूह सदस्य है जिसकी परिवार की सालाना आय ₹1,00,000 या उससे ज़्यादा है, और औसत मासिक आय ₹10,000 या उससे अधिक है, जो कम से कम चार कृषि सीज़न और/या बिज़नेस साइकिल तक बनी रहे। [Source 1]'
                    : 'By the official definition, a Lakhpati Didi is a Self-Help Group member whose annual household income is ₹1,00,000 or more, with an average monthly income of ₹10,000 or more, sustained for at least four agricultural seasons and/or business cycles. [Source 1]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'आय की गिनती परिवार की होती है, लेकिन पहल का फोकस व्यक्तिगत महिला पर है, समूह पर नहीं। योजना बनाने, लागू करने और निगरानी में SHG, ग्राम संगठन और CLF की भूमिका रहती है। [Source 4]'
                    : 'The income is counted at the household level, but the initiative focuses on the individual woman, not on the group. Planning, implementation and monitoring still run through the SHG, Village Organisation and CLF. [Source 4]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'पहचान में सबको बराबर मौका दिया जाता है, और लगभग 25% दीदियाँ उन परिवारों से ली जा सकती हैं जिनकी आय पहले से ₹1 लाख से ऊपर है, जबकि 75% उन परिवारों से जिनकी आय ₹1 लाख से कम है। यह 2022 के सर्वे पर आधारित सुझाव है, अनिवार्य नियम नहीं। [Source 2]'
                    : 'All categories of SHGs get equal opportunity, and about 25% of Didis may be identified from households already earning above ₹1 lakh, while 75% come from those below ₹1 lakh. This split is a suggestion based on a 2022 survey, not a rule. [Source 2]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'लखपति दीदी एक दर्जा है, कार्ड या प्रमाण पत्र नहीं। आपकी आजीविका गतिविधि और आय हर छह महीने में डिजिटल आजीविका रजिस्टर में दर्ज होती है, और उसी रिकॉर्ड से ₹1 लाख पूरा होने की पुष्टि होती है। [Source 2]'
                    : 'Lakhpati Didi is a status, not a card or a certificate. Your livelihood activity and income are recorded in the Digital Aajeevika Register every six months, and that record is what establishes the ₹1 lakh. [Source 2]'
                }
              />
            </p>
          </section>

          {/* Identification criteria */}
          <section id="eligibility" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'किसे लखपति दीदी चुना जाता है' : 'Who gets identified as a Lakhpati Didi'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'आधिकारिक पोर्टल पर संभावित लखपति दीदी की पहचान के दो मुख्य मानदंड दिए गए हैं। [Source 2]'
                    : 'The official portal sets out two main criteria for identifying a potential Lakhpati Didi. [Source 2]'
                }
              />
            </p>
            <ul className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 list-disc pl-5">
              {(isHi
                ? [
                    'स्वयं सहायता समूह की वह सदस्य जिसने कम से कम दो साल पूरे किए हों और जिसने कम्युनिटी इन्वेस्टमेंट फंड (CIF) लिया हो।',
                    'मिशन की आजीविका गतिविधि से जुड़ी लाभार्थी, जो कम से कम दो आजीविका गतिविधियाँ कर रही हो।',
                  ]
                : [
                    'A Self-Help Group member who has completed a minimum of two years and has availed the Community Investment Fund (CIF).',
                    'A beneficiary of a livelihood intervention through the mission, practising at least two livelihood activities.',
                  ]
              ).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'राज्य और केंद्र शासित प्रदेश अपनी शर्तें भी बना सकते हैं, इसलिए आपके जिले या प्रखंड की सूची में कुछ अतिरिक्त नियम हो सकते हैं। अंतिम फैसला आपके SHG फेडरेशन और प्रखंड मिशन टीम का होता है। [Source 2]'
                    : 'States and UTs can add their own criteria, so your district or block list may carry extra conditions. The final call rests with your SHG federation and the block mission team. [Source 2]'
                }
              />
            </p>
            <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/20 p-4 space-y-2">
              <p className="text-sm font-bold text-rose-900 dark:text-rose-200 flex items-center gap-2">
                <XCircle className="h-4 w-4 shrink-0" />
                <span>{isHi ? 'किसे नहीं चुना जाता' : 'Who is not identified'}</span>
              </p>
              <ul className="space-y-2 text-sm text-slate-800 dark:text-slate-200 list-disc pl-5">
                {(isHi
                  ? [
                      'जो महिला किसी स्वयं सहायता समूह की सदस्य नहीं है — पहचान सिर्फ सदस्यों की होती है।',
                      'जिस समूह ने दो साल पूरे नहीं किए या जिसने CIF नहीं लिया, वह पहली सूची में नहीं आता।',
                      'जिसके नाम पर सिर्फ एक आजीविका गतिविधि है और दूसरी शुरू नहीं हुई है।',
                    ]
                  : [
                      'A woman who is not a member of any Self-Help Group — only members are identified.',
                      'A group that has not completed two years, or has not availed CIF, does not enter the first list.',
                      'A household running only one livelihood activity, with no second activity started.',
                    ]
                ).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Financial support */}
          <section id="support" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'कौन-कौन सी आर्थिक सहायता मिलती है' : 'What financial support actually exists'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'नीचे दी गई हर राशि आधिकारिक पोर्टल और मंत्रालय के जवाबों से ली गई है। ध्यान दें कि ये रकमें आपके हाथ में नकद नहीं आतीं — ये समूह या उद्यम के लिए ऋण और सहायता की सीमाएँ हैं। [Source 2] [Source 3]'
                    : 'Every figure below is taken from the official portal and Ministry replies. Note that none of this is cash in your hand — these are credit lines and support limits for the group or the enterprise. [Source 2] [Source 3]'
                }
              />
            </p>

            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[520px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      {isHi ? 'सहायता' : 'Support'}
                    </th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      {isHi ? 'राशि और किसे मिलती है' : 'Amount and who it reaches'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {supportRows.map(([item, amount], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200 align-top">{item}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 align-top">{amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'ब्याज सब्सिडी का मतलब यह है कि बैंक जो दर लगाता है और 7% के बीच का अंतर सरकार उठाती है, वह भी ₹3 लाख तक के ऋण पर। यानी लोन मुफ्त नहीं होता, महँगा भी नहीं पड़ता। [Source 2]'
                    : 'Interest subvention means the government covers the gap between the bank’s lending rate and 7%, and only on credit up to ₹3 lakh. The loan is not free, but it is not expensive either. [Source 2]'
                }
              />
            </p>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'बिक्री के लिए सरकार eSaras पोर्टल चलाती है और GeM, ONDC, Amazon, Flipkart, Meesho व JioMart के साथ साझेदारी करती है। साथ ही राष्ट्रीय, क्षेत्रीय, राज्य और जिला स्तर पर सरस मेले लगते हैं, जहाँ सीधे ग्राहक से बिक्री होती है। [Source 5]'
                    : 'For selling, the government runs the eSaras platform and partners with GeM, ONDC, Amazon, Flipkart, Meesho and JioMart. Saras Melas are held at national, regional, State and district level, where products are sold directly to customers. [Source 5]'
                }
              />
            </p>
          </section>

          {/* How to join */}
          <section id="how-to-join" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'लखपति दीदी कैसे बनें: चरण दर चरण' : 'How to become a Lakhpati Didi, step by step'}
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
              <Info className="h-4 w-4 text-slate-500 dark:text-slate-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {isHi
                  ? 'कहाँ संपर्क करें: अपनी SHG अध्यक्ष या समूह की बैठक, ग्राम संगठन (VO), CLF, और प्रखंड मिशन प्रबंधन इकाई (BMMU)। पोर्टल पर दिया गया पता: ग्रामीण विकास मंत्रालय, 7वीं मंज़िल, NDCC भवन-II, जय सिंह रोड, नई दिल्ली-110001, फोन 011-23461708।'
                  : 'Who to approach: your SHG president or group meeting, the Village Organisation (VO), the CLF, and the Block Mission Management Unit (BMMU). The portal lists the Ministry at 7th Floor, NDCC Building-II, Jai Singh Road, New Delhi-110001, phone 011-23461708.'}
              </p>
            </div>
          </section>

          {/* Progress */}
          <section id="progress" className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{isHi ? 'कितनी महिलाएँ लखपति दीदी बनीं' : 'How many women have become Lakhpati Didis'}</span>
            </h2>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[520px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'कब' : 'When'}</th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">{isHi ? 'आँकड़ा' : 'Figure'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {progressRows.map(([when, figure, source], idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200 align-top">{when}</td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 align-top">
                        {figure} <span className="text-xs text-slate-500 dark:text-slate-400">[{source}]</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <RichInline
                text={
                  isHi
                    ? 'राज्यवार आँकड़ों का सबसे पूरा सार्वजनिक अनुलग्नक 22 जुलाई 2025 का है, जो नीचे दिया गया है। यह राष्ट्रीय आँकड़े से पुराना है, इसलिए इसे पैमाना समझें, मौजूदा संख्या नहीं। [Source 4]'
                    : 'The most complete public State-wise annexure is dated 22 July 2025 and is reproduced below. It is older than the national figure above, so read it as scale rather than as the current count. [Source 4]'
                }
              />
            </p>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[420px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      {isHi ? 'राज्य / केंद्र शासित प्रदेश' : 'State / Union Territory'}
                    </th>
                    <th className="py-3 px-4 font-bold text-slate-900 dark:text-white text-right">
                      {isHi ? 'लखपति दीदी (22 जुलाई 2025)' : 'Lakhpati Didis (22 July 2025)'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {stateRows.map(([name, count], idx) => (
                    <tr
                      key={idx}
                      className={
                        name === (isHi ? 'कुल' : 'Total')
                          ? 'bg-slate-50 dark:bg-slate-800/60 font-bold'
                          : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                      }
                    >
                      <td className="py-2 px-4 text-slate-800 dark:text-slate-200">{name}</td>
                      <td className="py-2 px-4 text-slate-700 dark:text-slate-300 text-right tabular-nums">{count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
                ? 'सभी आँकड़ों और शर्तों का मिलान दिसंबर 2026 में किया गया। पहचान की शर्तें राज्य बदल सकते हैं, इसलिए अपने प्रखंड मिशन कार्यालय से ताज़ा सूची पूछ लें।'
                : 'All figures and conditions were checked in December 2026. States can vary the identification criteria, so confirm the current list at your block mission office.'}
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
              href="https://lakhpatididi.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>lakhpatididi.gov.in</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <p className="text-slate-500 dark:text-slate-400 flex items-start gap-1.5 pt-1">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              <span>
                {isHi
                  ? 'जनलाभ सरकारी वेबसाइट नहीं है। यह लेख जानकारी के लिए है; पहचान और ऋण के लिए अपने SHG, CLF या प्रखंड मिशन कार्यालय से संपर्क करें।'
                  : 'JanLabh is not a government website. This article is for information; for identification and credit, contact your SHG, CLF or block mission office.'}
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
