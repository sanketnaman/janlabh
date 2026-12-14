'use client';

import dynamic from 'next/dynamic';

// The search modal pulls in the search library. Load it after the page is
// interactive so it does not slow down the first paint.
const LazySearchModal = dynamic(() => import('./SearchModal'), {
  ssr: false,
  loading: () => null,
});

export default LazySearchModal;
