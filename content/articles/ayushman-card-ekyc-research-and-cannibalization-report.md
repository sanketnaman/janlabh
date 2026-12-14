# Ayushman Card e-KYC articles — research, fact-check and cannibalization report

> **Update, 14 December 2026.** The decision in section 0 was taken: the existing URL `/articles/ayushman-card-pending-rejection-ekyc-solution` was kept, and its body, title, metadata, steps and FAQs were replaced with the audited content. That content now lives in `data/articles.ts`. The two markdown drafts were removed after the merge so nobody publishes a duplicate. Image brief is in section 11.

Prepared for human review. No route was added, and no other article or scheme page was changed.

- Research date: 14 December 2026
- Target languages: English and Hindi
- Draft files: `content/articles/ayushman-card-ekyc-pending-not-matching.en.md`, `content/articles/ayushman-card-ekyc-pending-not-matching.hi.md`

---

## 0. Read this first: the site already has an article on this intent

`data/articles.ts` already contains **two** Ayushman articles, both published 18 November 2026:

| URL | Title | Intent it targets |
|---|---|---|
| `/articles/ayushman-card-status-check-download-online` | Ayushman Card Status Check & PDF Download (Aadhaar) | Status check + PDF download |
| `/articles/ayushman-card-pending-rejection-ekyc-solution` | Ayushman Card Pending or Rejected: Fix e-KYC Errors | **Pending, rejected and e-KYC errors — exactly the intent of this brief** |

The second one already ranks for the intent, and its slug is close to the requested one. Publishing a third article at `/articles/ayushman-card-ekyc-pending-not-matching` would create two URLs for the same query set, split internal links and cannibalise the existing page.

**Recommendation (SEO decision):** publish the new drafts **on the existing URL** `/articles/ayushman-card-pending-rejection-ekyc-solution` as a full replacement of its body, title and FAQs. Keep the URL. Do not add a third article. The requested slug can be kept as an option only if the existing article is retired with a 301 to the new URL, which is more work and loses the existing page's age.

The drafts were written with the requested slug in their front-matter because that is what the brief asked for. If you take the recommendation, change two fields in each file: `slug` and `canonical` (and `hreflang_hi` / `hreflang_en`). Nothing else needs to change.

### Accuracy problems in the existing article that the drafts fix

These are in `ayushman-card-pending-rejection-ekyc-solution` today. Each one is a claim we could not support from a government source, and one of them is contradicted by NHA's manual:

1. **"Photo Match Score Below Threshold" as a cause of pending.** NHA's BIS manual says the match score is calculated from **name, year of birth and gender** only, with auto-approval above 80%. A live photo is captured during e-KYC, but no photo threshold is published. The draft replaces this with the three-field scoring rule. [Source 1]
2. **"Usually resolves within 24 to 72 hours" / "48 hours" / "7 to 14 day backlogs".** No NHA document states any of these. The draft says plainly that no universal approval timeline is published, and gives the published grievance timelines instead. [Source 1][Source 5]
3. **"Approved (Green) / Pending Approval (Yellow) / Action Required (Red)" badge colours.** The status *meaning* is real; the colour scheme is not published anywhere we could find. The draft describes statuses by meaning and flags the limitation. [Source 2]
4. **"The biometric e-KYC algorithm can often validate a minor name difference."** Directionally consistent with a weighted score, but the exact tolerance is not published. The draft does not promise that a small difference will pass.
5. **Hard-coded "birth year 1956 or earlier".** Correct for 2026 only. The draft derives the rule from the official FAQ (age recorded in Aadhaar determines eligibility) instead of freezing a year. [Source 3]
6. **"Demographic override can be submitted with supporting documents."** The manual documents operator Add Member with documents. It does not document overriding the source record. The draft says only what the manual supports. [Source 1]

---

## 1. Existing page coverage audit

### `/schemes/ayushman-bharat-pmjay-health-card` (EN + `/hi/`)

Rendered by the shared `SchemeDetailView`. Sections: What is this scheme, Key Benefits, Eligibility (eligible / not eligible), Documents, How to Apply, Status Check guide, Common Problems, FAQs, Official Sources.

e-KYC appears in only three places:

| Where | What it says | Assessment |
|---|---|---|
| `howToApply_en` steps 4–6 | Click e-KYC → Aadhaar OTP / Face Auth / fingerprint → live photo → "approved instantly" and PDF download | **"Approved instantly" is not always true.** Auto-approval happens only above the match threshold. This is the single most important edit to make on the pillar page. [Source 1] |
| `statusCheckGuide_en` | Login, Aadhaar search, see "Approved, Pending or e-KYC Required" | Correct in outline, no explanation of what each means |
| `commonProblems_en` items 1 and 3 | e-KYC photo mismatch → better lighting / update Aadhaar photo; OTP not received → Face Auth or CSC fingerprint | Practical and probably fine, but it presents photo mismatch as the main cause |

Nothing on the pillar page explains the match score, the 80% threshold, the gender zero-score rule, the ISA/SHA approval chain, the reference ID, Redo e-KYC, rejection handling, or CGRMS. That is the gap the new article fills.

### `/schemes/senior-citizen-ayushman-card-70-plus` (EN + `/hi/`)

Separate pillar for the 70+ card. The new article touches this only where the e-KYC mechanics differ (Aadhaar-only enrolment, Add Member for the second parent, redo e-KYC for the top-up). [Source 3]

---

## 2. Missing topics and information gaps (now covered)

| Gap | Covered in the draft |
|---|---|
| What the match score is and what fields it uses | Yes, with the 80% threshold and the gender zero rule |
| Difference between authentication failure, pending approval, rejection, and no record | Yes, as a status table |
| What happens after submission (ISA → SHA chain, reference ID) | Yes |
| *Redo e-KYC* as the official correction route | Yes |
| Add Member is operator-only, with a document list | Yes |
| Whether an approval timeline exists | Yes — answered honestly: not published |
| Grievance channel, tracking number, escalation clock | Yes, with the 15-day and 30-day TAT |
| Free of cost, and overcharging as a grievance | Yes |
| Dual OTP in operator-assisted e-KYC | Yes |
| Face authentication device requirements (Face RD app) | Yes |
| Newer help channels (Ayushman Sarathi WhatsApp, June 2026) | Yes |

---

## 3. Primary search intent for the new articles

The reader has **already tried** e-KYC. They are not looking for eligibility rules, benefits or "how to apply". They are looking for one of these:

- "why is it still pending", "how long", "kya karu"
- "details match nahi ho rahi", "naam galat hai"
- "OTP nahi aa raha", "face auth fail"
- "reject ho gaya ab kya"

That is why the drafts open on the status problem, not on the scheme.

---

## 4. Why the drafts do not duplicate the pillar page

| Topic | Pillar page | New article |
|---|---|---|
| Eligibility, SECC, ration card criteria | Full | One sentence, with a link |
| Benefits, ₹5 lakh, hospital network | Full | Not repeated |
| Documents checklist | Full | Not repeated; only the member-addition documents |
| How to apply, step list | Full | Only the e-KYC step, in depth |
| Match score, approval chain, statuses | Absent | Full |
| Correction and rejection handling | Absent | Full |
| Grievance and escalation | One helpline line | Full, with CGRMS and TAT |

---

## 5. SEO metadata

### English

| Field | Value |
|---|---|
| SEO title | Ayushman Card e-KYC Pending or Not Matching? Fix It (54 chars) |
| Meta description | Ayushman Card e-KYC pending or details not matching? Verified reasons, the four e-KYC methods, correction steps and official helpline 14555. No agent needed. (154 chars) |
| H1 | Ayushman Card e-KYC Pending or Not Matching? Reasons and How to Fix It |
| URL slug | `ayushman-card-ekyc-pending-not-matching` (see section 0 for the recommended reuse of the existing slug) |
| Canonical | `https://janlabh.in/articles/ayushman-card-ekyc-pending-not-matching` |
| hreflang | en → `/articles/...`, hi → `/hi/articles/...`, x-default → English |
| Primary keyword | Ayushman Card e-KYC pending |
| Secondary keywords | Ayushman Card e-KYC not matching; PM-JAY e-KYC; Ayushman Card verification pending; Ayushman Card e-KYC rejected; Ayushman Card e-KYC problem solution; Ayushman Card Aadhaar authentication failed |
| Search intent | Problem-solving, post-submission |
| Featured snippet answer | "Your Ayushman Card e-KYC is pending because the match score did not cross the auto-approval mark. The portal compares your Aadhaar name, year of birth and gender with the scheme record. A gender mismatch gives a score of zero; other cases go to the State Health Agency for approval." (48 words) |
| Image | `/images/articles/ayushman-card-ekyc-pending-not-matching.webp`, 1200×675 |
| Image alt | "Smartphone showing the PM-JAY beneficiary portal e-KYC screen with an Aadhaar card beside it" |

### Hindi

| Field | Value |
|---|---|
| SEO title | आयुष्मान कार्ड e-KYC पेंडिंग या डिटेल्स मैच नहीं? समाधान |
| Meta description | आयुष्मान कार्ड e-KYC पेंडिंग या नाम-जन्म वर्ष मैच नहीं हो रहा? सत्यापित कारण, चार e-KYC तरीके, सुधार के स्टेप और आधिकारिक हेल्पलाइन 14555 की जानकारी। |
| H1 | आयुष्मान कार्ड e-KYC Pending या Details Match नहीं हो रही? कारण और समाधान |
| URL slug | `ayushman-card-ekyc-pending-not-matching` under `/hi/articles/` |
| Canonical | `https://janlabh.in/hi/articles/ayushman-card-ekyc-pending-not-matching` |
| Primary keyword | आयुष्मान कार्ड e-KYC pending |
| Secondary keywords | आयुष्मान कार्ड ई-केवाईसी पेंडिंग; आयुष्मान कार्ड नाम मैच नहीं; PM-JAY e-KYC समस्या; आयुष्मान कार्ड वेरिफिकेशन पेंडिंग; आयुष्मान कार्ड e-KYC रिजेक्ट; आयुष्मान कार्ड आधार ऑथेंटिकेशन फेल |
| Search intent | समस्या-समाधान, e-KYC के बाद |
| Featured snippet answer | आयुष्मान कार्ड की e-KYC पेंडिंग रहती है क्योंकि मैच स्कोर ऑटो-अप्रूवल की सीमा तक नहीं पहुँचता। पोर्टल आधार के नाम, जन्म वर्ष और लिंग को सरकारी रिकॉर्ड से मिलाता है। लिंग गलत हो तो स्कोर शून्य हो जाता है; बाकी मामले राज्य स्वास्थ्य एजेंसी के पास अप्रूवल के लिए जाते हैं। |
| Image alt | "मोबाइल पर PM-JAY लाभार्थी पोर्टल की e-KYC स्क्रीन और साथ में आधार कार्ड" |

**Search volume:** not verified. No keyword tool was used and no volume figures are quoted anywhere in the drafts. The keyword lists are query patterns drawn from the brief and from the language users actually use on help forums and in state FAQs. Do not add volume or difficulty numbers to these pages.

**FAQ schema:** the article route already emits `FAQPage` JSON-LD from `faqs_en` / `faqs_hi`. Keep the visible FAQs and the schema identical. Google no longer shows FAQ rich results for most sites, so no rich-result promise should be made.

---

## 6. Verified sources

All were opened or read in December 2026. "Full" means the page or PDF was read; "snippet" means the relevant passage was read from search results.

| # | Source | What it supports | Read |
|---|---|---|---|
| 1 | [BIS 2.0 Web User Manual v7.0, NHA](https://sha.kerala.gov.in/wp-content/uploads/2025/12/BIS-2.0-Web-Usermanual_English_ver7.0.pdf) | Match score fields, 80% auto-approval, gender zero score, four auth methods, dual OTP, ISA → SHA chain, reference ID, Redo e-KYC, Add Member, free card, one card per person | Full |
| 2 | [PM-JAY Beneficiary Portal](https://beneficiary.nha.gov.in) | Link Aadhaar, Add Member, Redo e-KYC, Check Status | Full |
| 3 | [NHA FAQ — senior citizens](https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf) | Aadhaar e-KYC mandatory, Aadhaar only document, DOB rule, Add Member, redo e-KYC for the 70+ top-up, no waiting period | Full |
| 4 | [MoHFW — measures against misuse, 6 Feb 2025](https://www.mohfw.gov.in/?q=en/pressrelease-195) | Aadhaar e-KYC at card creation, Aadhaar authentication at service | Snippet |
| 5 | [CGRMS Grievance Redressal Guidelines, Dec 2021](https://cgrms.nha.gov.in/images/d3e874c5064b96e58d3f.pdf) | Grievance modes, UGN, DGNO 15 days, committee 30 days, auto-escalation, grievance matrix (card not provided, overcharging, printing charges) | Full |
| 6 | [NHA Contact Us](https://nha.gov.in/Contact-Us) | 14555, 1800-011-770 (70+) | Snippet |
| 7 | [PM-JAY Technical Support Centre](https://support.pmjay.gov.in/) | 14555 / 1800-11-1565, 24x7 tickets | Snippet |
| 8 | [PIB — Ayushman Sarathi, 29 Jun 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2278994) | WhatsApp chatbot +91 72908 23838, 24x7 | Snippet |
| 9 | [Rajya Sabha Q245, 11 Aug 2026](https://sansad.in/getFile/annex/271/AS245_uQPv7w.pdf?source=pqars) | Grievance channels incl. Ayushman Sarathi; empanelled hospitals cannot deny treatment | Snippet |
| 10 | [Lok Sabha Q3633, 21 Mar 2025](https://sansad.in/getFile/loksabhaquestions/annex/184/AU3633_Ii2GRc.pdf?source=pqals) | Enrolment is application-based all year; app, portal, hospital, CSC; self-registration | Snippet |
| 11 | [UIDAI — Authentication FAQ](https://uidai.gov.in/authentication) | Face auth is 1:1 and consent based; OTP to UIDAI-registered mobile | Snippet |
| 12 | [UIDAI — AUA FAQ](https://uidai.gov.in/en/ecosystem/authentication-ecosystem/authentication-user-agencies.html) | Face RD app required; Android 9+, 4 GB RAM, 5.5", 13 MP | Snippet |
| 13 | [pmjay.gov.in](https://pmjay.gov.in/) | Official e-KYC videos EN/HI; advisory naming it the only official site | Snippet |
| 14 | [UTIITSL PM-JAY eCard](https://www.pmjay.utiitsl.com/) | No charge to beneficiaries from 1 Mar 2021; PVC card free | Snippet |

**Not disclosed as a limitation in the drafts:** source 1 is hosted by the Kerala State Health Agency, not on nha.gov.in. It is the NHA PMJAY 2.0 project document and is the only publicly reachable full copy we found. The drafts cite it as the NHA manual. If a copy on nha.gov.in is found, swap the link.

---

## 7. Internal linking plan

### From the new article (already in the drafts)

| Anchor (EN) | Target |
|---|---|
| Ayushman Bharat PM-JAY scheme guide | `/schemes/ayushman-bharat-pmjay-health-card` |
| Ayushman Vay Vandana Card for 70+ | `/schemes/senior-citizen-ayushman-card-70-plus` |
| status check and PDF download guide | `/articles/ayushman-card-status-check-download-online` |
| beneficiary portal, CGRMS, PM-JAY site, UIDAI | external, official only |

Hindi versions point to the `/hi/` equivalents.

### Recommended edits to existing pages (not made)

1. **Pillar page, `howToApply_en` step 6:** replace "approved instantly" with "approved at once if the match score is above the auto-approval threshold; otherwise it goes to the state agency for approval". Add a link from `statusCheckGuide_en` to the troubleshooting article.
2. **Pillar page, `commonProblems_en`:** add a fourth item for "e-KYC pending or rejected" that links to the article, and remove the implication that photo matching is the main cause.
3. **Status-check article:** its final section already links to a troubleshooting guide. Point it at the final URL you choose, and stop describing the same pending status in two places — the status article should keep the "how to look", the troubleshooting article keeps the "why and what now".
4. **70+ scheme page:** add one line linking to the article for e-KYC problems.
5. Do not link the Ayushman articles to the Aadhaar-bank-seeding article. That article already says seeding does not affect PM-JAY, because the cover is not cash.

---

## 8. Cannibalization analysis

| URL | Should own | Must not drift into |
|---|---|---|
| `/schemes/ayushman-bharat-pmjay-health-card` | Ayushman Bharat PM-JAY, eligibility, benefits, documents, apply | e-KYC error handling |
| `/schemes/senior-citizen-ayushman-card-70-plus` | 70+ eligibility and enrolment | general e-KYC troubleshooting |
| `/articles/ayushman-card-status-check-download-online` | "status check", "PDF download", login steps | reasons for pending, correction procedure |
| `/articles/ayushman-card-pending-rejection-ekyc-solution` (**or the new slug**) | pending, mismatch, rejection, correction, grievance | scheme benefits, download steps |

Only one URL should exist for the last row. That is the decision in section 0.

---

## 9. Claims that need manual review before publication

Check these in a browser or with an SHA/helpdesk before you publish. They are ranked by risk.

1. **Which authentication methods the self-service web portal offers today.** NHA's manual lists four methods for the system. Third-party guides checked in 2026 report that self e-KYC on the web portal showed only Aadhaar OTP. The drafts handle this by saying OTP is what the portal uses for self e-KYC and that fingerprint/iris need an operator — verify on the live portal.
2. **Status labels shown to the beneficiary.** Confirm on the live portal what the status column actually says (for example "e-KYC", "Pending", "Approved", "Rejected"), and use those exact words in the table. Do not add colours unless you see them.
3. **The 80% auto-approval threshold and the gender zero-score rule.** Both come from the NHA manual. BIS 2.0 may have changed the threshold after manual version 7.0 (February 2024). If an SHA officer confirms a different rule, update the text and the featured snippet together.
4. **Helpline numbers.** Confirm 14555, 1800-11-1565 and 1800-011-770 are still live, and confirm the Ayushman Sarathi number **+91 72908 23838** still responds. The PIB release is from 29 June 2026.
5. **CSC charges.** The ₹30 figure appears in the December 2021 grievance matrix and is deliberately left out of the drafts because it may be outdated. Add it only if you can confirm the current rate.
6. **The claim that pmjay.gov.in is the only official website.** Quoted from NHA's own advisory banner; re-read it at publication time in case the wording changed.
7. **Reference ID visibility.** The manual shows reference IDs to operators and approvers. Confirm whether a beneficiary sees the reference ID in their own login. If not, soften the "keep the reference ID" instruction to "ask the operator for the reference ID".
8. **Hindi terminology.** A native reviewer should read the Hindi draft once for the words "मैच स्कोर", "ऑटो-अप्रूवल", "रेफरेंस ID" and "एस्केलेशन", which are transliterations, not formal Hindi. They are chosen because users search them, but a reviewer may prefer Devanagari glosses in brackets on first use.

---

## 10. What was not done

- No route was added. The existing article URL was reused, as recommended.
- No scheme page, category page or other article was changed. The status-check article still repeats the old "24 to 48 hours" claim and needs a separate one-line fix.
- No search-volume data was collected.
- Nothing was published or deployed.

---

## 11. Image brief (2–3 photos)

> **Done, 14 December 2026.** The three photos arrived and are wired: `bannerImage` on the article, `sections[2].image` and `sections[4].image`. Each file was resized to 1200 × 675 px, WebP quality 82 (74 KB, 45 KB, 86 KB). All three are also listed in the article JSON-LD `image` array and in the image sitemap. The prompts below are kept for reference.

Article body images are now supported: `ArticleSection.image` in `types/index.ts`, rendered in `ArticleDetailView.tsx` with alt text and an optional caption. To use a photo, add the `image` block to the section.

All images: **1200 × 675 px, 16:9, WebP, under 120 KB each.** No text, logos, QR codes or real ID data inside the photo — the page supplies the words.

### Image 1 — hero banner

- File: `public/images/articles/ayushman-ekyc-pending-hero.webp`
- Place: `bannerImage`
- Prompt: "Realistic photo, an Indian man in his forties sitting at a simple wooden table near a window, holding a white Aadhaar-style identity card in one hand and looking at a budget Android smartphone in the other. The phone screen shows a plain government form layout with a spinner, no readable text. Warm daylight, shallow depth of field, ordinary middle-class Indian home, blue and teal tones, documentary style, no text, no logos, no watermark."
- Alt EN: "A man holding an Aadhaar card while checking an e-KYC form on his phone"
- Alt HI: "आधार कार्ड हाथ में लेकर फोन पर e-KYC फॉर्म देखता व्यक्ति"

### Image 2 — inside "e-KYC not matching – the real reasons"

- File: `public/images/articles/ayushman-ekyc-match-score.webp`
- Place: `sections[2].image`
- Prompt: "Close-up realistic photo of two Indian identity documents placed side by side on a plain grey surface: an Aadhaar-style card with the photo area blanked out, and a printed government family list with a name field visible but blurred. A fingertip points at a name field. Neutral studio light, clean composition, top-down view, muted colours, no readable personal data, no text overlays, no logos."
- Alt EN: "An Aadhaar card next to a government family list, with a finger pointing at the name field"
- Alt HI: "आधार कार्ड और सरकारी परिवार सूची साथ रखे, उँगली नाम वाले खाने पर"
- Caption EN: "The portal compares name, year of birth and gender. One wrong field is enough to hold the card."
- Caption HI: "पोर्टल नाम, जन्म वर्ष और लिंग मिलाता है। एक गलत फ़ील्ड भी कार्ड रोक देता है।"

### Image 3 — inside "How to complete PM-JAY e-KYC"

- File: `public/images/articles/ayushman-ekyc-csc-operator.webp`
- Place: `sections[4].image`
- Prompt: "Realistic photo inside a small Indian Common Service Centre: a young operator in a plain shirt sits at a desk with a computer, a fingerprint scanner and a webcam, helping an elderly couple. The woman places her finger on the scanner. Simple shop interior, tube light and daylight mix, warm and respectful mood, documentary photography, no text on the screen, no logos, no watermark."
- Alt EN: "A CSC operator helping an elderly couple complete biometric e-KYC at a desk"
- Alt HI: "CSC ऑपरेटर डेस्क पर बुजुर्ग दंपती की बायोमेट्रिक e-KYC में मदद करता हुआ"
- Caption EN: "Fingerprint and iris e-KYC need an authorised operator, usually at a CSC or a hospital help desk."
- Caption HI: "फिंगरप्रिंट और आइरिस e-KYC के लिए अधिकृत ऑपरेटर चाहिए — आमतौर पर CSC या अस्पताल के डेस्क पर।"

### Rules for these photos

- Do not show a real Aadhaar number, a real name, a QR code or a phone screen with readable text.
- Do not show a government emblem or the NHA logo. JanLabh is not affiliated with NHA.
- Keep people looking like ordinary citizens, not models, and not distressed.
- Prefer natural light and real rooms over studio stock.
