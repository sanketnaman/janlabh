export type Language = 'en' | 'hi';

export type SchemeCategory = 
  | 'farmers'
  | 'women'
  | 'students'
  | 'scholarships'
  | 'health'
  | 'housing'
  | 'food'
  | 'pension'
  | 'employment';

export type SchemeState = 
  | 'all-india'
  | 'jharkhand'
  | 'bihar'
  | 'uttar-pradesh'
  | 'rajasthan'
  | 'madhya-pradesh'
  | 'maharashtra'
  | 'gujarat'
  | 'chhattisgarh'
  | 'west-bengal'
  | 'goa';

export interface OfficialSource {
  name: string;
  authority: string;
  url: string;
  verificationDate: string;
}

export interface Scheme {
  id: string;
  slug: string;
  title_en: string;
  title_hi: string;
  seoTitle_en?: string;
  seoTitle_hi?: string;
  lastChecked_en?: string;
  lastChecked_hi?: string;
  shortTitle_en: string;
  shortTitle_hi: string;
  category: SchemeCategory;
  state: SchemeState;
  stateLabel_en: string;
  stateLabel_hi: string;
  status: 'Active' | 'Updated' | 'Upcoming';
  lastVerified: string;
  
  // Quick Answer Box
  benefitSummary_en: string;
  benefitSummary_hi: string;
  benefitAmount_en: string;
  benefitAmount_hi: string;
  whoCanApply_en: string;
  whoCanApply_hi: string;
  applicationMode: string;
  applicationMode_hi?: string;
  bannerImage?: string;
  secondaryImage?: string;
  bannerImage_en?: string;
  bannerImage_hi?: string;
  galleryImages?: string[];
  
  // Comprehensive Sections
  whatIsThis_en: string;
  whatIsThis_hi: string;
  benefitsList_en: string[];
  benefitsList_hi: string[];
  
  eligibility: {
    eligibleIf_en: string[];
    eligibleIf_hi: string[];
    notEligibleIf_en: string[];
    notEligibleIf_hi: string[];
  };
  
  requiredDocuments_en: string[];
  requiredDocuments_hi: string[];
  
  howToApply_en: string[];
  howToApply_hi: string[];
  
  statusCheckGuide_en: string;
  statusCheckGuide_hi: string;
  officialStatusUrl?: string;
  
  commonProblems_en: { problem: string; solution: string }[];
  commonProblems_hi: { problem: string; solution: string }[];
  
  faqs_en: { q: string; a: string }[];
  faqs_hi: { q: string; a: string }[];
  
  officialSources: OfficialSource[];
  keywords: string[];
  metaDescription_en: string;
  metaDescription_hi: string;
}

export interface UpdateArticle {
  id: string;
  slug: string;
  title_en: string;
  title_hi: string;
  seoTitle_en?: string;
  seoTitle_hi?: string;
  lastChecked_en?: string;
  lastChecked_hi?: string;
  metaDescription_en?: string;
  metaDescription_hi?: string;
  category: 'scheme-update' | 'scholarship' | 'announcement' | 'recruitment';
  publishedDate: string;
  updatedDate: string;
  lastVerified: string;
  summary_en: string;
  summary_hi: string;
  keyFacts_en: string[];
  keyFacts_hi: string[];
  importantDates_en?: string[];
  importantDates_hi?: string[];
  whoIsAffected_en: string;
  whoIsAffected_hi: string;
  whatShouldUsersDo_en: string[];
  whatShouldUsersDo_hi: string[];
  officialSource: OfficialSource;
  relatedSchemeSlug?: string;
  bannerImage?: string;
  faqs_en?: { q: string; a: string }[];
  faqs_hi?: { q: string; a: string }[];
}

export interface CategoryInfo {
  id: SchemeCategory;
  name_en: string;
  name_hi: string;
  iconName: string;
  description_en: string;
  description_hi: string;
  priorityCriteria_en: string;
  priorityCriteria_hi: string;
}

export interface GuideQuickFact {
  label_en: string;
  label_hi: string;
  value_en: string;
  value_hi: string;
}

export interface GuideSection {
  id: string;
  heading_en: string;
  heading_hi: string;
  paragraphs_en: string[];
  paragraphs_hi: string[];
  bullets_en?: string[];
  bullets_hi?: string[];
}

export interface GuideTable {
  title_en: string;
  title_hi: string;
  note_en?: string;
  note_hi?: string;
  columns_en: string[];
  columns_hi: string[];
  rows_en: string[][];
  rows_hi: string[][];
}

export interface GuideProblem {
  problem_en: string;
  problem_hi: string;
  solution_en: string;
  solution_hi: string;
}

export interface SchemeGuide {
  slug: string;
  seoTitle_en: string;
  seoTitle_hi: string;
  metaDescription_en: string;
  metaDescription_hi: string;
  h1_en: string;
  h1_hi: string;
  lastUpdated: string;
  quickFacts: GuideQuickFact[];
  sections: GuideSection[];
  tables?: GuideTable[];
  eligible_en: string[];
  eligible_hi: string[];
  notEligible_en: string[];
  notEligible_hi: string[];
  documents_en: string[];
  documents_hi: string[];
  steps_en: string[];
  steps_hi: string[];
  statusCheck_en: string;
  statusCheck_hi: string;
  problems: GuideProblem[];
  faqs: { q_en: string; a_en: string; q_hi: string; a_hi: string }[];
  sources: OfficialSource[];
  keywords: string[];
}

export interface CategoryStat {
  value_en: string;
  value_hi: string;
  label_en: string;
  label_hi: string;
}

export interface CategorySection {
  id: string;
  heading_en: string;
  heading_hi: string;
  paragraphs_en: string[];
  paragraphs_hi: string[];
  bullets_en?: string[];
  bullets_hi?: string[];
}

export interface CategoryEligibilityRow {
  scheme_en: string;
  scheme_hi: string;
  who_en: string;
  who_hi: string;
  proof_en: string;
  proof_hi: string;
  slug?: string;
}

export interface CategoryFaq {
  q_en: string;
  a_en: string;
  q_hi: string;
  a_hi: string;
}

export interface CategoryContent {
  h1_en: string;
  h1_hi: string;
  seoTitle_en: string;
  seoTitle_hi: string;
  metaDescription_en: string;
  metaDescription_hi: string;
  intro_en: string[];
  intro_hi: string[];
  stats: CategoryStat[];
  sections: CategorySection[];
  eligibilityRows: CategoryEligibilityRow[];
  documents_en: string[];
  documents_hi: string[];
  steps_en: string[];
  steps_hi: string[];
  faqs: CategoryFaq[];
  keywords: string[];
  sources: OfficialSource[];
  lastUpdated: string;
}


export interface StateInfo {
  id: SchemeState;
  name_en: string;
  name_hi: string;
  description_en: string;
  description_hi: string;
  capital_en: string;
  capital_hi: string;
  activeSchemesCount: number;
  flagshipPrograms_en: string[];
  flagshipPrograms_hi: string[];
}

export interface EligibilityResult {
  schemeId: string;
  schemeTitle: string;
  schemeSlug: string;
  rating: 'eligible' | 'verify' | 'unlikely';
  reason_en: string;
  reason_hi: string;
  benefit_en: string;
  benefit_hi: string;
  officialUrl: string;
}

// ----------------------------------------------------
// 1. SCHEME FINDER TYPES
// ----------------------------------------------------
export interface SchemeFinderInput {
  state: SchemeState | 'all-india';
  ageGroup: 'under-18' | '18-25' | '26-40' | '41-60' | '60-plus';
  identity: 'student' | 'farmer' | 'salaried' | 'self-employed' | 'unemployed' | 'homemaker' | 'senior' | 'other';
  interests: string[];
  contextAnswer?: string;
}

export interface SchemeFinderRecommendation {
  scheme: Scheme;
  relevanceReason_en: string;
  relevanceReason_hi: string;
  potentialBenefit_en: string;
  potentialBenefit_hi: string;
  isStateSpecific: boolean;
}

// ----------------------------------------------------
// 2. SCHEME-SPECIFIC DYNAMIC ELIGIBILITY CHECKER TYPES
// ----------------------------------------------------
export type EligibilityAnswerValue = 'yes' | 'no' | 'not-sure';

export interface EligibilityQuestionOption {
  label_en: string;
  label_hi: string;
  value: EligibilityAnswerValue;
}

export interface EligibilityQuestion {
  id: string;
  question_en: string;
  question_hi: string;
  helpText_en?: string;
  helpText_hi?: string;
  options: EligibilityQuestionOption[];
  isExclusionCheck?: boolean;
}

export type EligibilityResultState = 
  | 'potentially_eligible'
  | 'needs_verification'
  | 'potentially_not_eligible';

export interface EligibilityEvaluation {
  schemeId: string;
  schemeTitle_en: string;
  schemeTitle_hi: string;
  schemeSlug: string;
  resultState: EligibilityResultState;
  headline_en: string;
  headline_hi: string;
  explanation_en: string;
  explanation_hi: string;
  whatThisMeans_en: string;
  whatThisMeans_hi: string;
  nextSteps_en: string[];
  nextSteps_hi: string[];
  officialSource: OfficialSource;
}

export interface SchemeEligibilityConfig {
  schemeId: string;
  schemeSlug: string;
  schemeTitle_en: string;
  schemeTitle_hi: string;
  questions: EligibilityQuestion[];
  evaluate: (answers: Record<string, EligibilityAnswerValue>) => {
    resultState: EligibilityResultState;
    explanation_en: string;
    explanation_hi: string;
    whatThisMeans_en: string;
    whatThisMeans_hi: string;
    nextSteps_en: string[];
    nextSteps_hi: string[];
  };
}

export type ArticleCategory = 
  | 'how-to'
  | 'problem-solution'
  | 'documents'
  | 'status-guide';

export interface ArticleImage {
  src: string;
  alt_en: string;
  alt_hi: string;
  caption_en?: string;
  caption_hi?: string;
}

export interface ArticleSection {
  heading_en: string;
  heading_hi: string;
  content_en: string;
  content_hi: string;
  callout_en?: string;
  callout_hi?: string;
  image?: ArticleImage;
}

export interface ArticleDownloadablePdf {
  title_en: string;
  title_hi: string;
  seoTitle_en?: string;
  seoTitle_hi?: string;
  lastChecked_en?: string;
  lastChecked_hi?: string;
  description_en: string;
  description_hi: string;
  fileSize: string;
  fileUrl: string;
  isOfficialGovt?: boolean;
  officialSourceLabel?: string;
}

export interface Article {
  id: string;
  slug: string;
  title_en: string;
  title_hi: string;
  seoTitle_en?: string;
  seoTitle_hi?: string;
  lastChecked_en?: string;
  lastChecked_hi?: string;
  category: ArticleCategory;
  categoryLabel_en: string;
  categoryLabel_hi: string;
  publishedDate: string;
  updatedDate: string;
  lastVerified: string;
  readTime_en: string;
  readTime_hi: string;
  summary_en: string;
  summary_hi: string;
  metaDescription_en: string;
  metaDescription_hi: string;
  keywords: string[];
  bannerImage?: string;
  
  // Quick Highlight Box
  problemHighlight_en?: string;
  problemHighlight_hi?: string;
  solutionSummary_en?: string;
  solutionSummary_hi?: string;
  
  // Structured Article Body
  sections: ArticleSection[];
  
  // Step-by-Step Action List
  steps_en?: string[];
  steps_hi?: string[];
  
  // Frequently Asked Questions
  faqs_en?: { q: string; a: string }[];
  faqs_hi?: { q: string; a: string }[];
  
  // Cross Links
  relatedSchemeSlug?: string;
  relatedStateId?: string;
  officialLinks?: { title_en: string; title_hi: string; url: string }[];
  officialSources?: OfficialSource[];
  
  // Downloadable PDFs & Forms
  downloadablePdfs?: ArticleDownloadablePdf[];

  // Master Comparison Matrix (for directory & comprehensive guide articles)
  schemesMatrix?: SchemeMatrixItem[];
}

export interface SchemeMatrixItem {
  id: number;
  name_en: string;
  name_hi: string;
  category_en: string;
  category_hi: string;
  benefit_en: string;
  benefit_hi: string;
  eligibility_en: string;
  eligibility_hi: string;
  portalName: string;
  portalUrl: string;
  slug?: string;
}
