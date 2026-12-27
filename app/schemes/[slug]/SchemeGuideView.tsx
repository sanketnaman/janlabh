'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Scheme, Language, SchemeGuide } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchModal from '@/components/LazySearchModal';
import DocumentSlipModal from '@/components/LazyDocumentSlipModal';
import PreferredSourceButton from '@/components/PreferredSourceButton';
import {
  ChevronRight,
  Home,
  CheckCircle2,
  XCircle,
  FileText,
  Printer,
  ArrowRight,
  ExternalLink,
  CircleHelp,
  ListChecks,
  Wallet,
  CalendarClock,
  MapPin,
  ShieldCheck,
  Info,
  UserCheck,
} from 'lucide-react';

const isGovernmentSource = (url: string): boolean => {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return host.endsWith('.gov.in') || host.endsWith('.nic.in') || host.endsWith('.gov') || host === 'gov.in';
  } catch {
    return false;
  }
};

interface SchemeGuideViewProps {
  scheme: Scheme;
  initialLang: Language;
  guide: SchemeGuide;
}

/**
 * Renders text with inline [Source N] markers turned into anchors that point
 * at the numbered official sources listed at the bottom of the page.
 */
function WithCitations({ text }: { text: string }) {
  const parts = text.split(/(\[Source \d{1,2}\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const match = part.match(/^\[Source (\d{1,2})\]$/);
        if (match) {
          const n = match[1];
          return (
            <a
              key={i}
              href={`#source-${n}`}
              className="align-super text-[10px] font-bold text-amber-700 dark:text-amber-400 hover:underline"
              aria-label={`Source ${n}`}
            >
              [{n}]
            </a>
          );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
}

export default function SchemeGuideView({ scheme, initialLang, guide }: SchemeGuideViewProps) {
  const router = useRouter();
  const isHi = initialLang === 'hi';
  const { isDark, toggleTheme } = useTheme();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [slipModalOpen, setSlipModalOpen] = useState(false);
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});

  const prefix = isHi ? '/hi' : '';
  const documents = isHi ? guide.documents_hi : guide.documents_en;
  const checkedCount = Object.values(checkedDocs).filter(Boolean).length;

  const nav = (target: string) => router.push(`${prefix}${target}`);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Header
        lang={initialLang}
        onToggleLang={() => {
          if (isHi) router.push(`/schemes/${scheme.slug}`);
          else router.push(`/hi/schemes/${scheme.slug}`);
        }}
        onOpenSearch={() => setSearchModalOpen(true)}
        onSelectNav={(n) => {
          if (n === 'home') router.push(prefix || '/');
          else if (n === 'schemes') nav('/schemes');
          else if (n === 'finder') nav('/finder');
          else if (n === 'checker') nav('/checker');
          else if (n === 'states') nav('/states');
          else if (n === 'updates') nav('/updates');
          else if (n === 'trust') nav('/about');
        }}
        activeNav="schemes"
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 mb-5">
          <Link href={prefix || '/'} className="hover:text-amber-700 dark:hover:text-amber-400 flex items-center gap-1">
            <Home className="h-3.5 w-3.5" />
            <span>{isHi ? 'होम' : 'Home'}</span>
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-400" />
          <Link href={`${prefix}/categories/${scheme.category}`} className="hover:text-amber-700 dark:hover:text-amber-400">
            {scheme.category.charAt(0).toUpperCase() + scheme.category.slice(1)}
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-400" />
          <span className="font-semibold text-slate-900 dark:text-white truncate max-w-[240px]">
            {isHi ? scheme.shortTitle_hi : scheme.shortTitle_en}
          </span>
        </nav>

        {/* Hero Banner */}
        {(isHi ? (scheme.bannerImage_hi || scheme.bannerImage) : (scheme.bannerImage_en || scheme.bannerImage)) && (
          <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm mb-6">
            <Image
              src={(isHi ? (scheme.bannerImage_hi || scheme.bannerImage) : (scheme.bannerImage_en || scheme.bannerImage)) as string}
              alt={isHi ? guide.h1_hi : guide.h1_en}
              width={1200}
              height={630}
              priority
              className="w-full h-auto rounded-2xl block"
            />
          </div>
        )}

        {/* Hero */}
        <header className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <ShieldCheck className="h-3 w-3" />
              {isHi ? 'आधिकारिक स्रोतों से सत्यापित' : 'Verified from official sources'}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              <CalendarClock className="h-3 w-3" />
              {isHi ? 'अंतिम समीक्षा: ' : 'Last reviewed: '}
              {guide.lastUpdated}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              <MapPin className="h-3 w-3" />
              {isHi ? scheme.stateLabel_hi : scheme.stateLabel_en}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {isHi ? guide.h1_hi : guide.h1_en}
          </h1>

          {/* E-E-A-T Author & Fact-Check Byline */}
          <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-slate-600 dark:text-slate-400 border-y border-slate-100 dark:border-slate-800/80 py-2.5">
            <span className="flex items-center gap-1.5 font-medium">
              <UserCheck className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              <span>{isHi ? 'लेखक एवं संपादक:' : 'Author & Editor:'}</span>
              <Link
                href={isHi ? '/hi/about' : '/about'}
                className="font-bold text-slate-900 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 underline decoration-amber-500/40 underline-offset-2"
              >
                Sanket Sinha
              </Link>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                ({isHi ? 'संस्थापक एवं संपादक' : 'Founder & Editor'})
              </span>
            </span>
          </div>

          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {isHi ? guide.metaDescription_hi : guide.metaDescription_en}
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {guide.quickFacts.map((fact, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 p-3.5"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {isHi ? fact.label_hi : fact.label_en}
                </div>
                <div className="mt-1 text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {isHi ? fact.value_hi : fact.value_en}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={guide.sources[0]?.url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              {isHi ? 'आधिकारिक पोर्टल खोलें' : 'Open official portal'}
            </a>
            <button
              type="button"
              onClick={() => setSlipModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-bold hover:border-amber-500 transition-colors"
            >
              <Printer className="h-4 w-4" />
              {isHi ? 'दस्तावेज सूची प्रिंट करें' : 'Print document checklist'}
            </button>
          </div>
        </header>

        {/* On this page */}
        <nav aria-label={isHi ? 'विषय सूची' : 'On this page'} className="mb-6">
          <ul className="flex flex-wrap gap-2">
            {guide.sections.map((sec) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-400 hover:text-amber-800 dark:hover:text-amber-300"
                >
                  {isHi ? sec.heading_hi : sec.heading_en}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#documents"
                className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-400 hover:text-amber-800 dark:hover:text-amber-300"
              >
                {isHi ? 'दस्तावेज' : 'Documents'}
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-amber-400 hover:text-amber-800 dark:hover:text-amber-300"
              >
                FAQ
              </a>
            </li>
          </ul>
        </nav>

        {/* Sections */}
        <article className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 mb-6">
          {guide.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="mb-8 last:mb-0 scroll-mt-24">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3">
                {isHi ? sec.heading_hi : sec.heading_en}
              </h2>
              <div className="space-y-3">
                {(isHi ? sec.paragraphs_hi : sec.paragraphs_en).map((para, i) => (
                  <p key={i} className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    <WithCitations text={para} />
                  </p>
                ))}
              </div>
              {(isHi ? sec.bullets_hi : sec.bullets_en) && (
                <ul className="mt-4 space-y-2">
                  {(isHi ? sec.bullets_hi : sec.bullets_en)?.map((b, i) => (
                    <li key={i} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300 leading-snug">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                      <span>
                        <WithCitations text={b} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        {/* Tables */}
        {guide.tables?.map((table, ti) => (
          <section key={ti} className="mb-6">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="p-5 pb-2">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {isHi ? table.title_hi : table.title_en}
                </h2>
                {(isHi ? table.note_hi : table.note_en) && (
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {isHi ? table.note_hi : table.note_en}
                  </p>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300">
                    <tr>
                      {(isHi ? table.columns_hi : table.columns_en).map((col, ci) => (
                        <th key={ci} scope="col" className="px-4 py-2.5 font-bold whitespace-nowrap">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {(isHi ? table.rows_hi : table.rows_en).map((row, ri) => (
                      <tr key={ri} className="align-top">
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={
                              ci === 0
                                ? 'px-4 py-2.5 font-semibold text-slate-900 dark:text-white'
                                : 'px-4 py-2.5 text-slate-700 dark:text-slate-300'
                            }
                          >
                            <WithCitations text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ))}

        {/* Eligibility */}
        <section id="eligibility" className="scroll-mt-24 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 p-5">
            <h2 className="text-sm font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5 mb-3">
              <CheckCircle2 className="h-4 w-4" />
              {isHi ? 'कौन पात्र है' : 'Who qualifies'}
            </h2>
            <ul className="space-y-2">
              {(isHi ? guide.eligible_hi : guide.eligible_en).map((item, i) => (
                <li key={i} className="flex gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-snug">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-rose-200 dark:border-rose-900/60 p-5">
            <h2 className="text-sm font-bold text-rose-900 dark:text-rose-300 flex items-center gap-1.5 mb-3">
              <XCircle className="h-4 w-4" />
              {isHi ? 'कौन पात्र नहीं है' : 'Who does not qualify'}
            </h2>
            <ul className="space-y-2">
              {(isHi ? guide.notEligible_hi : guide.notEligible_en).map((item, i) => (
                <li key={i} className="flex gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-snug">
                  <XCircle className="h-3.5 w-3.5 text-rose-500 dark:text-rose-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          </div>
          <div className="pt-4 flex justify-start">
            <Link
              href={`${prefix}/checker?scheme=${scheme.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-emerald-950 dark:text-emerald-100 bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/80 dark:hover:bg-emerald-900/80 border border-emerald-400 dark:border-emerald-700 transition-colors cursor-pointer shadow-xs"
            >
              <img
                src="/icons/more_icons/guarantee.svg"
                alt=""
                className="h-5 w-5 object-contain shrink-0"
                aria-hidden="true"
              />
              <span>{isHi ? 'क्या आप पात्र हैं? अपनी पात्रता तुरंत जांचें →' : 'Are You Eligible? Test Your Eligibility Now →'}</span>
            </Link>
          </div>
        </section>

        {/* Documents + steps */}
        <div id="documents" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                {isHi ? 'दस्तावेज चेकलिस्ट' : 'Document checklist'}
              </h2>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                {checkedCount}/{documents.length}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">
              {isHi ? 'टिक करें, फिर नीचे से पर्ची प्रिंट करें।' : 'Tick items, then print the slip below.'}
            </p>
            <ul className="space-y-2">
              {documents.map((doc, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => setCheckedDocs((prev) => ({ ...prev, [i]: !prev[i] }))}
                    aria-pressed={!!checkedDocs[i]}
                    className="flex w-full items-start gap-2.5 text-left rounded-lg px-2 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <span
                      className={`mt-0.5 h-4 w-4 shrink-0 rounded border-2 flex items-center justify-center ${
                        checkedDocs[i]
                          ? 'bg-amber-600 border-amber-600'
                          : 'border-slate-400 dark:border-slate-600'
                      }`}
                    >
                      {checkedDocs[i] && <CheckCircle2 className="h-3 w-3 text-white" />}
                    </span>
                    <span
                      className={`text-xs sm:text-sm leading-snug ${
                        checkedDocs[i]
                          ? 'text-slate-400 dark:text-slate-500 line-through'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {doc}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setSlipModalOpen(true)}
              className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold hover:bg-slate-800 dark:hover:bg-white transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              {isHi ? 'प्रिंट / PDF पर्ची' : 'Print / Save PDF slip'}
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1">
              <ListChecks className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              {isHi ? 'आवेदन कैसे करें' : 'How to apply'}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3">
              {isHi ? 'इसी क्रम में करें।' : 'Follow this order.'}
            </p>
            <ol className="space-y-2.5">
              {(isHi ? guide.steps_hi : guide.steps_en).map((step, i) => (
                <li key={i} className="flex gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-snug">
                  <span className="shrink-0 h-5 w-5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 text-[11px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span>
                    <WithCitations text={step} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Status check */}
        <section className="bg-amber-50/70 dark:bg-slate-900 rounded-2xl border border-amber-200 dark:border-slate-800 p-5 mb-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-2">
            <Wallet className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            {isHi ? 'स्थिति कैसे जांचें' : 'How to check status'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <WithCitations text={isHi ? guide.statusCheck_hi : guide.statusCheck_en} />
          </p>
          {scheme.officialStatusUrl && (
            <a
              href={scheme.officialStatusUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline"
            >
              {isHi ? 'आधिकारिक स्थिति पेज' : 'Official status page'}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          )}
        </section>

        {/* Common problems */}
        {guide.problems.length > 0 && (
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 mb-6">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-3">
              <Info className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              {isHi ? 'आम समस्याएं और समाधान' : 'Common problems and fixes'}
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {guide.problems.map((p, i) => (
                <details key={i} className="group py-2.5">
                  <summary className="flex cursor-pointer items-start justify-between gap-3 list-none">
                    <h3 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400">
                      {isHi ? p.problem_hi : p.problem_en}
                    </h3>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-90 mt-0.5" />
                  </summary>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isHi ? p.solution_hi : p.solution_en}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        <section id="faq" className="scroll-mt-24 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 mb-6">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-3">
            <CircleHelp className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            {isHi ? 'सामान्य प्रश्न' : 'Frequently asked questions'}
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {guide.faqs.map((faq, i) => (
              <details key={i} className="group py-2.5">
                <summary className="flex cursor-pointer items-start justify-between gap-3 list-none">
                  <h3 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-amber-400">
                    {isHi ? faq.q_hi : faq.q_en}
                  </h3>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-90 mt-0.5" />
                </summary>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isHi ? faq.a_hi : faq.a_en}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Sources */}
        <section className="bg-slate-100/80 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 mb-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
            {isHi ? 'आधिकारिक स्रोत' : 'Official sources'}
          </h2>
          <ol className="space-y-2">
            {guide.sources.map((src, i) => (
              <li key={i} id={`source-${i + 1}`} className="flex flex-wrap items-baseline gap-x-2 text-xs sm:text-sm scroll-mt-24">
                <span className="font-bold text-slate-500 dark:text-slate-400 w-5 shrink-0">{i + 1}.</span>
                <a
                  href={src.url}
                  target="_blank"
                  rel={isGovernmentSource(src.url) ? 'noopener noreferrer' : 'noopener noreferrer nofollow'}
                  className="font-semibold text-amber-800 dark:text-amber-300 hover:underline inline-flex items-center gap-1"
                >
                  {src.name}
                  <ExternalLink className="h-3 w-3" />
                </a>
                <span className="text-slate-600 dark:text-slate-400">— {src.authority}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
            {isHi
              ? 'राशि, तिथियां और नियम सरकारी अधिसूचनाओं से बदल सकते हैं — आवेदन से पहले पोर्टल पर पुष्टि करें।'
              : 'Amounts, dates and rules change through government notifications — confirm on the portal before applying.'}
          </p>
        </section>

        {/* Preferred source on Google */}
        <PreferredSourceButton lang={isHi ? 'hi' : 'en'} className="mb-6" />

        {/* Related */}
        <section className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`${prefix}/categories/${scheme.category}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline"
          >
            {isHi ? 'इस श्रेणी की सभी योजनाएं' : 'All schemes in this category'}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`${prefix}/checker?scheme=${scheme.id}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-amber-500"
          >
            {isHi ? 'पात्रता जांचें' : 'Check my eligibility'}
          </Link>
        </section>
      </main>

      <Footer
        lang={initialLang}
        onSelectNav={(n) => {
          if (n === 'home') router.push(prefix || '/');
          else if (n === 'schemes') nav('/schemes');
          else if (n === 'finder') nav('/finder');
          else if (n === 'checker') nav('/checker');
          else if (n === 'states') nav('/states');
          else if (n === 'updates') nav('/updates');
          else if (n === 'trust') nav('/about');
        }}
        onSelectCategory={(catId) => nav(`/categories/${catId}`)}
        onSelectState={(stId) => nav(`/states/${stId}`)}
      />

      <DocumentSlipModal
        isOpen={slipModalOpen}
        onClose={() => setSlipModalOpen(false)}
        scheme={scheme}
        isHi={isHi}
        checkedDocs={checkedDocs}
        documentsEn={guide.documents_en}
        documentsHi={guide.documents_hi}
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
