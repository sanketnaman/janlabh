/**
 * Single source of truth for pages that should stay out of Google's index
 * and out of the sitemap until their content is rewritten.
 *
 * Remove a slug from these sets in the same change that upgrades the page.
 */

export const NOINDEX_SCHEME_SLUGS = new Set<string>([
  // Thin scheme pages (under 600 unique words in the last build)
  'rajasthan-anupriti-coaching-yojana',
  'bihar-mukhyamantri-udyami-yojana',
  'pm-shram-yogi-maan-dhan-pension',
  'jharkhand-mukhyamantri-maiya-samman-yojana',
  'sukanya-samriddhi-yojana-girl-child',
  'mahtari-vandan-yojana-chhattisgarh',
  'pm-surya-ghar-muft-bijli-yojana',
  'pm-fasal-bima-yojana-crop-insurance',
]);

export const NOINDEX_STATE_IDS = new Set<string>([
  // Thin state hubs (all except all-india)
  'goa',
  'rajasthan',
  'maharashtra',
  'chhattisgarh',
  'madhya-pradesh',
  'gujarat',
  'bihar',
  'west-bengal',
  'jharkhand',
  'uttar-pradesh',
]);

export const NOINDEX_UPDATE_SLUGS = new Set<string>([
  // All updates are thin in the current build
  'pm-kisan-installment-status',
  'nsp-scholarship-otr-biometric-face-auth-guidelines',
  'jharkhand-mukhyamantri-maiya-samman-yojana-review-camps',
  'mp-ladli-behna-yojana-monthly-installment-status',
  'chhattisgarh-mahtari-vandan-yojana-installment-status',
]);

export const NOINDEX_STATIC_PATHS = new Set<string>([
  // Thin directory hubs
  '/updates',
  '/categories',
]);

export function isNoindexPath(path: string): boolean {
  const clean =
    path === '/hi' ? '/' : path.startsWith('/hi/') ? path.slice(3) : path;

  if (NOINDEX_STATIC_PATHS.has(clean)) return true;

  const match = clean.match(/^\/(schemes|states|updates)\/([^/]+)$/);
  if (!match) return false;

  const [, section, slug] = match;
  if (section === 'schemes') return NOINDEX_SCHEME_SLUGS.has(slug);
  if (section === 'states') return NOINDEX_STATE_IDS.has(slug);
  return NOINDEX_UPDATE_SLUGS.has(slug);
}

export const NOINDEX_ROBOTS = { index: false, follow: true } as const;
