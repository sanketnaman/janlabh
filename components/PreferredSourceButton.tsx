import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Language } from '@/types';

export const GOOGLE_PREFERRED_SOURCE_URL = 'https://www.google.com/preferences/favorites?q=janlabh.in';

function GoogleGIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

interface PreferredSourceButtonProps {
  lang?: Language;
  className?: string;
}

export default function PreferredSourceButton({
  lang = 'en',
  className = '',
}: PreferredSourceButtonProps) {
  const isHi = lang === 'hi';

  return (
    <div
      className={`not-prose flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/80 ${className}`}
    >
      <div className="flex items-start gap-3 flex-1 min-w-0">
        <span className="shrink-0 mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <GoogleGIcon className="h-4 w-4" />
        </span>
        <div className="space-y-0.5">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {isHi
              ? 'Google पर JanLabh को अपना पसंदीदा स्रोत बनाएं'
              : 'Make JanLabh a preferred source on Google'}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {isHi
              ? 'सभी अपडेट और योजनाएं तुरंत पाने के लिए हमें Google पर अपना पसंदीदा स्रोत बनाएं, ताकि हर जानकारी आपको सबसे पहले मिले।'
              : 'Add JanLabh as a preferred source on Google to get every update and scheme instantly, so all information reaches you first.'}
          </p>
        </div>
      </div>

      <a
        href={GOOGLE_PREFERRED_SOURCE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs sm:text-sm shadow-xs transition-colors shrink-0"
      >
        <GoogleGIcon className="h-4 w-4" />
        <span>{isHi ? 'Google पर जोड़ें' : 'Add on Google'}</span>
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </div>
  );
}
