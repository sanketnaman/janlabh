import { SchemeGuide } from '@/types';
import { MUDRA_GUIDE } from './mudra';
import { SURYA_GHAR_GUIDE } from './surya-ghar';
import { SUKANYA_GUIDE } from './sukanya';
import { FASAL_BIMA_GUIDE } from './fasal-bima';
import { SHRAM_YOGI_GUIDE } from './shram-yogi';
import { ANUPRITI_GUIDE } from './anupriti';
import { PM_INTERNSHIP_GUIDE } from './pm-internship';
import { UDYAMI_GUIDE } from './udyami';
import { SVANIDHI_GUIDE } from './svanidhi';
import { JHEEL_GUIDE } from './jheel';

export const SCHEME_GUIDES: Record<string, SchemeGuide> = {
  [MUDRA_GUIDE.slug]: MUDRA_GUIDE,
  [SURYA_GHAR_GUIDE.slug]: SURYA_GHAR_GUIDE,
  [SUKANYA_GUIDE.slug]: SUKANYA_GUIDE,
  [FASAL_BIMA_GUIDE.slug]: FASAL_BIMA_GUIDE,
  [SHRAM_YOGI_GUIDE.slug]: SHRAM_YOGI_GUIDE,
  [ANUPRITI_GUIDE.slug]: ANUPRITI_GUIDE,
  [PM_INTERNSHIP_GUIDE.slug]: PM_INTERNSHIP_GUIDE,
  [UDYAMI_GUIDE.slug]: UDYAMI_GUIDE,
  [SVANIDHI_GUIDE.slug]: SVANIDHI_GUIDE,
  [JHEEL_GUIDE.slug]: JHEEL_GUIDE,
};

export function getSchemeGuide(slug: string): SchemeGuide | undefined {
  return SCHEME_GUIDES[slug];
}
