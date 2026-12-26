import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Scheme } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Aspect ratio class for an article's banner image.
 * Wide banners (8:3, 2:1) must not sit in a 16:9 box, or they get cropped.
 */
export function getArticleBannerAspectClass(slug: string): string {
  if (slug === 'atal-krishak-samman-nidhi-vs-samriddhi-yojana-name-portal') return 'aspect-[8/3]';
  if (slug === 'up-bijli-bill-samadhan-yojana-2026-27-ots-registration') return 'aspect-[2/1]';
  return 'aspect-[16/9]';
}

/**
 * Compute deduplicated state-specific and central scheme counts for a state hub.
 */
export function getStateSchemeCounts(schemes: Scheme[], stateId: string): {
  stateCount: number;
  centralCount: number;
} {
  const seen = new Set<string>();
  let stateCount = 0;
  let centralCount = 0;

  for (const s of schemes) {
    if (seen.has(s.id)) continue;
    seen.add(s.id);
    if (s.state === 'all-india') {
      centralCount += 1;
    } else if (stateId !== 'all-india' && s.state === stateId) {
      stateCount += 1;
    }
  }

  return { stateCount, centralCount };
}

/**
 * Format the split state + central scheme count badge label in EN or HI.
 */
export function formatStateSchemeCountBadge(
  stateId: string,
  stateCount: number,
  centralCount: number,
  isHi: boolean
): string {
  if (stateId === 'all-india' || stateCount === 0) {
    return isHi
      ? `${centralCount} केंद्रीय योजनाएं`
      : `${centralCount} central schemes`;
  }
  return isHi
    ? `${stateCount} राज्य + ${centralCount} केंद्रीय योजनाएं`
    : `${stateCount} state + ${centralCount} central schemes`;
}

const EN_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const HI_MONTHS = [
  'जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
  'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर',
];

/**
 * Format a date string or YYYY-MM-DD as ISO 8601 with India timezone (+05:30).
 */
export function toIstIsoDatetime(dateInput: string | undefined, fallbackDate = '2026-11-01'): string {
  const raw = (dateInput || '').trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    return `${raw}T09:00:00+05:30`;
  }
  if (/^\d{4}-\d{2}-\d{2}T/.test(raw)) {
    return `${raw.slice(0, 10)}T09:00:00+05:30`;
  }
  if (raw) {
    const parsed = new Date(`${raw} UTC`);
    if (!Number.isNaN(parsed.getTime())) {
      return `${parsed.toISOString().split('T')[0]}T09:00:00+05:30`;
    }
  }
  return `${fallbackDate}T09:00:00+05:30`;
}

/**
 * Format a scheme's lastVerified date as "Last checked: Month YYYY" (EN) or "आखिरी बार जाँचा गया: <Hindi month> YYYY" (HI).
 */
export function formatLastCheckedMonthYear(lastVerified: string | undefined, isHi: boolean): string {
  const raw = (lastVerified || '').trim();
  const parsed = raw ? new Date(`${raw} UTC`) : null;
  if (!parsed || Number.isNaN(parsed.getTime())) {
    return isHi ? `आखिरी बार जाँचा गया: ${raw}` : `Last checked: ${raw}`;
  }
  const monthIdx = parsed.getUTCMonth();
  const year = parsed.getUTCFullYear();
  const monthName = isHi ? HI_MONTHS[monthIdx] : EN_MONTHS[monthIdx];
  return isHi ? `आखिरी बार जाँचा गया: ${monthName} ${year}` : `Last checked: ${monthName} ${year}`;
}

// Article dates live here, not in the article view, so pages that only need a
// date do not download the whole article renderer.
function parseArticleDateParts(dateStr: string): { year: number; month: number; day: number } | null {
  const iso = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) {
    return { year: Number(iso[1]), month: Number(iso[2]), day: Number(iso[3]) };
  }
  const ms = Date.parse(`${dateStr.trim()} UTC`);
  if (Number.isNaN(ms)) return null;
  const d = new Date(ms);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

function formatArticleDateParts(parts: { year: number; month: number; day: number }, isHi: boolean): string {
  if (isHi) {
    return `${parts.day} ${HI_MONTHS[parts.month - 1]} ${parts.year}`;
  }
  return `${EN_MONTHS[parts.month - 1]} ${parts.day}, ${parts.year}`;
}

export function formatArticleDate(dateStr: string, isHi: boolean): string {
  const parts = parseArticleDateParts(dateStr);
  return parts ? formatArticleDateParts(parts, isHi) : dateStr;
}

export function formatArticleMetaDates(
  publishedDate: string,
  updatedDate: string | undefined,
  isHi: boolean
): string {
  const pub = parseArticleDateParts(publishedDate);
  const pubText = pub ? formatArticleDateParts(pub, isHi) : publishedDate;
  const pubLabel = isHi ? `प्रकाशित: ${pubText}` : `Published: ${pubText}`;

  if (!updatedDate || !pub) return pubLabel;
  const upd = parseArticleDateParts(updatedDate);
  if (!upd) return pubLabel;

  const pubKey = pub.year * 10000 + pub.month * 100 + pub.day;
  const updKey = upd.year * 10000 + upd.month * 100 + upd.day;
  if (updKey > pubKey) {
    const updText = formatArticleDateParts(upd, isHi);
    return isHi ? `${pubLabel} · अपडेट: ${updText}` : `${pubLabel} · Updated: ${updText}`;
  }
  return pubLabel;
}
