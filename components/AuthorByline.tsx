import React from 'react';
import Link from 'next/link';
import { UserCheck } from 'lucide-react';
import { Language } from '@/types';

interface AuthorBylineProps {
  lang?: Language;
  className?: string;
  onDark?: boolean;
}

export default function AuthorByline({
  lang = 'en',
  className = '',
  onDark = false,
}: AuthorBylineProps) {
  const isHi = lang === 'hi';

  return (
    <div
      className={`flex flex-wrap items-center gap-2 sm:gap-4 text-xs py-2.5 border-y ${
        onDark
          ? 'text-slate-300 border-white/10'
          : 'text-slate-600 dark:text-slate-400 border-slate-100 dark:border-slate-800/80'
      } ${className}`}
    >
      <span className="flex items-center gap-1.5 font-medium">
        <UserCheck className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
        <span>{isHi ? 'लेखक एवं संपादक:' : 'Author & Editor:'}</span>
        <Link
          href={isHi ? '/hi/about' : '/about'}
          className={`font-bold underline decoration-amber-500/40 underline-offset-2 hover:text-amber-600 dark:hover:text-amber-400 ${
            onDark ? 'text-white' : 'text-slate-900 dark:text-slate-200'
          }`}
        >
          Sanket Sinha
        </Link>
        <span className={`text-[11px] ${onDark ? 'text-slate-400' : 'text-slate-400 dark:text-slate-500'}`}>
          ({isHi ? 'संस्थापक एवं संपादक' : 'Founder & Editor'})
        </span>
      </span>
    </div>
  );
}
