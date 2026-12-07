import { CategoryContent } from '@/types';

export const EMPLOYMENT_CONTENT: CategoryContent = {
  h1_en: 'Skills & Employment Schemes',
  h1_hi: 'कौशल विकास व स्वरोजगार योजनाएं',
  seoTitle_en: 'Employment Schemes 2026: PMEGP Subsidy & Mudra',
  seoTitle_hi: 'रोजगार योजना 2026: पीएमईजीपी सब्सिडी व मुद्रा',
  metaDescription_en:
    'PMEGP 15%–35% margin money subsidy, MUDRA loans up to ₹20 lakh, PM SVANidhi ₹50,000 for street vendors, PM Vishwakarma ₹15,000 toolkit and MGNREGA 100 days — who qualifies and what to file.',
  metaDescription_hi:
    'पीएमईजीपी में 15%–35% मार्जिन मनी सब्सिडी, मुद्रा ऋण ₹20 लाख तक, रेहड़ी विक्रेताओं के लिए पीएम स्वनिधि ₹50,000, पीएम विश्वकर्मा ₹15,000 टूलकिट और मनरेगा 100 दिन — कौन पात्र और क्या देना है।',
  lastUpdated: 'December 2026',
  intro_en: [
    'Employment schemes are not one programme but a ladder, and most people apply at the wrong rung. At the bottom is wage employment — MGNREGA guarantees 100 days of work on demand. Above it is working capital for someone already selling something — PM SVANidhi for street vendors. Above that are micro-enterprise loans under MUDRA, and at the top are subsidised project loans under PMEGP, where the government pays a part of the project cost.',
    'The difference is not just the amount, it is the paperwork and the repayment. MGNREGA pays wages and never asks for a loan application. MUDRA is a loan you repay in full with interest. PMEGP gives a margin money subsidy, but only after you have been to EDP training, set up the unit and serviced the loan for the lock-in period.',
    'PM Vishwakarma sits beside this ladder, not on it. It is a package for people already working in eighteen traditional trades — a toolkit voucher, skill training with a stipend, a collateral-free loan at a concessional rate and marketing support — and it requires verification of the trade by the panchayat or urban local body.',
  ],
  intro_hi: [
    'रोजगार योजनाएं एक कार्यक्रम नहीं, एक सीढ़ी हैं, और ज्यादातर लोग गलत पायदान पर आवेदन करते हैं। सबसे नीचे मजदूरी वाला रोजगार है — मनरेगा मांग पर 100 दिन काम की गारंटी देता है। उसके ऊपर उस व्यक्ति के लिए कार्यशील पूंजी है जो पहले से कुछ बेच रहा है — रेहड़ी विक्रेताओं के लिए पीएम स्वनिधि। उससे ऊपर मुद्रा के तहत सूक्ष्म उद्यम ऋण, और सबसे ऊपर पीएमईजीपी के तहत सब्सिडी वाला परियोजना ऋण, जिसमें सरकार परियोजना लागत का एक हिस्सा देती है।',
    'अंतर केवल राशि का नहीं, कागजी काम और भुगतान का भी है। मनरेगा मजदूरी देता है और कभी ऋण आवेदन नहीं मांगता। मुद्रा वह ऋण है जो ब्याज सहित पूरा चुकाना होता है। पीएमईजीपी मार्जिन मनी सब्सिडी देता है, लेकिन तभी जब आपने ईडीपी प्रशिक्षण लिया हो, इकाई लगाई हो और लॉक-इन अवधि तक ऋण की सेवा की हो।',
    'पीएम विश्वकर्मा इस सीढ़ी के बगल में है, उस पर नहीं। यह अठारह पारंपरिक ट्रेडों में पहले से काम करने वालों के लिए पैकेज है — टूलकिट वाउचर, मानदेय सहित कौशल प्रशिक्षण, रियायती दर पर बिना गारंटी ऋण और विपणन सहायता — और इसमें पंचायत या शहरी स्थानीय निकाय से ट्रेड का सत्यापन जरूरी है।',
  ],
  stats: [
    { value_en: '15% – 35%', value_hi: '15% – 35%', label_en: 'PMEGP margin money subsidy, higher for rural and special category', label_hi: 'पीएमईजीपी मार्जिन मनी सब्सिडी, ग्रामीण व विशेष श्रेणी के लिए अधिक' },
    { value_en: '₹50 lakh', value_hi: '₹50 लाख', label_en: 'Maximum PMEGP project cost in manufacturing (₹20 lakh for service)', label_hi: 'विनिर्माण में अधिकतम पीएमईजीपी परियोजना लागत (सेवा में ₹20 लाख)' },
    { value_en: '₹20 lakh', value_hi: '₹20 लाख', label_en: 'Collateral-free MUDRA loan limit for micro enterprises', label_hi: 'सूक्ष्म उद्यमों के लिए बिना गारंटी मुद्रा ऋण सीमा' },
    { value_en: '100 days', value_hi: '100 दिन', label_en: 'Guaranteed MGNREGA wage employment per household per year', label_hi: 'प्रति परिवार प्रति वर्ष गारंटीड मनरेगा मजदूरी रोजगार' },
  ],
  sections: [
    {
      id: 'ladder',
      heading_en: 'Pick the right rung: wage work, working capital, micro loan or subsidy',
      heading_hi: 'सही पायदान चुनें: मजदूरी, कार्यशील पूंजी, सूक्ष्म ऋण या सब्सिडी',
      paragraphs_en: [
        'If you have no capital and no stock, MGNREGA is the starting point. A job card is issued by the gram panchayat, work must be provided within fifteen days of a written demand, and the wage is paid into the bank account. If work is not provided, the state owes an unemployment allowance.',
        'If you already sell something — vegetables, clothes, food — PM SVANidhi gives working capital in rising steps: ₹10,000, then ₹20,000, then ₹50,000, each unlocked by repaying the previous loan. Interest subsidy and digital-transaction cashback reduce the effective cost further.',
        'If you want to start or expand a small unit beyond that, MUDRA provides a collateral-free loan up to ₹20 lakh under its Shishu, Kishore and Tarun categories. PMEGP is different again: it is a bank loan plus a government subsidy on the project cost, so the effective debt is smaller, but the process is longer.',
      ],
      paragraphs_hi: [
        'यदि पूंजी और माल दोनों नहीं है, तो शुरुआत मनरेगा से होती है। जॉब कार्ड ग्राम पंचायत जारी करती है, लिखित मांग के पंद्रह दिन के भीतर काम देना जरूरी है और मजदूरी बैंक खाते में आती है। काम न देने पर राज्य पर बेरोजगारी भत्ता बकाया होता है।',
        'यदि आप पहले से कुछ बेच रहे हैं — सब्जी, कपड़े, खाना — तो पीएम स्वनिधि बढ़ती किस्तों में कार्यशील पूंजी देता है: ₹10,000, फिर ₹20,000, फिर ₹50,000, हर अगली राशि पिछला ऋण चुकाने पर खुलती है। ब्याज सब्सिडी और डिजिटल लेनदेन कैशबैक प्रभावी लागत और कम कर देते हैं।',
        'इससे आगे छोटी इकाई शुरू या बढ़ानी हो तो मुद्रा शिशु, किशोर और तरुण श्रेणियों में ₹20 लाख तक बिना गारंटी ऋण देता है। पीएमईजीपी फिर अलग है: यह बैंक ऋण के साथ परियोजना लागत पर सरकारी सब्सिडी है, इसलिए असल कर्ज कम होता है, लेकिन प्रक्रिया लंबी।',
      ],
    },
    {
      id: 'pmegp',
      heading_en: 'PMEGP: the subsidy slabs and the own-contribution rule',
      heading_hi: 'पीएमईजीपी: सब्सिडी स्लैब और अपने अंशदान का नियम',
      paragraphs_en: [
        'The margin money subsidy is 15% of project cost for general category applicants in urban areas, 25% for general category in rural areas, 25% for special category — SC, ST, OBC, women, ex-servicemen, physically disabled, minorities and NER applicants — in urban areas, and 35% for special category in rural areas.',
        'Project cost is capped at ₹50 lakh for manufacturing and ₹20 lakh for service or trading units. The beneficiary contributes 10% of the project cost in the general category and 5% in the special category, with the bank financing the rest, and the subsidy is kept in a separate account and adjusted after the lock-in period.',
        'Applicants must be at least 18 years old, and for projects above ₹10 lakh in manufacturing the applicant needs at least class 8 education. Only new units are financed — an existing unit cannot be refinanced under PMEGP — and the applicant must complete Entrepreneurship Development Programme training before the subsidy is released.',
      ],
      paragraphs_hi: [
        'मार्जिन मनी सब्सिडी शहरी क्षेत्र में सामान्य श्रेणी के लिए परियोजना लागत का 15%, ग्रामीण क्षेत्र में सामान्य श्रेणी के लिए 25%, शहरी में विशेष श्रेणी — अनुसूचित जाति, अनुसूचित जनजाति, ओबीसी, महिला, पूर्व सैनिक, दिव्यांग, अल्पसंख्यक व पूर्वोत्तर क्षेत्र — के लिए 25% और ग्रामीण में विशेष श्रेणी के लिए 35% है।',
        'परियोजना लागत विनिर्माण में ₹50 लाख और सेवा या व्यापार इकाई में ₹20 लाख तक सीमित है। लाभार्थी सामान्य श्रेणी में 10% और विशेष श्रेणी में 5% अंशदान देता है, शेष बैंक वित्तपोषित करता है, और सब्सिडी अलग खाते में रखकर लॉक-इन अवधि के बाद समायोजित की जाती है।',
        'आवेदक की आयु कम से कम 18 वर्ष होनी चाहिए और विनिर्माण में ₹10 लाख से ऊपर की परियोजना के लिए कम से कम कक्षा 8 पास होना जरूरी है। वित्तपोषण केवल नई इकाइयों का होता है — मौजूदा इकाई पीएमईजीपी में पुनर्वित्त नहीं हो सकती — और सब्सिडी जारी होने से पहले उद्यमिता विकास कार्यक्रम का प्रशिक्षण पूरा करना होता है।',
      ],
    },
    {
      id: 'vishwakarma',
      heading_en: 'PM Vishwakarma: eighteen trades and the ₹15,000 toolkit voucher',
      heading_hi: 'पीएम विश्वकर्मा: अठारह ट्रेड और ₹15,000 का टूलकिट वाउचर',
      paragraphs_en: [
        'The scheme covers artisans and craftspeople in eighteen trades, including carpenter, boat maker, armourer, blacksmith, hammer and tool kit maker, locksmith, goldsmith, potter, sculptor, cobbler, mason, basket maker, doll and toy maker, barber, garland maker, washerman, tailor and fishing net maker.',
        'Registered beneficiaries get skill training with a ₹500 daily stipend, a ₹15,000 toolkit e-voucher, a collateral-free loan of ₹1 lakh in the first tranche and ₹2 lakh in the second at a 5% concessional interest rate, plus digital transaction incentives and marketing support.',
        'Registration happens at the gram panchayat or urban local body through a verification process, so a family artisan who has never registered the trade will need local proof of the work — photographs, tools, customer statements or a trade association certificate. Once verified, the artisan receives a PM Vishwakarma certificate and ID card.',
      ],
      paragraphs_hi: [
        'योजना अठारह ट्रेडों के कारीगरों और शिल्पकारों को कवर करती है, जिनमें बढ़ई, नाव निर्माता, शस्त्रकार, लोहार, हथौड़ा व टूलकिट निर्माता, ताला बनाने वाला, सुनार, कुम्हार, मूर्तिकार, मोची, राजमिस्त्री, टोकरी निर्माता, गुड़िया व खिलौना निर्माता, नाई, मालाकार, धोबी, दर्जी और मछली जाल निर्माता शामिल हैं।',
        'पंजीकृत लाभार्थियों को ₹500 दैनिक मानदेय सहित कौशल प्रशिक्षण, ₹15,000 का टूलकिट ई-वाउचर, पहली किस्त में ₹1 लाख और दूसरी में ₹2 लाख का बिना गारंटी ऋण 5% रियायती ब्याज पर, साथ में डिजिटल लेनदेन प्रोत्साहन और विपणन सहायता मिलती है।',
        'पंजीकरण ग्राम पंचायत या शहरी स्थानीय निकाय में सत्यापन प्रक्रिया से होता है, इसलिए जिस पारिवारिक कारीगर ने कभी ट्रेड पंजीकृत नहीं कराया, उसे काम का स्थानीय प्रमाण देना होगा — फोटो, औजार, ग्राहक के बयान या ट्रेड एसोसिएशन का प्रमाण पत्र। सत्यापन के बाद कारीगर को पीएम विश्वकर्मा प्रमाण पत्र और आईडी कार्ड मिलता है।',
      ],
    },
    {
      id: 'mgnrega',
      heading_en: 'MGNREGA: job card, 100 days and the unemployment allowance',
      heading_hi: 'मनरेगा: जॉब कार्ड, 100 दिन और बेरोजगारी भत्ता',
      paragraphs_en: [
        'MGNREGA is a legal right, not a scheme that can be refused for want of funds. Every rural household can get a job card, and once a written demand is made the panchayat must provide work within fifteen days. The guarantee is 100 days of unskilled manual work per household per year, and the wage rate is notified by the state, ranging roughly from ₹234 to ₹374 a day.',
        'Wages must be paid within fifteen days of the work being done, directly into the bank or post office account. If work is not provided in time, the state must pay an unemployment allowance at one-third of the wage for the first thirty days and one-half thereafter.',
        'Attendance is recorded through the National Mobile Monitoring System with geo-tagged photographs, so a muster that exists only on paper can now be detected. Workers should check their own attendance on the NREGA portal and raise a grievance if days are missing.',
      ],
      paragraphs_hi: [
        'मनरेगा कानूनी अधिकार है, ऐसी योजना नहीं जिसे फंड के अभाव में मना किया जा सके। हर ग्रामीण परिवार जॉब कार्ड ले सकता है, और लिखित मांग के बाद पंचायत को पंद्रह दिन के भीतर काम देना होता है। गारंटी प्रति परिवार प्रति वर्ष 100 दिन अकुशल शारीरिक श्रम की है, और मजदूरी दर राज्य अधिसूचित करता है, लगभग ₹234 से ₹374 प्रतिदिन।',
        'मजदूरी काम होने के पंद्रह दिन के भीतर सीधे बैंक या डाकघर खाते में देनी होती है। समय पर काम न देने पर राज्य को पहले तीस दिन के लिए मजदूरी का एक-तिहाई और उसके बाद आधा बेरोजगारी भत्ता देना होता है।',
        'उपस्थिति राष्ट्रीय मोबाइल मॉनिटरिंग सिस्टम से जियो-टैग फोटो के साथ दर्ज होती है, इसलिए केवल कागज पर चलने वाला मस्टर अब पकड़ा जा सकता है। श्रमिकों को नरेगा पोर्टल पर अपनी उपस्थिति देखनी चाहिए और दिन गायब होने पर शिकायत दर्ज करनी चाहिए।',
      ],
    },
  ],
  eligibilityRows: [
    {
      scheme_en: 'PMEGP',
      scheme_hi: 'पीएमईजीपी',
      who_en: 'Any Indian above 18 setting up a new micro-enterprise; special category gets higher subsidy',
      who_hi: '18 से अधिक कोई भी भारतीय जो नई सूक्ष्म इकाई लगा रहा हो; विशेष श्रेणी को अधिक सब्सिडी',
      proof_en: 'Aadhaar, project report, caste/category certificate, EDP training, bank KYC',
      proof_hi: 'आधार, परियोजना रिपोर्ट, जाति/श्रेणी प्रमाण, ईडीपी प्रशिक्षण, बैंक केवाईसी',
      slug: 'pmegp-prime-minister-employment-generation-programme',
    },
    {
      scheme_en: 'PM MUDRA Yojana',
      scheme_hi: 'पीएम मुद्रा योजना',
      who_en: 'Non-farm micro and small enterprises needing a collateral-free loan up to ₹20 lakh',
      who_hi: 'गैर-कृषि सूक्ष्म व लघु उद्यम, जिन्हें ₹20 लाख तक बिना गारंटी ऋण चाहिए',
      proof_en: 'Aadhaar, business proof, bank statement, quotation or business plan',
      proof_hi: 'आधार, व्यवसाय प्रमाण, बैंक स्टेटमेंट, कोटेशन या व्यवसाय योजना',
      slug: 'pm-mudra-yojana-business-loan',
    },
    {
      scheme_en: 'PM SVANidhi',
      scheme_hi: 'पीएम स्वनिधि',
      who_en: 'Street vendors with a certificate of vending or a letter of recommendation from the ULB',
      who_hi: 'वेंडिंग प्रमाण पत्र या शहरी स्थानीय निकाय की सिफारिश पत्र वाले रेहड़ी विक्रेता',
      proof_en: 'Aadhaar, vending certificate, bank account, mobile number',
      proof_hi: 'आधार, वेंडिंग प्रमाण पत्र, बैंक खाता, मोबाइल नंबर',
      slug: 'pm-swanidhi-street-vendor-loan',
    },
    {
      scheme_en: 'PM Vishwakarma',
      scheme_hi: 'पीएम विश्वकर्मा',
      who_en: 'Artisans and craftspeople working in one of the 18 listed traditional trades',
      who_hi: 'अठारह सूचीबद्ध पारंपरिक ट्रेडों में से किसी में काम करने वाले कारीगर व शिल्पकार',
      proof_en: 'Aadhaar, trade verification by panchayat/ULB, bank account, photograph',
      proof_hi: 'आधार, पंचायत/यूएलबी से ट्रेड सत्यापन, बैंक खाता, फोटो',
      slug: 'pm-vishwakarma-yojana-artisan-support',
    },
    {
      scheme_en: 'MGNREGA',
      scheme_hi: 'मनरेगा',
      who_en: 'Any rural household willing to do unskilled manual work',
      who_hi: 'अकुशल शारीरिक श्रम करने को तैयार कोई भी ग्रामीण परिवार',
      proof_en: 'Job card, Aadhaar, bank or post office account, residence proof',
      proof_hi: 'जॉब कार्ड, आधार, बैंक या डाकघर खाता, निवास प्रमाण',
      slug: 'mgnrega-job-card-list-online-apply',
    },
  ],
  documents_en: [
    'Aadhaar card of the applicant and, for a group loan, of every member',
    'Proof of the trade, business or vending activity',
    'Project report or quotation for the machinery, stock or equipment',
    'Caste, category or disability certificate for the higher subsidy slab',
    'Bank account with KYC complete and no existing default',
    'Passport-size photographs and address proof',
    'Job card and residence proof, for MGNREGA',
    'EDP training certificate, for PMEGP subsidy release',
  ],
  documents_hi: [
    'आवेदक का आधार कार्ड और समूह ऋण में हर सदस्य का आधार',
    'ट्रेड, व्यवसाय या वेंडिंग गतिविधि का प्रमाण',
    'मशीन, स्टॉक या उपकरण के लिए परियोजना रिपोर्ट या कोटेशन',
    'अधिक सब्सिडी स्लैब के लिए जाति, श्रेणी या दिव्यांगता प्रमाण पत्र',
    'केवाईसी पूर्ण बैंक खाता, जिस पर कोई मौजूदा डिफॉल्ट न हो',
    'पासपोर्ट साइज फोटो और पता प्रमाण',
    'मनरेगा के लिए जॉब कार्ड और निवास प्रमाण',
    'पीएमईजीपी सब्सिडी जारी कराने के लिए ईडीपी प्रशिक्षण प्रमाण पत्र',
  ],
  steps_en: [
    'Decide which rung fits: wage work, working capital, a micro loan or a subsidised project.',
    'For MGNREGA, apply for a job card at the gram panchayat and submit a written work demand.',
    'For SVANidhi, get the vending certificate from the urban local body and apply on the portal.',
    'For MUDRA, approach the bank with a quotation and a simple business plan.',
    'For PMEGP, file the online application, complete EDP training and then approach the bank.',
    'For Vishwakarma, register at the panchayat or ULB and complete trade verification.',
  ],
  steps_hi: [
    'तय करें कौन सा पायदान उपयुक्त है: मजदूरी, कार्यशील पूंजी, सूक्ष्म ऋण या सब्सिडी वाली परियोजना।',
    'मनरेगा के लिए ग्राम पंचायत में जॉब कार्ड के लिए आवेदन करें और लिखित काम की मांग दें।',
    'स्वनिधि के लिए शहरी स्थानीय निकाय से वेंडिंग प्रमाण पत्र लें और पोर्टल पर आवेदन करें।',
    'मुद्रा के लिए कोटेशन और सरल व्यवसाय योजना लेकर बैंक जाएं।',
    'पीएमईजीपी के लिए ऑनलाइन आवेदन करें, ईडीपी प्रशिक्षण पूरा करें और फिर बैंक जाएं।',
    'विश्वकर्मा के लिए पंचायत या यूएलबी में पंजीकरण कराएं और ट्रेड सत्यापन पूरा करें।',
  ],
  faqs: [
    {
      q_en: 'Is EDP training compulsory before the PMEGP subsidy is released?',
      a_en:
        'Yes. The margin money is adjusted into the loan account only after the beneficiary completes the Entrepreneurship Development Programme training arranged by KVIC, KVIB or the District Industries Centre. The subsidy is kept in a TDR until then, so skipping the training delays the benefit rather than the loan.',
      q_hi: 'पीएमईजीपी सब्सिडी मिलने से पहले ईडीपी प्रशिक्षण अनिवार्य है?',
      a_hi:
        'हां। मार्जिन मनी ऋण खाते में तभी समायोजित होती है जब लाभार्थी केवीआईसी, केवीआईबी या जिला उद्योग केंद्र द्वारा कराए गए उद्यमिता विकास कार्यक्रम का प्रशिक्षण पूरा कर ले। तब तक सब्सिडी टीडीआर में रहती है, इसलिए प्रशिक्षण छोड़ने से ऋण नहीं, लाभ में देरी होती है।',
    },
    {
      q_en: 'When can a street vendor get the second PM SVANidhi loan?',
      a_en:
        'After the first loan is repaid on time, the vendor can apply for the next cycle at a higher limit — the scheme steps up from ₹10,000 to ₹20,000 and then ₹50,000. Repayment behaviour and the digital transaction record decide the enhancement, so keep taking payments on the QR code and repay before the due date.',
      q_hi: 'रेहड़ी विक्रेता दूसरा पीएम स्वनिधि ऋण कब ले सकता है?',
      a_hi:
        'पहला ऋण समय पर चुकाने के बाद विक्रेता अगले चक्र में अधिक सीमा पर आवेदन कर सकता है — योजना ₹10,000 से ₹20,000 और फिर ₹50,000 तक बढ़ती है। भुगतान व्यवहार और डिजिटल लेनदेन रिकॉर्ड ही वृद्धि तय करते हैं, इसलिए क्यूआर कोड पर भुगतान लेते रहें और तारीख से पहले चुकाएं।',
    },
    {
      q_en: 'What is the difference between MUDRA and PMEGP?',
      a_en:
        'MUDRA is a plain collateral-free loan up to ₹20 lakh that you repay in full with interest. PMEGP is a bank loan with a government margin money subsidy of 15% to 35% of project cost, so you borrow less overall — but it requires a new unit, a project report and EDP training.',
      q_hi: 'मुद्रा और पीएमईजीपी में क्या अंतर है?',
      a_hi:
        'मुद्रा ₹20 लाख तक का सामान्य बिना गारंटी ऋण है जिसे ब्याज सहित पूरा चुकाना होता है। पीएमईजीपी बैंक ऋण के साथ परियोजना लागत पर 15% से 35% सरकारी मार्जिन मनी सब्सिडी है, इसलिए कुल कर्ज कम होता है — लेकिन इसमें नई इकाई, परियोजना रिपोर्ट और ईडीपी प्रशिक्षण जरूरी है।',
    },
    {
      q_en: 'Can an existing business get a PMEGP subsidy?',
      a_en:
        'No. PMEGP finances only new units. An existing unit cannot be refinanced or expanded under the scheme. A running business should look at MUDRA or a normal bank loan instead.',
      q_hi: 'क्या मौजूदा व्यवसाय को पीएमईजीपी सब्सिडी मिल सकती है?',
      a_hi:
        'नहीं। पीएमईजीपी केवल नई इकाइयों का वित्तपोषण करता है। मौजूदा इकाई को योजना में पुनर्वित्त या विस्तार नहीं मिल सकता। चल रहा व्यवसाय मुद्रा या सामान्य बैंक ऋण देखे।',
    },
    {
      q_en: 'How much can a street vendor get under PM SVANidhi?',
      a_en:
        'The first loan is ₹10,000, the second ₹20,000 after repaying the first, and the third ₹50,000 after repaying the second. Interest subsidy and cashback for digital transactions are additional, and the loan is collateral-free.',
      q_hi: 'पीएम स्वनिधि में रेहड़ी विक्रेता को कितना मिल सकता है?',
      a_hi:
        'पहला ऋण ₹10,000, पहला चुकाने पर दूसरा ₹20,000 और दूसरा चुकाने पर तीसरा ₹50,000। ब्याज सब्सिडी और डिजिटल लेनदेन का कैशबैक अतिरिक्त है, और ऋण बिना गारंटी है।',
    },
    {
      q_en: 'Is PM Vishwakarma only for people with a registered workshop?',
      a_en:
        'No, but the trade has to be verified by the gram panchayat or urban local body. Artisans working from home or on site can register; the verification is about proving you actually work in one of the eighteen listed trades, not about owning premises.',
      q_hi: 'क्या पीएम विश्वकर्मा केवल पंजीकृत कारखाना वालों के लिए है?',
      a_hi:
        'नहीं, लेकिन ट्रेड का सत्यापन ग्राम पंचायत या शहरी स्थानीय निकाय से कराना होगा। घर या साइट पर काम करने वाले कारीगर भी पंजीकरण करा सकते हैं; सत्यापन यह साबित करने के लिए है कि आप अठारह सूचीबद्ध ट्रेडों में से किसी में वास्तव में काम करते हैं, परिसर का मालिक होना जरूरी नहीं।',
    },
    {
      q_en: 'What happens if MGNREGA work is not given within 15 days?',
      a_en:
        'The state must pay an unemployment allowance — one-third of the wage rate for the first thirty days and one-half for the remaining period. Raise the demand in writing and keep the acknowledgement; a verbal request cannot be used to claim the allowance.',
      q_hi: '15 दिन में मनरेगा काम न मिले तो क्या होता है?',
      a_hi:
        'राज्य को बेरोजगारी भत्ता देना होता है — पहले तीस दिन के लिए मजदूरी दर का एक-तिहाई और शेष अवधि के लिए आधा। मांग लिखित में दें और पावती रखें; मौखिक अनुरोध पर भत्ता नहीं मिलता।',
    },
  ],
  keywords: [
    'pmegp subsidy percentage',
    'pmegp apply online 2026',
    'mudra loan 20 lakh',
    'pm svanidhi third loan 50000',
    'pm vishwakarma registration',
    'mgnrega job card apply',
    'रोजगार योजना 2026',
    'पीएमईजीपी सब्सिडी',
    'मुद्रा ऋण',
    'पीएम विश्वकर्मा पंजीकरण',
  ],
  sources: [
    {
      name: 'PMEGP — official application portal',
      authority: 'KVIC / Ministry of MSME',
      url: 'https://www.kviconline.gov.in/pmegpeportal',
      verificationDate: '2026-12-07',
    },
    {
      name: 'Pradhan Mantri MUDRA Yojana',
      authority: 'MUDRA Ltd / Department of Financial Services',
      url: 'https://www.mudra.org.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'PM SVANidhi',
      authority: 'Ministry of Housing & Urban Affairs',
      url: 'https://pmsvanidhi.mohua.gov.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'PM Vishwakarma',
      authority: 'Ministry of MSME',
      url: 'https://pmvishwakarma.gov.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'MGNREGA — public data and job card services',
      authority: 'Ministry of Rural Development',
      url: 'https://nrega.nic.in',
      verificationDate: '2026-12-07',
    },
  ],
};
