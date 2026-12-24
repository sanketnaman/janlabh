'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CategoryInfo, Scheme, Language } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchModal from '@/components/LazySearchModal';
import { CATEGORY_HUB } from '@/data/categoryContent';
import {
  Tag,
  ChevronRight,
  Home,
  CheckCircle2,
  ArrowRight,
  Layers,
  Tractor,
  HeartHandshake,
  GraduationCap,
  Award,
  ShieldPlus,
  Wheat,
  Briefcase,
  UserCheck,
  ListChecks,
  CircleHelp,
  ExternalLink,
  Info,
} from 'lucide-react';

interface CategoriesDirectoryClientProps {
  categories: CategoryInfo[];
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

export default function CategoriesDirectoryClient({
  categories,
  schemes,
  initialLang = 'en',
}: CategoriesDirectoryClientProps) {
  const router = useRouter();
  const isHi = initialLang === 'hi';
  const { isDark, toggleTheme } = useTheme();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const prefix = isHi ? '/hi' : '';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Header
        lang={initialLang}
        onToggleLang={() => {
          if (isHi) {
            router.push('/categories');
          } else {
            router.push('/hi/categories');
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
          <span className="font-semibold text-slate-900 dark:text-white">
            {isHi ? 'कल्याणकारी श्रेणियां' : 'Welfare Categories'}
          </span>
        </nav>

        {/* Hero Header */}
        <div className="mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              <Layers className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              {isHi ? '8 प्रमुख कल्याण क्षेत्र' : '8 Citizen Welfare Sectors'}
            </span>
            <span className="text-xs text-slate-600 dark:text-slate-400">
              {isHi ? 'अंतिम समीक्षा: ' : 'Last reviewed: '}
              December 2026
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isHi ? CATEGORY_HUB.h1_hi : CATEGORY_HUB.h1_en}
          </h1>
          <div className="mt-3 space-y-2.5 max-w-4xl">
            {(isHi ? CATEGORY_HUB.intro_hi : CATEGORY_HUB.intro_en).map((para, i) => (
              <p key={i} className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 max-w-2xl">
            {CATEGORY_HUB.stats.map((stat, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3"
              >
                <div className="text-sm sm:text-base font-extrabold text-amber-800 dark:text-amber-300 leading-tight">
                  {isHi ? stat.value_hi : stat.value_en}
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                  {isHi ? stat.label_hi : stat.label_en}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((cat) => {
            const Icon = CATEGORY_ICON_MAP[cat.id] || Tag;
            const catSchemes = schemes.filter((s) => s.category === cat.id);
            const count = catSchemes.length;
            const catUrl = isHi ? `/hi/categories/${cat.id}` : `/categories/${cat.id}`;

            return (
              <Link
                key={cat.id}
                href={catUrl}
                className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 dark:hover:border-amber-500/50 p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    {CATEGORY_CUSTOM_ICONS[cat.id] ? (
                      <div className="group-hover:scale-110 transition-transform inline-flex items-center justify-center h-14 w-14 sm:h-16 sm:w-16">
                        <img
                          src={CATEGORY_CUSTOM_ICONS[cat.id]}
                          alt={isHi ? cat.name_hi : cat.name_en}
                          className="h-14 w-14 sm:h-16 sm:w-16 object-contain"
                        />
                      </div>
                    ) : (
                      <div className="p-3 bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 rounded-xl group-hover:scale-110 transition-transform">
                        <Icon className="h-6 w-6" />
                      </div>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                      {count} {isHi ? 'योजनाएं' : 'Schemes'}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                    {isHi ? cat.name_hi : cat.name_en}
                  </h2>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {isHi ? cat.description_hi : cat.description_en}
                  </p>

                  <ul className="mt-3 space-y-1">
                    {catSchemes.slice(0, 3).map((s) => (
                      <li key={s.id} className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        • {isHi ? s.shortTitle_hi : s.shortTitle_en}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-amber-700 dark:text-amber-400">
                  <span>{isHi ? 'योजनाएं व पात्रता देखें' : 'View Schemes & Criteria'}</span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* How to choose */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 mb-8">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <ListChecks className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            {isHi ? 'सही श्रेणी कैसे चुनें' : 'How to pick the right category'}
          </h2>
          <ol className="space-y-3">
            {(isHi ? CATEGORY_HUB.howTo_hi : CATEGORY_HUB.howTo_en).map((step, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="shrink-0 h-6 w-6 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Category comparison table */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden mb-8">
          <div className="p-6 pb-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Info className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              {isHi ? 'सभी श्रेणियां एक नजर में' : 'All categories at a glance'}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {isHi
                ? 'कौन सी श्रेणी किस मुख्य पात्रता पर चलती है, एक तालिका में।'
                : 'The main eligibility rule that drives each category, in one table.'}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">{isHi ? 'श्रेणी' : 'Category'}</th>
                  <th scope="col" className="px-4 py-3 font-bold">{isHi ? 'योजनाएं' : 'Schemes'}</th>
                  <th scope="col" className="px-4 py-3 font-bold">{isHi ? 'मुख्य पात्रता' : 'Core eligibility'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {categories.map((cat) => {
                  const count = schemes.filter((s) => s.category === cat.id).length;
                  return (
                    <tr key={cat.id} className="align-top">
                      <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                        <Link
                          href={`${prefix}/categories/${cat.id}`}
                          className="hover:text-amber-700 dark:hover:text-amber-400"
                        >
                          {isHi ? cat.name_hi : cat.name_en}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{count}</td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                        {isHi ? cat.priorityCriteria_hi : cat.priorityCriteria_en}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 mb-8">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <CircleHelp className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            {isHi ? 'सामान्य प्रश्न' : 'Frequently asked questions'}
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {CATEGORY_HUB.faqs.map((faq, i) => (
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
        </section>

        {/* Official sources */}
        <section className="bg-slate-100/80 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
            {isHi ? 'आधिकारिक स्रोत' : 'Official sources'}
          </h2>
          <ul className="space-y-2">
            {CATEGORY_HUB.sources.map((src, i) => (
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
        onSelectCategory={(catId) => {
          router.push(`${prefix}/categories/${catId}`);
        }}
        onSelectState={(stId) => {
          router.push(`${prefix}/states/${stId}`);
        }}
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
