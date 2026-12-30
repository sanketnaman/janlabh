# JanLabh — AdSense "Low Value Content" Fix Plan

**Banaya:** 30 December 2026
**Scope:** Poori site (EN + HI), saare schemes, articles, updates, states, categories, trust pages
**Status:** Plan ready. Code/commit/push/deploy sirf user ke approval ke baad.

---

## 0. Ek nazar me (TL;DR)

1. AdSense Sites page par janlabh.in ka status: **Needs attention → "Low value content"** (screenshot: 30 Dec 2026, 9:34 PM IST). Ads.txt **Authorized** hai, woh problem nahi hai.
2. Asli problem: site ke 178 URLs me se **51 pages par 600 se kam unique words** hain, aur **31 schemes** ek hi generic template se bane hain. Purane audit me **360 scheme pairs** ka text 30% se zyada overlap tha.
3. AdSense reviewer ko site "low value" lagta hai kyunki:
   - bahut saare thin pages index + sitemap me hain,
   - scheme pages ek doosre jaise dikhte hain,
   - articles/updates aur 10 scheme templates par **visible author byline nahi hai**,
   - kuch labels jhoothe bharam dete hain ("Official Scheme Guide", "Verified Civic Guidance"),
   - 62/178 titles me "2026" bhar diya gaya hai.
4. Fix 4 phases me hai:
   - **Phase 1 (2 din):** har page par author byline + CTA, misleading labels fix, thin pages `noindex` + sitemap se hatao, title year-stuffing fix, HI pages ke English sentences fix.
   - **Phase 2 (2–3 hafte):** 21 generic + 10 custom schemes ko guide standard par lao. Har page 900+ unique words, 6+ FAQ, 2+ official source, original research.
   - **Phase 3 (4–5 din):** 10 state hubs, 9 updates, 3 directory hubs, legal/trust pages upgrade; author bio + editorial policy page; internal links.
   - **Phase 4 (1–2 din + Google ka time):** QA gate pass hone ke baad hi AdSense re-review request karo. 1–4 hafte review time maano.
5. **noindex akela fix nahi hai.** AdSense reviewer content dekhta hai, sirf index status nahi. Asli fix Phase 2 aur 3 ka content hai.

---

## 1. Verified facts (jo maine aaj check kiya)

### 1.1 AdSense

| Item | Status | Source |
|---|---|---|
| Site | janlabh.in | User ka screenshot |
| Approval status | Needs attention | Screenshot |
| Status detail | "Low value content" | Screenshot |
| Ads.txt | Authorized (`pub-2340332749437343`) | Screenshot + `public/ads.txt` |
| Last updated | 30 Dec 2026, 9:34 PM IST | Screenshot |

### 1.2 Current site inventory (last build, `out/sitemap.xml` + `out/*.html`)

| Section | EN | HI | Total URLs |
|---|---|---|---|
| Schemes | 41 | 41 | 82 |
| Articles | 10 | 10 | 20 |
| Updates | 5 | 5 | 10 |
| States | 11 | 11 | 22 |
| Categories | 9 | 9 | 18 |
| Home, directories, tools, legal | 13 | 13 | 26 |
| **Total** | | | **178** |

Schemes ka breakdown:
- **10 guide pages** (`SchemeGuideView`): udyami, jheel, fasal-bima, pm-internship, mudra, shram-yogi, surya-ghar, svanidhi, anupriti, sukanya.
- **10 custom view pages** (apne alag component): bihar-student-credit-card, guruji-student-credit-card, jharkhand-ration-card, kisan-credit-card-kcc, lakhpati-didi, nsp-guide, jeevan-jyoti-bima, suraksha-bima, ujjwala, pmegp.
- **21 generic pages** (`SchemeDetailView` ka common template). Poori list Appendix A me.

### 1.3 Thin pages (aaj ke `out/` build se naapa: unique words per page)

**51 pages par 600 se kam unique words** (script `out/**/*.html` ka visible text ginta hai; site header/footer bhi include hote hain, isliye asli content isse bhi kam ho sakta hai).

| Group | Pages | Unique words | Phase |
|---|---|---|---|
| Legal/trust | /disclaimer, /hi/disclaimer | 161 / 192 | 3 (expand) |
| Legal/trust | /contact, /hi/contact | 213 / 249 | 3 |
| Legal/trust | /terms, /hi/terms | 244 / 278 | 3 |
| Legal/trust | /privacy-policy, /hi/privacy-policy | 465 / 525 | 3 |
| Legal/trust | /about, /hi/about | 494 / 528 | 3 |
| States | goa, rajasthan, maharashtra, chhattisgarh, madhya-pradesh, gujarat, bihar, west-bengal, jharkhand, uttar-pradesh (EN+HI = 20 pages) | 291–591 | 3 |
| Updates | chhattisgarh-mahtari-vandan, jharkhand-maiya-samman, mp-ladli-behna, nsp-otr (EN+HI = 8) + pm-kisan EN = 9 | 368–513 | 3 |
| Schemes | anupriti EN 530 / HI 565, udyami EN 543, shram-yogi EN 544, jharkhand-maiya-samman EN 565, sukanya EN 578, mahtari-vandan EN 581, surya-ghar EN 596, fasal-bima EN 599 | 530–599 | 2 |
| Directory hubs | /updates 551, /categories 546, /hi/categories 573 | 546–573 | 3 |

Note: 10 guide pages banane ke baad bhi **6 guide pages 600 se neeche hain** (anupriti, udyami, shram-yogi, sukanya, surya-ghar, fasal-bima, EN pages; anupriti HI bhi). Matlab guide template ka current content bhi AdSense ke liye kamzor hai. Target 900+ unique words per guide.

### 1.4 Author byline aur CTA ki aaj ki haalat

| Page type | Visible author byline | JSON-LD `author` | PreferredSourceButton |
|---|---|---|---|
| Schemes — generic (21) | Haan | Haan (`Sanket Sinha`, Founder & Editor) | Haan |
| Schemes — guide (10) | Haan | Haan | Haan |
| Schemes — custom views (10) | **Nahi** | Haan (shared `page.tsx` se) | **Nahi** |
| Articles — standard (ArticleDetailView) | **Nahi** | Haan | Haan |
| Articles — Jharkhand list (JharkhandSchemesArticleView) | **Nahi** | Haan | **Nahi** |
| Updates (UpdateDetailView) | **Nahi** | Haan (sirf `name`, `jobTitle`/`url` nahi) | **Nahi** |
| States (StateDetailView) | Nahi | Nahi mila | Nahi |
| Categories detail | Nahi (sirf source authority) | Haan (page.tsx) | Nahi |

**Kitne pages par visible byline missing hai:** 10 custom views × 2 languages = 20, articles 10 × 2 = 20, updates 5 × 2 = 10 → **kul 50 URLs**.

Custom views ki files:
`BiharStudentCreditCardView.tsx`, `GurujiStudentCreditCardView.tsx`, `JharkhandRationCardView.tsx`, `KisanCreditCardView.tsx`, `LakhpatiDidiView.tsx`, `NspView.tsx`, `JeevanJyotiBimaView.tsx`, `SurakshaBimaView.tsx`, `UjjwalaYojanaView.tsx`, `PmegpView.tsx`.

### 1.5 Misleading labels (verify kiye)

| File | Line | Current text | Problem |
|---|---|---|---|
| `app/schemes/[slug]/SchemeDetailView.tsx` | 614 | `Official Scheme Guide` / `आधिकारिक योजना गाइड` | JanLabh government portal nahi hai |
| `app/schemes/[slug]/SchemeDetailView.tsx` | 638 | `Verified Civic Guidance` / `सत्यापित नागरिक कल्याण गाइड` | "Verified" kisne kiya, clear nahi |
| `app/updates/[slug]/UpdateDetailView.tsx` | badge | `Official Update` / `सत्यापित सरकारी सूचना` | Update official source se hai, par page official nahi |
| `app/HomePageClient.tsx` | 193 | `100% Free Public Civic Guidance · No Agents, Zero Fees` | Theek hai (official claim nahi), chhod sakte hain |

### 1.6 Titles

- Current build me **62/178 titles me "2026"** hai (schemes, categories, states, directories, kuch articles).
- Purane audit me 72/136 flagged the.
- Kuch jagah year theek hai (jaise `nsp-last-date-2026-27...`, `up-ration-card...-2027`, deadline/installment updates). Baaki scheme/category/state titles me year sirf keyword stuffing hai.

### 1.7 Duplicate content (purana audit, 136 URLs)

- **360 scheme pairs** me >30% sentences shared the. Top examples: 37.5%–40% overlap (HI pages), 30–32% (EN pages).
- Ye generic template ki wajah se hai: same "What is this scheme / Benefits / How to apply / FAQs" boilerplate har scheme me.

### 1.8 Jo achha hai (isko todna nahi)

- 10 rich guide pages + 10 detailed articles (articles sabhi 600+ unique words).
- About page par founder bio hai; contact, privacy, terms, disclaimer, editorial process ka zikr About me hai.
- Har scheme/article/update page par JSON-LD Article schema + author hai (visible byline se mismatch hai, isliye Phase 1 me visible byline add karna hai).
- Ads.txt sahi hai. Har scheme page par official source links hain.

### 1.9 Jo maine check nahi kiya (imaandari se)

- Google Search Console indexing, impressions, clicks, queries — nahi dekha.
- Live site ka har page aaj open karke verify nahi kiya; numbers last build (`out/`) se hain.
- AdSense ka koi official "minimum word count" rule nahi hai (Google publish nahi karta). 600/900 words hamara internal quality bar hai, AdSense rule nahi.
- Har scheme ka guideline aaj re-verify nahi kiya. Appendix A ke source links repo data se hain (lastVerified dates ke saath). Phase 2 me har scheme fresh research hogi.
- Kuch source links non-official hain (news sites, college PDFs, x.com, Play Store). Section 5.3 me list hai.

---

## 2. Root cause (priority order me)

1. **Thin pages ka bada hissa index me hai.** 51/178 pages <600 unique words. Sitemap me sab kuch hai, koi `noindex` nahi.
2. **Template duplication.** 31 schemes ek jaise template se bane hain. 360 pairs >30% overlap. AdSense isko "scraped / auto-generated / low value" jaisa dekhta hai.
3. **Trust signals kamzor.**
   - 50 URLs par visible author byline nahi.
   - "Official Scheme Guide" / "Verified Civic Guidance" jaise labels.
   - Legal/trust pages (about, contact, terms, privacy, disclaimer) 161–528 words ke hain.
   - Editorial policy page nahi hai (`app/` me `editorial-policy` route nahi mila).
4. **Title keyword stuffing.** 62 titles me "2026".
5. **HI pages me English sentences.** Purane audit me 15 HI pages flagged the. Current build me fresh count nahi kiya; Phase 1 me script se nikaalna hai.

---

## 3. Standing rules (har phase me follow karo)

1. Har nayi scheme page par **author byline + `PreferredSourceButton`** lazmi hai (user ka standing rule).
2. URL/slug me **year nahi**.
3. Scheme title me **`| JanLabh` nahi**.
4. Non-official source link par **`rel="nofollow"`** (official `.gov.in` / `.nic.in` / PIB / gazette par nofollow nahi).
5. Har page **EN + HI** dono me; dono language me facts same, sirf translation nahi (HI natural Hindi ho, English sentence na ho).
6. Sirf verified fact likho. Number, date, amount ke saath source aur date do. Jo confirm nahi hua, use "official announcement nahi hua" likho.
7. **Commit/push/deploy sirf user ke approval par.**
8. Ye files kabhi stage na karo:
   - `audit/`
   - `content/schemes/guruji-student-credit-card-jharkhand.md`
   - `content/schemes/kisan-credit-card-kcc-scheme-CURRENT.md`
   - `content/schemes/kisan-credit-card-kcc-scheme.md`
   - `public/images/schemes/rajasthan-anupriti-coaching.webp`
9. AdSense re-review se pehle koi naya thin page publish na karo.

---

## 4. Phase 1 — Foundation fixes (2 din)

**Goal:** Har scheme/article/update par visible author byline + CTA. Misleading labels hatana. Thin pages ko index/sitemap se hatana. Title aur HI language cleanup.

### P1-1. Shared `AuthorByline` component banao

**New file:** `components/AuthorByline.tsx`

- Props: `lang: 'en' | 'hi'`, optional `className`.
- Markup current pattern jaisa rakho (`SchemeGuideView.tsx` line 167–185 se copy karo):
  - EN: `Author & Editor:` + link `Sanket Sinha` → `/about` + `(Founder & Editor)`
  - HI: `लेखक एवं संपादक:` + link → `/hi/about` + `(संस्थापक एवं संपादक)`
  - Name HI me bhi `Sanket Sinha` hi rakho (existing pages par aisa hi hai). Agar Devanagari chahiye to poori site par ek saath badlo, ek page par alag na karo.
- Optional: right side me "Last reviewed: <date>" dikhane ka slot (`date` prop), taaki articles/updates par bhi date dikhe.
- Component ke andar `UserCheck` icon (lucide-react) use karo, jaise existing byline me hai.

**Kyun:** ek hi jagah se saare pages par consistent byline; aage nayi scheme banate waqt sirf component import karna hoga.

### P1-2. 10 custom scheme views par byline + PreferredSourceButton

Har file me H1 ke neeche `<AuthorByline lang={isHi ? 'hi' : 'en'} />` add karo (jaise `SchemeDetailView` me H1 ke baad hai). Aur page ke last me (FAQ/CommunityCallout ke upar ya neeche, jahan `SchemeGuideView` me hai) `<PreferredSourceButton lang={isHi ? 'hi' : 'en'} className="mb-6" />` add karo.

Files (10), sab `app/schemes/[slug]/` me:
- `BiharStudentCreditCardView.tsx` (bihar-student-credit-card-yojana)
- `GurujiStudentCreditCardView.tsx` (guruji-student-credit-card-jharkhand)
- `JharkhandRationCardView.tsx` (jharkhand-ration-card)
- `KisanCreditCardView.tsx` (kisan-credit-card-kcc-scheme)
- `LakhpatiDidiView.tsx` (lakhpati-didi-yojana-shg-women)
- `NspView.tsx` (national-scholarship-portal-nsp-guide)
- `JeevanJyotiBimaView.tsx` (pm-jeevan-jyoti-bima-yojana-life-cover)
- `SurakshaBimaView.tsx` (pm-suraksha-bima-yojana-accidental-cover)
- `UjjwalaYojanaView.tsx` (pm-ujjwala-yojana-free-gas-connection)
- `PmegpView.tsx` (pmegp-prime-minister-employment-generation-programme)

### P1-3. Articles par visible byline

- `app/articles/[slug]/ArticleDetailView.tsx` — `StandardArticleDetailView` me H1 ke neeche `<AuthorByline lang={isHi ? 'hi' : 'en'} />`.
- `app/articles/[slug]/JharkhandSchemesArticleView.tsx` — H1 ke neeche byline; aur page end par `PreferredSourceButton` bhi add karo (consistency ke liye).
- EN aur HI dono same component se render hote hain, isliye `isHi` prop se dono cover ho jayenge.
- Existing `lastChecked_en/hi` ("Last checked: December 2026") line H1 ke neeche hai usko byline ke saath rakho, duplicate na karo.

### P1-4. Updates par visible byline

- `app/updates/[slug]/UpdateDetailView.tsx` — H1 + summary ke neeche `<AuthorByline lang={isHi ? 'hi' : 'en'} />`.
- `app/updates/[slug]/page.tsx` aur `app/hi/updates/[slug]/page.tsx` ke JSON-LD me author ko poora karo:
  ```json
  "author": {
    "@type": "Person",
    "name": "Sanket Sinha",
    "jobTitle": "Founder & Editor",
    "url": "https://janlabh.in/about"
  }
  ```

### P1-5. Misleading labels fix

| File | Old | New (EN) | New (HI) |
|---|---|---|---|
| `SchemeDetailView.tsx` line 614 | Official Scheme Guide | Independent Scheme Guide | स्वतंत्र योजना गाइड |
| `SchemeDetailView.tsx` line 638 | Verified Civic Guidance | Checked against official sources | आधिकारिक स्रोतों से जांचा गया |
| `UpdateDetailView.tsx` badge | Official Update | Update from official sources | आधिकारिक स्रोतों पर आधारित अपडेट |
| `UpdateDetailView.tsx` badge HI | सत्यापित सरकारी सूचना | — | आधिकारिक स्रोतों पर आधारित अपडेट |

Fix ke baad check karo: `code_search` se `Official Scheme Guide|Verified Civic Guidance|Official Update|सत्यापित सरकारी` — sirf factual sentences me "official" bache (jaise "official portal par apply karein"), label me na ho.

### P1-6. Thin pages: `noindex` + sitemap se hatao (jab tak rewrite na ho)

**Kya karna hai:**
1. Naya file `lib/indexability.ts` banao:
   ```ts
   export const NOINDEX_PATHS = new Set<string>([
     // EN paths, bina domain ke
     // Phase 1 ke baad jo pages rewrite na hue ho wahi yahan rakho
   ]);
   export function isNoindexPath(path: string): boolean {
     const clean = path.replace(/^\/hi(?=\/|$)/, '') || '/';
     return NOINDEX_PATHS.has(clean);
   }
   ```
   (HI aur EN dono ka faisla ek hi list se ho, isliye `/hi` prefix strip karo.)
2. Jinke `metadata` me `robots: { index: false, follow: true }` add karo:
   - Updates (5 slugs: `pm-kisan-installment-status`, `nsp-scholarship-otr-biometric-face-auth-guidelines`, `jharkhand-mukhyamantri-maiya-samman-yojana-review-camps`, `mp-ladli-behna-yojana-monthly-installment-status`, `chhattisgarh-mahtari-vandan-yojana-installment-status`)
   - States (10: goa, rajasthan, maharashtra, chhattisgarh, madhya-pradesh, gujarat, bihar, west-bengal, jharkhand, uttar-pradesh)
   - Schemes (jo <600 words hain: `rajasthan-anupriti-coaching-yojana`, `bihar-mukhyamantri-udyami-yojana`, `pm-shram-yogi-maan-dhan-pension`, `jharkhand-mukhyamantri-maiya-samman-yojana`, `sukanya-samriddhi-yojana-girl-child`, `mahtari-vandan-yojana-chhattisgarh`, `pm-surya-ghar-muft-bijli-yojana`, `pm-fasal-bima-yojana-crop-insurance`)
   - Directory hubs: `/updates`, `/categories` (EN+HI)
   - **Legal/trust pages ko noindex NA karo** (disclaimer, contact, terms, privacy, about). AdSense aur trust ke liye ye pages indexable rehne chahiye; inko Phase 3 me expand karo.
3. `app/sitemap.xml/route.ts` me har entry push karne se pehle `isNoindexPath(path)` check karo; agar true ho to sitemap me na daalo.
4. `robots.txt` me in pages ko block na karo (warna Google `noindex` meta nahi padh paayega). Sirf meta robots + sitemap exclusion.
5. Phase 2/3 me jab page rewrite ho jaye, us path ko `NOINDEX_PATHS` se hatao aur sitemap me wapas aa jayega.

**Zaroori note:** ye sirf indexing saaf karta hai. AdSense "low value content" ka asli ilaaj Phase 2 + Phase 3 ka content hai. Re-review tabhi request karo jab Phase 4 ka QA gate pass ho.

### P1-7. Titles se "2026" stuffing hatao

Rule: title me year sirf tab jab page kisi dated event ke baare me ho (deadline, installment, 2026-27 session, budget). Scheme/category/state/directory titles me year nahi.

Kaam:
1. `data/schemes.ts` aur `data/*.ts` (scheme files) me `seoTitle_en` / `seoTitle_hi` se `2026` hatao. Example:
   - `PM Kisan 2026: ₹2,000 Installment Date...` → `PM Kisan: ₹2,000 Installment Date, Status Check...`
2. Page metadata titles check karo: `app/schemes/page.tsx`, `app/states/page.tsx`, `app/categories/page.tsx`, `app/updates/page.tsx`, `app/articles/page.tsx`, `app/hi/**` mirror files, aur `data/categories.ts`, `data/stateHubData.ts`, `data/categoryContent/*.ts`.
3. Jo titles jaan-boojh kar year rakhte hain unki list banao (approved list). Target: 62 me se **20 se kam** title me year bache.
4. `data/schemes.ts` me jo JSON-style scheme objects hain (double quotes wale, jaise `up-mukhyamantri-kanya-sumangala-yojana`, `bihar-mukhyamantri-kanya-utthan-yojana`, `gujarat-mukhyamantri-mahila-utkarsh-yojana`), unme bhi same cleanup karo.
5. Title me `| JanLabh` na lagao (kuch titles me hai to hatao, page template apne aap brand lagata hai).

### P1-8. HI pages me English sentences fix

1. Script banao (temp me) jo `*_hi` fields aur `hi` routes ke HTML me aise sentence dhoondhe jisme sirf Latin letters ho aur length 5+ words ho. (Purane audit me 15 pages flagged the.)
2. Har flagged sentence ko natural Hindi me badlo. Technical terms (PM-KISAN, Aadhaar, DBT, OTP, CSC, IFSC, NPCI) Latin me reh sakte hain — unhe flag mat karo.
3. HI `seoTitle_hi`, `metaDescription_hi`, labels, button text bhi check karo. Example galat: "How to Apply for PM Kisan" HI field me. Sahi: "पीएम किसान के लिए आवेदन कैसे करें"।
4. Guide data (`data/schemeGuides/*.ts`) me `paragraphs_hi`, `bullets_hi`, `steps_hi`, `faqs[].q_hi/a_hi` bhi scan karo.

### P1-9. JSON-LD author consistency

- Sabhi pages par author object same:
  ```json
  { "@type": "Person", "name": "Sanket Sinha", "jobTitle": "Founder & Editor", "url": "https://janlabh.in/about" }
  ```
- `app/updates/[slug]/page.tsx` aur `app/hi/updates/[slug]/page.tsx` me missing `jobTitle` + `url` add karo.
- HI articles page me `url` `/hi/about` hai, schemes me `/about` — koi issue nahi, par ek pattern chuno: EN page → `/about`, HI page → `/hi/about`.

### Phase 1 checks (exit 0 hone chahiye)

```bash
node ./node_modules/typescript/bin/tsc --noEmit
node ./node_modules/next/dist/bin/next build
```

Build ke baad `out/*.html` par check karo:
- Har scheme/article/update HTML me `Author & Editor` (EN) ya `लेखक एवं संपादक` (HI) hai. Count = 112 pages (82 scheme + 20 article + 10 update) — kam se kam 0 missing.
- Har scheme HTML me "Make JanLabh a preferred source on Google" (EN) / "Google पर JanLabh को अपना पसंदीदा स्रोत बनाएं" (HI) hai.
- `out/sitemap.xml` me koi noindex URL nahi hai.
- Noindex pages ke HTML me `<meta name="robots" content="noindex` hai.
- Labels: "Official Scheme Guide", "Verified Civic Guidance", "Official Update" build me nahi bache.
- Title me "2026" wale pages ki list nayi banao; target 20 se kam.
- HI pages me 5+ word Latin-only sentence zero.

---

## 5. Phase 2 — 31 schemes ko guide standard par lao (asli fix)

31 = 21 generic (`SchemeDetailView`) + 10 custom views. 10 existing guides bhi kamzor hain (6 pages <600 unique words), unko bhi isi standard par expand karo.

### 5.1 "Guide standard" kya hai

`SchemeGuide` type (`types/index.ts` line 180) ke hisaab se har guide me ye fields hoti hain:
`slug, seoTitle_en/hi, metaDescription_en/hi, h1_en/hi, lastUpdated, quickFacts[], sections[], tables?[], eligible_en/hi[], notEligible_en/hi[], documents_en/hi[], steps_en/hi[], statusCheck_en/hi, problems[], faqs[], sources[], keywords[]`.

**Minimum content bar (har scheme, EN aur HI dono):**

| Item | Minimum | Note |
|---|---|---|
| Unique words (page ka asli content) | **900+** per language | 600 hard floor; AdSense re-review ke liye 900+ target |
| Quick facts | 6–8 | Amount, kisse, portal, mode, deadline/status, helpline |
| Sections | 6+ | Har section 2–4 paragraphs, apni specific information |
| Eligible list | 5–8 points | Concrete conditions, source ke saath |
| Not eligible list | 3–5 points | "Kaun apply nahi kar sakta" — ye duplication kam karta hai |
| Documents | 4–8 | Naam + kahan se milega + kya chahiye |
| Steps | 5–8 | Portal ke actual button/field ke naam, fees, time |
| Problems & fixes | 3–5 | Asli rejection reasons + exact fix + kahan contact karein |
| FAQs | 6–8 | Real sawal (portal FAQ, helpline, CSC ke common sawal), 2–3 line jawab |
| Tables | 1+ | Benefit slab / eligibility / timeline — page-specific |
| Official sources | 2+ | `.gov.in`, `.nic.in`, PIB, gazette PDF, state GR. Har source par verification date |
| `lastUpdated` | Real date | Jis din verify kiya, wahi date |
| Byline + CTA | Haan | `AuthorByline` + `PreferredSourceButton` |

**Duplicate control:** koi bhi sentence do scheme pages me common na ho, sirf legal disclaimer/common UI chhod kar. Purana audit 360 pairs >30% overlap dikhata tha; target **0 pairs >30%**.

### 5.2 Human-style writing rules (AI jaisa na lage)

Likhte waqt ye rules follow karo (EN aur HI dono):

1. **Seedha point se shuru karo.** "In today's digital era", "Navigating the complex landscape", "It is important to note" — bilkul nahi.
2. **AI ke favourite words band:** delve, seamless, comprehensive, robust, moreover, furthermore, additionally, crucial, pivotal, unlock, empower (overuse), landscape, realm, tapestry, "not only... but also".
3. **Chhote sentence.** Ek sentence me ek baat. Active voice. "The bank will credit the amount" nahi, "The bank credits the amount" ya "Amount bank account me aata hai".
4. **Specific bano.** "Good benefits" nahi — "₹2,000 har 4 mahine me, 3 installments, total ₹6,000 saal ka, DBT se Aadhaar-seeded account me".
5. **Exception batao.** Rule ke saath kab fail hota hai (jaise: naya account khula to NPCI seeding shift ho jati hai, purana account band).
6. **Local detail do.** Kaunsa office, kaunsa portal, kaunsa form, kitna time, kya fees, kaun sa document kaunsa officer dekhta hai.
7. **Apni aawaz.** "I checked the portal on <date>" / "The FAQ says X, but the guideline says Y" — jo difference mila wo batao, source ke saath.
8. **Template math repeat karo.** Har scheme ka "What is this scheme" paragraph alag likho; same opening line 31 pages par na ho.
9. **Jo pata nahi, likho ki pata nahi.** "Official date announce nahi hui" — guess mat karo.
10. **Para length mix karo.** 2-line para, 4-line para, bullet list, table — sab natural.
11. **HI content Hindi me likho.** Technical term pehli baar bracket me English me do, phir Hindi/Hinglish me use karo. English sentence copy-paste na karo.

### 5.3 Research protocol (har scheme par wajib)

Har scheme ke liye ye 4 source check karo aur ek research note banao (temp file me, `audit/` excluded hai):

1. **Official scheme portal** — eligibility page, benefits page, apply page, FAQ, download/guideline section.
2. **Guideline / gazette / GR PDF** — scheme ka asli rule (eligibility, exclusion, amount, deadline). State scheme me state GR / labour dept / social welfare dept PDF.
3. **PIB / state govt press release** — latest installment, launch, budget, change. Central scheme me PIB; state me state PR / official X post (official account ho to).
4. **Helpline / office info** — official number, CSC/block/tehsil process, fees.

**Fact log (recommended format, temp me rakho):**

| Fact | Value | Source URL | Date checked |
|---|---|---|---|
| Example: 3rd installment amount | ₹2,000 | pmkisan.gov.in | 30 Dec 2026 |

Rules:
- Number, date, amount, age limit, income limit — har ek ke saath source + date.
- News link sirf recent announcement ke liye; usko "media report" bolo, rule mat bolo. Non-official link par `nofollow`.
- Official source se copy-paste na karo; apne shabdon me likho (short quote allowed).
- Har source URL khud kholo. 404 ya redirect ho to naya link dhoondo.

**Source hygiene — in schemes me non-official/weak sources hain, inhe theek karo (repo data se):**

| Scheme | Problem sources (current data) | Action |
|---|---|---|
| `atal-krishak-samman-nidhi-west-bengal` | news18, hindusthansamachar | Official portal + notification PDF rakho; news nofollow/optional |
| `bhagini-nivedita-uchchashiksha-britti-west-bengal` | 2 college PDFs | `banglaruchchashiksha.wb.gov.in` ke official notification/GR se replace karo |
| `cm-kamal-yojana-uttar-pradesh` | financialexpress, indianexpress, economictimes | `cmkamal.up.gov.in` + official GR/order rakho |
| `goa-seva-gaurav-yojana` | x.com post | `goaprintingpress.gov.in` GR + `labour.goa.gov.in` |
| `jharkhand-abua-awas-yojana-housing` | sirf `jharkhand.gov.in` homepage | Actual scheme guideline/order dhoondo (Jharkhand Awas/GR) |
| `maharashtra-ladki-bahin-yojana` | Play Store app link | Official GR/portal ka guideline PDF add karo |
| `joy-bangla-pension-status-check` | newsonair, myscheme | `samarth.wb.gov.in` + official WB order; news optional |
| `jharkhand-mukhyamantri-maiya-samman-yojana` | data me `lastVerified` missing | Date + official source verify karo |

### 5.4 Migration approach

- **Generic schemes (21):** naya file `data/schemeGuides/<short-name>.ts` banao (pattern: `data/schemeGuides/mudra.ts`), phir `data/schemeGuides/index.ts` me import + `SCHEME_GUIDES` map me add karo. `SchemeDetailView` khud `getSchemeGuide(slug)` check karke `SchemeGuideView` render karta hai, isliye routing ka kaam nahi hai. Guide add karte hi purana generic template automatically replace ho jayega.
- **Custom views (10):** pehle current page ka word count/depth check karo (EN+HI). Agar 900+ words, 5+ FAQ, 2+ official sources, status check, byline+CTA (Phase 1) hai → custom UI rehne do, sirf content gaps bharo. Agar kam hai → ya to custom view me content add karo, ya `data/schemeGuides` me migrate karke custom early-return hatao (jaisa abhi `SchemeGuideView` 10 guides ke liye karta hai).
- **Existing guides (10):** jo <600 unique words hain unhe expand karo: `rajasthan-anupriti-coaching-yojana` (EN 530, HI 565), `bihar-mukhyamantri-udyami-yojana` (EN 543), `pm-shram-yogi-maan-dhan-pension` (EN 544), `sukanya-samriddhi-yojana-girl-child` (EN 578), `pm-surya-ghar-muft-bijli-yojana` (EN 596), `pm-fasal-bima-yojana-crop-insurance` (EN 599). HI pages bhi same standard par.
- Har scheme ke baad `SchemeDetailView`/guide page me `lastUpdated`/verification date update karo aur `data` ka `lastVerified` bhi.

### 5.5 Work order (batches)

**Batch A — Central schemes (sabse zyada demand, pehle ye):**
1. `pm-kisan-samman-nidhi`
2. `ayushman-bharat-pmjay-health-card`
3. `pm-awas-yojana-pmay-housing`
4. `atal-pension-yojana-apy-retirement`
5. `pm-vishwakarma-yojana-artisan-support`
6. `mgnrega-job-card-list-online-apply`
7. `senior-citizen-ayushman-card-70-plus`

**Batch B — State women/family/student schemes:**
8. `jharkhand-mukhyamantri-maiya-samman-yojana`
9. `ladli-behna-yojana-madhya-pradesh`
10. `maharashtra-ladki-bahin-yojana`
11. `mahtari-vandan-yojana-chhattisgarh`
12. `cm-kamal-yojana-uttar-pradesh`
13. `up-mukhyamantri-kanya-sumangala-yojana`
14. `bihar-mukhyamantri-kanya-utthan-yojana`
15. `gujarat-mukhyamantri-mahila-utkarsh-yojana`
16. `rani-laxmi-bai-scooty-yojana-uttar-pradesh`

**Batch C — Recently added / smaller schemes:**
17. `atal-krishak-samman-nidhi-west-bengal`
18. `bhagini-nivedita-uchchashiksha-britti-west-bengal`
19. `goa-seva-gaurav-yojana`
20. `jharkhand-abua-awas-yojana-housing`
21. `joy-bangla-pension-status-check`

**Batch D — Custom views (10) — depth audit + upgrade:**
22. `bihar-student-credit-card-yojana`
23. `guruji-student-credit-card-jharkhand`
24. `jharkhand-ration-card`
25. `kisan-credit-card-kcc-scheme`
26. `lakhpati-didi-yojana-shg-women`
27. `national-scholarship-portal-nsp-guide`
28. `pm-jeevan-jyoti-bima-yojana-life-cover`
29. `pm-suraksha-bima-yojana-accidental-cover`
30. `pm-ujjwala-yojana-free-gas-connection`
31. `pmegp-prime-minister-employment-generation-programme`

**Batch E — Existing guides (10) expand:**
`pm-mudra-yojana-business-loan`, `pm-surya-ghar-muft-bijli-yojana`, `sukanya-samriddhi-yojana-girl-child`, `pm-fasal-bima-yojana-crop-insurance`, `pm-shram-yogi-maan-dhan-pension`, `rajasthan-anupriti-coaching-yojana`, `pm-internship-scheme-youth-employment`, `bihar-mukhyamantri-udyami-yojana`, `pm-swanidhi-street-vendor-loan`, `jharkhand-jheel-yojana`

Pace: 3–4 schemes per din (research + writing + EN/HI + source check). 31 schemes + 10 guides ≈ 2–3 hafte. Commit har batch ke baad (approval par).

### 5.6 Per-scheme acceptance (tab hi done maano)

- [ ] EN page 900+ unique words, HI page 900+ unique words (script se count)
- [ ] 6–8 FAQ, har FAQ JSON-LD FAQPage me aa raha hai
- [ ] 2+ official source, links live, non-official par nofollow
- [ ] Eligible + not eligible + documents + steps + problems + 1 table
- [ ] Byline + PreferredSourceButton present
- [ ] `lastVerified` / `lastUpdated` aaj ki date
- [ ] Title me year nahi, `| JanLabh` nahi
- [ ] HI content me 5+ word English sentence nahi
- [ ] Doosre scheme page ke saath 30% se zyada sentence overlap nahi
- [ ] Agar page pehle `NOINDEX_PATHS` me tha → hata do, sitemap me wapas aa jayega

---

## 6. Phase 3 — States, categories, updates, trust pages (4–5 din)

### 6.1 State hubs (10 states × EN+HI = 20 pages)

Pages: goa, rajasthan, maharashtra, chhattisgarh, madhya-pradesh, gujarat, bihar, west-bengal, jharkhand, uttar-pradesh (`states/all-india` already 600+ hai).

Har state page (900+ unique words per language):
- Us state ke schemes ki list (2-line original summary + eligibility + official apply link).
- State ke main portals (jaise Jharkhand: `jharkhand.gov.in`, `aahar.jharkhand.gov.in`; UP: `up.gov.in`, `mksy.up.gov.in`; MP: `samagra.gov.in`; Bihar: `medhasoft.bih.nic.in`; etc. — source check karo).
- Office process: block/tehsil/CSC, kaunsa office kya karta hai.
- State-specific helpline (official only), recent state updates (official source ke saath).
- 5 FAQ, 2 official sources, last updated date.
- Byline add karna recommended hai (StateDetailView me `AuthorByline` — same component).
- Noindex hatao, sitemap me wapas.

### 6.2 Categories (9 pages × 2)

Current build me individual category pages 600+ unique words hain, par value check karo:
- `/categories` (546), `/hi/categories` (573), `/updates` (551) teen directory hubs thin hain — inme intro guidance, categories ka comparison, latest updates, kaise use karein — 600+ words karo.
- Har category (farmers, women, students, scholarships, health, housing, pension, employment, **plus jo missing ho**) me:
  - kaun sa scheme kis situation me (comparison table)
  - 1-line me har scheme + slug link
  - common mistakes + documents
  - 5 FAQ, official sources, last updated
- Category pages par byline optional (recommended) aur official source links check karo.

### 6.3 Updates (5 slugs × EN+HI = 10 pages, 9 thin)

Har update ko 800+ words karo ya scheme guide me merge karo:
- Kya change hua (date, amount, eligibility, deadline — official source se)
- Kis par asar (who is affected)
- Important dates table
- Kya karna hai (step-by-step, portal link)
- Status check kaise kare
- 4+ FAQ
- 2 official sources (PIB / department order / portal)
- Byline + last updated date
- Agar update me sirf 1 line ka substance hai → usko scheme guide ka section banao aur update page ko 301 redirect ya remove karo (GSC me purana URL hai to redirect better).

### 6.4 Articles (10 slugs × 2 = 20 pages)

- Phase 1 me byline + CTA done.
- Har article me 2+ official sources, last checked date, 3–5 internal links (scheme/category/update).
- `jharkhand-government-schemes-list-pdf-download` ka title year check karo (audit me flagged tha).
- Koi article 600 se kam nahi hai, par 900+ words target rakho.

### 6.5 Trust pages + author bio + editorial policy (E-E-A-T ke liye)

1. **`/editorial-policy` (new, EN) + `/hi/editorial-policy` (new, HI)** — 500–800 words:
   - Kaun likhta hai (Sanket Sinha, Founder & Editor)
   - Research process (4-source rule, Section 5.3)
   - Update/correction policy (galti mile to kaise report kare, kitne din me fix)
   - AI usage policy: sach likho (content kaise banaya jata hai, kya AI use hota hai ya nahi — jo sach ho)
   - Advertising/affiliate policy (AdSense se funding, editorial independence)
   - Contact email
   - Sitemap + footer + About me link add karo.
2. **Author bio (`/about` me `#author` section ya alag `/author/sanket-sinha`)**:
   - Only real facts: naam, role, kya karte hain, kaise research karte hain. Fake degree/experience mat likho.
   - `Person` schema (`name`, `jobTitle`, `url`, `worksFor`). Social links sirf real hone par `sameAs` me.
   - Bylines ka link isi page par bhejo.
3. **Legal pages expand:**
   - `/disclaimer` (161/192 words) → 400+ words: independent site hai, government se affiliated nahi, official portal par hi apply karein, information accuracy aur last updated, kya liability hai.
   - `/contact` (213/249) → 350+ words: kaun reply karta hai, email, response time, correction/feedback process, advertising/partnership contact.
   - `/terms` (244/278) → 500+ words: use of site, IP, external links, limitation, governing law, changes.
   - `/privacy-policy` (465/525) → 700+ words: AdSense/Google cookies, analytics (jo bhi actual hai), data sharing, user rights, contact. Sirf jo actually use hota hai wahi likho.
   - `/about` (494/528) → 800+ words: mission, team (sirf real log), editorial process, funding model, author bio, corrections.
   - Har page par last updated date.
4. **Internal linking:**
   - Har scheme guide me 3–5 contextual links: related schemes, category page, relevant article/update.
   - Har article/update se related scheme guide ka link.
   - State page se us state ke schemes.
   - Orphan pages check: sitemap ke har URL par kam se kam 2 internal links.

---

## 7. Phase 4 — QA gate, AdSense re-review, monitoring

### 7.1 Automated QA gate (script, build ke baad `out/` par chalao)

| Check | Pass rule |
|---|---|
| Thin pages | Koi indexable page <600 unique words nahi; scheme/article/update 900+ target |
| Byline | Har scheme/article/update HTML me EN/HI byline present; JSON-LD author me name+jobTitle+url |
| CTA | Har scheme page me PreferredSourceButton text EN/HI |
| Sitemap vs noindex | Sitemap me koi noindex URL nahi; noindex pages ka count sitemap se match |
| Labels | "Official Scheme Guide", "Verified Civic Guidance", "Official Update" zero |
| Titles | "2026" wale titles 20 se kam, sab justified list me |
| HI language | 5+ word Latin-only sentence zero in HI pages |
| Duplicate | Scheme pages me >30% overlap wale pairs zero (ya <10) |
| FAQ | Har scheme me 6+, update 4+ (JSON-LD FAQPage se count) |
| Sources | Har scheme/update me 2+ official source link, saare 200 OK |
| Internal links | Har sitemap URL par 2+ internal links |
| Build | `tsc --noEmit` exit 0, `next build` exit 0 |

### 7.2 Manual QA (sample 10 pages)

Har page type se 2–3 pages khud browser me kholo (EN+HI):
- byline dikhta hai, link `/about` par jata hai
- label theek hai
- FAQ khulta hai
- official source link naya tab me khulta hai
- mobile par padhne layak hai
- HI page me language natural hai

### 7.3 AdSense re-review

1. Saare indexable pages QA gate pass hone ke baad hi request karo.
2. AdSense → Sites → janlabh.in → **Request review** (Fix issues → Request re-review).
3. Review ke dauran:
   - koi naya thin page publish na karo;
   - daily/hourly content changes band rakho (reviewer jo dekhe wo stable ho);
   - big content changes Phase 4 ke baad hi karo.
4. Review time: 1–4 hafte (Google batata nahi). Beech me status na badle to wait karo, baar-baar request na karo.
5. Reject phir ho to AdSense message ka exact wording padho, uske hisaab se fix karo. Us waqt tak GSC me indexing bhi check karo.

### 7.4 Timeline (realistic)

| Phase | Kaam | Time |
|---|---|---|
| Phase 1 | Byline, labels, noindex, titles, HI fix | 2 din |
| Phase 2 | 31 schemes + 10 guides upgrade (batches A–E) | 2–3 hafte |
| Phase 3 | States, categories, updates, trust pages, links | 4–5 din |
| Phase 4 | QA gate + re-review request | 1–2 din + 1–4 hafte Google review |
| Monitoring | GSC coverage, AdSense policy center, weekly check | ongoing |

### 7.5 Re-review ke baad monitoring

- Har hafte: GSC → Pages → indexed/not indexed count; sitemap me kitne URLs discover hue.
- AdSense → Policy center → koi naya issue aaya kya.
- Naye scheme/article publish karne se pehle Phase 2 ka acceptance checklist lagao.

---

## 8. Author byline — exact spec (saare schemes, articles, updates)

User requirement: **sabhi scheme, article aur update pages par author ho** (EN+HI).

### 8.1 Visible byline text

- EN: `Author & Editor: Sanket Sinha (Founder & Editor)` — `Sanket Sinha` link → `/about`
- HI: `लेखक एवं संपादक: Sanket Sinha (संस्थापक एवं संपादक)` — link → `/hi/about`

(Existing `SchemeGuideView` / `SchemeDetailView` yahi text use karte hain, isliye naya component bhi wahi text dikhaye.)

### 8.2 Kahan-kahan lagana hai

| Page type | Count (URLs) | Current | Kaam |
|---|---|---|---|
| Schemes — generic | 42 (21×2) | Byline + CTA hai | Kuch nahi |
| Schemes — guide | 20 (10×2) | Byline + CTA hai | Kuch nahi (content expand Phase 2) |
| Schemes — custom views | 20 (10×2) | Byline nahi, CTA nahi | Byline + CTA (P1-2) |
| Articles | 20 (10×2) | Byline nahi | Byline (P1-3), CTA Jharkhand list me |
| Updates | 10 (5×2) | Byline nahi | Byline (P1-4) + JSON-LD fix |
| States | 22 (11×2) | Byline nahi | Recommended (Phase 3) |
| Categories | 18 (9×2) | Byline nahi | Optional |

### 8.3 JSON-LD author (har page par)

```json
"author": {
  "@type": "Person",
  "name": "Sanket Sinha",
  "jobTitle": "Founder & Editor",
  "url": "https://janlabh.in/about"
}
```

- Updates me `jobTitle` + `url` missing hai → add karo.
- Article schema aur `GovernmentService` schema dono me chhodo jaisa hai; `author` Article me hona chahiye.

### 8.4 Byline ke saath "Last updated"

- Guides me already `lastUpdated` badge hai.
- Articles me `lastChecked_en/hi` hai.
- Updates me `updatedDate` hai.
- Schemes (generic/custom) me last updated date byline ke saath dikhao (jaise rani-laxmi page par already hai). Date wahi ho jo data me `lastVerified` hai.

---

## 9. File map (kya-kya badlega)

### Naye files
- `components/AuthorByline.tsx`
- `lib/indexability.ts`
- `data/schemeGuides/<21 new>.ts` (Batch A–C schemes) + `data/schemeGuides/index.ts` edits
- `app/editorial-policy/page.tsx` + `app/editorial-policy/EditorialPolicyView.tsx`
- `app/hi/editorial-policy/page.tsx` (ya shared view with `initialLang="hi"`)

### Edit files — Phase 1
- `app/schemes/[slug]/SchemeDetailView.tsx` (labels line 614, 638)
- `app/schemes/[slug]/` custom views (10 files: byline + CTA)
- `app/articles/[slug]/ArticleDetailView.tsx` (byline)
- `app/articles/[slug]/JharkhandSchemesArticleView.tsx` (byline + CTA)
- `app/updates/[slug]/UpdateDetailView.tsx` (byline + label)
- `app/updates/[slug]/page.tsx`, `app/hi/updates/[slug]/page.tsx` (JSON-LD author + noindex metadata)
- `app/states/[state]/page.tsx`, `app/hi/states/[state]/page.tsx` (noindex metadata)
- `app/schemes/[slug]/page.tsx`, `app/hi/schemes/[slug]/page.tsx` (noindex metadata for 8 thin schemes; byline template already hai)
- `app/categories/page.tsx`, `app/hi/categories/page.tsx`, `app/updates/page.tsx`, `app/hi/updates/page.tsx` (noindex metadata)
- `app/sitemap.xml/route.ts` (noindex paths filter)
- `data/schemes.ts` + `data/*Scheme*.ts` (seoTitle year cleanup)
- `data/categories.ts`, `data/stateHubData.ts`, `data/categoryContent/*.ts` (title cleanup)
- `app/hi/**` metadata titles (year cleanup)
- HI fields across `data/*.ts` (English sentence fix)

### Edit files — Phase 2
- `data/schemeGuides/*.ts` (expand 10 existing, add 21 new)
- `data/schemeGuides/index.ts`
- Custom view components (10) — content/depth
- Scheme source data (`officialSources`, `lastVerified`) for source hygiene

### Edit files — Phase 3
- `app/states/[state]/StateDetailView.tsx` + `data/stateHubData.ts` (+ HI)
- `data/categoryContent/*.ts`, `app/categories/**`, `CategoryDetailView.tsx` (+ HI)
- `data/updates/*.ts`, `app/updates/**` (+ HI)
- `app/about/AboutView.tsx`, `app/about/page.tsx`, `app/hi/about/page.tsx`
- `app/contact/ContactView.tsx`, `app/disclaimer/DisclaimerView.tsx`, `app/terms/TermsView.tsx`, `app/privacy-policy/PrivacyPolicyView.tsx` (+ HI pages)
- `components/Footer.tsx` (editorial policy + author link)

---

## 10. Git workflow + excluded files

1. Kaam se pehle `git status` dekho. Modified/untracked me ye files ho sakti hain jo **stage nahi karni**:
   - `audit/`
   - `content/schemes/guruji-student-credit-card-jharkhand.md`
   - `content/schemes/kisan-credit-card-kcc-scheme-CURRENT.md`
   - `content/schemes/kisan-credit-card-kcc-scheme.md`
   - `public/images/schemes/rajasthan-anupriti-coaching.webp`
2. Sirf apne phase ke files `git add` karo (path-specific add, `git add -A` nahi).
3. Commit message format jo repo me chalta hai: `feat(scheme): ...`, `fix(...): ...`, `content(...): ...`.
4. Push/deploy sirf user ke bole par. Deploy command (repo style):
   ```bash
   mkdir -p /d/wrangler-tmp && WRANGLER_LOG=info TMP="D:/wrangler-tmp" TEMP="D:/wrangler-tmp" node ./scripts/deploy.mjs; rm -rf /d/wrangler-tmp
   ```
   Note: `npm run deploy` build + deploy + indexnow ek saath chalata hai.
5. Commit message short rakho: kya badla aur kyun (1–2 line).

---

## 11. Open questions / risks

1. **AdSense exact rule unknown hai.** Google "low value content" ka koi word-count formula publish nahi karta. Hamara 600/900 words ka bar experience-based hai, official threshold nahi.
2. **Traffic data nahi dekha.** Kaun se scheme pages par traffic/impressions hai, wo GSC se dekh kar Batch order badal sakta hai (traffic wale pages pehle).
3. **Source freshness.** Appendix A ke links repo data se hain; kuch purane ho sakte hain. Phase 2 me har scheme ka source aaj verify hoga.
4. **State scheme data.** Kuch state schemes ke official GR/order links weak hain (Section 5.3 table). Research ke bina unhe rewrite karna risky hai — pehle source dhoondo, phir likho.
5. **Time.** Phase 2 sabse bada kaam hai (31 schemes + 10 guides × EN/HI). 2–3 hafte realistic hai agar roz 3–4 schemes ho.
6. **Re-review ke baad bhi time lagega.** AdSense approval me 1–4 hafte lag sakte hain; review ke dauran site stable rakho.

---

## Appendix A — 41 schemes inventory (kind, state, lastVerified, source links)

`kind`: GUIDE = `SchemeGuideView` (10), CUSTOM = custom view (10), GENERIC = `SchemeDetailView` common template (21).

### Guides (10)

| Slug | State | lastVerified | Guide file | Official source(s) in data |
|---|---|---|---|---|
| `bihar-mukhyamantri-udyami-yojana` | bihar | 15 Dec 2026 | `data/schemeGuides/udyami.ts` | guide sources me |
| `jharkhand-jheel-yojana` | jharkhand | 27 Dec 2026 | `data/schemeGuides/jheel.ts` | guide sources me |
| `pm-fasal-bima-yojana-crop-insurance` | all-india | 29 Oct 2026 | `fasal-bima.ts` | https://pmfby.gov.in |
| `pm-internship-scheme-youth-employment` | all-india | 7 Dec 2026 | `pm-internship.ts` | https://pminternship.mca.gov.in ; PIB PRID 2254498 |
| `pm-mudra-yojana-business-loan` | all-india | 30 Oct 2026 | `mudra.ts` | https://www.mudra.org.in |
| `pm-shram-yogi-maan-dhan-pension` | all-india | 23 Oct 2026 | `shram-yogi.ts` | https://maandhan.in |
| `pm-surya-ghar-muft-bijli-yojana` | all-india | 1 Nov 2026 | `surya-ghar.ts` | https://pmsuryaghar.gov.in |
| `pm-swanidhi-street-vendor-loan` | all-india | 17 Dec 2026 | `svanidhi.ts` | https://pmsvanidhi.mohua.gov.in + MoHUA PDF |
| `rajasthan-anupriti-coaching-yojana` | rajasthan | 14 Oct 2026 | `anupriti.ts` | https://sje.rajasthan.gov.in |
| `sukanya-samriddhi-yojana-girl-child` | all-india | 2 Nov 2026 | `sukanya.ts` | https://www.indiapost.gov.in |

### Custom views (10) — byline + CTA missing, Phase 1 me add

| Slug | State | lastVerified | View | Official source(s) in data |
|---|---|---|---|---|
| `bihar-student-credit-card-yojana` | bihar | 2 Dec 2026 | BiharStudentCreditCardView | https://www.7nishchay-yuvaupmission.bihar.gov.in |
| `guruji-student-credit-card-jharkhand` | jharkhand | 7 Dec 2026 | GurujiStudentCreditCardView | https://gscc.jharkhand.gov.in |
| `jharkhand-ration-card` | jharkhand | 11 Dec 2026 | JharkhandRationCardView | https://aahar.jharkhand.gov.in ; https://jsfss.jharkhand.gov.in |
| `kisan-credit-card-kcc-scheme` | all-india | 3 Dec 2026 | KisanCreditCardView | https://fasalrin.gov.in ; https://cms.rbi.org.in |
| `lakhpati-didi-yojana-shg-women` | all-india | Dec 2026 | LakhpatiDidiView | https://lakhpatididi.gov.in |
| `national-scholarship-portal-nsp-guide` | all-india | Dec 2026 | NspView | https://scholarships.gov.in |
| `pm-jeevan-jyoti-bima-yojana-life-cover` | all-india | Dec 2026 | JeevanJyotiBimaView | https://financialservices.gov.in/pmjjby |
| `pm-suraksha-bima-yojana-accidental-cover` | all-india | Dec 2026 | SurakshaBimaView | https://financialservices.gov.in/pmsby |
| `pm-ujjwala-yojana-free-gas-connection` | all-india | Dec 2026 | UjjwalaYojanaView | https://pmuy.gov.in |
| `pmegp-prime-minister-employment-generation-programme` | all-india | Dec 2026 | PmegpView | https://www.kviconline.gov.in/pmegpeportal |

### Generic schemes (21) — Phase 2 me guide banao

| # | Slug | State | lastVerified | Official source(s) in data | Note |
|---|---|---|---|---|---|
| 1 | `pm-kisan-samman-nidhi` | all-india | 9 Nov 2026 | https://pmkisan.gov.in ; PIB PRID 2330171 | Batch A |
| 2 | `ayushman-bharat-pmjay-health-card` | all-india | 18 Nov 2026 | https://pmjay.gov.in ; https://beneficiary.nha.gov.in | Batch A |
| 3 | `pm-awas-yojana-pmay-housing` | all-india | 18 Nov 2026 | https://pmayg.nic.in ; https://pmaymis.gov.in | Batch A |
| 4 | `atal-pension-yojana-apy-retirement` | all-india | 21 Nov 2026 | https://www.pfrda.org.in | Batch A |
| 5 | `pm-vishwakarma-yojana-artisan-support` | all-india | Nov 2026 | https://pmvishwakarma.gov.in ; https://msde.gov.in | Batch A |
| 6 | `mgnrega-job-card-list-online-apply` | all-india | 18 Nov 2026 | https://nrega.nic.in ; https://rural.gov.in | Batch A |
| 7 | `senior-citizen-ayushman-card-70-plus` | all-india | 18 Nov 2026 | https://beneficiary.nha.gov.in ; https://pib.gov.in | Batch A |
| 8 | `jharkhand-mukhyamantri-maiya-samman-yojana` | jharkhand | 17 Dec 2026 | https://mmmsy.jharkhand.gov.in | lastVerified data me missing |
| 9 | `ladli-behna-yojana-madhya-pradesh` | madhya-pradesh | 17 Dec 2026 | https://cmladlibahna.mp.gov.in ; https://samagra.gov.in | Batch B |
| 10 | `maharashtra-ladki-bahin-yojana` | maharashtra | Nov 2026 | https://ladkibahin.maharashtra.gov.in | GR link add karo |
| 11 | `mahtari-vandan-yojana-chhattisgarh` | chhattisgarh | 18 Dec 2026 | https://mahtarivandan.cgstate.gov.in | Batch B |
| 12 | `cm-kamal-yojana-uttar-pradesh` | uttar-pradesh | 22 Dec 2026 | https://cmkamal.up.gov.in | news sources replace |
| 13 | `up-mukhyamantri-kanya-sumangala-yojana` | uttar-pradesh | Nov 2026 | https://mksy.up.gov.in | Batch B |
| 14 | `bihar-mukhyamantri-kanya-utthan-yojana` | bihar | Nov 2026 | https://medhasoft.bih.nic.in | Batch B |
| 15 | `gujarat-mukhyamantri-mahila-utkarsh-yojana` | gujarat | 18 Nov 2026 | https://mmuy.gujarat.gov.in | Batch B |
| 16 | `rani-laxmi-bai-scooty-yojana-uttar-pradesh` | uttar-pradesh | 22 Dec 2026 | https://uprlbscootyyojana.upsdc.gov.in ; PIB PRID 2353371 | Batch B |
| 17 | `atal-krishak-samman-nidhi-west-bengal` | west-bengal | 25 Dec 2026 | https://krishakbandhu.wb.gov.in | news sources replace |
| 18 | `bhagini-nivedita-uchchashiksha-britti-west-bengal` | west-bengal | 26 Dec 2026 | https://banglaruchchashiksha.wb.gov.in | college PDFs replace |
| 19 | `goa-seva-gaurav-yojana` | goa | 26 Dec 2026 | https://labour.goa.gov.in ; goaprintingpress GR | x.com hatao |
| 20 | `jharkhand-abua-awas-yojana-housing` | jharkhand | 21 Nov 2026 | https://jharkhand.gov.in (weak) | scheme guideline dhoondo |
| 21 | `joy-bangla-pension-status-check` | west-bengal | 25 Dec 2026 | https://samarth.wb.gov.in | official order add karo |

---

## Appendix B — Audit reference

- `audit/page-audit.csv` — 136 URLs ka purana audit (unique words, boilerplate words, FAQ count, duplicate pairs, flags).
- `audit/page-audit-summary.md` — summary: 65/136 pages <600 unique words; 360 duplicate pairs >30%; 72/136 titles me "2026"; 96 pages par guide label.
- Current build (`out/`): 178 pages, 51 pages <600 unique words, 62/178 titles me "2026".
- Ye numbers date-specific hain. Har phase ke baad naya count nikaalo, purane number par bharosa na karo.

---

## Appendix C — Quick checklist (print kar lo)

**Phase 1**
- [ ] `components/AuthorByline.tsx` bana
- [ ] 10 custom scheme views me byline + CTA
- [ ] Articles (dono views) me byline
- [ ] Updates me byline + JSON-LD fix
- [ ] `SchemeDetailView` labels fix (line 614, 638)
- [ ] UpdateDetailView "Official Update" label fix
- [ ] `lib/indexability.ts` + noindex metadata + sitemap filter
- [ ] Title "2026" cleanup (scheme/category/state/directory)
- [ ] HI English sentences fix
- [ ] tsc + build + HTML checks pass

**Phase 2**
- [ ] Batch A (7 central) done
- [ ] Batch B (9 state) done
- [ ] Batch C (5 recent/small) done
- [ ] Batch D (10 custom views) depth check + upgrade
- [ ] Batch E (10 guides) 900+ words
- [ ] Duplicate overlap <30% pairs = 0

**Phase 3**
- [ ] 10 states × EN/HI rewrite
- [ ] 9 updates rewrite/merge
- [ ] 3 directory hubs expand
- [ ] Categories content check
- [ ] Editorial policy + author bio
- [ ] Legal pages expand
- [ ] Internal links pass

**Phase 4**
- [ ] QA gate script pass
- [ ] Manual sample check
- [ ] AdSense re-review request (user approval ke baad)
- [ ] Weekly monitoring
