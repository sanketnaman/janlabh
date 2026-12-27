import { Scheme } from '@/types';
import { JHEEL_GUIDE } from './schemeGuides/jheel';

export const JHEEL_YOJANA_SCHEME: Scheme = {
  id: 'jharkhand-jheel-yojana',
  slug: 'jharkhand-jheel-yojana',
  title_en: 'Jharkhand JHEEL Yojana: 90% Subsidy for Women’s Poultry Unit, ₹6.51 Lakh Grant',
  title_hi: 'झारखंड झील योजना: महिलाओं की मुर्गीपालन यूनिट पर 90% अनुदान, ₹6.51 लाख सहायता',
  seoTitle_en: JHEEL_GUIDE.seoTitle_en,
  seoTitle_hi: JHEEL_GUIDE.seoTitle_hi,
  lastChecked_en: 'Last checked: December 27, 2026',
  lastChecked_hi: 'आखिरी बार जाँचा गया: 27 दिसंबर 2026',
  shortTitle_en: 'Jharkhand JHEEL Yojana',
  shortTitle_hi: 'झारखंड झील योजना',
  category: 'women',
  state: 'jharkhand',
  stateLabel_en: 'Jharkhand State Scheme',
  stateLabel_hi: 'झारखंड राज्य योजना',
  status: 'Upcoming',
  lastVerified: '27 Dec 2026',
  bannerImage: '/images/schemes/jharkhand-jheel-yojana.webp',
  bannerImage_en: '/images/schemes/jharkhand-jheel-yojana-en.webp',
  bannerImage_hi: '/images/schemes/jharkhand-jheel-yojana-hi.webp',

  benefitSummary_en:
    'Jharkhand JHEEL Yojana is a new scheme for rural women. It plans a layer poultry unit of about 1,200 sq ft with a 90% government grant on a unit cost of ₹7.23 lakh: about ₹6.51 lakh grant and about ₹72,300 as the woman’s share. The cabinet approved the cooperative federation JHEGGFED on 15 December 2026. Applications and guidelines are not out yet.',
  benefitSummary_hi:
    'झारखंड झील योजना ग्रामीण महिलाओं के लिए नई योजना है। इसमें करीब 1,200 वर्गफीट की लेयर मुर्गीपालन यूनिट पर ₹7.23 लाख की लागत का 90% सरकारी अनुदान प्रस्तावित है: करीब ₹6.51 लाख अनुदान और करीब ₹72,300 महिला का हिस्सा। 15 दिसंबर 2026 को मंत्रिपरिषद ने सहकारी संघ JHEGGFED को मंजूरी दी। दिशा-निर्देश और आवेदन अभी जारी नहीं हुए हैं।',
  benefitAmount_en:
    '90% grant on a ₹7.23 lakh layer poultry unit (about ₹6.51 lakh grant; beneficiary share about ₹72,300)',
  benefitAmount_hi:
    '₹7.23 लाख की लेयर मुर्गीपालन यूनिट पर 90% अनुदान (करीब ₹6.51 लाख अनुदान; लाभार्थी का हिस्सा करीब ₹72,300)',
  whoCanApply_en:
    'Announced for rural women of Jharkhand, with around 5,000 women planned. Detailed eligibility rules, age limit, income limit and selection process are not published yet (27 December 2026).',
  whoCanApply_hi:
    'झारखंड की ग्रामीण महिलाओं के लिए घोषित, करीब 5,000 महिलाओं की योजना। विस्तृत पात्रता नियम, आयु सीमा, आय सीमा और चयन प्रक्रिया अभी जारी नहीं हुई है (27 दिसंबर 2026)।',
  applicationMode:
    'Not open yet. No portal, form or last date announced as of 27 December 2026. Do not pay any agent.',
  applicationMode_hi:
    'आवेदन अभी शुरू नहीं हुए। 27 दिसंबर 2026 तक न पोर्टल, न फॉर्म, न आखिरी तारीख घोषित है। किसी एजेंट को पैसे न दें।',

  whatIsThis_en: JHEEL_GUIDE.sections[0].paragraphs_en.join(' '),
  whatIsThis_hi: JHEEL_GUIDE.sections[0].paragraphs_hi.join(' '),

  benefitsList_en: JHEEL_GUIDE.quickFacts.map((fact) => `${fact.label_en}: ${fact.value_en}`),
  benefitsList_hi: JHEEL_GUIDE.quickFacts.map((fact) => `${fact.label_hi}: ${fact.value_hi}`),

  eligibility: {
    eligibleIf_en: JHEEL_GUIDE.eligible_en,
    eligibleIf_hi: JHEEL_GUIDE.eligible_hi,
    notEligibleIf_en: JHEEL_GUIDE.notEligible_en,
    notEligibleIf_hi: JHEEL_GUIDE.notEligible_hi,
  },

  requiredDocuments_en: JHEEL_GUIDE.documents_en,
  requiredDocuments_hi: JHEEL_GUIDE.documents_hi,

  howToApply_en: JHEEL_GUIDE.steps_en,
  howToApply_hi: JHEEL_GUIDE.steps_hi,

  statusCheckGuide_en: JHEEL_GUIDE.statusCheck_en,
  statusCheckGuide_hi: JHEEL_GUIDE.statusCheck_hi,

  commonProblems_en: JHEEL_GUIDE.problems.map((p) => ({
    problem: p.problem_en,
    solution: p.solution_en,
  })),
  commonProblems_hi: JHEEL_GUIDE.problems.map((p) => ({
    problem: p.problem_hi,
    solution: p.solution_hi,
  })),

  faqs_en: JHEEL_GUIDE.faqs.map((f) => ({ q: f.q_en, a: f.a_en })),
  faqs_hi: JHEEL_GUIDE.faqs.map((f) => ({ q: f.q_hi, a: f.a_hi })),

  officialSources: JHEEL_GUIDE.sources,
  keywords: JHEEL_GUIDE.keywords,
  metaDescription_en: JHEEL_GUIDE.metaDescription_en,
  metaDescription_hi: JHEEL_GUIDE.metaDescription_hi,
};
