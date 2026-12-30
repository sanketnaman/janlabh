'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Article, Language } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchModal from '@/components/LazySearchModal';
import CommunityCallout from '@/components/CommunityCallout';
import AuthorByline from '@/components/AuthorByline';
import PreferredSourceButton from '@/components/PreferredSourceButton';
import { ARTICLES } from '@/data/articles';
import { formatArticleMetaDates } from '@/lib/utils';
import { JHARKHAND_PAGE_COPY } from './jharkhandSchemesData';
import {
  Calendar,
  Clock,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Home,
  CheckCircle2,
  AlertTriangle,
  Info,
  BookOpen,
  Download,
  Share2,
  Check,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';

interface JharkhandSchemesArticleViewProps {
  article: Article;
  initialLang?: Language;
}

const TOKEN_RE =
  /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|(?:mmmsy|aay|jharsewa|gscc|jkrmy|swd|aahar)\.jharkhand\.gov\.in|jharkhand\.gov\.in|ekalyan\.cgg\.gov\.in)/g;

function renderRichText(text: string) {
  const parts = text.split(TOKEN_RE);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.includes('@')) {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="text-emerald-700 dark:text-emerald-400 underline underline-offset-2 font-medium break-all hover:text-emerald-800 dark:hover:text-emerald-300"
        >
          {part}
        </a>
      );
    }
    if (
      /^(?:(?:mmmsy|aay|jharsewa|gscc|jkrmy|swd|aahar)\.jharkhand\.gov\.in|jharkhand\.gov\.in|ekalyan\.cgg\.gov\.in)$/.test(
        part
      )
    ) {
      return (
        <a
          key={idx}
          href={`https://${part}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-700 dark:text-sky-400 underline underline-offset-2 font-medium break-words hover:text-sky-800 dark:hover:text-sky-300"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function JharkhandSchemesArticleView({
  article,
  initialLang = 'en',
}: JharkhandSchemesArticleViewProps) {
  const router = useRouter();
  const isHi = initialLang === 'hi';
  const { isDark, toggleTheme } = useTheme();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const otherArticles = React.useMemo(() => {
    return ARTICLES.filter((a) => a.id !== article.id);
  }, [article.id]);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const c = JHARKHAND_PAGE_COPY;
  const h1Text = isHi ? c.h1_hi : c.h1_en;
  const lastChecked = isHi ? c.lastChecked_hi : c.lastChecked_en;
  const openingParas = isHi ? c.opening_hi : c.opening_en;
  const whichHeaders = isHi ? c.whichHeaders_hi : c.whichHeaders_en;
  const faqs = isHi ? c.faqs_hi : c.faqs_en;

  const tocItems = [
    { href: '#which-scheme-is-for-you', label: isHi ? c.whichHeading_hi : c.whichHeading_en },
    { href: '#all-schemes-at-a-glance', label: isHi ? c.compareHeading_hi : c.compareHeading_en },
    ...c.schemes.map((s) => ({
      href: `#${s.anchor}`,
      label: isHi ? s.title_hi : s.title_en,
    })),
    { href: '#downloads', label: isHi ? c.downloadsHeading_hi : c.downloadsHeading_en },
    { href: '#before-you-apply', label: isHi ? c.beforeHeading_hi : c.beforeHeading_en },
    { href: '#if-money-not-arrived', label: isHi ? c.moneyHeading_hi : c.moneyHeading_en },
    { href: '#a-word-of-caution', label: isHi ? c.cautionHeading_hi : c.cautionHeading_en },
    { href: '#faq', label: isHi ? c.faqHeading_hi : c.faqHeading_en },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-x-clip">
      <Header
        lang={initialLang}
        onToggleLang={() => {
          if (isHi) {
            router.push(`/articles/${article.slug}`);
          } else {
            router.push(`/hi/articles/${article.slug}`);
          }
        }}
        onOpenSearch={() => setSearchModalOpen(true)}
        onSelectNav={(nav) => {
          const prefix = isHi ? '/hi' : '';
          if (nav === 'home') router.push(prefix || '/');
          else if (nav === 'schemes') router.push(`${prefix}/schemes`);
          else if (nav === 'finder') router.push(`${prefix}/finder`);
          else if (nav === 'checker') router.push(`${prefix}/checker`);
          else if (nav === 'states') router.push(`${prefix}/states`);
          else if (nav === 'updates') router.push(`${prefix}/updates`);
          else if (nav === 'articles') router.push(`${prefix}/articles`);
          else if (nav === 'trust') router.push(`${prefix}/about`);
        }}
        activeNav="articles"
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 mb-6 flex-wrap"
        >
          <Link
            href={isHi ? '/hi' : '/'}
            className="hover:text-amber-700 dark:hover:text-amber-400 flex items-center gap-1"
          >
            <Home className="h-3.5 w-3.5" />
            <span>{isHi ? 'होम' : 'Home'}</span>
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-400" />
          <Link
            href={isHi ? '/hi/articles' : '/articles'}
            className="hover:text-amber-700 dark:hover:text-amber-400"
          >
            {isHi ? 'लेख' : 'Articles'}
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-400" />
          <span className="font-semibold text-slate-900 dark:text-white line-clamp-1">
            {h1Text}
          </span>
        </nav>

        <article className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-10 shadow-xs space-y-8">
          {/* Top Metadata & Share Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                <BookOpen className="h-3 w-3 text-amber-600" />
                {isHi ? article.categoryLabel_hi : article.categoryLabel_en}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {isHi ? article.readTime_hi : article.readTime_en}
              </span>
              <span>·</span>
              <span className="inline-flex flex-wrap items-center gap-1">
                <Calendar className="h-3.5 w-3.5 shrink-0" />
                <span>{formatArticleMetaDates(article.publishedDate, article.updatedDate, isHi)}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{isHi ? 'कॉपी हो गया' : 'Copied!'}</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span>{isHi ? 'शेयर करें' : 'Share'}</span>
                </>
              )}
            </button>
          </div>

          {/* 1. H1, Last checked, and 2 opening paragraphs */}
          <header className="space-y-4">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {h1Text}
            </h1>
            <AuthorByline lang={isHi ? 'hi' : 'en'} />
            <p className="text-xs sm:text-sm italic text-slate-500 dark:text-slate-400">
              {lastChecked}
            </p>
            <div className="space-y-3 text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              {openingParas.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </header>

          {article.bannerImage && (
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200/90 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
              <img
                src={article.bannerImage}
                alt={h1Text}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          )}

          {/* 2. Compact "Which scheme is for you" table */}
          <section id="which-scheme-is-for-you" className="space-y-3 scroll-mt-20">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? c.whichHeading_hi : c.whichHeading_en}
            </h2>
            <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full min-w-[440px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-emerald-50/90 dark:bg-emerald-950/40 border-b border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold">
                    <th className="py-2.5 px-3 sm:px-4 w-1/2">{whichHeaders[0]}</th>
                    <th className="py-2.5 px-3 sm:px-4 w-1/2">{whichHeaders[1]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {c.whichRows.map((row) => (
                    <tr
                      key={row.anchor}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-2.5 px-3 sm:px-4 text-slate-700 dark:text-slate-300">
                        {isHi ? row.ifYouAre_hi : row.ifYouAre_en}
                      </td>
                      <td className="py-2.5 px-3 sm:px-4 font-semibold">
                        <a
                          href={`#${row.anchor}`}
                          className="text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                        >
                          <span>{isHi ? row.lookAt_hi : row.lookAt_en}</span>
                          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 2b. All schemes at a glance (comparison table) */}
          <section id="all-schemes-at-a-glance" className="space-y-3 scroll-mt-20">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? c.compareHeading_hi : c.compareHeading_en}
            </h2>
            <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-emerald-50/90 dark:bg-emerald-950/40 border-b border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-bold">
                    {(isHi ? c.compareHeaders_hi : c.compareHeaders_en).map((h) => (
                      <th key={h} className="py-2.5 px-3 sm:px-4 align-top">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {c.compare.map((row) => (
                    <tr
                      key={row.anchor}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors align-top"
                    >
                      <td className="py-2.5 px-3 sm:px-4 font-semibold">
                        <a
                          href={`#${row.anchor}`}
                          className="text-emerald-700 dark:text-emerald-400 hover:underline"
                        >
                          {isHi ? row.scheme_hi : row.scheme_en}
                        </a>
                      </td>
                      <td className="py-2.5 px-3 sm:px-4 text-slate-700 dark:text-slate-300">
                        {isHi ? row.who_hi : row.who_en}
                      </td>
                      <td className="py-2.5 px-3 sm:px-4 text-slate-700 dark:text-slate-300">
                        {isHi ? row.amount_hi : row.amount_en}
                      </td>
                      <td className="py-2.5 px-3 sm:px-4 text-slate-700 dark:text-slate-300">
                        {renderRichText(isHi ? row.where_hi : row.where_en)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Short Table of Contents */}
          <nav
            aria-label={isHi ? 'विषय-सूची' : 'Contents'}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-4 sm:p-5 space-y-2.5"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {isHi ? 'विषय-सूची' : 'Contents'}
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm">
              {tocItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:underline font-medium"
                  >
                    <span className="text-emerald-600 dark:text-emerald-400">→</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* 4 & 5. One card per scheme, in exact order */}
          <div className="space-y-5">
            {c.schemes.map((scheme) => {
              const title = isHi ? scheme.title_hi : scheme.title_en;
              const intro = isHi ? scheme.intro_hi : scheme.intro_en;
              const paras = isHi ? scheme.paras_hi : scheme.paras_en;
              const detailHref = scheme.internalHref
                ? isHi
                  ? `/hi${scheme.internalHref}`
                  : scheme.internalHref
                : null;

              return (
                <section
                  key={scheme.id}
                  id={scheme.anchor}
                  className="scroll-mt-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/70 p-5 sm:p-6 space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-3">
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {title}
                    </h2>
                    {detailHref && (
                      <Link
                        href={detailHref}
                        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                      >
                        <span>
                          {isHi ? 'पूरा पढ़ें' : 'Read more'}
                          <span className="sr-only">
                            {isHi ? `: ${title}` : ` about ${title}`}
                          </span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>

                  <div className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    {intro.split('\n\n').map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  <div className="space-y-2.5 pt-1">
                    {paras.map((item, idx) => (
                      <div
                        key={idx}
                        className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <span className="inline-block px-2 py-0.5 mr-1.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/80 font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                          {item.label}
                        </span>{' '}
                        <span>{renderRichText(item.text)}</span>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* 6. Forms and documents to download */}
          <section
            id="downloads"
            className="scroll-mt-20 rounded-2xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/40 dark:bg-emerald-950/20 p-5 sm:p-6 space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? c.downloadsHeading_hi : c.downloadsHeading_en}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
              {isHi ? c.downloadsIntro_hi : c.downloadsIntro_en}
            </p>

            <div className="grid grid-cols-1 gap-3.5">
              {c.downloads.map((dl, idx) => {
                const href = isHi ? dl.href_hi : dl.href_en;
                const size = isHi ? dl.size_hi : dl.size_en;
                const badge = isHi ? dl.sourceBadge_hi : dl.sourceBadge_en;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-emerald-200/80 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                          PDF · {size}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/70">
                          {badge}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {isHi ? dl.title_hi : dl.title_en}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {renderRichText(isHi ? dl.desc_hi : dl.desc_en)}
                      </p>
                    </div>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="h-4 w-4" />
                      <span>PDF ({size})</span>
                    </a>
                  </div>
                );
              })}
            </div>

            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {isHi ? c.downloadsNote_hi : c.downloadsNote_en}
            </p>
          </section>

          {/* 7. Before you apply: get these ready (checklist) */}
          <section
            id="before-you-apply"
            className="scroll-mt-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-5 sm:p-6 space-y-4"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isHi ? c.beforeHeading_hi : c.beforeHeading_en}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
              {isHi ? c.beforeIntro_hi : c.beforeIntro_en}
            </p>
            <ul className="space-y-2.5">
              {(isHi ? c.beforeItems_hi : c.beforeItems_en).map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-700 text-sm sm:text-base text-slate-800 dark:text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                  <span>{renderRichText(item)}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 8. If your money has not arrived (callout) */}
          <section
            id="if-money-not-arrived"
            className="scroll-mt-20 rounded-2xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-start gap-2.5">
              <Info className="h-5 w-5 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {isHi ? c.moneyHeading_hi : c.moneyHeading_en}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? c.moneyPara1_hi : c.moneyPara1_en}
            </p>
            <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
              {isHi ? (
                <>
                  {c.moneyBeforeLink_hi}
                  <Link
                    href="/hi/articles/aadhaar-bank-seeding-status"
                    className="text-emerald-700 dark:text-emerald-400 underline underline-offset-2 font-bold"
                  >
                    {c.moneyLinkPhrase_hi}
                  </Link>
                  {c.moneyAfterLink_hi}
                </>
              ) : (
                <>
                  <Link
                    href="/articles/aadhaar-bank-seeding-status"
                    className="text-emerald-700 dark:text-emerald-400 underline underline-offset-2 font-bold"
                  >
                    {c.moneyLinkPhrase_en}
                  </Link>
                  {c.moneyAfterLink_en}
                </>
              )}
            </p>
          </section>

          {/* 9a. A word of caution (warning callout) */}
          <section
            id="a-word-of-caution"
            className="scroll-mt-20 rounded-2xl border border-amber-300 dark:border-amber-700/80 bg-amber-50/80 dark:bg-amber-950/30 p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {isHi ? c.cautionHeading_hi : c.cautionHeading_en}
              </h2>
            </div>
            {(isHi ? c.cautionParas_hi : c.cautionParas_en).map((para, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed"
              >
                {para}
              </p>
            ))}
          </section>

          {/* 9b. Frequently asked questions (accordion) */}
          <section id="faq" className="scroll-mt-20 space-y-4 pt-2">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-amber-600" />
              <span>{isHi ? c.faqHeading_hi : c.faqHeading_en}</span>
            </h2>
            <div className="space-y-2.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 p-4 text-left text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={
                        isOpen
                          ? 'px-4 pb-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed'
                          : 'hidden'
                      }
                    >
                      <p>{renderRichText(faq.a)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 10a. Other Helpful Articles */}
          {otherArticles.length > 0 && (
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {isHi ? 'अन्य उपयोगी लेख' : 'Other Helpful Articles'}
                  </h2>
                </div>
                <Link
                  href={isHi ? '/hi/articles' : '/articles'}
                  className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  <span>{isHi ? 'सभी लेख देखें' : 'View all articles'}</span>
                  <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {otherArticles.map((other) => (
                  <Link
                    key={other.id}
                    href={isHi ? `/hi/articles/${other.slug}` : `/articles/${other.slug}`}
                    className="group p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/60 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        {isHi ? other.categoryLabel_hi : other.categoryLabel_en}
                      </span>
                      <h3 className="mt-1 text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 line-clamp-2 transition-colors">
                        {isHi ? other.title_hi : other.title_en}
                      </h3>
                      <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">
                        {isHi ? other.summary_hi : other.summary_en}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      <span>{isHi ? 'पूरा पढ़ें' : 'Read more'}</span>
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* 10b. Community Channels */}
          <PreferredSourceButton lang={isHi ? 'hi' : 'en'} className="mb-6" />

          <CommunityCallout lang={isHi ? 'hi' : 'en'} variant="card" />

          {/* 11. Sources block */}
          <section className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {isHi ? 'स्रोत' : 'Sources'}
            </h2>
            <ul className="flex flex-wrap gap-3 text-xs sm:text-sm">
              {c.sources.map((domain) => (
                <li key={domain}>
                  <a
                    href={`https://${domain}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-400 hover:underline font-semibold"
                  >
                    <span>{domain}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>

      <Footer lang={initialLang} />

      {searchModalOpen && (
        <SearchModal
          isOpen={searchModalOpen}
          onClose={() => setSearchModalOpen(false)}
          lang={initialLang}
          onSelectScheme={(s) => {
            setSearchModalOpen(false);
            router.push(isHi ? `/hi/schemes/${s.slug}` : `/schemes/${s.slug}`);
          }}
        />
      )}
    </div>
  );
}
