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
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  HelpCircle,
  Layers,
  PhoneCall,
  Printer,
  ShieldAlert,
  Square,
  XCircle,
} from 'lucide-react';

interface JharkhandRationCardViewProps {
  scheme: Scheme;
  initialLang?: Language;
}

const OFFICIAL_DOMAINS = [
  'aahar.jharkhand.gov.in/secc-cardholders/search-ration',
  'aahar.jharkhand.gov.in/cardholder-transactions/search-transaction',
  'aahar.jharkhand.gov.in/secc-districts/districts',
  'aahar.jharkhand.gov.in',
  'jsfss.jharkhand.gov.in',
  'bis.jharkhand.gov.in',
  'pgms.dfcajharkhand.in',
  'beneficiary.nha.gov.in',
  'nfsa.gov.in',
  'www.jharkhand.gov.in',
];

const SOURCE_ANCHORS: Record<string, string> = {
  '1': 'Aahar Jharkhand Official Portal (ERCMS & PDS)',
  '2': 'Aahar Jharkhand Cardholder Search & Transaction Portal',
  '3': 'JSFSS Green Ration Card Portal',
  '4': 'National Food Security Portal (NFSA / PMGKAY)',
  '5': 'Mukhyamantri Abua Swasthya Suraksha Yojana (JSAS)',
  '6': 'Jharkhand Food Department PGMS & Consumer Helplines',
  '7': 'Government of Jharkhand — Sona Sobran & Dal Vitran',
  '8': 'Aahar Jharkhand Cardholder Transaction & Lifting History Search',
  '9': 'Ayushman Bharat PM-JAY Beneficiary Portal (NHA)',
  '10': 'Sona Sobran Dhoti-Saari Vitran Yojna — District Seraikela Kharsawan, Govt. of Jharkhand',
};

function RichInline({ text }: { text: string }) {
  const escapedDomains = OFFICIAL_DOMAINS.map((d) => d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const pattern = new RegExp(
    `(\\[Source \\d{1,2}\\]|https?:\\/\\/[^\\s)]+|${escapedDomains}|pgms@dfcajharkhand\\.in|1800-212-5512|1800-345-6598|9868200445|14457|1967)`,
    'g'
  );
  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        const srcMatch = part.match(/^\[Source (\d{1,2})\]$/);
        if (srcMatch) {
          const n = srcMatch[1];
          return (
            <a
              key={idx}
              href={`#source-${n}`}
              title={SOURCE_ANCHORS[n] || `Source ${n}`}
              className="text-[11px] text-slate-500 dark:text-slate-400 underline decoration-dotted underline-offset-2 hover:text-amber-700 dark:hover:text-amber-400 font-normal whitespace-nowrap"
            >
              {part}
            </a>
          );
        }
        if (part === 'pgms@dfcajharkhand.in') {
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
        if (['1800-212-5512', '1800-345-6598', '9868200445', '14457', '1967'].includes(part)) {
          return (
            <a
              key={idx}
              href={`tel:${part.replace(/-/g, '')}`}
              className="text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-800 dark:hover:text-amber-300 font-semibold whitespace-nowrap"
            >
              {part}
            </a>
          );
        }
        if (part.startsWith('http://') || part.startsWith('https://') || OFFICIAL_DOMAINS.includes(part)) {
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
              <ExternalLink className="h-3 w-3 inline shrink-0" aria-hidden="true" />
            </a>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

const KEY_FACTS_EN: [string, string, string][] = [
  ['Department', 'Department of Food, Public Distribution and Consumer Affairs, Government of Jharkhand', '[Source 1]'],
  ['Official Portals', 'aahar.jharkhand.gov.in (NFSA, ERCMS & Search) and jsfss.jharkhand.gov.in (Green Card)', '[Source 1] [Source 3]'],
  ['4 Card Types', 'Yellow (AAY), Pink/Red (PHH), Green (JSFSS), White (Non-NFSA)', '[Source 3] [Source 4]'],
  ['Grain Entitlement', 'AAY: 35 kg/family free (28 kg fortified rice + 7 kg wheat) | PHH: 5 kg/member free (4 kg rice + 1 kg wheat) | Green: 5 kg rice/member free | White: none', '[Source 3] [Source 4]'],
  ['Per-card Add-ons (AAY, PHH, Green)', '1 kg Chana Dal + 1 kg salt free every month; 1 kg sugar at a subsidised rate for AAY only; Sona Sobran 1 dhoti/lungi + 1 saree at ₹10 each, twice a year', '[Source 3] [Source 10]'],
  ['Cards open for new application', 'Only Green (JSFSS) and White (Non-NFSA) cards can be applied online now. There is no vacancy in NFSA Yellow (AAY) and Pink/Red (PHH) cards; a Green card can be converted to NFSA if the family is found eligible.', '[Source 3]'],
  ['Health Cover Link', 'Up to ₹15,00,000/family/year cashless cover under Abua Swasthya Suraksha (AAY, PHH & Green)', '[Source 5]'],
  ['ERCMS Approval Chain', 'Online Submit -> Pending at Operator -> Pending at BSO -> Pending at DSO -> Card Generated', '[Source 1]'],
  ['e-KYC Modes (₹0 Free)', 'PDS Dealer e-PoS fingerprint, Pragya Kendra (CSC), or Mera eKYC + AadhaarFaceRD app', '[Source 1] [Source 8]'],
  ['Helpline & Grievance', '1967 / 1800-212-5512 (PGMS), portal helpline 1800-345-6598, AGRS WhatsApp 9868200445, IVRS 14457, pgms.dfcajharkhand.in', '[Source 6]'],
];

const KEY_FACTS_HI: [string, string, string][] = [
  ['संचालन विभाग', 'खाद्य, सार्वजनिक वितरण एवं उपभोक्ता मामले विभाग, झारखंड सरकार', '[Source 1]'],
  ['आधिकारिक पोर्टल', 'aahar.jharkhand.gov.in (NFSA, ERCMS व सर्च) और jsfss.jharkhand.gov.in (ग्रीन कार्ड)', '[Source 1] [Source 3]'],
  ['4 राशन कार्ड प्रकार', 'पीला (AAY), गुलाबी/लाल (PHH), हरा (JSFSS ग्रीन कार्ड), सफेद (Non-NFSA)', '[Source 3] [Source 4]'],
  ['मासिक अनाज कोटा', 'AAY: 35 kg/परिवार मुफ्त (28 kg फोर्टिफाइड चावल + 7 kg गेहूं) | PHH: 5 kg/सदस्य मुफ्त (4 kg चावल + 1 kg गेहूं) | ग्रीन: 5 kg चावल/सदस्य मुफ्त | सफेद: कोई अनाज नहीं', '[Source 3] [Source 4]'],
  ['प्रति कार्ड अतिरिक्त सामग्री', 'हर महीने 1 kg चना दाल व 1 kg नमक मुफ्त; केवल AAY कार्ड पर 1 kg चीनी अनुदानित दर पर; सोना सोबरन में साल में दो बार ₹10 प्रति वस्त्र धोती/लुंगी व साड़ी', '[Source 3] [Source 10]'],
  ['नए आवेदन के लिए खुले कार्ड', 'अभी ऑनलाइन आवेदन केवल हरा (JSFSS) और सफेद (गैर-NFSA) कार्ड के लिए होता है। NFSA पीला (AAY) और गुलाबी/लाल (PHH) कार्ड में रिक्ति नहीं है; पात्र पाए जाने पर हरा कार्ड बाद में NFSA में बदला जा सकता है।', '[Source 3]'],
  ['स्वास्थ्य बीमा जुड़ाव', 'AAY, PHH व ग्रीन कार्ड पर अबुआ स्वास्थ्य सुरक्षा योजना में ₹15 लाख/परिवार/वर्ष तक कैशलेस इलाज', '[Source 5]'],
  ['ERCMS अनुमोदन क्रम', 'ऑनलाइन जमा -> Pending at Operator -> Pending at BSO -> Pending at DSO -> कार्ड जारी', '[Source 1]'],
  ['e-KYC माध्यम (₹0 मुफ्त)', 'राशन डीलर की e-PoS मशीन, प्रज्ञा केंद्र (CSC) या Mera eKYC + AadhaarFaceRD ऐप', '[Source 1] [Source 8]'],
  ['हेल्पलाइन व शिकायत', '1967 / 1800-212-5512 (PGMS), पोर्टल हेल्पलाइन 1800-345-6598, WhatsApp 9868200445 (अन्न सहायता), IVRS 14457, pgms.dfcajharkhand.in', '[Source 6]'],
];

const CARD_TYPES_EN: {
  color: string;
  badgeClass: string;
  schemeName: string;
  who: string;
  grain: string;
  extras: string;
}[] = [
  {
    color: 'Yellow (AAY)',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    schemeName: 'Antyodaya Anna Yojana (Central NFSA)',
    who: 'Poorest-of-poor households: widows, destitute seniors, disabled heads, landless workers, PVTGs.',
    grain: '35 kg foodgrains per family per month, free (28 kg fortified rice + 7 kg wheat). [Source 4]',
    extras: '1 kg Chana Dal + 1 kg salt free each month, 1 kg sugar at a subsidised rate, Sona Sobran ₹10 dhoti/lungi-saree twice a year, Abua Swasthya ₹15L cover. [Source 5] [Source 10]',
  },
  {
    color: 'Pink / Red (PHH)',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
    schemeName: 'Priority Household (Central NFSA)',
    who: 'Economically vulnerable families meeting NFSA priority inclusion norms and clearing exclusion checks.',
    grain: '5 kg foodgrains per family member per month, free (4 kg fortified rice + 1 kg wheat). [Source 4]',
    extras: '1 kg free Chana Dal + 1 kg free salt per card each month, Sona Sobran ₹10 dhoti-saree twice a year, Abua Swasthya ₹15L cover. [Source 5] [Source 10]',
  },
  {
    color: 'Green (JSFSS)',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    schemeName: 'Jharkhand State Food Security Scheme',
    who: 'Poor Jharkhand families left out of central NFSA quota caps, who still pass exclusion rules.',
    grain: '5 kg rice per member per month, free (state-funded under JSFSS). [Source 3]',
    extras: '1 kg free Chana Dal + 1 kg free salt per card each month, Sona Sobran ₹10 dhoti-saree twice a year, Abua Swasthya ₹15L cover, Maiya Samman linkage. [Source 5] [Source 10]',
  },
  {
    color: 'White (Non-NFSA)',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
    schemeName: 'General / Non-Subsidised Card',
    who: 'Families above subsidised poverty thresholds or falling outside NFSA/JSFSS priority quotas.',
    grain: 'No subsidised rice, wheat, or dal entitlement. [Source 1]',
    extras: 'Official residence & household identity proof; accepted as supporting family ID in state verification drives.',
  },
];

const CARD_TYPES_HI: {
  color: string;
  badgeClass: string;
  schemeName: string;
  who: string;
  grain: string;
  extras: string;
}[] = [
  {
    color: 'पीला कार्ड (AAY)',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    schemeName: 'अंत्योदय अन्न योजना (केंद्रीय NFSA)',
    who: 'अत्यंत गरीब परिवार: विधवा, असहाय बुजुर्ग, दिव्यांग मुखिया, भूमिहीन मजदूर और आदिम जनजाति (PVTG)।',
    grain: 'प्रति परिवार 35 kg अनाज प्रति माह मुफ्त (28 kg फोर्टिफाइड चावल + 7 kg गेहूं)। [Source 4]',
    extras: 'हर महीने 1 kg चना दाल व 1 kg नमक मुफ्त, 1 kg चीनी अनुदानित दर पर, सोना सोबरन ₹10 धोती-साड़ी (साल में 2 बार), अबुआ स्वास्थ्य ₹15 लाख कवर। [Source 5] [Source 10]',
  },
  {
    color: 'गुलाबी / लाल (PHH)',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
    schemeName: 'प्राथमिकता परिवार (केंद्रीय NFSA)',
    who: 'NFSA पात्रता मानक पूरे करने वाले जरूरतमंद परिवार जो अपवर्जन शर्तों से बाहर हैं।',
    grain: 'प्रति सदस्य 5 kg अनाज प्रति माह मुफ्त (4 kg चावल + 1 kg गेहूं)। [Source 4]',
    extras: 'प्रति कार्ड 1 kg चना दाल व 1 kg नमक मुफ्त, सोना सोबरन ₹10 धोती-साड़ी, अबुआ स्वास्थ्य ₹15 लाख कवर। [Source 5] [Source 10]',
  },
  {
    color: 'हरा कार्ड (JSFSS)',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    schemeName: 'झारखंड राज्य खाद्य सुरक्षा योजना',
    who: 'वे पात्र गरीब परिवार जो केंद्रीय NFSA कोटा भरने के कारण पीला/गुलाबी कार्ड नहीं पा सके।',
    grain: 'प्रति सदस्य 5 kg चावल प्रति माह मुफ्त (राज्य वित्तपोषित JSFSS)। [Source 3]',
    extras: 'प्रति कार्ड 1 kg चना दाल व 1 kg नमक मुफ्त, सोना सोबरन ₹10 धोती-साड़ी (साल में 2 बार), अबुआ स्वास्थ्य सुरक्षा ₹15 लाख इलाज, मंईयां सम्मान सत्यापन में मान्य। [Source 5] [Source 10]',
  },
  {
    color: 'सफेद कार्ड (Non-NFSA)',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700',
    schemeName: 'सामान्य / गैर-सब्सिडी कार्ड',
    who: 'आय या संपत्ति सीमा से ऊपर के परिवार जो सब्सिडी वाले राशन कोटे में नहीं आते।',
    grain: 'मुफ्त या सस्ता चावल, गेहूँ और दाल नहीं मिलता। [Source 1]',
    extras: 'आधिकारिक निवास व पारिवारिक पहचान प्रमाण तथा विभिन्न राज्य आवेदनों में सहायक दस्तावेज़ के रूप में उपयोगी।',
  },
];

const DOC_ITEMS_EN = [
  {
    lead: 'Aadhaar Cards of All Members:',
    body: 'Self-attested Aadhaar copies for every member being added or registered. Under JSFSS/NFSA norms, list an adult woman aged 18+ as head of family where available. [Source 1] [Source 3]',
  },
  {
    lead: 'Jharkhand Residence Proof:',
    body: 'Voter ID, electricity or water bill, holding/Khatiyan receipt, rent agreement, or Residential Certificate from Jharsewa.',
  },
  {
    lead: 'Bank Passbook & Photo:',
    body: 'Front page of the female head’s Aadhaar-seeded bank passbook plus a passport-size colour photograph.',
  },
  {
    lead: 'Income / Self-Declaration (Swaghoshana Patra):',
    body: 'Signed family declaration confirming you do not trigger any exclusion rule (govt job, tax payer, 4-wheeler, 5+ acres irrigated land, 3+ room concrete house). [Source 1]',
  },
  {
    lead: 'Deletion or Surrender Slip (if applicable):',
    body: 'Mandatory if a member’s Aadhaar was earlier on a parent’s or another state’s card, or after marriage/relocation — ERCMS blocks duplicate Aadhaar entries without deletion. [Source 1]',
  },
];

const DOC_ITEMS_HI = [
  {
    lead: 'परिवार के सभी सदस्यों का आधार कार्ड:',
    body: 'हर सदस्य के आधार की स्व-सत्यापित प्रति। नियमों के अनुसार जहाँ संभव हो, 18+ वयस्क महिला को परिवार की मुखिया बनाएं। [Source 1] [Source 3]',
  },
  {
    lead: 'झारखंड निवास प्रमाण:',
    body: 'वोटर ID, बिजली या पानी का बिल, खतियान/होल्डिंग रसीद, किरायानामा या झारसेवा आवासीय प्रमाण पत्र।',
  },
  {
    lead: 'बैंक पासबुक व रंगीन फोटो:',
    body: 'महिला मुखिया के आधार-सीडेड बैंक खाते की पासबुक का पहला पन्ना और पासपोर्ट साइज फोटो।',
  },
  {
    lead: 'आय प्रमाण व स्वघोषणा-पत्र:',
    body: 'हस्ताक्षरित स्वघोषणा-सह-पारिवारिक विवरणी कि परिवार सरकारी नौकरी, आयकर, 4-पहिया या 5+ एकड़ सिंचित भूमि जैसे अपवर्जन मानकों में नहीं आता। [Source 1]',
  },
  {
    lead: 'डिलीशन या सरेंडर स्लिप (जरूरी होने पर):',
    body: 'यदि किसी सदस्य का आधार पहले माता-पिता या किसी पुराने कार्ड में जुड़ा है (जैसे शादी या अलग होने पर), तो नया नाम जोड़ने से पहले Deletion Slip अनिवार्य है। [Source 1]',
  },
];

const APPLY_STEPS_EN = [
  {
    head: 'Step 1. Check which card you can apply for today.',
    body: 'Right now the state accepts online applications only for the Green Card (JSFSS) and the White (Non-NFSA) card. There is no vacancy in NFSA Yellow (AAY) and Pink/Red (PHH) cards, but a Green card can be converted to NFSA later if the family meets the eligibility rules. [Source 3]',
  },
  {
    head: 'Step 2. Register the head of family on the JSFSS portal.',
    body: 'Open jsfss.jharkhand.gov.in and click "Register to Apply for Rationcard". Enter the head of household’s name, Aadhaar number, mobile number, district, block, and village/ward exactly as printed on the Aadhaar card. [Source 3]',
  },
  {
    head: 'Step 3. Log in and add family and dealer details.',
    body: 'Sign in as a registered user, pick the card type (Green or White), add your mapped PDS dealer and bank details, and enter every family member with their Aadhaar number. [Source 3]',
  },
  {
    head: 'Step 4. Upload documents and save the Acknowledgement Number.',
    body: 'Upload Aadhaar copies, residence proof, bank passbook, photo, and the self-declaration form, then submit. Save the Acknowledgement Number the portal generates — you need it for e-KYC, status check, and complaints. [Source 1] [Source 3]',
  },
  {
    head: 'Step 5. Complete e-KYC at the dealer e-PoS (free).',
    body: 'Go to your PDS dealer with the Aadhaar card and the Acknowledgement Number (or the Ration Card Number for an existing card) and finish Aadhaar e-KYC on the e-PoS machine by fingerprint, iris, or OTP. The state portal states that an application is approved only after e-KYC is complete. [Source 1]',
  },
  {
    head: 'Step 6. Submit the printed form at the BSO and track the status.',
    body: 'Print the filled form and Acknowledgement Slip, attach self-attested copies, and submit the file at your Block Supply Office. Track it at jsfss.jharkhand.gov.in → Check Application Status with the Rationcard No or Acknowledgement No. A member added to an existing card starts getting ration two months after the addition. [Source 3]',
  },
];

const APPLY_STEPS_HI = [
  {
    head: 'चरण 1. पहले जाँचें कि अभी कौन सा कार्ड बन सकता है।',
    body: 'अभी राज्य ऑनलाइन आवेदन केवल हरा कार्ड (JSFSS) और सफेद कार्ड (गैर-NFSA) के लिए लेता है। NFSA पीला (AAY) और गुलाबी/लाल (PHH) कार्ड में रिक्ति नहीं है, लेकिन पात्रता पूरी होने पर हरा कार्ड बाद में NFSA में बदलवाया जा सकता है। [Source 3]',
  },
  {
    head: 'चरण 2. JSFSS पोर्टल पर मुखिया का पंजीकरण करें।',
    body: 'jsfss.jharkhand.gov.in खोलें और "Register to Apply for Rationcard" पर क्लिक करें। मुखिया का नाम, आधार नंबर, मोबाइल नंबर, जिला, प्रखंड और गाँव/वार्ड आधार कार्ड के अनुसार ही भरें। [Source 3]',
  },
  {
    head: 'चरण 3. लॉगिन कर सदस्य व डीलर जोड़ें।',
    body: 'पंजीकृत उपयोगकर्ता के रूप में लॉगिन करें, कार्ड प्रकार (हरा या सफेद) चुनें, अपना मैप्ड राशन डीलर व बैंक विवरण जोड़ें और हर सदस्य का आधार नंबर भरें। [Source 3]',
  },
  {
    head: 'चरण 4. दस्तावेज़ अपलोड कर पावती संख्या सुरक्षित रखें।',
    body: 'आधार कार्ड, निवास प्रमाण, बैंक पासबुक, फोटो और स्वघोषणा-पत्र अपलोड कर सबमिट करें। पोर्टल जो Acknowledgement Number देता है उसे सुरक्षित रखें — e-KYC, स्टेटस जांच और शिकायत में यही नंबर लगता है। [Source 1] [Source 3]',
  },
  {
    head: 'चरण 5. डीलर की e-PoS मशीन पर e-KYC पूरी कराएं (निःशुल्क)।',
    body: 'आधार कार्ड और Acknowledgement Number (पुराने कार्ड के लिए राशन कार्ड नंबर) लेकर अपने PDS डीलर के पास जाएं और e-PoS मशीन पर अंगूठा, आइरिस या OTP से e-KYC पूरी कराएं। राज्य पोर्टल के अनुसार e-KYC पूरी होने के बाद ही आवेदन स्वीकृत होता है। [Source 1]',
  },
  {
    head: 'चरण 6. प्रिंटेड फॉर्म BSO में जमा करें और स्टेटस देखें।',
    body: 'भरा हुआ फॉर्म व Acknowledgement Slip प्रिंट कर दस्तावेज़ों की स्व-सत्यापित प्रति के साथ प्रखंड आपूर्ति कार्यालय में जमा करें। jsfss.jharkhand.gov.in → Check Application Status पर राशन कार्ड नंबर या Acknowledgement No से स्टेटस देखें। पुराने कार्ड में जोड़े गए सदस्य को दो महीने बाद से राशन मिलता है। [Source 3]',
  },
];

const SOURCES_EN = [
  {
    label: '[Source 1] Aahar Jharkhand Official Portal (ERCMS, Online Services & Application Status) — Dept. of Food, Public Distribution & Consumer Affairs, Govt. of Jharkhand:',
    url: 'https://aahar.jharkhand.gov.in',
  },
  {
    label: '[Source 2] Aahar Jharkhand Cardholder Search, District Lists & Transaction Records:',
    url: 'https://aahar.jharkhand.gov.in/secc-cardholders/search-ration',
  },
  {
    label: '[Source 3] Jharkhand State Food Security Scheme (JSFSS / Green Ration Card) Official Portal:',
    url: 'https://jsfss.jharkhand.gov.in',
  },
  {
    label: '[Source 4] National Food Security Portal (NFSA / PMGKAY Entitlements & ONORC):',
    url: 'https://nfsa.gov.in',
  },
  {
    label: '[Source 5] Mukhyamantri Abua Swasthya Suraksha Yojana (₹15 Lakh Health Cover) — Jharkhand State Arogya Society:',
    url: 'https://bis.jharkhand.gov.in',
  },
  {
    label: '[Source 6] Public Grievance Management System (PGMS) & Food Dept. Helplines (1967 / 1800-212-5512):',
    url: 'https://pgms.dfcajharkhand.in',
  },
  {
    label: '[Source 7] Government of Jharkhand Official Portal (Sona Sobran Dhoti-Saree & Mukhyamantri Dal Vitran Notifications):',
    url: 'https://www.jharkhand.gov.in',
  },
  {
    label: '[Source 8] Aahar Jharkhand Cardholder Transaction & Lifting History Search:',
    url: 'https://aahar.jharkhand.gov.in/cardholder-transactions/search-transaction',
  },
  {
    label: '[Source 9] Ayushman Bharat PM-JAY & 70+ Vaya Vandana Beneficiary Portal — National Health Authority (NHA):',
    url: 'https://beneficiary.nha.gov.in',
  },
  {
    label: '[Source 10] Sona Sobran Dhoti-Saari Vitran Yojna (₹10 dhoti/lungi + ₹10 saree, twice a year) — District Seraikela Kharsawan, Govt. of Jharkhand:',
    url: 'https://seraikela.nic.in/scheme/sona-sobran-dhoti-saari-vitran-yojna',
  },
];

const SOURCES_HI = [
  {
    label: '[Source 1] आहार झारखंड आधिकारिक पोर्टल (ERCMS, ऑनलाइन सेवाएं व आवेदन स्थिति) — खाद्य एवं उपभोक्ता मामले विभाग, झारखंड सरकार:',
    url: 'https://aahar.jharkhand.gov.in',
  },
  {
    label: '[Source 2] आहार झारखंड कार्डधारक खोज, जिलावार सूची व राशन विवरण:',
    url: 'https://aahar.jharkhand.gov.in/secc-cardholders/search-ration',
  },
  {
    label: '[Source 3] झारखंड राज्य खाद्य सुरक्षा योजना (JSFSS / ग्रीन राशन कार्ड) आधिकारिक पोर्टल:',
    url: 'https://jsfss.jharkhand.gov.in',
  },
  {
    label: '[Source 4] राष्ट्रीय खाद्य सुरक्षा पोर्टल (NFSA / PMGKAY अनाज कोटा व ONORC):',
    url: 'https://nfsa.gov.in',
  },
  {
    label: '[Source 5] मुख्यमंत्री अबुआ स्वास्थ्य सुरक्षा योजना (₹15 लाख स्वास्थ्य बीमा) — झारखंड स्टेट आरोग्य सोसाइटी:',
    url: 'https://bis.jharkhand.gov.in',
  },
  {
    label: '[Source 6] जन शिकायत प्रबंधन प्रणाली (PGMS) व टोल-फ्री हेल्पलाइन (1967 / 1800-212-5512):',
    url: 'https://pgms.dfcajharkhand.in',
  },
  {
    label: '[Source 7] झारखंड सरकार आधिकारिक पोर्टल (सोना सोबरन धोती-साड़ी व मुख्यमंत्री दाल वितरण योजना):',
    url: 'https://www.jharkhand.gov.in',
  },
  {
    label: '[Source 8] आहार झारखंड मासिक राशन उठाव व लेन-देन इतिहास जांच:',
    url: 'https://aahar.jharkhand.gov.in/cardholder-transactions/search-transaction',
  },
  {
    label: '[Source 9] आयुष्मान भारत PM-JAY व 70+ वय वंदना लाभार्थी पोर्टल — राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA):',
    url: 'https://beneficiary.nha.gov.in',
  },
  {
    label: '[Source 10] सोना सोबरन धोती-साड़ी वितरण योजना (साल में दो बार ₹10 में धोती/लुंगी व ₹10 में साड़ी) — जिला सरायकेला खरसावां, झारखंड सरकार:',
    url: 'https://seraikela.nic.in/scheme/sona-sobran-dhoti-saari-vitran-yojna',
  },
];

const RELATED_SLUGS = [
  'jharkhand-mukhyamantri-maiya-samman-yojana',
  'jharkhand-abua-awas-yojana-housing',
  'guruji-student-credit-card-jharkhand',
];

export default function JharkhandRationCardView({ scheme, initialLang }: JharkhandRationCardViewProps) {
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
    (s): s is Scheme => s !== undefined
  );

  const tocItems = isHi
    ? [
        { id: 'key-facts', label: 'मुख्य तथ्य तालिका' },
        { id: 'card-colors', label: 'झारखंड में 4 रंग के राशन कार्ड और उनके फायदे' },
        { id: 'pending-at-bso', label: '"Pending at BSO" का मतलब व पूरा अनुमोदन क्रम' },
        { id: 'ekyc-fix', label: 'अधूरी e-KYC ("In Complete Application") कैसे ठीक करें' },
        { id: 'eligibility', label: 'पात्रता व अपवर्जन मानक (Exclusion Criteria)' },
        { id: 'documents', label: 'आवश्यक दस्तावेज़ व चेकलिस्ट' },
        { id: 'how-to-apply', label: 'ऑनलाइन आवेदन, राशन कार्ड फॉर्म व नाम जोड़ना-हटाना' },
        { id: 'status-download', label: 'राशन कार्ड चेक, डाउनलोड व लिस्ट' },
        { id: 'helpline', label: 'शिकायत, हेल्पलाइन नंबर व सावधानी' },
        { id: 'faq', label: 'अक्सर पूछे जाने वाले सवाल' },
      ]
    : [
        { id: 'key-facts', label: 'Key-facts table' },
        { id: 'card-colors', label: 'The 4 Ration Card colors & their benefits' },
        { id: 'pending-at-bso', label: 'What "Pending at BSO" means & ERCMS stages' },
        { id: 'ekyc-fix', label: 'How to fix the mandatory e-KYC / Incomplete alert' },
        { id: 'eligibility', label: 'Eligibility & exclusion criteria (Apvarjan Manak)' },
        { id: 'documents', label: 'Documents required & printable checklist' },
        { id: 'how-to-apply', label: 'How to apply online, ration card form, add or delete members' },
        { id: 'status-download', label: 'Ration card check, download & beneficiary list' },
        { id: 'helpline', label: 'Grievance helpline & fraud caution' },
        { id: 'faq', label: 'Frequently asked questions' },
      ];

  const keyFactsRows = isHi ? KEY_FACTS_HI : KEY_FACTS_EN;
  const cardTypes = isHi ? CARD_TYPES_HI : CARD_TYPES_EN;
  const docItems = isHi ? DOC_ITEMS_HI : DOC_ITEMS_EN;
  const applySteps = isHi ? APPLY_STEPS_HI : APPLY_STEPS_EN;
  const faqs = isHi ? scheme.faqs_hi : scheme.faqs_en;
  const sources = isHi ? SOURCES_HI : SOURCES_EN;
  const lastCheckedLine = isHi ? 'आखिरी बार जाँचा गया: 11 दिसंबर 2026' : 'Last checked: 11 December 2026';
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

        {/* Breadcrumb strip */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-3 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl flex items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 min-w-0">
              <Link href={isHi ? '/hi' : '/'} className="hover:text-amber-600 dark:hover:text-amber-400 shrink-0">
                {isHi ? 'होम' : 'Home'}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              <Link href={isHi ? '/hi/states/jharkhand' : '/states/jharkhand'} className="hover:text-amber-600 dark:hover:text-amber-400 shrink-0">
                {isHi ? 'झारखंड' : 'Jharkhand'}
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
          {/* Hero Banner */}
          {scheme.bannerImage && (
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
              <Image
                src={scheme.bannerImage}
                alt={
                  isHi
                    ? 'झारखंड राशन कार्ड बैनर — पीला AAY, गुलाबी PHH, हरा JSFSS और सफेद कार्ड, झारखंड के जिला मानचित्र पर'
                    : 'Jharkhand Ration Card banner showing the Yellow AAY, Pink PHH, Green JSFSS and White card types over a Jharkhand district map'
                }
                width={1200}
                height={675}
                priority
                className="w-full h-auto rounded-2xl block"
              />
            </div>
          )}

          {/* Hero Card */}
          <section className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-400">
                <Clock className="h-3.5 w-3.5" />
                <span>{lastCheckedLine}</span>
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                {isHi ? scheme.stateLabel_hi : scheme.stateLabel_en}
              </span>
              <Link
                href={isHi ? '/hi/categories/food' : '/categories/food'}
                className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-lime-100 dark:bg-lime-950/60 text-lime-900 dark:text-lime-300 border border-lime-200 dark:border-lime-800 hover:underline"
              >
                {isHi ? 'खाद्य सुरक्षा व राशन कार्ड' : 'Food Security & Ration Card'}
              </Link>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              {isHi
                ? 'झारखंड राशन कार्ड (आहार झारखंड): स्टेटस चेक, Pending at BSO समाधान, 4 कार्ड के फायदे व डाउनलोड'
                : 'Jharkhand Ration Card (Aahar & JSFSS): Status Check, Pending at BSO Fix, 4 Card Types & Download'}
            </h1>

            <AuthorByline lang={isHi ? 'hi' : 'en'} />

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="झारखंड में राशन कार्ड की पूरी सेवाएं खाद्य, सार्वजनिक वितरण एवं उपभोक्ता मामले विभाग के झारखंड राशन कार्ड मैनेजमेंट सिस्टम (ERCMS) से चलती हैं — आहार झारखंड पोर्टल (aahar.jharkhand.gov.in) और ग्रीन कार्ड पोर्टल (jsfss.jharkhand.gov.in) पर। [Source 1] [Source 3] राज्य में चार रंग के कार्ड जारी होते हैं — पीला (AAY), गुलाबी/लाल (PHH), हरा (JSFSS ग्रीन कार्ड) और सफेद (गैर-NFSA) — और सक्रिय कार्ड से अनाज के अलावा हर महीने 1 kg चना दाल व 1 kg नमक मुफ्त, साल में दो बार ₹10 प्रति वस्त्र धोती-साड़ी और ₹15 लाख तक अबुआ स्वास्थ्य सुरक्षा इलाज भी मिलता है। [Source 3] [Source 5] [Source 10]" />
                  </p>
                  <p>
                    <RichInline text="यदि आप jsfss.jharkhand.gov.in के 'Check Application Status' (ERCMS Search Details) पेज पर 'Pending at BSO' और लाल अक्षरों में 'Not Completed (To complete Application Ekyc is Mandatory) / In Complete Application' देख रहे हैं, तो घबराएं नहीं — आपका आवेदन रद्द नहीं हुआ है। नीचे हमने हर कार्ड के फायदे, पात्रता जांच (Eligibility Checker), जरूरी दस्तावेज़ और Pending at BSO व e-KYC ठीक करने का पूरा तरीका आधिकारिक स्रोतों के साथ दिया है। [Source 1] [Source 2]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="Ration card services in Jharkhand are run by the Department of Food, Public Distribution and Consumer Affairs through the Jharkhand Ration Card Management System (ERCMS) on aahar.jharkhand.gov.in and jsfss.jharkhand.gov.in (Green Card). [Source 1] [Source 3] The state issues four card types — Yellow (AAY), Pink/Red (PHH), Green (JSFSS), and White (Non-NFSA) — where active AAY, PHH, and Green cards also unlock 1 kg free Chana Dal and 1 kg free salt every month, ₹10 Sona Sobran dhoti-saree twice a year, and up to ₹15 lakh cashless treatment under Abua Swasthya Suraksha Yojana. [Source 3] [Source 5] [Source 10]" />
                  </p>
                  <p>
                    <RichInline text="If your 'Check Application Status' result on jsfss.jharkhand.gov.in (ERCMS Search Details) shows 'Pending at BSO' along with the red message 'Not Completed (To complete Application Ekyc is Mandatory) / In Complete Application', your file is not rejected. Below you can compare all four card colors, run our eligibility checker, check documents, and follow the exact fix to clear e-KYC and BSO verification. [Source 1] [Source 2]" />
                  </p>
                </>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://aahar.jharkhand.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold transition-colors shadow-xs"
              >
                <span>{isHi ? 'आहार झारखंड पोर्टल खोलें' : 'Open Aahar Jharkhand Portal'}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <Link
                href={isHi ? `/hi/checker?scheme=${scheme.slug}` : `/checker?scheme=${scheme.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors shadow-xs"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{isHi ? 'पात्रता जाँचें (Eligibility Checker)' : 'Check Eligibility'}</span>
              </Link>
              <a
                href="tel:1967"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 text-sm font-semibold transition-colors"
              >
                <PhoneCall className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>{isHi ? 'हेल्पलाइन 1967' : 'Helpline 1967'}</span>
              </a>
            </div>

            {/* Quick Facts Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50">
                <div className="text-xs font-semibold text-amber-900 dark:text-amber-300">
                  {isHi ? 'मासिक राशन लाभ' : 'Monthly grain quota'}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {isHi ? '35 kg/परिवार (AAY) या 5 kg/सदस्य' : '35 kg/family (AAY) or 5 kg/member'}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50">
                <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-300">
                  {isHi ? 'अतिरिक्त राज्य कवरेज' : 'Linked Jharkhand cover'}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {isHi ? '₹15 लाख स्वास्थ्य + ₹10 धोती-साड़ी' : '₹15L health cover + ₹10 Dhoti-Saree'}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isHi ? 'आवेदन व e-KYC शुल्क' : 'Application & e-KYC fee'}
                </div>
                <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {isHi ? '₹0 (डीलर e-PoS व पोर्टल निःशुल्क)' : '₹0 (free on portal & dealer e-PoS)'}
                </div>
              </div>
            </div>
          </section>

          {/* Table of contents */}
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

          {/* Key-facts table */}
          <section
            id="key-facts"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'मुख्य तथ्य तालिका (Key Facts)' : 'Key-facts table'}
            </h2>
            <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[540px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold">
                    <th className="py-3 px-4">{isHi ? 'मुख्य बिंदु' : 'Parameter'}</th>
                    <th className="py-3 px-4">{isHi ? 'आधिकारिक विवरण' : 'Official Provision'}</th>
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

          {/* 4 Card Colors & Benefits */}
          <section
            id="card-colors"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
          >
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>
                  {isHi
                    ? 'झारखंड में कितने रंग के राशन कार्ड होते हैं और उनके फायदे क्या हैं?'
                    : 'Types & Colors of Ration Cards in Jharkhand and Their Benefits'}
                </span>
              </h2>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {isHi ? (
                  <RichInline text="झारखंड खाद्य विभाग आर्थिक स्थिति और केंद्रीय बनाम राज्य कोटे के आधार पर चार रंगों के राशन कार्ड जारी करता है। [Source 3] [Source 4] पीला, गुलाबी/लाल और हरा कार्ड मिलने पर परिवार को मंईयां सम्मान योजना दस्तावेज़ सत्यापन, सोना सोबरन धोती-साड़ी (₹10 प्रति वस्त्र, साल में 2 बार) और मुख्यमंत्री अबुआ स्वास्थ्य सुरक्षा योजना (₹15 लाख/परिवार/वर्ष तक कैशलेस इलाज) जैसे लाभ भी जुड़ते हैं। [Source 5] [Source 7]" />
                ) : (
                  <RichInline text="Jharkhand issues four color-coded ration cards depending on household vulnerability and whether the family falls under central NFSA quotas or the state-funded JSFSS quota. [Source 3] [Source 4] Beyond foodgrains, active Yellow, Pink/Red, and Green cards also qualify families for Sona Sobran Dhoti-Saree (₹10 per garment twice a year) and cashless hospitalisation up to ₹15 lakh/year under Mukhyamantri Abua Swasthya Suraksha Yojana. [Source 5] [Source 7]" />
                )}
              </p>
            </div>

            <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[660px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold">
                    <th className="py-3 px-4">{isHi ? 'कार्ड का रंग / प्रकार' : 'Card Color & Type'}</th>
                    <th className="py-3 px-4">{isHi ? 'योजना व पात्र परिवार' : 'Scheme & Who Qualifies'}</th>
                    <th className="py-3 px-4">{isHi ? 'मासिक राशन (अनाज)' : 'Monthly Foodgrain'}</th>
                    <th className="py-3 px-4">{isHi ? 'अन्य सरकारी फायदे' : 'Linked Benefits'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  {cardTypes.map((card) => (
                    <tr key={card.color}>
                      <td className="py-3.5 px-4 align-top">
                        <span className={`inline-block px-2.5 py-1 rounded-lg border text-xs font-bold ${card.badgeClass}`}>
                          {card.color}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 align-top leading-relaxed">
                        <div className="font-semibold text-slate-900 dark:text-white mb-0.5">{card.schemeName}</div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">{card.who}</div>
                      </td>
                      <td className="py-3.5 px-4 align-top leading-relaxed">
                        <RichInline text={card.grain} />
                      </td>
                      <td className="py-3.5 px-4 align-top leading-relaxed">
                        <RichInline text={card.extras} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* What Pending at BSO means */}
          <section
            id="pending-at-bso"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>
                {isHi
                  ? '"Pending at BSO" का क्या मतलब है? (ERCMS स्टेटस की पूरी प्रक्रिया)'
                  : 'What "Pending at BSO" Means on Aahar Jharkhand (Full ERCMS Approval Chain)'}
              </span>
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="जब आप jsfss.jharkhand.gov.in के 'ERCMS Search Details' (Check Application Status) पेज पर राशन कार्ड नंबर या Acknowledgement No डालकर स्टेटस देखते हैं, तो पोर्टल पर सटीक शब्द 'Pending at BSO' लिखा दिखता है (जिसे कई लोग बोलचाल में 'Pending with BSO' खोजते हैं)। [Source 1] [Source 3] यहाँ BSO का अर्थ Block Supply Officer (प्रखंड आपूर्ति पदाधिकारी) है। इसका मतलब है कि आपका ऑनलाइन आवेदन — चाहे वह नया कार्ड हो, Add Member हो या Rationcard Delete — रद्द नहीं हुआ है, बल्कि आपके प्रखंड कार्यालय के BSO के लॉगिन पर सत्यापन के लिए लंबित है।" />
                  </p>
                  <p>
                    <RichInline text="ERCMS स्टेटस तालिका में आपको Rationcard No, Cardtype (जैसे WHITE, PHH, AAY, GREEN), Member Name, District, Block, Village, Applied Date/Mapped, Dealer व Dealer License No, Requested For (जैसे Rationcard Delete या New Card), Status ('Pending at BSO') और सबसे नीचे ekyc Status दिखता है। [Source 1]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="On the 'ERCMS Search Details' page (Check Application Status) at jsfss.jharkhand.gov.in you can search with either the Rationcard No or the Acknowledgement No. The exact status label printed by the portal is 'Pending at BSO' (often searched by applicants as 'Pending with BSO'). [Source 1] [Source 3] BSO stands for Block Supply Officer. It does not mean your application was rejected — it means your ERCMS request (new card, Add Member, or Rationcard Delete) is sitting in your block office queue for document and e-KYC verification before moving forward." />
                  </p>
                  <p>
                    <RichInline text="The ERCMS status box displays Rationcard No, Cardtype (WHITE, PHH, AAY, or GREEN), Member Name, District, Block, Village, Applied Date/Mapped, Dealer and Dealer License No, Requested For, Status ('Pending at BSO'), and a separate ekyc Status row at the bottom. [Source 1] [Source 3]" />
                  </p>
                </>
              )}
            </div>

            {/* 4-tier ERCMS flow */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {(isHi
                ? [
                    {
                      step: '1. Pending at Operator',
                      desc: 'ऑनलाइन जमा फॉर्म और अपलोड किए गए दस्तावेज़ प्रखंड के डेटा एंट्री ऑपरेटर की प्रारंभिक जाँच में हैं।',
                    },
                    {
                      step: '2. Pending at BSO',
                      desc: 'फाइल प्रखंड आपूर्ति पदाधिकारी (BSO) के पास है। e-KYC पूरी होने और हार्ड कॉपी जाँच के बाद ही BSO इसे आगे बढ़ाते हैं।',
                    },
                    {
                      step: '3. Pending at DSO',
                      desc: 'प्रखंड से पास होने के बाद आवेदन जिला आपूर्ति पदाधिकारी (DSO) के अंतिम अनुमोदन के लिए जिला स्तर पर पहुँचता है।',
                    },
                    {
                      step: '4. Approved / Card Generated',
                      desc: 'DSO की स्वीकृति के बाद राशन कार्ड नंबर जारी/अपडेट हो जाता है और आप कार्ड डाउनलोड व राशन उठाव कर सकते हैं।',
                    },
                  ]
                : [
                    {
                      step: '1. Pending at Operator',
                      desc: 'Your online ERCMS form and uploaded scans are waiting for initial screening by the block data-entry operator.',
                    },
                    {
                      step: '2. Pending at BSO',
                      desc: 'Your file is at the Block Supply Officer desk. BSO verifies e-KYC completion, physical document copies, and eligibility.',
                    },
                    {
                      step: '3. Pending at DSO',
                      desc: 'Cleared by the block office and waiting at the District Supply Officer (DSO) headquarters for final approval.',
                    },
                    {
                      step: '4. Approved / Updated',
                      desc: 'DSO grants final approval; your Ration Card number is issued or member addition/deletion reflects on Aahar.',
                    },
                  ]
              ).map((item) => (
                <div
                  key={item.step}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5"
                >
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{item.step}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Red e-KYC Incomplete Alert Solution */}
          <section
            id="ekyc-fix"
            className="scroll-mt-20 bg-rose-50/70 dark:bg-rose-950/25 p-6 sm:p-8 rounded-2xl border border-rose-200 dark:border-rose-900/60 shadow-sm space-y-4"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {isHi
                    ? 'अधूरी e-KYC का समाधान: "Not Completed (To complete Application Ekyc is Mandatory) / In Complete Application"'
                    : 'Fixing the Red e-KYC Alert: "Not Completed (To complete Application Ekyc is Mandatory) / In Complete Application"'}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-rose-800 dark:text-rose-300">
                  {isHi
                    ? 'अगर Status "Pending at BSO" दिख रहा है और नीचे लाल रंग में ekyc Status अधूरा लिखा है, तो बिना e-KYC पूरा किए BSO फाइल अप्रूव नहीं कर सकते।'
                    : 'When Status says "Pending at BSO" and the red ekyc Status row shows "In Complete Application", ERCMS blocks BSO approval until e-KYC is finished.'}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              {isHi ? (
                <ol className="list-decimal pl-5 space-y-2.5">
                  <li>
                    <strong className="font-bold">सबसे पहले PDS डीलर से e-PoS e-KYC कराएं (₹0 निःशुल्क):</strong>{' '}
                    <RichInline text="स्टेटस बॉक्स में जो Dealer व Dealer License No दिख रहा है (या नजदीकी किसी भी राशन डीलर), वहां अपना आधार कार्ड व राशन कार्ड/Acknowledgement नंबर लेकर जाएं और e-PoS मशीन पर अंगूठा लगवाकर e-KYC पूरी करवाएं। ध्यान दें: Rationcard Delete, Add Member या New Card — सभी सेवाओं में संबंधित सदस्य की e-KYC जरूरी है। [Source 1]" />
                  </li>
                  <li>
                    <strong className="font-bold">फिंगरप्रिंट न आने पर मोबाइल से Face Auth e-KYC करें:</strong>{' '}
                    <RichInline text="बुजुर्गों या मजदूरों का अंगूठा मशीन पर मैच न होने पर Google Play Store से आधिकारिक 'Mera eKYC' और 'AadhaarFaceRD' ऐप इंस्टॉल करें, आधार OTP से लॉगिन करें और चेहरे की स्कैनिंग (Face Authentication) से e-KYC पूरी करें। आप प्रज्ञा केंद्र (CSC) से भी मदद ले सकते हैं। [Source 1]" />
                  </li>
                  <li>
                    <strong className="font-bold">प्रिंटेड फॉर्म व दस्तावेज़ BSO कार्यालय में जमा करें:</strong>{' '}
                    <RichInline text="झारखंड में ऑनलाइन सबमिट करने के बाद भरे हुए आवेदन फॉर्म, Acknowledgement Slip की कॉपी और स्व-सत्यापित दस्तावेज़ (आधार कार्ड, और यदि Rationcard Delete/Add Member है तो मृत्यु/विवाह/डिलीशन प्रमाण) अपने Block वाले BSO कार्यालय में जमा करना जरूरी होता है। [Source 1]" />
                  </li>
                  <li>
                    <strong className="font-bold">15–20 दिन बाद भी वही स्टेटस रहे तो शिकायत दर्ज करें:</strong>{' '}
                    <RichInline text="e-KYC और BSO ऑफिस में कागज़ जमा करने के बाद भी स्टेटस नहीं बदलता, तो Acknowledgement नंबर के साथ pgms.dfcajharkhand.in पर ऑनलाइन शिकायत दर्ज करें या टोल-फ्री 1967 / 1800-212-5512 पर कॉल करें। [Source 6]" />
                  </li>
                </ol>
              ) : (
                <ol className="list-decimal pl-5 space-y-2.5">
                  <li>
                    <strong className="font-bold">Complete e-KYC at your PDS Dealer’s e-PoS machine (free of cost):</strong>{' '}
                    <RichInline text="Take your Aadhaar card and Ration Card / Acknowledgement Number to the Fair Price Shop listed under Dealer in your status box (or any nearby Jharkhand PDS dealer) and complete biometric e-KYC on the e-PoS device. This applies to New Card, Add Member, and Rationcard Delete requests alike. [Source 1]" />
                  </li>
                  <li>
                    <strong className="font-bold">Use Face Authentication if fingerprints fail:</strong>{' '}
                    <RichInline text="For senior citizens or manual workers whose fingerprints fail on e-PoS, install the official 'Mera eKYC' and 'AadhaarFaceRD' apps from Google Play Store (or visit a Pragya Kendra / CSC) and complete Aadhaar Face Authentication e-KYC. [Source 1]" />
                  </li>
                  <li>
                    <strong className="font-bold">Submit the printed file at your Block Supply Office (BSO):</strong>{' '}
                    <RichInline text="Print the ERCMS application and the status page, attach self-attested Aadhaar copies (plus supporting proof for Rationcard Delete / Add Member / income), and hand them in at the Block office shown in your status table. [Source 1]" />
                  </li>
                  <li>
                    <strong className="font-bold">Escalate if stuck after completing both steps:</strong>{' '}
                    <RichInline text="If e-KYC is complete and physical copies are submitted yet 'Pending at BSO' persists for weeks, file a grievance with your Acknowledgement No on pgms.dfcajharkhand.in or call 1967 / 1800-212-5512. [Source 6]" />
                  </li>
                </ol>
              )}
            </div>
          </section>

          {/* Eligibility & Exclusion Criteria */}
          <section
            id="eligibility"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {isHi
                  ? 'पात्रता और अपवर्जन मानक (Eligibility & Exclusion Criteria)'
                  : 'Who Is Eligible — and Who Is Excluded (Apvarjan Manak)'}
              </h2>
              <Link
                href={isHi ? `/hi/checker?scheme=${scheme.slug}` : `/checker?scheme=${scheme.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-colors shrink-0"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{isHi ? 'अपनी पात्रता चेक करें' : 'Run Eligibility Checker'}</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 space-y-3">
                <h3 className="text-base sm:text-lg font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>{isHi ? 'पात्र परिवार (Who Can Apply)' : 'Eligible Households'}</span>
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {(isHi ? scheme.eligibility.eligibleIf_hi : scheme.eligibility.eligibleIf_en).map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 space-y-3">
                <h3 className="text-base sm:text-lg font-bold text-rose-900 dark:text-rose-300 flex items-center gap-2">
                  <XCircle className="h-5 w-5 shrink-0" />
                  <span>{isHi ? 'अपवर्जन मानक — अपात्र परिवार' : 'Exclusion Rules (Not Eligible for Subsidised Cards)'}</span>
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {(isHi ? scheme.eligibility.notEligibleIf_hi : scheme.eligibility.notEligibleIf_en).map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Documents Required + Printable Checklist */}
          <section
            id="documents"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>{isHi ? 'आवश्यक दस्तावेज़ (Documents Required)' : 'Documents Required'}</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {isHi
                    ? 'तैयारी के लिए नीचे टिक करें और प्रिंट स्लिप निकालें।'
                    : 'Tick off items as you gather them, or print a clean preparation slip.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSlipModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-700 text-white text-xs sm:text-sm font-bold transition-colors shrink-0 cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                <span>{isHi ? 'दस्तावेज़ स्लिप प्रिंट करें' : 'Print Document Slip'}</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {docItems.map((doc, idx) => {
                const isChecked = !!checkedDocs[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleDoc(idx)}
                    className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800'
                        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      <span className="font-bold text-slate-900 dark:text-white">{doc.lead}</span>{' '}
                      <RichInline text={doc.body} />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* How to Apply Online */}
          <section
            id="how-to-apply"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi
                ? 'ऑनलाइन आवेदन कैसे करें (नया कार्ड, ग्रीन कार्ड, नाम जोड़ना व हटाना)'
                : 'How to Apply Online (New Card, Green Card, Add or Delete Member)'}
            </h2>
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/50 space-y-1.5">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {isHi ? 'राशन कार्ड फॉर्म झारखंड (ऑनलाइन फॉर्म व प्रिंट)' : 'Ration Card Form Jharkhand (online form and print)'}
              </h3>
              {isHi ? (
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <RichInline text="राशन कार्ड फॉर्म कोई अलग PDF नहीं है — इसे jsfss.jharkhand.gov.in पर 'Register to Apply for Rationcard' में ऑनलाइन भरें, फिर पोर्टल का भरा हुआ फॉर्म और Acknowledgement Slip प्रिंट करें। स्वघोषणा-पत्र (Swaghoshana Patra) तथा आधार, निवास प्रमाण व बैंक पासबुक की स्व-सत्यापित कॉपी लगाकर फाइल प्रखंड आपूर्ति कार्यालय में जमा करें। [Source 1] [Source 3]" />
                </p>
              ) : (
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <RichInline text="The ration card form is not a separate PDF — fill it online at jsfss.jharkhand.gov.in under 'Register to Apply for Rationcard', then print the filled form and the Acknowledgement Slip the portal generates. Attach the self-declaration (Swaghoshana Patra) and self-attested Aadhaar, residence proof and bank passbook, and submit the file at your Block Supply Office. [Source 1] [Source 3]" />
                </p>
              )}
            </div>
            <div className="space-y-3">
              {applySteps.map((step, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  <span className="font-bold text-slate-900 dark:text-white">{step.head}</span>{' '}
                  <RichInline text={step.body} />
                </div>
              ))}
            </div>
          </section>

          {/* Status Check, List & Download */}
          <section
            id="status-download"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi
                ? 'राशन कार्ड चेक झारखंड: स्टेटस, डाउनलोड व पात्रता सूची'
                : 'Ration Card Check Jharkhand: Status, Download & Beneficiary List'}
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {isHi
                    ? '1. राशन कार्ड चेक झारखंड: आवेदन का लाइव स्टेटस (Acknowledgement No से)'
                    : '1. Ration Card Check Jharkhand: live application status (Acknowledgement No)'}
                </h3>
                <p>
                  {isHi ? (
                    <RichInline text="jsfss.jharkhand.gov.in → Check Application Status (ERCMS Search Details) खोलें। Ration Card Number या Acknowledgement No डालें — स्क्रीन पर Status (Pending at Operator / Pending at BSO / Pending at DSO / Approved) और ekyc Status दिख जाएगा। [Source 1] [Source 3]" />
                  ) : (
                    <RichInline text="Open jsfss.jharkhand.gov.in → Check Application Status (ERCMS Search Details). Enter either the Rationcard No or the Acknowledgement No to see your current stage (Pending at Operator / Pending at BSO / Pending at DSO) and the ekyc Status. [Source 1] [Source 3]" />
                  )}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {isHi
                    ? '2. झारखंड राशन कार्ड डाउनलोड (ई-राशन कार्ड देखें व प्रिंट करें)'
                    : '2. Jharkhand Ration Card Download: view and print e-ration card'}
                </h3>
                <p>
                  {isHi ? (
                    <RichInline text="aahar.jharkhand.gov.in/secc-cardholders/search-ration पर अपना Ration Card Number डालें — पोर्टल कार्डधारक रिकॉर्ड दिखाता है, जिसे आप देख, प्रिंट या ब्राउज़र से PDF में सेव कर सकते हैं। कार्ड की डिजिटल जानकारी 'Mera Ration' ऐप में भी दिखती है। [Source 2]" />
                  ) : (
                    <RichInline text="Open aahar.jharkhand.gov.in/secc-cardholders/search-ration and enter your Ration Card Number — the portal shows the cardholder record, which you can view, print or save as a PDF from the browser. The Mera Ration app also shows your e-ration card details. [Source 2]" />
                  )}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {isHi
                    ? '3. झारखंड राशन कार्ड लिस्ट 2026 (जिला, प्रखंड, पंचायत व डीलर)'
                    : '3. Jharkhand Ration Card List 2026: district, block, panchayat and dealer'}
                </h3>
                <p>
                  {isHi ? (
                    <RichInline text="aahar.jharkhand.gov.in/secc-districts/districts खोलें और अपना जिला, प्रखंड, पंचायत/वार्ड और उचित दर दुकान (डीलर) चुनें — उस दुकान की मासिक पात्रता सूची (beneficiary list) खुल जाएगी। [Source 2]" />
                  ) : (
                    <RichInline text="Open aahar.jharkhand.gov.in/secc-districts/districts and choose your district, block, panchayat/ward and Fair Price Shop dealer — the monthly beneficiary list for that shop opens. [Source 2]" />
                  )}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {isHi
                    ? '4. हर महीने का राशन उठाव (Transaction History)'
                    : '4. Monthly ration lift history (transactions)'}
                </h3>
                <p>
                  {isHi ? (
                    <RichInline text="डीलर द्वारा कितना अनाज मिला यह देखने के लिए aahar.jharkhand.gov.in/cardholder-transactions/search-transaction पर जाकर अपना राशन कार्ड नंबर, महीना और वर्ष दर्ज करें। [Source 8]" />
                  ) : (
                    <RichInline text="Open aahar.jharkhand.gov.in/cardholder-transactions/search-transaction and enter your Ration Card Number, month, and year to verify exact quantities lifted on e-PoS. [Source 8]" />
                  )}
                </p>
              </div>
            </div>
          </section>

          {/* Helpline & Caution */}
          <section
            id="helpline"
            className="scroll-mt-20 bg-amber-50/70 dark:bg-amber-950/25 p-6 sm:p-8 rounded-2xl border border-amber-200 dark:border-amber-900/50 shadow-sm space-y-3"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-amber-700 dark:text-amber-400 shrink-0" />
              <span>{isHi ? 'हेल्पलाइन नंबर, शिकायत और ज़रूरी सावधानी' : 'Official Helplines, Grievance Portal & Caution'}</span>
            </h2>
            <div className="space-y-2.5 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              {isHi ? (
                <>
                  <p>
                    <RichInline text="राशन कार्ड अटकने, कम राशन मिलने या डीलर की शिकायत के लिए PGMS हेल्पलाइन 1967 या 1800-212-5512 पर कॉल करें, विभाग के पोर्टल हेल्पलाइन 1800-345-6598 पर कॉल करें, अन्न सहायता WhatsApp 9868200445 पर 'Hi' भेजें या IVRS 14457 पर कॉल करें, pgms@dfcajharkhand.in पर ईमेल करें, या pgms.dfcajharkhand.in पर ऑनलाइन शिकायत दर्ज करें। अबुआ स्वास्थ्य सुरक्षा कार्ड (₹15 लाख) से जुड़ी सहायता के लिए 104 पर कॉल करें। [Source 5] [Source 6]" />
                  </p>
                  <p className="font-medium">
                    <RichInline text="सावधानी: ऑनलाइन आवेदन, स्टेटस जांच और डीलर पर e-PoS e-KYC पूरी तरह निःशुल्क हैं। 'Pending at BSO' हटवाने या कार्ड बनवाने के नाम पर किसी एजेंट को पैसे या अनजान व्यक्ति को आधार OTP न दें। [Source 1]" />
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <RichInline text="For stuck ERCMS files, dealer issues, or ration quantity complaints, call the PGMS helpline 1967 or 1800-212-5512, call the department portal helpline 1800-345-6598, send 'Hi' on the AGRS WhatsApp number 9868200445 or call IVRS 14457, email pgms@dfcajharkhand.in, or submit a ticket on pgms.dfcajharkhand.in. For Abua Swasthya Suraksha Yojana (₹15 lakh health cover) help, call 104. [Source 5] [Source 6]" />
                  </p>
                  <p className="font-medium">
                    <RichInline text="Caution: Checking status, applying on official portals, and completing e-KYC on a PDS dealer’s e-PoS machine are free. Never pay middlemen or share OTPs with strangers promising to clear 'Pending at BSO' status. [Source 1]" />
                  </p>
                </>
              )}
            </div>
          </section>

          {/* FAQs */}
          <section
            id="faq"
            className="scroll-mt-20 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>{isHi ? 'अक्सर पूछे जाने वाले सवाल (FAQs)' : 'Frequently Asked Questions'}</span>
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        <RichInline text={faq.a} />
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Official Sources */}
          <section
            id="official-sources"
            className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
          >
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'आधिकारिक स्रोत (Official Sources)' : 'Official Sources'}
            </h2>
            <ol className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {sources.map((src, idx) => (
                <li key={idx} id={`source-${idx + 1}`} className="leading-relaxed">
                  <span className="font-medium">{src.label}</span>{' '}
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-700 dark:text-amber-400 underline underline-offset-2 break-all hover:text-amber-800 dark:hover:text-amber-300"
                  >
                    {src.url}
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* Related Jharkhand Schemes */}
          {relatedSchemes.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {isHi ? 'झारखंड की अन्य संबंधित योजनाएं' : 'Related Jharkhand Schemes'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedSchemes.map((rel) => (
                  <Link
                    key={rel.id}
                    href={isHi ? `/hi/schemes/${rel.slug}` : `/schemes/${rel.slug}`}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-amber-400 dark:hover:border-amber-700 transition-all shadow-xs flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">
                        {isHi ? rel.stateLabel_hi : rel.stateLabel_en}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {isHi ? rel.shortTitle_hi : rel.shortTitle_en}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                        {isHi ? rel.benefitAmount_hi : rel.benefitAmount_en}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400 mt-2">
                      <span>{isHi ? 'विवरण देखें' : 'View details'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <PreferredSourceButton lang={isHi ? 'hi' : 'en'} className="mb-6" />

          <CommunityCallout lang={initialLang || 'en'} />
        </div>

        {/* Print-only clean preparation sheet */}
        <div className="hidden print:block p-6 space-y-4 text-black bg-white">
          <h1 className="text-xl font-bold">{isHi ? scheme.title_hi : scheme.title_en}</h1>
          <p className="text-xs">{lastCheckedLine}</p>
          <h2 className="text-base font-bold pt-2">{isHi ? 'आवश्यक दस्तावेज़' : 'Documents Required'}</h2>
          <ul className="list-disc pl-5 text-xs space-y-1">
            {docItems.map((d, i) => (
              <li key={i}>
                <strong>{d.lead}</strong> {d.body}
              </li>
            ))}
          </ul>
          <p className="text-[11px] pt-4 border-t border-slate-300">{nonGovFooter}</p>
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
          onOpenLegal={(page) => {
            const prefix = isHi ? '/hi' : '';
            if (page === 'privacy') router.push(`${prefix}/privacy-policy`);
            else if (page === 'terms' || page === 'disclaimer') router.push(`${prefix}/terms`);
            else if (page === 'contact') router.push(`${prefix}/contact`);
            else router.push(`${prefix}/about`);
          }}
        />
      </div>

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        lang={initialLang || 'en'}
        onSelectScheme={(selected) => {
          setSearchModalOpen(false);
          const prefix = isHi ? '/hi' : '';
          router.push(`${prefix}/schemes/${selected.slug}`);
        }}
        onSelectUpdate={(upd) => {
          setSearchModalOpen(false);
          const prefix = isHi ? '/hi' : '';
          router.push(`${prefix}/updates/${upd.slug}`);
        }}
      />

      <DocumentSlipModal
        isOpen={slipModalOpen}
        onClose={() => setSlipModalOpen(false)}
        scheme={scheme}
        isHi={isHi}
        checkedDocs={checkedDocs}
        lastCheckedLabel={lastCheckedLine}
        nonGovFooterText={nonGovFooter}
        documentsEn={scheme.requiredDocuments_en}
        documentsHi={scheme.requiredDocuments_hi}
      />
    </div>
  );
}
