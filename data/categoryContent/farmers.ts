import { CategoryContent } from '@/types';

export const FARMERS_CONTENT: CategoryContent = {
  h1_en: 'Farmers & Agriculture Government Schemes',
  h1_hi: 'किसान और कृषि कल्याण योजनाएं',
  seoTitle_en: 'Farm Schemes 2026: PM-Kisan, KCC & Fasal Bima',
  seoTitle_hi: 'किसान योजना 2026: पीएम किसान, KCC व फसल बीमा',
  metaDescription_en:
    'Compare PM-Kisan ₹6,000 income support, Kisan Credit Card loans up to ₹3 lakh at 4% effective interest, and PM Fasal Bima crop cover — eligibility, documents and official portals.',
  metaDescription_hi:
    'पीएम किसान ₹6,000 आय सहायता, ₹3 लाख तक की केसीसी फसल ऋण (4% प्रभावी ब्याज) और पीएम फसल बीमा की तुलना — पात्रता, दस्तावेज व सरकारी पोर्टल।',
  lastUpdated: 'December 2026',
  intro_en: [
    'A farm household usually faces three separate money problems: cash before the harvest, credit for seed and fertiliser, and a way to survive one bad season. Central farm schemes are built along exactly those three lines — income support through PM-Kisan, short-term credit through the Kisan Credit Card, and risk cover through PM Fasal Bima Yojana.',
    'Almost every central farm benefit is now DBT-first. Money is credited straight into an Aadhaar-seeded bank account, so a spelling mismatch between the land record, Aadhaar and the bank passbook is the single most common reason a payment stops mid-year. Fixing those three records takes a week and prevents months of follow-up at the block office.',
    'State governments add their own top-ups on top of the central schemes — bonus over the Fasal Bima claim, free power for irrigation pumps, or an extra instalment over PM-Kisan. Those are announced separately, so always confirm the current state circular instead of assuming a central rule applies everywhere.',
  ],
  intro_hi: [
    'किसान परिवार के सामने तीन अलग-अलग आर्थिक समस्याएं होती हैं: फसल कटने से पहले नकदी, बीज-खाद के लिए ऋण, और खराब मौसम का एक सीजन झेलने का सहारा। केंद्रीय कृषि योजनाएं ठीक इन्हीं तीनों पर बनी हैं — पीएम किसान से आय सहायता, केसीसी से अल्पकालिक ऋण और पीएम फसल बीमा से जोखिम कवर।',
    'आज लगभग हर केंद्रीय कृषि लाभ डीबीटी के जरिए सीधे आधार से जुड़े बैंक खाते में आता है। भूमि रिकॉर्ड, आधार और पासबुक में नाम की स्पेलिंग अलग होना ही सबसे आम वजह है जिससे साल के बीच किस्त रुक जाती है। इन तीनों रिकॉर्ड को एक बार ठीक कराने में एक हफ्ता लगता है और महीनों का चक्कर बच जाता है।',
    'राज्य सरकारें केंद्रीय योजनाओं के ऊपर अपना टॉप-अप भी देती हैं — फसल बीमा के मुआवजे पर बोनस, सिंचाई पंप के लिए मुफ्त बिजली या पीएम किसान की अतिरिक्त किस्त। ये अलग से घोषित होते हैं, इसलिए केंद्रीय नियम को हर राज्य में लागू मानने के बजाय वहां का ताजा परिपत्र देखें।',
  ],
  stats: [
    { value_en: '₹6,000 / year', value_hi: '₹6,000 / वर्ष', label_en: 'PM-Kisan income support in 3 instalments of ₹2,000', label_hi: 'पीएम किसान आय सहायता, ₹2,000 की 3 किस्तों में' },
    { value_en: '₹3 lakh', value_hi: '₹3 लाख', label_en: 'Kisan Credit Card short-term crop loan limit', label_hi: 'केसीसी अल्पकालिक फसल ऋण सीमा' },
    { value_en: '4% effective', value_hi: '4% प्रभावी', label_en: 'KCC interest after the 3% prompt repayment incentive', label_hi: '3% समय पर भुगतान प्रोत्साहन के बाद केसीसी ब्याज' },
    { value_en: '2% / 1.5% / 5%', value_hi: '2% / 1.5% / 5%', label_en: 'Farmer premium share in Fasal Bima (kharif / rabi / commercial)', label_hi: 'फसल बीमा में किसान का प्रीमियम अंश (खरीफ / रबी / वाणिज्यिक)' },
  ],
  sections: [
    {
      id: 'which-scheme',
      heading_en: 'Which farm scheme pays for what',
      heading_hi: 'कौन सी कृषि योजना किस काम के लिए है',
      paragraphs_en: [
        'PM-Kisan is untied income support: ₹6,000 a year paid in three instalments of ₹2,000, roughly one before each sowing season. It is not a loan and does not have to be returned, but it also does not scale with the size of your land — a one-acre farmer and a ten-acre farmer get the same amount, and the money goes to the family, not to each individual.',
        'The Kisan Credit Card is a revolving credit line for inputs. You draw what you need for the season, repay after harvest, and the limit is restored. It builds a repayment history at the bank, which is why dairy, fishery and animal-husbandry farmers are now issued KCC limits as well.',
        'PM Fasal Bima is pure risk transfer. You pay a small share of the premium, the government pays the rest, and the policy settles a claim if the notified crop in your notified area is damaged by a covered event. It protects the season you are in — it does not compensate for a price crash.',
      ],
      paragraphs_hi: [
        'पीएम किसान बिना शर्त आय सहायता है: साल में ₹6,000, ₹2,000 की तीन किस्तों में, लगभग हर बुवाई सीजन से पहले एक। यह ऋण नहीं है और वापस नहीं करना पड़ता, लेकिन यह जमीन के आकार के हिसाब से नहीं बढ़ता — एक एकड़ वाले और दस एकड़ वाले को समान राशि मिलती है, और पैसा परिवार को जाता है, हर सदस्य को नहीं।',
        'केसीसी इनपुट के लिए revolving ऋण सीमा है। सीजन के हिसाब से जितना चाहिए उतना निकालें, फसल बिकने पर चुकाएं और सीमा फिर बहाल हो जाती है। इससे बैंक में भुगतान का रिकॉर्ड बनता है, इसीलिए अब डेयरी, मत्स्य पालन और पशुपालन करने वालों को भी केसीसी मिलती है।',
        'पीएम फसल बीमा पूरी तरह जोखिम हस्तांतरण है। आप प्रीमियम का छोटा हिस्सा देते हैं, बाकी सरकार देती है, और अधिसूचित क्षेत्र की अधिसूचित फसल को कवर किए गए नुकसान पर दावा मिलता है। यह चालू सीजन की सुरक्षा है — बाजार भाव गिरने की भरपाई नहीं।',
      ],
    },
    {
      id: 'pm-kisan-rules',
      heading_en: 'PM-Kisan: who qualifies, who is excluded, and why eKYC matters',
      heading_hi: 'पीएम किसान: कौन पात्र है, कौन बाहर है और ई-केवाईसी क्यों जरूरी है',
      paragraphs_en: [
        'The scheme is for landholding farmer families whose names appear in the state land records. The unit is the family — husband, wife and minor children — not the individual, so a husband and wife holding land jointly do not get two separate ₹6,000 payments.',
        'Several categories are excluded even when they own farmland: institutional landholders, income-tax payers, serving or retired government employees drawing a pension, professionals such as doctors and engineers with a monthly pension above the notified limit, and constitutional post holders. If a family member falls into an exclusion category, the instalment can be recovered later.',
        'eKYC is mandatory and is the most common reason an instalment is withheld. It can be completed on the PM-Kisan portal through Aadhaar OTP, at a Common Service Centre for a small fee, or through the state land-record portal that feeds your plot details into the beneficiary list. Land seeding is separate from eKYC — a farmer can be eKYC-verified and still miss a payment because the khata number was never seeded.',
      ],
      paragraphs_hi: [
        'यह योजना उन भूमिधारक किसान परिवारों के लिए है जिनका नाम राज्य के भूमि रिकॉर्ड में है। इकाई परिवार है — पति, पत्नी और नाबालिग बच्चे — व्यक्ति नहीं, इसलिए संयुक्त नाम पर जमीन होने से पति-पत्नी को अलग-अलग ₹6,000 नहीं मिलते।',
        'कुछ श्रेणियां जमीन होने के बावजूद बाहर रखी गई हैं: संस्थागत भूमिधारक, आयकरदाता, पेंशन पाने वाले सरकारी कर्मचारी (सेवारत या सेवानिवृत्त), अधिसूचित सीमा से अधिक पेंशन वाले डॉक्टर-इंजीनियर जैसे पेशेवर, और संवैधानिक पदधारक। परिवार का कोई सदस्य अपवर्जन श्रेणी में आया तो किस्त बाद में वसूल भी की जा सकती है।',
        'ई-केवाईसी अनिवार्य है और किस्त रुकने की सबसे बड़ी वजह यही है। यह पीएम किसान पोर्टल पर आधार ओटीपी से, सीएससी पर थोड़े शुल्क पर, या उस राज्य पोर्टल से हो सकती है जो आपके खाता-खसरा की जानकारी लाभार्थी सूची में भेजता है। भूमि सीडिंग ई-केवाईसी से अलग है — किसान ई-केवाईसी वेरिफाइड होकर भी खाता संख्या सीड न होने से किस्त से चूक सकता है।',
      ],
      bullets_en: [
        'Instalments are usually released in the April–July, August–November and December–March windows.',
        'Check status on the PM-Kisan beneficiary list and the “Know Your Status” page using Aadhaar or registration number.',
        'A rejected eKYC record must be redone; repeated failed OTP attempts lock the Aadhaar authentication temporarily.',
      ],
      bullets_hi: [
        'किस्तें आमतौर पर अप्रैल–जुलाई, अगस्त–नवंबर और दिसंबर–मार्च की खिड़कियों में जारी होती हैं।',
        'आधार या पंजीकरण संख्या से पीएम किसान लाभार्थी सूची और “Know Your Status” पेज पर स्थिति देखें।',
        'अस्वीकृत ई-केवाईसी दोबारा करनी पड़ती है; बार-बार गलत ओटीपी से आधार ऑथेंटिकेशन कुछ समय के लिए लॉक हो सकता है।',
      ],
    },
    {
      id: 'kcc',
      heading_en: 'Kisan Credit Card: limit, interest and collateral rules',
      heading_hi: 'किसान क्रेडिट कार्ड: सीमा, ब्याज और गारंटी के नियम',
      paragraphs_en: [
        'A KCC is a sanctioned limit, not a one-time loan. Short-term crop loans under the card carry 7% interest a year, and repaying on time earns a 3% prompt repayment incentive, which brings the effective cost down to about 4%. Miss the due date and the incentive is lost, with penal interest added on the overdue amount.',
        'Collateral is not required for crop loans up to ₹2 lakh, which covers most small and marginal holdings. Above that, the bank may ask for land mortgage or a guarantee depending on its board-approved policy. The limit itself is set from the scale of finance for your crop and the area sown, so the same farmer can get a different limit for a different crop plan.',
        'Tenant farmers, oral lessees, sharecroppers and joint liability groups can also be issued KCC limits under RBI guidelines, usually against a tenancy certificate or a landowner attestation. Self-help groups and dairy or fishery units get working-capital limits under the same card.',
      ],
      paragraphs_hi: [
        'केसीसी एक स्वीकृत सीमा है, एक बार का ऋण नहीं। कार्ड के तहत अल्पकालिक फसल ऋण पर सालाना 7% ब्याज है और समय पर भुगतान करने पर 3% प्रोत्साहन मिलता है, जिससे प्रभावी लागत लगभग 4% रह जाती है। तारीख चूकी तो प्रोत्साहन जाता है और बकाया पर दंड ब्याज जुड़ता है।',
        '₹2 लाख तक के फसल ऋण पर कोई गारंटी नहीं चाहिए, जिससे अधिकांश लघु और सीमांत जोत कवर हो जाती हैं। इससे ऊपर बैंक अपनी बोर्ड-स्वीकृत नीति के अनुसार भूमि बंधक या गारंटी मांग सकता है। सीमा आपकी फसल की scale of finance और बोए गए क्षेत्र से तय होती है, इसलिए अलग फसल योजना पर सीमा अलग हो सकती है।',
        'बटाईदार, मौखिक पट्टेदार, अंशधारक और संयुक्त देयता समूह भी आरबीआई के निर्देशों के तहत केसीसी पा सकते हैं, आमतौर पर पट्टा प्रमाण या भूस्वामी के सत्यापन पर। स्वयं सहायता समूह और डेयरी-मत्स्य इकाइयों को इसी कार्ड के तहत कार्यशील पूंजी सीमा मिलती है।',
      ],
    },
    {
      id: 'fasal-bima',
      heading_en: 'PM Fasal Bima: premium, cut-off dates and how a claim is filed',
      heading_hi: 'पीएम फसल बीमा: प्रीमियम, अंतिम तिथि और दावा कैसे होता है',
      paragraphs_en: [
        'The farmer pays only a capped share of the actuarial premium — 2% for kharif food and oilseed crops, 1.5% for rabi crops and 5% for commercial or horticultural crops. The balance is shared by the centre and the state, so the scheme is cheap for the farmer but only works if enrolment happens before the season cut-off.',
        'Enrolment is compulsory for loanee farmers and voluntary for non-loanee farmers. Cut-off dates are notified per state and per crop — commonly late July for kharif and end-December for rabi — and no application is accepted after that date, even if the crop is still in the field.',
        'If a crop is damaged, intimate the loss within 72 hours to the bank, the insurance company, the district agriculture office or the national crop insurance helpline. The surveyor records the loss, the panchayat or revenue officer verifies it, and the claim is credited after the state share of the subsidy is released. Delayed intimation is the main reason claims are trimmed.',
      ],
      paragraphs_hi: [
        'किसान एक्चुरियल प्रीमियम का केवल सीमित हिस्सा देता है — खरीफ खाद्य व तिलहन फसलों पर 2%, रबी पर 1.5% और वाणिज्यिक या बागवानी फसलों पर 5%। शेष केंद्र और राज्य मिलकर देते हैं, इसलिए योजना किसान के लिए सस्ती है, लेकिन लाभ तभी मिलता है जब नामांकन सीजन की अंतिम तिथि से पहले हो जाए।',
        'ऋणी किसानों के लिए नामांकन अनिवार्य और गैर-ऋणी किसानों के लिए स्वैच्छिक है। अंतिम तिथि राज्य और फसल के अनुसार अधिसूचित होती है — खरीफ के लिए आमतौर पर जुलाई के अंत और रबी के लिए दिसंबर के अंत — और उसके बाद आवेदन स्वीकार नहीं होता, चाहे फसल खेत में खड़ी हो।',
        'फसल खराब होने पर 72 घंटे के भीतर बैंक, बीमा कंपनी, जिला कृषि कार्यालय या राष्ट्रीय फसल बीमा हेल्पलाइन को सूचना दें। सर्वेयर नुकसान दर्ज करता है, पंचायत या राजस्व अधिकारी सत्यापन करता है और राज्य का सब्सिडी हिस्सा जारी होने के बाद दावा खाते में आता है। देर से सूचना देना ही दावा कटने की मुख्य वजह है।',
      ],
    },
    {
      id: 'rejections',
      heading_en: 'Why farm applications get rejected — and the fix',
      heading_hi: 'कृषि आवेदन क्यों अस्वीकृत होते हैं — और समाधान',
      paragraphs_en: [
        'Almost every rejection traces back to identity or land-record hygiene rather than policy. A name spelt differently on the Aadhaar and the khata, a bank account that is dormant or not Aadhaar-seeded, a plot whose mutation is still pending, or a joint account where the first holder is not the applicant — each of these stops a DBT credit silently.',
        'The fastest way to diagnose is to check the beneficiary status page first, then the bank passbook, then the land record. If the status shows “payment failed”, the bank has bounced the credit and the branch can tell you why in one visit. If it shows “not found”, the application never reached the beneficiary list and the block agriculture officer or CSC is the right desk.',
      ],
      paragraphs_hi: [
        'लगभग हर अस्वीकृति नीति की नहीं, पहचान या भूमि रिकॉर्ड की सफाई की वजह से होती है। आधार और खाते में नाम की स्पेलिंग अलग, निष्क्रिय या आधार से न जुड़ा बैंक खाता, दाखिल-खारिज लंबित वाला भूखंड, या संयुक्त खाता जिसमें पहला धारक आवेदक नहीं — इनमें से हर कारण डीबीटी राशि चुपचाप रोक देता है।',
        'सबसे तेज तरीका है पहले लाभार्थी स्थिति पेज देखें, फिर पासबुक, फिर भूमि रिकॉर्ड। स्थिति में “payment failed” दिखे तो बैंक ने राशि लौटाई है और शाखा एक ही बार में कारण बता देगी। “Not found” दिखे तो आवेदन लाभार्थी सूची तक पहुंचा ही नहीं और सही जगह ब्लॉक कृषि अधिकारी या सीएससी है।',
      ],
      bullets_en: [
        'Match the name exactly across Aadhaar, bank passbook and land record before applying.',
        'Keep one active, Aadhaar-seeded savings account and use it for every scheme.',
        'Complete eKYC and land seeding in the same season you apply, not after the first payment fails.',
        'For Fasal Bima, enrol before the notified cut-off and keep the premium receipt.',
      ],
      bullets_hi: [
        'आवेदन से पहले आधार, पासबुक और भूमि रिकॉर्ड में नाम बिल्कुल एक जैसा कराएं।',
        'एक सक्रिय, आधार से जुड़ा बचत खाता रखें और हर योजना में वही दें।',
        'ई-केवाईसी और भूमि सीडिंग उसी सीजन में पूरी करें, पहली किस्त फेल होने के बाद नहीं।',
        'फसल बीमा के लिए अधिसूचित अंतिम तिथि से पहले नामांकन करें और प्रीमियम रसीद रखें।',
      ],
    },
  ],
  eligibilityRows: [
    {
      scheme_en: 'PM-Kisan Samman Nidhi',
      scheme_hi: 'पीएम किसान सम्मान निधि',
      who_en: 'Landholding farmer families recorded in state land records, with eKYC complete',
      who_hi: 'राज्य भूमि रिकॉर्ड में दर्ज भूमिधारक किसान परिवार, ई-केवाईसी पूर्ण',
      proof_en: 'Khata/Khesra, Aadhaar, Aadhaar-seeded bank account',
      proof_hi: 'खाता/खसरा, आधार, आधार से जुड़ा बैंक खाता',
      slug: 'pm-kisan-samman-nidhi',
    },
    {
      scheme_en: 'Kisan Credit Card',
      scheme_hi: 'किसान क्रेडिट कार्ड',
      who_en: 'Owner cultivators, tenant farmers, oral lessees, SHGs and dairy/fishery units',
      who_hi: 'भूस्वामी कृषक, बटाईदार, मौखिक पट्टेदार, स्वयं सहायता समूह व डेयरी-मत्स्य इकाइयां',
      proof_en: 'Land record or tenancy proof, crop plan, KYC, no existing default',
      proof_hi: 'भूमि रिकॉर्ड या पट्टा प्रमाण, फसल योजना, केवाईसी, कोई पुराना एनपीए नहीं',
      slug: 'kisan-credit-card-kcc-scheme',
    },
    {
      scheme_en: 'PM Fasal Bima Yojana',
      scheme_hi: 'पीएम फसल बीमा योजना',
      who_en: 'All farmers growing a notified crop in a notified area — loanee and non-loanee',
      who_hi: 'अधिसूचित क्षेत्र में अधिसूचित फसल उगाने वाले सभी किसान — ऋणी व गैर-ऋणी',
      proof_en: 'Sowing certificate, land record, Aadhaar, premium payment receipt',
      proof_hi: 'बुवाई प्रमाण, भूमि रिकॉर्ड, आधार, प्रीमियम भुगतान रसीद',
      slug: 'pm-fasal-bima-yojana-crop-insurance',
    },
  ],
  documents_en: [
    'Aadhaar card with the name spelt exactly as in the bank passbook',
    'Land record — khata/khesra, 7/12 extract, jamabandi or the state equivalent',
    'Aadhaar-seeded savings bank account passbook in the applicant’s name',
    'Passport-size photograph and a mobile number linked to Aadhaar',
    'Sowing certificate or self-declaration of crop area for Fasal Bima',
    'Existing loan account details, if you are a loanee farmer',
    'Caste or income certificate, only where a state top-up scheme asks for it',
  ],
  documents_hi: [
    'आधार कार्ड, जिसमें नाम पासबुक जैसा ही हो',
    'भूमि रिकॉर्ड — खाता/खसरा, 7/12 उतारा, जमाबंदी या राज्य का समकक्ष दस्तावेज',
    'आवेदक के नाम का आधार से जुड़ा बचत बैंक खाता पासबुक',
    'पासपोर्ट साइज फोटो और आधार से लिंक मोबाइल नंबर',
    'फसल बीमा के लिए बुवाई प्रमाण या बोए गए क्षेत्र का स्व-घोषणा पत्र',
    'ऋणी किसान हों तो मौजूदा ऋण खाते का विवरण',
    'जाति या आय प्रमाण पत्र, केवल जहां राज्य की टॉप-अप योजना मांगे',
  ],
  steps_en: [
    'Open the PM-Kisan portal and check whether your name already appears in the beneficiary list.',
    'Complete eKYC with Aadhaar OTP, or at a CSC if the OTP route keeps failing.',
    'Get the khata number seeded by applying through your state land-record portal or the block agriculture office.',
    'For credit, walk into your bank with the land record and crop plan and ask for a KCC limit assessment.',
    'For crop insurance, enrol through the bank, CSC or PMFBY portal before the notified cut-off date.',
    'Save every acknowledgement number and check status once a month during the payment window.',
  ],
  steps_hi: [
    'पीएम किसान पोर्टल खोलकर देखें कि आपका नाम लाभार्थी सूची में है या नहीं।',
    'आधार ओटीपी से ई-केवाईसी पूरी करें, ओटीपी बार-बार फेल हो तो सीएससी पर कराएं।',
    'राज्य के भूमि-रिकॉर्ड पोर्टल या ब्लॉक कृषि कार्यालय से आवेदन देकर खाता संख्या सीड कराएं।',
    'ऋण के लिए भूमि रिकॉर्ड और फसल योजना लेकर बैंक जाएं और केसीसी सीमा आंकलन मांगें।',
    'फसल बीमा के लिए बैंक, सीएससी या पीएमएफबीवाई पोर्टल से अधिसूचित तिथि से पहले नामांकन करें।',
    'हर पावती संख्या संभालकर रखें और भुगतान अवधि में महीने में एक बार स्थिति देखें।',
  ],
  faqs: [
    {
      q_en: 'Can I use a Kisan Credit Card and PM Fasal Bima together?',
      a_en:
        'Yes, they are separate products and are meant to work together: KCC gives the crop loan and PMFBY insures the yield. A farmer who takes a crop loan is enrolled in PMFBY by the lending bank for the notified crop, so check the premium debit and the policy schedule instead of assuming the cover exists.',
      q_hi: 'क्या किसान क्रेडिट कार्ड और पीएम फसल बीमा साथ ले सकते हैं?',
      a_hi:
        'हां, दोनों अलग उत्पाद हैं और साथ चलने के लिए बने हैं: केसीसी फसल ऋण देता है और पीएमएफबीवाई उपज का बीमा करता है। फसल ऋण लेने वाले किसान का नामांकन ऋणदाता बैंक अधिसूचित फसल के लिए करता है, इसलिए कवर मानने के बजाय प्रीमियम डेबिट और पॉलिसी शेड्यूल जांचें।',
    },
    {
      q_en: 'What should I do if the khata or survey number on my farmer scheme application is wrong?',
      a_en:
        'Get the land record corrected first at the patwari or tehsil office, because every scheme ties the benefit to the survey number. Reapply only after the corrected record is reflected online; a mismatch between the application and the land record is rejected at verification even when the farmer is genuinely eligible.',
      q_hi: 'किसान योजना आवेदन में खसरा या सर्वे संख्या गलत हो तो क्या करें?',
      a_hi:
        'पहले पटवारी या तहसील कार्यालय से भूमि रिकॉर्ड ठीक कराएं, क्योंकि हर योजना लाभ को सर्वे संख्या से जोड़ती है। सुधरा रिकॉर्ड ऑनलाइन दिखने के बाद ही दोबारा आवेदन करें; आवेदन और भूमि रिकॉर्ड में अंतर सत्यापन में अस्वीकृत हो जाता है, चाहे किसान सच में पात्र हो।',
    },
    {
      q_en: 'Can tenant farmers and sharecroppers get PM-Kisan?',
      a_en:
        'No. PM-Kisan is limited to landholding families whose names are in the land records, so tenants and sharecroppers are not eligible. They can still get a Kisan Credit Card against a tenancy certificate and can enrol in PM Fasal Bima as non-loanee farmers.',
      q_hi: 'क्या बटाईदार और पट्टेदार किसान पीएम किसान पा सकते हैं?',
      a_hi:
        'नहीं। पीएम किसान केवल उन भूमिधारक परिवारों के लिए है जिनका नाम भूमि रिकॉर्ड में है, इसलिए बटाईदार और पट्टेदार पात्र नहीं हैं। वे पट्टा प्रमाण के आधार पर केसीसी ले सकते हैं और गैर-ऋणी किसान के रूप में फसल बीमा में नामांकन करा सकते हैं।',
    },
    {
      q_en: 'Why has my PM-Kisan instalment stopped this year?',
      a_en:
        'The usual causes are incomplete eKYC, a land-seeding mismatch, a bank account that is dormant or not Aadhaar-seeded, or state verification still pending. Check the beneficiary status page first; the reason code decides whether you need the bank, the CSC or the block agriculture office.',
      q_hi: 'इस साल मेरी पीएम किसान किस्त क्यों रुक गई?',
      a_hi:
        'आम कारण हैं अधूरी ई-केवाईसी, भूमि सीडिंग में गलती, निष्क्रिय या आधार से न जुड़ा बैंक खाता, या राज्य का सत्यापन लंबित होना। पहले लाभार्थी स्थिति पेज देखें; कारण कोड से तय होता है कि बैंक, सीएससी या ब्लॉक कृषि कार्यालय कहां जाना है।',
    },
    {
      q_en: 'What is the real interest rate on a Kisan Credit Card loan?',
      a_en:
        'Short-term crop loans are charged 7% a year, and repaying within the due date earns a 3% prompt repayment incentive from the government, so the effective rate is about 4%. Overdue amounts lose the incentive and attract penal interest.',
      q_hi: 'केसीसी ऋण पर असल ब्याज दर कितनी है?',
      a_hi:
        'अल्पकालिक फसल ऋण पर सालाना 7% ब्याज लगता है और नियत तिथि तक भुगतान करने पर सरकार 3% प्रोत्साहन देती है, जिससे प्रभावी दर लगभग 4% रह जाती है। बकाया राशि पर प्रोत्साहन नहीं मिलता और दंड ब्याज लगता है।',
    },
    {
      q_en: 'Is collateral needed for a Kisan Credit Card?',
      a_en:
        'No collateral is required for crop loans up to ₹2 lakh. Above that limit the bank may ask for land mortgage or a third-party guarantee under its board-approved policy. KCC limits for dairy, fishery and animal husbandry are also covered by the collateral-free route up to the same threshold.',
      q_hi: 'केसीसी के लिए गारंटी जरूरी है?',
      a_hi:
        '₹2 लाख तक के फसल ऋण पर कोई गारंटी नहीं चाहिए। इससे ऊपर बैंक अपनी बोर्ड-स्वीकृत नीति के तहत भूमि बंधक या तीसरे पक्ष की गारंटी मांग सकता है। डेयरी, मत्स्य और पशुपालन की केसीसी सीमा भी इसी सीमा तक बिना गारंटी मिलती है।',
    },
    {
      q_en: 'Does PM Fasal Bima cover every crop?',
      a_en:
        'Only crops and areas notified by the state for that season are covered. If your crop or your village is not in the notification, the premium cannot be accepted. Enrolment also closes on the notified cut-off date, so check the state notification before the season starts.',
      q_hi: 'क्या पीएम फसल बीमा हर फसल को कवर करता है?',
      a_hi:
        'केवल वही फसलें और क्षेत्र कवर होते हैं जो राज्य ने उस सीजन के लिए अधिसूचित किए हैं। यदि आपकी फसल या गांव अधिसूचना में नहीं है तो प्रीमियम स्वीकार नहीं होगा। नामांकन अधिसूचित अंतिम तिथि पर बंद हो जाता है, इसलिए सीजन शुरू होने से पहले राज्य की अधिसूचना देखें।',
    },
    {
      q_en: 'Do I have to apply separately for PM-Kisan, KCC and Fasal Bima?',
      a_en:
        'Yes, they are three separate applications on three different systems. PM-Kisan is registered on pmkisan.gov.in or at a CSC, the credit card is sanctioned by your bank branch, and crop insurance is enrolled through the bank, a CSC or the PMFBY portal.',
      q_hi: 'क्या पीएम किसान, केसीसी और फसल बीमा के लिए अलग-अलग आवेदन करने होंगे?',
      a_hi:
        'हां, ये तीन अलग प्रणालियों पर तीन अलग आवेदन हैं। पीएम किसान का पंजीकरण pmkisan.gov.in या सीएससी पर होता है, क्रेडिट कार्ड आपकी बैंक शाखा स्वीकृत करती है, और फसल बीमा बैंक, सीएससी या पीएमएफबीवाई पोर्टल से कराया जाता है।',
    },
  ],
  keywords: [
    'farmer schemes 2026',
    'pm kisan status check',
    'pm kisan ekyc last date',
    'kisan credit card interest rate',
    'kcc loan 3 lakh',
    'pm fasal bima premium 2 percent',
    'fasal bima claim status',
    'kisan yojana list',
    'किसान योजना 2026',
    'पीएम किसान स्थिति',
    'केसीसी ऋण',
    'फसल बीमा दावा',
  ],
  sources: [
    {
      name: 'PM-Kisan Samman Nidhi — beneficiary corner',
      authority: 'Ministry of Agriculture & Farmers Welfare',
      url: 'https://pmkisan.gov.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'Pradhan Mantri Fasal Bima Yojana portal',
      authority: 'Ministry of Agriculture & Farmers Welfare',
      url: 'https://pmfby.gov.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'Kisan Credit Card guidelines and interest subvention',
      authority: 'Department of Agriculture & Farmers Welfare',
      url: 'https://agriwelfare.gov.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'Collateral-free agricultural loan framework',
      authority: 'Reserve Bank of India',
      url: 'https://www.rbi.org.in',
      verificationDate: '2026-12-07',
    },
  ],
};
