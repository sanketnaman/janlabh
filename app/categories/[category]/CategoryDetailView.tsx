'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CategoryInfo, Scheme, Language } from '@/types';
import { CATEGORIES } from '@/data/categories';
import { CATEGORY_CONTENT } from '@/data/categoryContent';
import { useTheme } from '@/hooks/useTheme';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SchemeCard from '@/components/SchemeCard';
import SearchModal from '@/components/LazySearchModal';
import DocumentSlipModal from '@/components/LazyDocumentSlipModal';
import {
  Tag,
  ChevronRight,
  Home,
  CheckCircle2,
  FileCheck2,
  ArrowRight,
  Sparkles,
  Tractor,
  HeartHandshake,
  GraduationCap,
  Award,
  ShieldPlus,
  Wheat,
  Briefcase,
  UserCheck,
  FileText,
  ListChecks,
  CircleHelp,
  ExternalLink,
  Info,
  Printer,
} from 'lucide-react';

interface CategoryDetailViewProps {
  categoryInfo: CategoryInfo;
  schemes: Scheme[];
  initialLang?: Language;
}

const CATEGORY_CUSTOM_ICONS: Record<string, string> = {
  farmers: '/icons/more_icons/farmer.svg',
  women: '/icons/more_icons/women_empowerment.svg',
  students: '/icons/more_icons/students.svg',
  scholarships: '/icons/more_icons/scholarships.svg',
  health: '/icons/more_icons/health.svg',
  housing: '/icons/more_icons/housing.svg',
  food: '/icons/more_icons/FoodSecurity.svg',
  pension: '/icons/more_icons/social_security.svg',
  employment: '/icons/more_icons/skills_employment.svg',
};

const CATEGORY_ICON_MAP: Record<string, React.ElementType> = {
  farmers: Tractor,
  women: HeartHandshake,
  students: GraduationCap,
  scholarships: Award,
  health: ShieldPlus,
  housing: Home,
  food: Wheat,
  pension: UserCheck,
  employment: Briefcase,
};

export default function CategoryDetailView({
  categoryInfo,
  schemes,
  initialLang = 'en',
}: CategoryDetailViewProps) {
  const router = useRouter();
  const isHi = initialLang === 'hi';
  const { isDark, toggleTheme } = useTheme();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [slipModalOpen, setSlipModalOpen] = useState(false);

  const IconComp = CATEGORY_ICON_MAP[categoryInfo.id] || Tag;
  const content = CATEGORY_CONTENT[categoryInfo.id];
  const prefix = isHi ? '/hi' : '';

  const title = isHi ? categoryInfo.name_hi : categoryInfo.name_en;
  const h1 = content ? (isHi ? content.h1_hi : content.h1_en) : title;
  const intro = content ? (isHi ? content.intro_hi : content.intro_en) : [];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Header
        lang={initialLang}
        onToggleLang={() => {
          if (isHi) {
            router.push(`/categories/${categoryInfo.id}`);
          } else {
            router.push(`/hi/categories/${categoryInfo.id}`);
          }
        }}
        onOpenSearch={() => setSearchModalOpen(true)}
        onSelectNav={(nav) => {
          if (nav === 'home') router.push(prefix || '/');
          else if (nav === 'schemes') router.push(`${prefix}/schemes`);
          else if (nav === 'finder') router.push(`${prefix}/finder`);
          else if (nav === 'checker') router.push(`${prefix}/checker`);
          else if (nav === 'states') router.push(`${prefix}/states`);
          else if (nav === 'updates') router.push(`${prefix}/updates`);
          else if (nav === 'trust') router.push(`${prefix}/about`);
        }}
        activeNav="schemes"
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 mb-6">
          <Link href={isHi ? '/hi' : '/'} className="hover:text-amber-700 dark:hover:text-amber-400 flex items-center gap-1">
            <Home className="h-3.5 w-3.5" />
            <span>{isHi ? 'होम' : 'Home'}</span>
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-400" />
          <Link href={isHi ? '/hi/categories' : '/categories'} className="hover:text-amber-700 dark:hover:text-amber-400">
            {isHi ? 'सभी श्रेणियां' : 'Categories'}
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-400" />
          <span className="font-semibold text-slate-900 dark:text-white">{title}</span>
        </nav>

        {/* Category Header Hero */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 mb-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  {CATEGORY_CUSTOM_ICONS[categoryInfo.id] ? (
                    <img
                      src={CATEGORY_CUSTOM_ICONS[categoryInfo.id]}
                      alt={title}
                      className="h-4 w-4 object-contain"
                    />
                  ) : (
                    <IconComp className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                  )}
                  {isHi ? 'श्रेणी कल्याण पोर्टल' : 'Welfare Category Portal'}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                  {isHi ? `${schemes.length} योजनाएं` : `${schemes.length} ${schemes.length === 1 ? 'Scheme' : 'Schemes'}`}
                </span>
                {content && (
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {isHi ? 'अंतिम समीक्षा: ' : 'Last reviewed: '}
                    {content.lastUpdated}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {h1}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {isHi ? categoryInfo.description_hi : categoryInfo.description_en}
              </p>
            </div>

            {/* Quick Actions Card */}
            <div className="bg-amber-50/70 dark:bg-slate-800/80 p-5 rounded-xl border border-amber-200/80 dark:border-slate-700 flex flex-col gap-3 min-w-[240px]">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                {isHi ? 'त्वरित सहायता' : 'Quick Actions'}
              </div>
              <Link
                href={isHi ? '/hi/finder' : '/finder'}
                className="inline-flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-amber-800 dark:hover:text-amber-300 py-1.5 border-b border-amber-200/50 dark:border-slate-700 transition-colors"
              >
                <span>{isHi ? 'पात्रता खोजें' : 'Scheme Finder AI'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={isHi ? '/hi/checker' : '/checker'}
                className="inline-flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-amber-800 dark:hover:text-amber-300 py-1.5 border-b border-amber-200/50 dark:border-slate-700 transition-colors"
              >
                <span>{isHi ? 'पात्रता चेक करें' : 'Eligibility Calculator'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={isHi ? '/hi/states' : '/states'}
                className="inline-flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-amber-800 dark:hover:text-amber-300 py-1.5 transition-colors"
              >
                <span>{isHi ? 'राज्य अनुसार खोजें' : 'Browse by State'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Eligibility & Documentation Guidelines */}
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
              <FileCheck2 className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  {isHi ? 'प्राथमिक पात्रता व आवश्यक दस्तावेज' : 'Priority Eligibility & Required Documentation'}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {isHi ? categoryInfo.priorityCriteria_hi : categoryInfo.priorityCriteria_en}
                </p>
              </div>
            </div>
          </div>

          {/* At a glance stats */}
          {content && (
            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {content.stats.map((stat, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/60 p-3.5"
                >
                  <div className="text-base sm:text-lg font-extrabold text-amber-800 dark:text-amber-300 leading-tight">
                    {isHi ? stat.value_hi : stat.value_en}
                  </div>
                  <div className="mt-1 text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 leading-snug">
                    {isHi ? stat.label_hi : stat.label_en}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Schemes Grid */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi
                ? `${title} की प्रमुख योजनाएं (${schemes.length})`
                : `Schemes Under ${title} (${schemes.length})`}
            </h2>
            <Link
              href={isHi ? '/hi/schemes' : '/schemes'}
              className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>{isHi ? 'सभी योजनाएं देखें' : 'View All Schemes'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {schemes.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <p className="text-slate-500 dark:text-slate-400">
                {isHi ? 'इस श्रेणी में फिलहाल कोई योजना उपलब्ध नहीं है।' : 'No schemes available in this category currently.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {schemes.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  lang={initialLang}
                  showBanner={true}
                  onSelect={(s) => router.push(`${prefix}/schemes/${s.slug}`)}
                  onCheckEligibility={(s) => router.push(`${prefix}/checker?scheme=${s.id}`)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Intro + table of contents */}
        {content && (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 mb-10">
            <article className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
                {isHi ? 'इस श्रेणी में क्या शामिल है' : 'What this category covers'}
              </h2>
              <div className="space-y-3">
                {intro.map((para, i) => (
                  <p key={i} className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
              {content.sections.length > 0 && (
                <nav aria-label={isHi ? 'विषय सूची' : 'On this page'} className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    {isHi ? 'इस पेज पर' : 'On this page'}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {content.sections.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-100 dark:hover:bg-amber-950/60 hover:text-amber-800 dark:hover:text-amber-300"
                        >
                          {isHi ? sec.heading_hi : sec.heading_en}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </article>

            <aside className="bg-amber-50/60 dark:bg-slate-900 rounded-2xl border border-amber-200/70 dark:border-slate-800 p-5 h-fit">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-3">
                <Info className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                {isHi ? 'आवेदन से पहले' : 'Before you apply'}
              </h3>
              <ul className="space-y-2.5">
                {(isHi ? content.documents_hi : content.documents_en).slice(0, 5).map((doc, i) => (
                  <li key={i} className="flex gap-2 text-xs text-slate-700 dark:text-slate-300 leading-snug">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#documents"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline"
              >
                {isHi ? 'पूरी दस्तावेज सूची' : 'Full document list'}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </aside>
          </div>
        )}

        {/* Long-form sections */}
        {content && (
          <article className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 mb-8">
            {content.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="mb-8 last:mb-0 scroll-mt-24">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {isHi ? sec.heading_hi : sec.heading_en}
                </h2>
                <div className="space-y-3">
                  {(isHi ? sec.paragraphs_hi : sec.paragraphs_en).map((para, i) => (
                    <p key={i} className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
                {(isHi ? sec.bullets_hi : sec.bullets_en) && (
                  <ul className="mt-4 space-y-2">
                    {(isHi ? sec.bullets_hi : sec.bullets_en)?.map((b, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300 leading-snug">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        )}

        {/* Eligibility comparison table */}
        {content && content.eligibilityRows.length > 0 && (
          <section id="eligibility" className="scroll-mt-24 mb-8">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="p-6 pb-3">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ListChecks className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  {isHi ? 'योजना अनुसार पात्रता व प्रमाण' : 'Eligibility and proof, scheme by scheme'}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {isHi
                    ? 'तुलना करें कि कौन पात्र है और आवेदन के समय कौन सा प्रमाण जरूरी है।'
                    : 'Compare who qualifies and which proof is checked at the application stage.'}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-bold">{isHi ? 'योजना' : 'Scheme'}</th>
                      <th scope="col" className="px-4 py-3 font-bold">{isHi ? 'कौन पात्र' : 'Who qualifies'}</th>
                      <th scope="col" className="px-4 py-3 font-bold">{isHi ? 'जरूरी प्रमाण' : 'Proof required'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {content.eligibilityRows.map((row, i) => (
                      <tr key={i} className="align-top">
                        <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                          {row.slug ? (
                            <Link href={`${prefix}/schemes/${row.slug}`} className="hover:text-amber-700 dark:hover:text-amber-400">
                              {isHi ? row.scheme_hi : row.scheme_en}
                            </Link>
                          ) : (
                            isHi ? row.scheme_hi : row.scheme_en
                          )}
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{isHi ? row.who_hi : row.who_en}</td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{isHi ? row.proof_hi : row.proof_en}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Documents + steps */}
        {content && (
          <div id="documents" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                <FileText className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                {isHi ? 'दस्तावेज चेकलिस्ट' : 'Document checklist'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
                {isHi ? 'यही दस्तावेज असल में जांचे जाते हैं।' : 'These are the documents actually checked.'}
              </p>
              <ul className="space-y-2.5">
                {(isHi ? content.documents_hi : content.documents_en).map((doc, i) => (
                  <li key={i} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300 leading-snug">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setSlipModalOpen(true)}
                className="mt-5 inline-flex w-full sm:w-auto items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                {isHi ? 'चेकलिस्ट प्रिंट करें / PDF सेव करें' : 'Print checklist / Save PDF'}
              </button>

              <DocumentSlipModal
                isOpen={slipModalOpen}
                onClose={() => setSlipModalOpen(false)}
                isHi={isHi}
                subject={{
                  titleEn: content.h1_en,
                  titleHi: content.h1_hi,
                  shortTitleEn: content.h1_en,
                  shortTitleHi: content.h1_hi,
                  stateLabelEn: 'All India',
                  stateLabelHi: 'अखिल भारतीय',
                  benefitEn: `${content.documents_en.length} documents checked for ${content.h1_en}`,
                  benefitHi: `${content.h1_hi} के लिए ${content.documents_hi.length} जरूरी दस्तावेज`,
                  officialUrl: content.sources[0]?.url || 'https://janlabh.in',
                  pageUrl: `https://janlabh.in${prefix}/categories/${categoryInfo.id}`,
                }}
                documentsEn={content.documents_en}
                documentsHi={content.documents_hi}
              />
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                <ListChecks className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                {isHi ? 'आवेदन के चरण' : 'Application steps'}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
                {isHi ? 'सही क्रम में करें, ताकि दोबारा न करना पड़े।' : 'Do these in order to avoid a second visit.'}
              </p>
              <ol className="space-y-3">
                {(isHi ? content.steps_hi : content.steps_en).map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300 leading-snug">
                    <span className="shrink-0 h-6 w-6 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* FAQs */}
        {content && content.faqs.length > 0 && (
          <section id="faq" className="scroll-mt-24 mb-8">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <CircleHelp className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                {isHi ? 'सामान्य प्रश्न' : 'Frequently asked questions'}
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-slate-800">
                {content.faqs.map((faq, i) => (
                  <details key={i} className="group py-3">
                    <summary className="flex cursor-pointer items-start justify-between gap-3 list-none">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400">
                        {isHi ? faq.q_hi : faq.q_en}
                      </h3>
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-90 mt-0.5" />
                    </summary>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {isHi ? faq.a_hi : faq.a_en}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Official sources */}
        {content && content.sources.length > 0 && (
          <section className="mb-8">
            <div className="bg-slate-100/80 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                {isHi ? 'आधिकारिक स्रोत' : 'Official sources'}
              </h2>
              <ul className="space-y-2">
                {content.sources.map((src, i) => (
                  <li key={i} className="flex flex-wrap items-baseline gap-x-2 text-xs sm:text-sm">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-amber-800 dark:text-amber-300 hover:underline inline-flex items-center gap-1"
                    >
                      {src.name}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <span className="text-slate-600 dark:text-slate-400">— {src.authority}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
                {isHi
                  ? 'राशि और तिथियां सरकारी अधिसूचनाओं से बदल सकती हैं — आवेदन से पहले पोर्टल पर पुष्टि करें।'
                  : 'Amounts and dates can change through government notifications — confirm on the portal before applying.'}
              </p>
            </div>
          </section>
        )}

        {/* Cross-links to other categories */}
        <section className="mb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {isHi ? 'अन्य श्रेणियां देखें' : 'Explore other categories'}
            </h2>
            <Link
              href={isHi ? '/hi/categories' : '/categories'}
              className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
            >
              <span>{isHi ? 'सभी श्रेणियां' : 'All categories'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {(Object.keys(CATEGORY_CONTENT) as Array<keyof typeof CATEGORY_CONTENT>)
              .filter((id) => id !== categoryInfo.id)
              .map((id) => {
                const meta = CATEGORIES.find((c) => c.id === id);
                if (!meta) return null;
                const OtherIcon = CATEGORY_ICON_MAP[id] || Tag;
                return (
                  <Link
                    key={id}
                    href={`${prefix}/categories/${id}`}
                    className="group flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 hover:border-amber-400 dark:hover:border-amber-600 transition-colors"
                  >
                    <span className="shrink-0 h-8 w-8 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                      <OtherIcon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-amber-800 dark:group-hover:text-amber-300 leading-tight">
                      {isHi ? meta.name_hi : meta.name_en}
                    </span>
                  </Link>
                );
              })}
          </div>
        </section>
      </main>

      <Footer
        lang={initialLang}
        onSelectNav={(nav) => {
          if (nav === 'home') router.push(prefix || '/');
          else if (nav === 'schemes') router.push(`${prefix}/schemes`);
          else if (nav === 'finder') router.push(`${prefix}/finder`);
          else if (nav === 'checker') router.push(`${prefix}/checker`);
          else if (nav === 'states') router.push(`${prefix}/states`);
          else if (nav === 'updates') router.push(`${prefix}/updates`);
          else if (nav === 'trust') router.push(`${prefix}/about`);
        }}
        onSelectCategory={(catId) => router.push(`${prefix}/categories/${catId}`)}
        onSelectState={(stId) => router.push(`${prefix}/states/${stId}`)}
      />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        lang={initialLang}
        onSelectScheme={(s) => {
          setSearchModalOpen(false);
          router.push(`${prefix}/schemes/${s.slug}`);
        }}
      />
    </div>
  );
}
