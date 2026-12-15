import { Scheme } from '@/types';
import { UDYAMI_GUIDE } from './schemeGuides/udyami';

export const BIHAR_UDYAMI_SCHEME: Scheme = {
  id: 'bihar-mukhyamantri-udyami-yojana',
  slug: 'bihar-mukhyamantri-udyami-yojana',
  title_en: 'Bihar Mukhyamantri Udyami Yojana 2026: ₹10 Lakh Loan & Subsidy, Apply Online, List',
  title_hi: 'बिहार मुख्यमंत्री उद्यमी योजना 2026: ₹10 लाख लोन व सब्सिडी, ऑनलाइन आवेदन व लिस्ट',
  seoTitle_en: UDYAMI_GUIDE.seoTitle_en,
  seoTitle_hi: UDYAMI_GUIDE.seoTitle_hi,
  shortTitle_en: 'Bihar Mukhyamantri Udyami Yojana',
  shortTitle_hi: 'बिहार मुख्यमंत्री उद्यमी योजना',
  category: 'employment',
  state: 'bihar',
  stateLabel_en: 'Bihar State',
  stateLabel_hi: 'बिहार राज्य',
  status: 'Active',
  lastVerified: '15 Dec 2026',
  bannerImage: '/images/schemes/bihar-udyami-yojana-en.webp',
  bannerImage_en: '/images/schemes/bihar-udyami-yojana-en.webp',
  bannerImage_hi: '/images/schemes/bihar-udyami-yojana-hi.webp',

  benefitSummary_en:
    'Bihar Mukhyamantri Udyami Yojana (MMUY) gives up to ₹10 lakh to set up a new manufacturing or service unit: 50% of the project cost as a grant (up to ₹5 lakh) and 50% as a loan (up to ₹5 lakh). Open to Bihar residents aged 18 to 50.',
  benefitSummary_hi:
    'बिहार मुख्यमंत्री उद्यमी योजना (MMUY) में नई मैन्युफैक्चरिंग या सर्विस यूनिट के लिए ₹10 लाख तक मिलते हैं: परियोजना लागत का 50% अनुदान (अधिकतम ₹5 लाख) और 50% लोन (अधिकतम ₹5 लाख)। बिहार के 18 से 50 वर्ष के निवासी पात्र हैं।',
  benefitAmount_en: 'Up to ₹10 lakh (₹5 lakh grant + ₹5 lakh loan)',
  benefitAmount_hi: '₹10 लाख तक (₹5 लाख अनुदान + ₹5 लाख लोन)',
  whoCanApply_en:
    'Permanent residents of Bihar aged 18 to 50 who have passed 10+2, ITI or a polytechnic diploma (or equivalent) and are not already a beneficiary of MMUY or Laghu Udyami Yojana.',
  whoCanApply_hi:
    'बिहार के स्थायी निवासी (18 से 50 वर्ष) जिन्होंने 10+2, ITI या पॉलिटेक्निक डिप्लोमा (या समकक्ष) पास किया हो और जो MMUY या लघु उद्यमी योजना के पहले से लाभार्थी न हों।',
  applicationMode: 'Online only (udyami.bihar.gov.in)',
  applicationMode_hi: 'केवल ऑनलाइन (udyami.bihar.gov.in)',

  whatIsThis_en: UDYAMI_GUIDE.sections[0].paragraphs_en.join(' '),
  whatIsThis_hi: UDYAMI_GUIDE.sections[0].paragraphs_hi.join(' '),

  benefitsList_en: UDYAMI_GUIDE.quickFacts.map((fact) => `${fact.label_en}: ${fact.value_en}`),
  benefitsList_hi: UDYAMI_GUIDE.quickFacts.map((fact) => `${fact.label_hi}: ${fact.value_hi}`),

  eligibility: {
    eligibleIf_en: UDYAMI_GUIDE.eligible_en,
    eligibleIf_hi: UDYAMI_GUIDE.eligible_hi,
    notEligibleIf_en: UDYAMI_GUIDE.notEligible_en,
    notEligibleIf_hi: UDYAMI_GUIDE.notEligible_hi,
  },

  requiredDocuments_en: UDYAMI_GUIDE.documents_en,
  requiredDocuments_hi: UDYAMI_GUIDE.documents_hi,

  howToApply_en: UDYAMI_GUIDE.steps_en,
  howToApply_hi: UDYAMI_GUIDE.steps_hi,

  statusCheckGuide_en: UDYAMI_GUIDE.statusCheck_en,
  statusCheckGuide_hi: UDYAMI_GUIDE.statusCheck_hi,
  officialStatusUrl: 'https://udyami.bihar.gov.in/result',

  commonProblems_en: UDYAMI_GUIDE.problems.map((p) => ({
    problem: p.problem_en,
    solution: p.solution_en,
  })),
  commonProblems_hi: UDYAMI_GUIDE.problems.map((p) => ({
    problem: p.problem_hi,
    solution: p.solution_hi,
  })),

  faqs_en: UDYAMI_GUIDE.faqs.map((f) => ({ q: f.q_en, a: f.a_en })),
  faqs_hi: UDYAMI_GUIDE.faqs.map((f) => ({ q: f.q_hi, a: f.a_hi })),

  officialSources: UDYAMI_GUIDE.sources,
  keywords: UDYAMI_GUIDE.keywords,
  metaDescription_en: UDYAMI_GUIDE.metaDescription_en,
  metaDescription_hi: UDYAMI_GUIDE.metaDescription_hi,
};
