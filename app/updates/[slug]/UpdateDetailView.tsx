'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UpdateArticle, Language, Scheme } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchModal from '@/components/LazySearchModal';
import {
  Calendar,
  ExternalLink,
  ChevronRight,
  Home,
  CheckCircle2,
  AlertCircle,
  FileText,
  Building,
  ArrowRight,
  ShieldCheck,
  Bell,
  Share2,
  Check,
  HelpCircle,
  Sparkles,
  Smartphone,
  Search,
  AlertTriangle,
  Key,
  Clock
} from 'lucide-react';
import CommunityCallout from '@/components/CommunityCallout';
import AuthorByline from '@/components/AuthorByline';

interface UpdateDetailViewProps {
  update: UpdateArticle;
  relatedScheme?: Scheme | null;
  initialLang?: Language;
}

export default function UpdateDetailView({
  update,
  relatedScheme,
  initialLang = 'en',
}: UpdateDetailViewProps) {
  const router = useRouter();
  const isHi = initialLang === 'hi';

  const { isDark, toggleTheme } = useTheme();
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Header
        lang={initialLang}
        onToggleLang={() => {
          if (isHi) {
            router.push(`/updates/${update.slug}`);
          } else {
            router.push(`/hi/updates/${update.slug}`);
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
          else if (nav === 'trust') router.push(`${prefix}/about`);
        }}
        activeNav="updates"
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 mb-6">
          <Link href={isHi ? '/hi' : '/'} className="hover:text-amber-700 dark:hover:text-amber-400 flex items-center gap-1">
            <Home className="h-3.5 w-3.5" />
            <span>{isHi ? 'होम' : 'Home'}</span>
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-400" />
          <Link href={isHi ? '/hi/updates' : '/updates'} className="hover:text-amber-700 dark:hover:text-amber-400">
            {isHi ? 'ताजा अपडेट्स' : 'Updates'}
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-400" />
          <span className="font-semibold text-slate-900 dark:text-white line-clamp-1">
            {isHi ? update.title_hi : update.title_en}
          </span>
        </nav>

        {/* Article Container */}
        <article className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-8">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                <Bell className="h-3 w-3 text-amber-600" />
                {isHi ? 'आधिकारिक स्रोतों पर आधारित अपडेट' : 'Update from official sources'}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {update.publishedDate}
              </span>
              {update.updatedDate && update.updatedDate !== update.publishedDate && (
                <>
                  <span>·</span>
                  <span className="flex items-center gap-1 text-sky-700 dark:text-sky-400 font-medium">
                    {isHi ? `अपडेट: ${update.updatedDate}` : `Updated: ${update.updatedDate}`}
                  </span>
                </>
              )}
            </div>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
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

          {/* Headline & Summary */}
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {isHi ? update.title_hi : update.title_en}
            </h1>
            <AuthorByline lang={isHi ? 'hi' : 'en'} className="mt-4" />
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              {isHi ? update.summary_hi : update.summary_en}
            </p>
          </div>

          {/* PM Kisan Top Verification & Next Installment Box */}
          {update.slug === 'pm-kisan-installment-status' && (
            <div className="bg-emerald-50/70 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800/80 p-4 sm:p-5 space-y-2 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center gap-2 font-bold text-emerald-900 dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{isHi ? 'अंतिम सत्यापन: 17 दिसंबर 2026' : 'Last verified: 17 Dec 2026'}</span>
              </div>
              <p className="text-slate-800 dark:text-slate-200 font-medium">
                {isHi
                  ? 'अगली किस्त (25वीं): दिसंबर 2026 – मार्च 2027 चक्र में; आधिकारिक तिथि अभी घोषित नहीं हुई है (मीडिया रिपोर्टों में फरवरी 2027 की संभावना)'
                  : 'Next installment (25th): in the Dec 2026 – Mar 2027 cycle; official date not announced yet (media reports point to February 2027 as a possibility)'}
              </p>
              {update.officialSource?.url && (
                <a
                  href={update.officialSource.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                >
                  <span>{update.officialSource.name}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              )}
            </div>
          )}

          {/* Banner Image */}
          {update.bannerImage && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm bg-slate-100 dark:bg-slate-900">
              <img
                src={update.bannerImage}
                alt={isHi ? update.title_hi : update.title_en}
                className="w-full h-auto object-cover max-h-[500px]"
                loading="eager"
              />
            </div>
          )}

          {/* PM Kisan Dedicated Installment Tracker Table */}
          {update.slug === 'pm-kisan-installment-status' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>
                      {isHi ? 'पीएम किसान 24वीं व 25वीं किस्त स्टेटस व कैलेंडर 2026-27' : 'PM Kisan 24th & 25th Installment Release Calendar 2026-27'}
                    </span>
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {isHi
                      ? 'प्रत्येक 4 माह में ₹2,000 की डीबीटी किस्त का आधिकारिक वितरण चक्र व ताज़ा अपडेट:'
                      : 'Official 4-month DBT disbursement schedule and latest live status across India:'}
                  </p>
                </div>
                <span className="self-start sm:self-auto inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-300 dark:border-emerald-800">
                  <ShieldCheck className="h-3 w-3 text-emerald-600 shrink-0" />
                  <span>{isHi ? '100% केंद्र पोषित DBT' : '100% Central DBT'}</span>
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold">
                      <th className="py-2.5 px-3">{isHi ? 'किस्त' : 'Installment'}</th>
                      <th className="py-2.5 px-3">{isHi ? 'डीबीटी राशि' : 'DBT Amount'}</th>
                      <th className="py-2.5 px-3">{isHi ? 'रिलीज स्थिति / तिथि' : 'Release Status / Date'}</th>
                      <th className="py-2.5 px-3">{isHi ? 'लाभार्थी किसान' : 'Beneficiaries'}</th>
                      <th className="py-2.5 px-3">{isHi ? 'अनिवार्य पात्रता' : 'Mandatory Status'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                        {isHi ? '24वीं किस्त' : '24th Installment'}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-emerald-600 dark:text-emerald-400">₹2,000</td>
                      <td className="py-2.5 px-3">
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded-sm">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>{isHi ? '30 अक्टूबर 2026 (सफलतापूर्वक जारी)' : '30 Oct 2026 (Disbursed)'}</span>
                        </span>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          {isHi ? 'बनासकांठा (गुजरात) से प्रधानमंत्री द्वारा जारी' : 'Released by PM from Banaskantha, Gujarat'}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-800 dark:text-slate-200">
                        {isHi ? '9.34+ करोड़ किसान' : '9.34+ Crore Farmers'}
                        <div className="text-[10px] text-slate-500 font-normal">
                          {isHi ? '₹18,690+ करोड़ ट्रांसफर' : '₹18,690+ Crore transferred'}
                        </div>
                      </td>
                      <td className="py-2.5 px-3">
                        e-KYC (YES), Land Seeding (YES), Aadhaar-Bank Seeding (YES)
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 bg-amber-50/30 dark:bg-amber-950/20">
                      <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                        {isHi ? '25वीं किस्त' : '25th Installment'}
                        <div className="text-[10px] text-amber-700 dark:text-amber-400 font-medium">
                          {isHi ? '★ अगली किस्त' : '★ Next Installment'}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-bold text-amber-600 dark:text-amber-400">₹2,000</td>
                      <td className="py-2.5 px-3">
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-800 dark:text-amber-300 bg-amber-100/70 dark:bg-amber-950/40 px-2 py-0.5 rounded-sm">
                          <Clock className="h-3 w-3" />
                          <span>{isHi ? 'दिसंबर 2026 – मार्च 2027 (संभावित)' : 'Dec 2026 – Mar 2027 (Expected)'}</span>
                        </span>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          {isHi
                            ? 'मंत्रालय द्वारा आधिकारिक घोषणा प्रतीक्षित; रिपोर्टों में फरवरी 2027 की संभावना'
                            : 'Official announcement awaited from Ministry; reports point to Feb 2027 as a possibility'}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-800 dark:text-slate-200">
                        {isHi ? 'जारी होने के बाद आधिकारिक आंकड़े' : 'Official figures after release'}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-amber-800 dark:text-amber-300">
                        {isHi ? '3 ग्रीन टिक अनिवार्य (Land + e-KYC + Bank)' : '3 Green Ticks Required (Land + e-KYC + Bank)'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* NSP Deadline, OTR & Defective Form Guide Backlink Callout */}
          {update.slug === 'nsp-scholarship-otr-biometric-face-auth-guidelines' && (
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              {isHi ? (
                <>
                  स्कॉलरशिप फॉर्म अटका है या डिफेक्टिव मार्क हुआ है?{' '}
                  <Link
                    href="/hi/articles/nsp-last-date-2026-27-otr-defective-application"
                    className="font-bold text-amber-800 dark:text-amber-300 underline underline-offset-2 hover:text-amber-900 dark:hover:text-amber-200"
                  >
                    योजना-वार डेडलाइन टेबल, OTR स्टेप और डिफेक्टिव फॉर्म का पूरा उपाय देखें
                  </Link>
                </>
              ) : (
                <>
                  Form stuck or marked defective?{' '}
                  <Link
                    href="/articles/nsp-last-date-2026-27-otr-defective-application"
                    className="font-bold text-amber-800 dark:text-amber-300 underline underline-offset-2 hover:text-amber-900 dark:hover:text-amber-200"
                  >
                    Read the scheme-wise deadline table, OTR steps and defective form guide
                  </Link>
                </>
              )}
            </div>
          )}

          {/* Aadhaar Bank Seeding Guide Backlink Callout */}
          {update.slug === 'pm-kisan-installment-status' && (
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              {isHi ? (
                <>
                  पैसा नहीं आया? पहले अपना आधार बैंक सीडिंग स्टेटस चेक करें।{' '}
                  <Link
                    href="/hi/articles/aadhaar-bank-seeding-status"
                    className="font-bold text-amber-800 dark:text-amber-300 underline underline-offset-2 hover:text-amber-900 dark:hover:text-amber-200"
                  >
                    कैसे चेक करें
                  </Link>
                </>
              ) : (
                <>
                  Money didn&apos;t arrive? First check your Aadhaar bank seeding status.{' '}
                  <Link
                    href="/articles/aadhaar-bank-seeding-status"
                    className="font-bold text-amber-800 dark:text-amber-300 underline underline-offset-2 hover:text-amber-900 dark:hover:text-amber-200"
                  >
                    Check how
                  </Link>
                </>
              )}
            </div>
          )}

          {/* PM Kisan Registration Number Finder Guide */}
          {update.slug === 'pm-kisan-installment-status' && (
            <div className="bg-sky-50/60 dark:bg-sky-950/30 rounded-2xl border border-sky-200 dark:border-sky-800/80 p-5 sm:p-6 space-y-4">
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-xl bg-sky-600 text-white shrink-0 mt-0.5">
                  <Key className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {isHi
                      ? 'पीएम किसान रजिस्ट्रेशन नंबर कैसे निकालें'
                      : 'How to Find PM Kisan Registration Number Online by Mobile / Aadhaar'}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {isHi
                      ? 'यदि आप अपना रजिस्ट्रेशन नंबर भूल गए हैं, तो pmkisan.gov.in से 1 मिनट में ऐसे प्राप्त करें:'
                      : 'If you forgot your Registration Number, retrieve it in 60 seconds from pmkisan.gov.in:'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-sky-200 dark:border-sky-800/60 space-y-1.5">
                  <div className="font-bold text-sky-800 dark:text-sky-300 flex items-center gap-1.5">
                    <Smartphone className="h-3.5 w-3.5 text-sky-600" />
                    <span>{isHi ? 'तरीका 1: रजिस्टर्ड मोबाइल नंबर से' : 'Method 1: By Registered Mobile Number'}</span>
                  </div>
                  {isHi ? (
                    <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed">
                      <li>आधिकारिक पोर्टल <strong>pmkisan.gov.in</strong> पर जाएं।</li>
                      <li>Farmers Corner में <strong>Know Your Registration Number</strong> पर क्लिक करें।</li>
                      <li>अपना 10 अंकों का रजिस्टर्ड मोबाइल नंबर और कैप्चा कोड दर्ज करें।</li>
                      <li><strong>Get Mobile OTP</strong> पर क्लिक करें और OTP डालकर सबमिट करें।</li>
                      <li>आपका रजिस्ट्रेशन नंबर (जैसे <strong>UPXXXXXXXX</strong>) स्क्रीन पर दिख जाएगा।</li>
                    </ol>
                  ) : (
                    <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed">
                      <li>Visit the official portal <strong>pmkisan.gov.in</strong>.</li>
                      <li>Click <strong>Know Your Registration Number</strong> under Farmers Corner.</li>
                      <li>Enter your 10-digit registered mobile number and the captcha code.</li>
                      <li>Click <strong>Get Mobile OTP</strong>, enter the OTP, and submit.</li>
                      <li>Your Registration Number (e.g., <strong>UPXXXXXXXX</strong>) will appear on screen.</li>
                    </ol>
                  )}
                </div>

                <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-sky-200 dark:border-sky-800/60 space-y-1.5">
                  <div className="font-bold text-sky-800 dark:text-sky-300 flex items-center gap-1.5">
                    <Search className="h-3.5 w-3.5 text-sky-600" />
                    <span>{isHi ? 'तरीका 2: आधार नंबर से' : 'Method 2: By Aadhaar Number'}</span>
                  </div>
                  {isHi ? (
                    <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed">
                      <li>पोर्टल पर <strong>Aadhaar Number</strong> विकल्प चुनें।</li>
                      <li>अपना 12 अंकों का आधार कार्ड नंबर और स्क्रीन पर दिया कैप्चा दर्ज करें।</li>
                      <li>आधार से लिंक मोबाइल नंबर पर 6 अंकों का UIDAI OTP आएगा।</li>
                      <li>OTP दर्ज करते ही आपका नाम और <strong>Registration Number</strong> प्रदर्शित होगा।</li>
                      <li>इस नंबर को कॉपी कर लें और <strong>Know Your Status</strong> में स्टेटस चेक करें।</li>
                    </ol>
                  ) : (
                    <ol className="list-decimal list-inside space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed">
                      <li>Select the <strong>Aadhaar Number</strong> option on the portal.</li>
                      <li>Enter your 12-digit Aadhaar number and the captcha shown on screen.</li>
                      <li>A 6-digit UIDAI OTP will be sent to your Aadhaar-linked mobile number.</li>
                      <li>Enter the OTP to view your name and <strong>Registration Number</strong>.</li>
                      <li>Copy this number and check your status under <strong>Know Your Status</strong>.</li>
                    </ol>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Key Facts Box */}
          <div className="bg-amber-50/60 dark:bg-slate-800/80 rounded-xl p-5 sm:p-6 border border-amber-200/80 dark:border-slate-700 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span>{isHi ? 'मुख्य बिंदु व निष्कर्ष (Key Facts)' : 'Key Facts & Direct Benefits'}</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-800 dark:text-slate-200">
              {(isHi ? update.keyFacts_hi : update.keyFacts_en).map((fact, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-bold text-amber-600 shrink-0">▪</span>
                  <span className="leading-relaxed">{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Dates */}
          {((isHi ? update.importantDates_hi : update.importantDates_en)?.length || 0) > 0 && (
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="h-4 w-4 text-sky-600" />
                <span>{isHi ? 'महत्वपूर्ण तिथियां व समय-सीमा' : 'Important Dates & Deadlines'}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                {(isHi ? update.importantDates_hi : update.importantDates_en)?.map((dateStr, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                  >
                    {dateStr}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Who is Affected */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {isHi ? 'कौन प्रभावित होगा? (Who Is Affected)' : 'Who is Affected by this Announcement?'}
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {isHi ? update.whoIsAffected_hi : update.whoIsAffected_en}
            </p>
          </div>

          {/* Citizen Action Checklist */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {isHi ? 'नागरिकों को क्या करना चाहिए? (Action Steps)' : 'What Should Citizens Do Next?'}
            </h2>
            <div className="space-y-2">
              {(isHi ? update.whatShouldUsersDo_hi : update.whatShouldUsersDo_en).map((action, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/80"
                >
                  <span className="flex items-center justify-center h-5 w-5 rounded-full bg-amber-600 text-white text-[11px] font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {action}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* PM Kisan Troubleshooting Matrix */}
          {update.slug === 'pm-kisan-installment-status' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
                  <span>
                    {isHi
                      ? 'पीएम किसान की ₹2,000 किस्त न आने के 4 असली कारण और आसान विकल्प'
                      : 'Why Your ₹2,000 Was Delayed: 4 Common Problems & Solutions'}
                  </span>
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                                      {isHi
                      ? 'यदि ₹2,000 की किस्त का पैसा नहीं आया है, तो अपने स्टेटस में इन 4 बिंदुओं की जांच करें:'
                      : 'If your ₹2,000 installment was not credited, check these 4 critical points in your portal status:'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                {/* Issue 1: Land Seeding */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <div className="flex items-center justify-between gap-1 font-bold text-red-600 dark:text-red-400">
                    <span>{isHi ? '1. Land Seeding: NO (भू-अभिलेख पेंडिंग)' : '1. Land Seeding: NO (Land Record Pending)'}</span>
                    <span className="text-[10px] bg-red-100 dark:bg-red-950/50 px-1.5 py-0.5 rounded-sm">
                      {isHi ? 'सबसे आम समस्या' : 'Most Common'}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {isHi ? (
                      <>
                        <strong>कारण:</strong> राज्य भूलेख में आपकी कृषि भूमि का खतौनी/जमाबंदी सत्यापन पोर्टल पर दर्ज नहीं है।
                      </>
                    ) : (
                      <>
                        <strong>Cause:</strong> Your agricultural land record (Khatauni/Jamabandi) verification from state Bhulekh is not updated on the portal.
                      </>
                    )}
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-400 font-medium leading-relaxed bg-emerald-50 dark:bg-emerald-950/30 p-2 rounded-lg">
                    {isHi ? (
                      <>
                        <strong>समाधान:</strong> अपनी जमीन की प्रमाणित खतौनी नकल, आधार कार्ड और बैंक पासबुक लेकर अपने हल्का पटवारी/लेखपाल या अंचल अधिकारी से मिलें। पटवारी अपने आधिकारिक Rev_Staff लॉगिन से पोर्टल पर लैंड सीडिंग <strong>YES</strong> कर देगा।
                      </>
                    ) : (
                      <>
                        <strong>Solution:</strong> Carry a certified copy of your Khatauni/Jamabandi, Aadhaar card, and bank passbook to your local Patwari/Lekhpal or Revenue Officer, who can verify and mark Land Seeding as <strong>YES</strong> via the Rev_Staff login.
                      </>
                    )}
                  </p>
                </div>

                {/* Issue 2: eKYC Pending */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <div className="flex items-center justify-between gap-1 font-bold text-red-600 dark:text-red-400">
                    <span>{isHi ? '2. e-KYC: अपूर्ण / विफल' : '2. e-KYC: Incomplete / Failed'}</span>
                    <span className="text-[10px] bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 px-1.5 py-0.5 rounded-sm">
                      {isHi ? '2 मिनट में हल' : '2-Min Fix'}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {isHi ? (
                      <>
                        <strong>कारण:</strong> आधार बायोमेट्रिक या ओटीपी सत्यापन अधूरा है या आधार में मोबाइल नंबर लिंक नहीं है।
                      </>
                    ) : (
                      <>
                        <strong>Cause:</strong> Aadhaar biometric or OTP verification is incomplete, or your mobile number is not linked to Aadhaar.
                      </>
                    )}
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-400 font-medium leading-relaxed bg-emerald-50 dark:bg-emerald-950/30 p-2 rounded-lg">
                    {isHi ? (
                      <>
                        <strong>समाधान:</strong> CSC सेंटर जाने की जरूरत नहीं है। गूगल प्ले स्टोर से <strong>PM-KISAN App</strong> और <strong>AadhaarFaceRD App</strong> डाउनलोड करें। ऐप में आधार नंबर डालकर अपना चेहरा स्कैन (Face Auth) करें। ई-केवाईसी <strong>YES</strong> हो जाएगी।
                      </>
                    ) : (
                      <>
                        <strong>Solution:</strong> No CSC visit is required. Download the <strong>PM-KISAN App</strong> and <strong>AadhaarFaceRD App</strong> from Google Play Store, enter your Aadhaar number, and complete Face Authentication to mark e-KYC as <strong>YES</strong>.
                      </>
                    )}
                  </p>
                </div>

                {/* Issue 3: Aadhaar Bank Seeding */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <div className="flex items-center justify-between gap-1 font-bold text-red-600 dark:text-red-400">
                    <span>{isHi ? '3. Aadhaar Bank Seeding: NO / PFMS अस्वीकृत' : '3. Aadhaar Bank Seeding: NO / PFMS Rejected'}</span>
                    <span className="text-[10px] bg-sky-100 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300 px-1.5 py-0.5 rounded-sm">
                      {isHi ? 'डाकघर विकल्प' : 'Post Office Option'}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {isHi ? (
                      <>
                        <strong>कारण:</strong> आपका बैंक खाता एनपीसीआई (NPCI) मैपर से आधार डीबीटी भुगतान के लिए सक्रिय रूप से लिंक नहीं है।
                      </>
                    ) : (
                      <>
                        <strong>Cause:</strong> Your bank account is not actively mapped with the NPCI mapper for Aadhaar-based DBT payments.
                      </>
                    )}
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-400 font-medium leading-relaxed bg-emerald-50 dark:bg-emerald-950/30 p-2 rounded-lg">
                    {isHi ? (
                      <>
                        <strong>आसान विकल्प:</strong> नजदीकी <strong>डाकघर</strong> जाकर <strong>IPPB (India Post Payments Bank) में नया डीबीटी बचत खाता</strong> खुलवाएं। यह आमतौर पर 1-3 कार्य दिवसों में NPCI से जुड़ जाता है और रुकी हुई किस्तें इसमें क्रेडिट हो जाती हैं।
                      </>
                    ) : (
                      <>
                        <strong>Easy Option:</strong> Visit your nearest <strong>Post Office</strong> to open a new <strong>IPPB (India Post Payments Bank) DBT savings account</strong>. It usually links within 1-3 working days with NPCI and helps restore pending installments.
                      </>
                    )}
                  </p>
                </div>

                {/* Issue 4: FTO Processed: NO */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <div className="flex items-center justify-between gap-1 font-bold text-amber-600 dark:text-amber-400">
                    <span>{isHi ? '4. FTO Processed: NO / RTO स्वीकृत' : '4. FTO Processed: NO / RTO Approved'}</span>
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-1.5 py-0.5 rounded-sm">
                      {isHi ? 'प्रक्रियाधीन' : 'In Progress'}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {isHi ? (
                      <>
                        <strong>कारण:</strong> फंड ट्रांसफर ऑर्डर (FTO) राज्य सरकार द्वारा जनरेट नहीं हुआ है क्योंकि पिछले किसी सत्यापन में विलंब था।
                      </>
                    ) : (
                      <>
                        <strong>Cause:</strong> The Fund Transfer Order (FTO) has not yet been generated by the state government due to a prior verification delay.
                      </>
                    )}
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-400 font-medium leading-relaxed bg-emerald-50 dark:bg-emerald-950/30 p-2 rounded-lg">
                    {isHi ? (
                      <>
                        <strong>समाधान:</strong> जैसे ही आपके स्टेटस में e-KYC, Land Seeding और Bank Seeding तीनों <strong>YES</strong> हो जाएंगे, अगले पेमेंट चक्र में राज्य सरकार FTO साइन कर देगी और पैसा आपके बैंक खाते में क्रेडिट हो जाएगा।
                      </>
                    ) : (
                      <>
                        <strong>Solution:</strong> Once e-KYC, Land Seeding, and Bank Seeding all show <strong>YES</strong> in your status, the state government signs the FTO in the next payment cycle and credits the amount to your account.
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* High-Intent FAQs Section */}
          {((isHi ? update.faqs_hi : update.faqs_en)?.length || 0) > 0 && (
            <div className="space-y-4">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>
                    {isHi ? 'अक्सर पूछे जाने वाले महत्वपूर्ण सवाल (FAQs)' : 'Frequently Asked Questions (FAQs)'}
                  </span>
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {isHi
                    ? 'इस अपडेट से जुड़े आम सवालों के जवाब:'
                    : 'Answers to common questions about this update:'}
                </p>
              </div>

              <div className="space-y-3">
                {(isHi ? update.faqs_hi : update.faqs_en)?.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/80 space-y-2"
                  >
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-start gap-2">
                      <span className="text-amber-600 dark:text-amber-400 shrink-0 font-extrabold">Q.</span>
                      <span>{faq.q}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-5 border-l-2 border-amber-300 dark:border-amber-700/60">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Scheme Link */}
          {relatedScheme && (
            <div className="bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl p-5 border border-emerald-200/80 dark:border-emerald-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  {isHi ? 'संबंधित मुख्य योजना' : 'Related Flagship Scheme'}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {isHi ? relatedScheme.title_hi : relatedScheme.title_en}
                </h3>
              </div>
              <Link
                href={isHi ? `/hi/schemes/${relatedScheme.slug}` : `/schemes/${relatedScheme.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors whitespace-nowrap self-start sm:self-auto"
              >
                <span>{isHi ? 'योजना विवरण देखें' : 'View Scheme Guide'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {/* Community Channel Alert Box */}
          <CommunityCallout lang={isHi ? 'hi' : 'en'} variant="card" />

          {/* Official Verification Citation Box */}
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-5 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>{isHi ? 'आधिकारिक स्रोत व प्राधिकार' : 'Official Source & Verification Authority'}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-white">{update.officialSource.name}</span> — {update.officialSource.authority}
            </p>
            {update.officialSource.url && (
              <a
                href={update.officialSource.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-1.5 text-xs text-amber-700 dark:text-amber-400 hover:underline font-semibold pt-1"
              >
                <span>{isHi ? 'आधिकारिक पोर्टल लिंक खोलें' : 'Visit Official Authority Portal'}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </article>
      </main>

      <Footer
        lang={initialLang}
        onSelectNav={(nav) => {
          const prefix = isHi ? '/hi' : '';
          if (nav === 'home') router.push(prefix || '/');
          else if (nav === 'schemes') router.push(`${prefix}/schemes`);
          else if (nav === 'finder') router.push(`${prefix}/finder`);
          else if (nav === 'checker') router.push(`${prefix}/checker`);
          else if (nav === 'states') router.push(`${prefix}/states`);
          else if (nav === 'updates') router.push(`${prefix}/updates`);
          else if (nav === 'trust') router.push(`${prefix}/about`);
        }}
        onSelectCategory={(catId) => {
          const prefix = isHi ? '/hi' : '';
          router.push(`${prefix}/categories/${catId}`);
        }}
        onSelectState={(stId) => {
          const prefix = isHi ? '/hi' : '';
          router.push(`${prefix}/states/${stId}`);
        }}
      />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        lang={initialLang}
        onSelectScheme={(s) => {
          setSearchModalOpen(false);
          const prefix = isHi ? '/hi' : '';
          router.push(`${prefix}/schemes/${s.slug}`);
        }}
      />
    </div>
  );
}
