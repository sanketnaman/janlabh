export interface JharkhandSchemeItem {
  id: string;
  anchor: string;
  title_en: string;
  title_hi: string;
  intro_en: string;
  intro_hi: string;
  paras_en: { label: string; text: string }[];
  paras_hi: { label: string; text: string }[];
  internalHref?: string;
}

export const JHARKHAND_PAGE_COPY = {
  slug: 'jharkhand-government-schemes-list-pdf-download',
  h1_en: 'Jharkhand Government Schemes List 2026: Amount, Eligibility & How to Apply',
  h1_hi: 'झारखंड सरकारी योजना लिस्ट 2026: कितना पैसा, कौन पात्र, आवेदन कैसे करें',
  lastChecked_en: 'Last checked: December 18, 2026',
  lastChecked_hi: 'आखिरी बार जाँचा गया: 18 दिसंबर 2026',
  opening_en: [
    "Most people lose out on a scheme for one of two reasons. They don't know it exists, or they apply at the wrong place.",
    'This page lists the main welfare schemes run by the Government of Jharkhand with the amount, who can apply, the documents to carry and the official portal for each. Amounts are taken from the official portal of the scheme, and the last checked date is shown above. Use the comparison table below to find your scheme in one view.',
  ],
  opening_hi: [
    'योजना का लाभ ज़्यादातर लोगों से दो वजहों से छूटता है। या तो उन्हें पता ही नहीं होता कि ऐसी कोई योजना है, या वे आवेदन गलत जगह कर देते हैं।',
    'इस पेज पर झारखंड सरकार की मुख्य कल्याणकारी योजनाएँ राशि, पात्रता, दस्तावेज़ और आधिकारिक पोर्टल के साथ दी गई हैं। राशि योजना के आधिकारिक पोर्टल से ली गई है, और आखिरी जाँच की तारीख ऊपर लिखी है। नीचे दी तुलना तालिका से अपनी योजना एक नज़र में ढूँढ़ें।',
  ],
  whichHeading_en: 'Which scheme is for you',
  whichHeading_hi: 'कौन सी योजना आपके लिए है',
  whichHeaders_en: ['If you are', 'Look at'] as const,
  whichHeaders_hi: ['आप कौन हैं', 'कौन सी योजना देखें'] as const,
  whichRows: [
    {
      anchor: 'maiya-samman',
      ifYouAre_en: 'A woman aged 18 to 50',
      lookAt_en: 'Maiya Samman Yojana',
      ifYouAre_hi: '18 से 50 वर्ष की महिला',
      lookAt_hi: 'मंईयां सम्मान योजना',
    },
    {
      anchor: 'abua-awas',
      ifYouAre_en: 'Living in a kutcha house in a village',
      lookAt_en: 'Abua Awas Yojana',
      ifYouAre_hi: 'गाँव में कच्चे घर में रहने वाले',
      lookAt_hi: 'अबुआ आवास योजना',
    },
    {
      anchor: 'sarvjan-pension',
      ifYouAre_en: 'Older, widowed or disabled',
      lookAt_en: 'Sarvjan Pension Yojana',
      ifYouAre_hi: 'बुज़ुर्ग, विधवा या दिव्यांग',
      lookAt_hi: 'सर्वजन पेंशन योजना',
    },
    {
      anchor: 'guruji-student-credit-card',
      ifYouAre_en: 'A student going for a diploma or degree',
      lookAt_en: 'Guruji Student Credit Card',
      ifYouAre_hi: 'डिप्लोमा या डिग्री करने वाले छात्र',
      lookAt_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड',
    },
    {
      anchor: 'krishi-rin-mafi',
      ifYouAre_en: 'A farmer with a KCC loan',
      lookAt_en: 'Krishi Rin Mafi Yojana',
      ifYouAre_hi: 'KCC ऋण वाले किसान',
      lookAt_hi: 'कृषि ऋण माफी योजना',
    },
    {
      anchor: 'birsa-fasal-bima',
      ifYouAre_en: 'A farmer worried about crop loss',
      lookAt_en: 'Birsa Fasal Bima Yojana',
      ifYouAre_hi: 'फसल नुकसान की चिंता वाले किसान',
      lookAt_hi: 'बिरसा फसल बीमा योजना',
    },
    {
      anchor: 'savitribai-phule-kishori-samriddhi',
      ifYouAre_en: 'A girl studying in Class 8 to 12',
      lookAt_en: 'Savitribai Phule Kishori Samriddhi Yojana',
      ifYouAre_hi: 'कक्षा 8 से 12 में पढ़ने वाली छात्रा',
      lookAt_hi: 'सावित्रीबाई फुले किशोरी समृद्धि योजना',
    },
    {
      anchor: 'mukhyamantri-kanyadan',
      ifYouAre_en: 'Getting a daughter married',
      lookAt_en: 'Mukhyamantri Kanyadan Yojana',
      ifYouAre_hi: 'बेटी की शादी करने वाले',
      lookAt_hi: 'मुख्यमंत्री कन्यादान योजना',
    },
    {
      anchor: 'green-ration-card',
      ifYouAre_en: 'Short of ration',
      lookAt_en: 'Green Ration Card',
      ifYouAre_hi: 'राशन की ज़रूरत वाले परिवार',
      lookAt_hi: 'हरा राशन कार्ड',
    },
    {
      anchor: 'e-kalyan',
      ifYouAre_en: 'A student needing a scholarship',
      lookAt_en: 'E-Kalyan',
      ifYouAre_hi: 'छात्रवृत्ति चाहने वाले छात्र',
      lookAt_hi: 'ई-कल्याण',
    },
  ],
  schemes: [
    {
      id: 'maiya-samman',
      anchor: 'maiya-samman',
      title_en: 'Maiya Samman Yojana',
      title_hi: 'मंईयां सम्मान योजना',
      intro_en: "Monthly cash support of ₹2,500 for women, paid straight into the woman's own bank account.",
      intro_hi: 'महिलाओं को हर महीने ₹2,500 की आर्थिक सहायता, जो सीधे महिला के अपने बैंक खाते में जाती है।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'You must be a resident of Jharkhand. At the time of applying you must have completed 18 years and be under 50. You need an Aadhaar card, and an Aadhaar-linked single bank account, because the money is paid only into that kind of account. Your family must hold one of these ration cards: Antyodaya Anna Yojana (yellow), Priority Household (pink), K-Oil (white), or the separate green card.',
        },
        {
          label: 'Where to apply.',
          text: 'Camps held in your panchayat or ward and at block/circle offices. The official portal is mmmsy.jharkhand.gov.in, which has no public online application.',
        },
        {
          label: 'What you get.',
          text: '₹2,500 a month, sent by the 15th of each month by direct bank transfer. The money goes only to an Aadhaar-linked single bank account opened in the woman\'s own name.',
        },
        {
          label: 'What trips people up.',
          text: 'The single biggest reason the money does not arrive is the bank account. The account has to be Aadhaar-linked and seeded for DBT, not just linked for KYC.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'आप झारखंड की निवासी हों। आवेदन के समय आपने 18 वर्ष पूरे कर लिए हों और उम्र 50 वर्ष से कम हो। आधार कार्ड हो, और आधार लिंक्ड सिंगल बैंक खाता हो, क्योंकि राशि का भुगतान सिर्फ इसी तरह के खाते में होता है। आपका परिवार इनमें से कोई एक राशन कार्ड रखता हो: अंत्योदय अन्न योजना (पीला), प्राथमिकता प्राप्त गृहस्थ (गुलाबी), K-Oil (सफेद), या हरे रंग का पृथक राशन कार्ड।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'अपने पंचायत/वार्ड में लगने वाले शिविर और प्रखंड/अंचल कार्यालय में। आधिकारिक पोर्टल mmmsy.jharkhand.gov.in है, जिस पर सार्वजनिक ऑनलाइन आवेदन नहीं है।',
        },
        {
          label: 'क्या मिलता है।',
          text: 'हर महीने ₹2,500, हर महीने की 15 तारीख तक सीधे बैंक खाते में। राशि केवल महिला के अपने नाम के आधार-लिंक्ड एकल बैंक खाते में ही भेजी जाती है।',
        },
        {
          label: 'कहाँ लोग अटकते हैं।',
          text: 'पैसा न आने की सबसे बड़ी वजह बैंक खाता होता है। खाता आधार से लिंक होने के साथ-साथ DBT के लिए सीड भी होना चाहिए, सिर्फ KYC वाला लिंक काफी नहीं है।',
        },
      ],
      internalHref: '/schemes/jharkhand-mukhyamantri-maiya-samman-yojana',
    },
    {
      id: 'abua-awas',
      anchor: 'abua-awas',
      title_en: 'Abua Awas Yojana',
      title_hi: 'अबुआ आवास योजना',
      intro_en: "A state-funded housing scheme for rural families who are homeless or living in kutcha and broken houses. The state's stated aim is to cover these families with pucca houses that have basic facilities.\n\nThe state's own portal explains why this scheme exists: about 16 lakh houses have been provided under PM Awas Yojana Gramin since 2016, and around 50,000 under the Baba Saheb Bhimrao Ambedkar Awas Yojana, and even after that a large number of families in Jharkhand are still homeless or living in kutcha houses.",
      intro_hi: 'राज्य सरकार की अपनी आवास योजना, उन ग्रामीण परिवारों के लिए जो बेघर हैं या कच्चे और जीर्ण-शीर्ण घरों में रहते हैं। सरकार का कहा हुआ लक्ष्य है कि ऐसे परिवारों को बुनियादी सुविधाओं सहित पक्का आवास मिले।\n\nसरकार का अपना पोर्टल यह भी बताता है कि यह योजना क्यों बनी: वर्ष 2016 से प्रधानमंत्री आवास योजना-ग्रामीण के तहत लगभग 16 लाख घर दिए गए और बाबा साहेब भीमराव अम्बेडकर आवास योजना के तहत करीब 50 हज़ार आवास बने, फिर भी राज्य में बेघर या कच्चे घरों में रहने वाले परिवारों की संख्या काफी है।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'Rural families living in kutcha or dilapidated houses who have not received a house under PM Awas Yojana.',
        },
        {
          label: 'Where to apply.',
          text: 'aay.jharkhand.gov.in, or through the Abua Awas camps and your Gram Panchayat. Applications are taken in rounds, so ask at your panchayat or block office when the next round is open.',
        },
        {
          label: 'What you get.',
          text: '₹2,00,000 from the state to build a three-room pucca house with a kitchen of about 31 square metres, plus up to 95 days of unskilled wages under MGNREGA. The money is released in instalments as the house is built, and the house is registered in the name of the woman of the family.',
        },
        {
          label: 'Who is on the priority list.',
          text: 'Particularly Vulnerable Tribal Group (PVTG) families, victims of natural disasters and freed bonded labourers get priority. The final list of beneficiaries is approved in the gram sabha.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'कच्चे या जीर्ण-शीर्ण घरों में रहने वाले ग्रामीण परिवार, जिन्हें प्रधानमंत्री आवास योजना के तहत घर नहीं मिला है।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'aay.jharkhand.gov.in, या अबुआ आवास शिविर और अपने ग्राम पंचायत के ज़रिए। आवेदन दौरों में लिए जाते हैं, इसलिए अपने पंचायत या प्रखंड कार्यालय से पूछें कि अगला दौर कब खुलेगा।',
        },
        {
          label: 'क्या मिलता है।',
          text: 'तीन कमरे और रसोई वाला लगभग 31 वर्ग मीटर का पक्का घर बनाने के लिए राज्य से ₹2,00,000, और MGNREGA के तहत 95 दिन तक की अकुशल मज़दूरी। पैसा घर बनने के साथ किस्तों में आता है, और घर परिवार की महिला के नाम पर पंजीकृत होता है।',
        },
        {
          label: 'प्राथमिकता सूची में कौन।',
          text: 'विशेष रूप से कमजोर जनजातीय समूह (PVTG) परिवार, प्राकृतिक आपदा से पीड़ित और मुक्त बंधुआ मज़दूरों को प्राथमिकता मिलती है। लाभार्थियों की अंतिम सूची ग्राम सभा में मंज़ूर होती है।',
        },
      ],
      internalHref: '/schemes/jharkhand-abua-awas-yojana-housing',
    },
    {
      id: 'sarvjan-pension',
      anchor: 'sarvjan-pension',
      title_en: 'Sarvjan Pension Yojana',
      title_hi: 'सर्वजन पेंशन योजना',
      intro_en: 'A monthly pension of ₹1,000 from the Government of Jharkhand for older people, destitute women, persons with disabilities and people living with HIV/AIDS.',
      intro_hi: 'झारखंड सरकार की ओर से हर महीने ₹1,000 की पेंशन, बुज़ुर्गों, निराश्रित महिलाओं, दिव्यांगों और HIV/AIDS पीड़ित लोगों के लिए।',
      paras_en: [
        {
          label: 'What you get.',
          text: '₹1,000 a month (₹12,000 a year), paid into your bank account by direct bank transfer under DBT.',
        },
        {
          label: 'Who can apply.',
          text: 'A resident of Jharkhand in one of these groups: aged 60 or above (women and SC/ST men from age 50 as per the 2024 cabinet decision); a widow or destitute woman aged 18 or above; a single woman aged 45 or above; a person with 40 per cent or more disability (from age 5); a person living with HIV/AIDS. The applicant or spouse must not be a permanent government employee or drawing a government pension, and the family must not pay income tax.',
        },
        {
          label: 'Where to apply.',
          text: 'Block Development Officer (BDO) office in rural areas, or Circle Officer (CO) office in urban areas. You can also apply through JharSewa (jharsewa.jharkhand.gov.in) or your Pragya Kendra. Keep the dated receipt with the reference number.',
        },
        {
          label: 'Documents you need.',
          text: 'Aadhaar, bank passbook, age proof, residence proof, passport-size photo, and the disability certificate or husband\'s death certificate if it applies to your category.',
        },
      ],
      paras_hi: [
        {
          label: 'क्या मिलता है।',
          text: 'हर महीने ₹1,000 (साल में ₹12,000), जो DBT के तहत सीधे आपके बैंक खाते में आते हैं।',
        },
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'झारखंड का निवासी, जो इनमें से किसी एक समूह में आता हो: 60 वर्ष या अधिक उम्र (2024 के मंत्रिमंडल निर्णय के अनुसार महिलाएँ और SC/ST पुरुष 50 वर्ष से); 18 वर्ष या अधिक की विधवा या निराश्रित महिला; 45 वर्ष या अधिक की एकल महिला; 40 प्रतिशत या अधिक दिव्यांगता वाला व्यक्ति (5 वर्ष से); HIV/AIDS पीड़ित व्यक्ति। आवेदक या जीवनसाथी स्थायी सरकारी कर्मचारी या सरकारी पेंशनभोगी न हो, और परिवार आयकर न देता हो।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'ग्रामीण क्षेत्र में प्रखंड विकास पदाधिकारी (BDO) कार्यालय, शहरी क्षेत्र में अंचल पदाधिकारी (CO) कार्यालय। आप झारसेवा (jharsewa.jharkhand.gov.in) या अपने प्रज्ञा केंद्र से भी आवेदन कर सकते हैं। तारीख और रेफरेंस नंबर वाली रसीद ज़रूर लें।',
        },
        {
          label: 'ज़रूरी दस्तावेज़।',
          text: 'आधार, बैंक पासबुक, उम्र का प्रमाण, निवास प्रमाण, पासपोर्ट साइज फोटो, और अपनी श्रेणी के अनुसार दिव्यांगता प्रमाण पत्र या पति का मृत्यु प्रमाण पत्र।',
        },
      ],
    },
    {
      id: 'guruji-student-credit-card',
      anchor: 'guruji-student-credit-card',
      title_en: 'Guruji Student Credit Card',
      title_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड',
      intro_en: "A collateral-free education loan of up to ₹15 lakh for Jharkhand students, backed by a 100% state credit guarantee. After the state's interest support the effective rate is 4% a year (3% if you pay interest during study). Repayment starts one year after course ends or six months after getting a job, whichever comes first.",
      intro_hi: 'झारखंड के छात्रों के लिए ₹15 लाख तक का कोलैटरल-मुक्त शिक्षा लोन, 100% राज्य क्रेडिट गारंटी के साथ। राज्य सरकार की ब्याज सहायता के बाद प्रभावी दर 4% (पढ़ाई के दौरान ब्याज भरने पर 3%) बैठती है। चुकाना कोर्स के बाद 1 साल में या नौकरी के 6 महीने बाद, जो पहले हो, शुरू होता है।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'You need a valid Jharkhand residence certificate, or Class 10 from a recognised school in Jharkhand for a diploma, or Class 10 and 12 (or a diploma) from a Jharkhand institution for a degree. You must not be more than 40 years old on the date of application, must not have taken this scheme before, and must have admission in an institution on the scheme list.',
        },
        {
          label: 'How to apply.',
          text: 'Register on gscc.jharkhand.gov.in and upload Class 10 and 12 marksheets, Aadhaar, admission letter, fee structure and bank passbook. The bank verifies the file, signs the agreement and releases the loan. The portal has a loan and interest subsidy calculator under Student Corner; use it before deciding how much to borrow.',
        },
        {
          label: 'Where to apply.',
          text: 'gscc.jharkhand.gov.in — covers 1,815 eligible institutions across India and 10 empanelled banks (checked December 2026). Toll-free helpline: 1800-569-3311.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'सक्षम प्राधिकार से जारी झारखंड का वैध निवास प्रमाण पत्र हो; या डिप्लोमा के लिए झारखंड के मान्यता प्राप्त विद्यालय से 10वीं; या डिग्री के लिए झारखंड के किसी संस्थान से 10वीं और 12वीं (या डिप्लोमा) पास हो। आवेदन की तारीख को उम्र 40 वर्ष से अधिक न हो, आपने पहले यह योजना न ली हो, और योजना की सूची वाले संस्थान में आपका नामांकन हो।',
        },
        {
          label: 'आवेदन कैसे करें।',
          text: 'gscc.jharkhand.gov.in पर रजिस्टर करें और 10वीं-12वीं की मार्कशीट, आधार, नामांकन पत्र, फीस स्ट्रक्चर और बैंक पासबुक अपलोड करें। बैंक आवेदन जाँचता है, समझौता करता है और ऋण जारी करता है। पोर्टल पर Student Corner में लोन और ब्याज सब्सिडी कैलकुलेटर है; कितना उधार लेना है यह तय करने से पहले उससे हिसाब लगा लें।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'gscc.jharkhand.gov.in — देश भर के 1,815 पात्र संस्थान और 10 सूचीबद्ध बैंक शामिल हैं (दिसंबर 2026 की स्थिति)। टोल-फ्री हेल्पलाइन: 1800-569-3311।',
        },
      ],
      internalHref: '/schemes/guruji-student-credit-card-jharkhand',
    },
    {
      id: 'krishi-rin-mafi',
      anchor: 'krishi-rin-mafi',
      title_en: 'Krishi Rin Mafi Yojana',
      title_hi: 'कृषि ऋण माफी योजना',
      intro_en: 'A one-time waiver of outstanding Kisan Credit Card (KCC) crop loans of up to ₹2,00,000 for farmers in Jharkhand. The loan must be a standard crop loan outstanding as on 31 March 2020.',
      intro_hi: 'झारखंड के किसानों के Kisan Credit Card (KCC) फसल ऋण की एक बार की माफी, ₹2,00,000 तक। ऋण मानक फसल ऋण होना चाहिए और 31 मार्च 2020 तक बकाया होना चाहिए।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'A farmer resident of Jharkhand, 18 or older, with a valid Aadhaar, a ration card and a KCC crop loan account. Only one borrower per family gets the waiver. Farmers who pay income tax and government employees are excluded.',
        },
        {
          label: 'Where to apply.',
          text: 'jkrmy.jharkhand.gov.in, or at a Common Service Centre or bank with a token fee of ₹1. Toll-free helpline: 1800-123-1136.',
        },
        {
          label: 'Good to know.',
          text: 'The ceiling was raised from ₹50,000 to ₹2,00,000 in 2024-25. Banks upload the list of eligible loan accounts on the portal. Check your name there and complete e-KYC with the ₹1 token payment to get the waiver.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'झारखंड का निवासी किसान, 18 वर्ष या अधिक, जिसके पास वैध आधार, राशन कार्ड और KCC फसल ऋण खाता हो। एक परिवार से केवल एक ऋणधारक को माफी मिलती है। आयकर देने वाले किसान और सरकारी कर्मचारी पात्र नहीं हैं।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'jkrmy.jharkhand.gov.in, या कॉमन सर्विस सेंटर/बैंक में ₹1 के टोकन शुल्क के साथ। टोल-फ्री हेल्पलाइन: 1800-123-1136।',
        },
        {
          label: 'ध्यान रखें।',
          text: 'माफी की सीमा 2024-25 में ₹50,000 से बढ़ाकर ₹2,00,000 की गई। बैंक पात्र ऋण खातों की सूची पोर्टल पर अपलोड करते हैं। वहाँ अपना नाम देखें और ₹1 का टोकन भरकर e-KYC पूरा करें।',
        },
      ],
    },
    {
      id: 'birsa-fasal-bima',
      anchor: 'birsa-fasal-bima',
      title_en: 'Birsa Fasal Bima Yojana',
      title_hi: 'बिरसा फसल बीमा योजना',
      intro_en: 'Jharkhand runs the central Pradhan Mantri Fasal Bima Yojana under the name Birsa Fasal Bima Yojana, with the state paying most of the premium for insured farmers.',
      intro_hi: 'झारखंड सरकार केंद्र की प्रधानमंत्री फसल बीमा योजना को बिरसा फसल बीमा योजना के नाम से चलाती है, जिसमें बीमित किसानों का प्रीमियम का बड़ा हिस्सा राज्य सरकार वहन करती है।',
      paras_en: [
        {
          label: 'What you get.',
          text: 'Insurance for notified crops against drought, flood, hailstorm, pest attack and other notified losses. For kharif 2026, the state announced a token premium of ₹1 per hectare for paddy and maize in all 24 districts, with compensation up to 80 per cent of the sum insured.',
        },
        {
          label: 'Who can apply.',
          text: 'Both loanee and non-loanee farmers growing a notified crop in the notified area. Loanee farmers with a KCC are enrolled by the bank, which deducts the premium. Non-loanee farmers enrol themselves during the registration window for the season.',
        },
        {
          label: 'Where to apply.',
          text: 'Nearest Pragya Kendra (CSC), your bank branch, or the block agriculture office. For kharif 2026 the portal opened in August and the last date was extended to 31 August. The window for each season is announced by the department. For claims and crop-loss complaints, call 14447 or use pmfby.gov.in.',
        },
      ],
      paras_hi: [
        {
          label: 'क्या मिलता है।',
          text: 'अधिसूचित फसलों का बीमा, सूखा, बाढ़, ओलावृष्टि, कीट हमले और अन्य अधिसूचित नुकसान के खिलाफ। खरीफ 2026 के लिए राज्य ने सभी 24 जिलों में धान और मक्का पर ₹1 प्रति हेक्टेयर का टोकन प्रीमियम घोषित किया, जिसमें बीमित राशि का 80 प्रतिशत तक मुआवज़ा मिलता है।',
        },
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'ऋणी और गैर-ऋणी दोनों किसान जो अधिसूचित क्षेत्र में अधिसूचित फसल उगाते हैं। KCC वाले ऋणी किसानों का निबंधन बैंक करता है और प्रीमियम ऋण से काटता है। गैर-ऋणी किसान मौसम की निबंधन अवधि में खुद निबंधन कराते हैं।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'नज़दीकी प्रज्ञा केंद्र (CSC), अपनी बैंक शाखा या प्रखंड कृषि कार्यालय। खरीफ 2026 के लिए पोर्टल अगस्त में खुला और अंतिम तिथि 31 अगस्त तक बढ़ाई गई थी। हर मौसम की अवधि विभाग घोषित करता है। फसल नुकसान की शिकायत के लिए 14447 पर कॉल करें या pmfby.gov.in देखें।',
        },
      ],
    },
    {
      id: 'savitribai-phule-kishori-samriddhi',
      anchor: 'savitribai-phule-kishori-samriddhi',
      title_en: 'Savitribai Phule Kishori Samriddhi Yojana',
      title_hi: 'सावित्रीबाई फुले किशोरी समृद्धि योजना',
      intro_en: 'A savings support for girls from Class 8 to Class 12, with a final grant when she turns 18 to 19. The scheme pays up to ₹40,000 in total.',
      intro_hi: 'कक्षा 8 से कक्षा 12 तक पढ़ रही छात्राओं के लिए बचत सहायता, और 18 से 19 साल की उम्र में अंतिम अनुदान। योजना से कुल ₹40,000 तक मिलते हैं।',
      paras_en: [
        {
          label: 'What you get.',
          text: 'Class 8: ₹2,500, Class 9: ₹2,500, Class 10: ₹5,000, Class 11: ₹5,000, Class 12: ₹5,000, and a one-time grant of ₹20,000 at age 18 to 19. The money is paid by direct transfer to the girl\'s own bank account.',
        },
        {
          label: 'Who can apply.',
          text: 'A girl who is a permanent resident of Jharkhand and studies in Class 8 to 12 in a government, aided or recognised school. Parents must not be regular government employees or income-tax payers, and the family must have a Jharkhand ration card.',
        },
        {
          label: 'Where to apply.',
          text: 'Through your school or Anganwadi worker, or online at savitribaipksy.jharkhand.gov.in. Helpline: 0651-2400757 and 0651-2223544.',
        },
      ],
      paras_hi: [
        {
          label: 'क्या मिलता है।',
          text: 'कक्षा 8: ₹2,500, कक्षा 9: ₹2,500, कक्षा 10: ₹5,000, कक्षा 11: ₹5,000, कक्षा 12: ₹5,000, और 18 से 19 साल की उम्र में एक बार ₹20,000। राशि सीधे छात्रा के अपने बैंक खाते में भेजी जाती है।',
        },
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'झारखंड की स्थायी निवासी वह छात्रा जो सरकारी, सहायता प्राप्त या मान्यता प्राप्त विद्यालय में कक्षा 8 से 12 में पढ़ती हो। माता-पिता नियमित सरकारी कर्मचारी या आयकरदाता न हों, और परिवार के पास झारखंड का राशन कार्ड हो।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'अपने विद्यालय या आंगनवाड़ी कार्यकर्ता के ज़रिए, या savitribaipksy.jharkhand.gov.in पर ऑनलाइन। हेल्पलाइन: 0651-2400757 और 0651-2223544।',
        },
      ],
    },
    {
      id: 'mukhyamantri-kanyadan',
      anchor: 'mukhyamantri-kanyadan',
      title_en: 'Mukhyamantri Kanyadan Yojana',
      title_hi: 'मुख्यमंत्री कन्यादान योजना',
      intro_en: "One-time marriage assistance of ₹30,000 for a daughter's wedding, paid into the bride's bank account.",
      intro_hi: 'बेटी की शादी के लिए ₹30,000 की एकमुश्त सहायता, जो सीधे वधू के बैंक खाते में जाती है।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: "The bride must be 18 or older and the groom 21 or older on the marriage date. The family must be a permanent resident of Jharkhand, the bride's name must be on the family ration card, and the help is for her first marriage (exceptions exist for orphan girls and widow remarriage). The scheme is meant for BPL and low-income families; confirm the current income limit at the CDPO office.",
        },
        {
          label: 'Where to apply.',
          text: 'Your Child Development Project Officer (CDPO) office, Block office or District Social Welfare office. There is no online application. Submit the form within one year of the marriage.',
        },
        {
          label: 'Documents you need.',
          text: 'Aadhaar of bride and parents, age proof of bride and groom, residence certificate, income certificate, ration card, bank passbook of the bride, marriage certificate, and a no-dowry declaration.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'शादी की तारीख को वधू की उम्र 18 वर्ष या अधिक और वर की 21 वर्ष या अधिक होनी चाहिए। परिवार झारखंड का स्थायी निवासी हो, वधू का नाम परिवार के राशन कार्ड में हो, और सहायता उसकी पहली शादी के लिए हो (अनाथ बालिका और विधवा पुनर्विवाह में छूट है)। योजना BPL और कम आय वाले परिवारों के लिए है; मौजूदा आय सीमा CDPO कार्यालय से पक्की करें।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'अपने बाल विकास परियोजना पदाधिकारी (CDPO) कार्यालय, प्रखंड कार्यालय या जिला समाज कल्याण कार्यालय में। ऑनलाइन आवेदन नहीं है। शादी के एक साल के भीतर फॉर्म जमा करें।',
        },
        {
          label: 'ज़रूरी दस्तावेज़।',
          text: 'वधू और माता-पिता का आधार, वधू और वर की उम्र का प्रमाण, निवास प्रमाण पत्र, आय प्रमाण पत्र, राशन कार्ड, वधू की बैंक पासबुक, विवाह प्रमाण पत्र और दहेज न लेने की घोषणा।',
        },
      ],
    },
    {
      id: 'green-ration-card',
      anchor: 'green-ration-card',
      title_en: 'Green Ration Card',
      title_hi: 'हरा राशन कार्ड',
      internalHref: '/schemes/jharkhand-ration-card',
      intro_en: 'A state ration card under the Jharkhand State Food Security Scheme (JSFSS) for poor families left out of the National Food Security Act (NFSA). The green card also makes women in the family eligible for Maiya Samman Yojana.',
      intro_hi: 'राष्ट्रीय खाद्य सुरक्षा अधिनियम (NFSA) से छूटे गरीब परिवारों के लिए झारखंड राज्य खाद्य सुरक्षा योजना (JSFSS) का राज्य राशन कार्ड। इस हरे कार्ड वाले परिवार की महिलाएँ मंईयां सम्मान योजना के लिए भी पात्र होती हैं।',
      paras_en: [
        {
          label: 'What you get.',
          text: '5 kg of rice per member every month, 1 kg chana dal and 1 kg salt per card, free of cost. The card is valid across Jharkhand.',
        },
        {
          label: 'Who can apply.',
          text: 'A family living in Jharkhand that has no ration card anywhere in India, is not covered by the NFSA quota, has an Aadhaar for every member, and meets the state PDS conditions: no government job, no income tax, and not more than 5 acres of irrigated or 10 acres of un-irrigated land.',
        },
        {
          label: 'Where to apply.',
          text: 'jsfss.jharkhand.gov.in, or your Block Supply Office. The head of the family should be a woman aged 18 or older. After applying, complete e-KYC at your ration dealer\'s e-POS machine with the acknowledgement number; the application is not approved without it.',
        },
      ],
      paras_hi: [
        {
          label: 'क्या मिलता है।',
          text: 'हर सदस्य को हर महीने 5 किलो चावल, हर कार्ड पर 1 किलो चना दाल और 1 किलो नमक, मुफ्त। कार्ड पूरे झारखंड में मान्य है।',
        },
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'झारखंड में रहने वाला वह परिवार जिसके पास भारत में कहीं भी राशन कार्ड न हो, जो NFSA कोटे में न आता हो, जिसके हर सदस्य का आधार हो, और जो राज्य की PDS शर्तें पूरी करता हो: कोई सरकारी नौकरी नहीं, आयकर नहीं, और 5 एकड़ से अधिक सिंचित या 10 एकड़ से अधिक असिंचित ज़मीन नहीं।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'jsfss.jharkhand.gov.in, या अपने प्रखंड आपूर्ति कार्यालय में। परिवार की मुखिया 18 वर्ष या अधिक उम्र की महिला होनी चाहिए। आवेदन के बाद रसीद के अधिकारक्रमांक से अपने राशन डीलर की e-POS मशीन पर e-KYC पूरा करें; इसके बिना आवेदन मंज़ूर नहीं होता।',
        },
      ],
    },
    {
      id: 'e-kalyan',
      anchor: 'e-kalyan',
      title_en: 'E-Kalyan scholarship',
      title_hi: 'ई-कल्याण छात्रवृत्ति',
      intro_en: 'Scholarships for SC, ST and Backward Class students of Jharkhand from Class 1 to PhD, run on the e-Kalyan portal by the Tribal Welfare Department.',
      intro_hi: 'झारखंड के अनुसूचित जाति, अनुसूचित जनजाति और पिछड़ा वर्ग के छात्रों के लिए कक्षा 1 से PhD तक की छात्रवृत्ति, जो आदिवासी कल्याण विभाग ई-कल्याण पोर्टल पर चलाता है।',
      paras_en: [
        {
          label: 'What you get.',
          text: 'Pre-matric scholarships for Class 1 to 10 and post-matric scholarships for Class 11 and above, covering tuition and an academic allowance. For post-matric, the yearly cap runs from about ₹30,000 for day scholars in school, ITI or polytechnic to ₹1,00,000 for hostellers in top professional courses.',
        },
        {
          label: 'Who can apply.',
          text: 'An SC, ST or BC student, resident of Jharkhand, with family income up to ₹2,50,000 a year. For post-matric the course must be after Class 10, and your institution must be registered on the e-Kalyan portal.',
        },
        {
          label: 'Where to apply.',
          text: 'ekalyan.cgg.gov.in. Register with Aadhaar, fill the form and upload the online income, caste and residence certificates; your institution verifies the application. The last date for 2026-27 post-matric applications has been extended to 31 December 2026. Toll-free helpline: 1800-599-1289.',
        },
      ],
      paras_hi: [
        {
          label: 'क्या मिलता है।',
          text: 'कक्षा 1 से 10 के लिए प्री-मैट्रिक और कक्षा 11 से ऊपर के लिए पोस्ट-मैट्रिक छात्रवृत्ति, जिसमें ट्यूशन फीस और शैक्षणिक भत्ता शामिल है। पोस्ट-मैट्रिक में सालाना सीमा स्कूल, ITI या पॉलिटेक्निक के डे स्कॉलर के लिए लगभग ₹30,000 से लेकर शीर्ष प्रोफेशनल कोर्स के हॉस्टलर के लिए ₹1,00,000 तक है।',
        },
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'झारखंड का निवासी SC, ST या BC छात्र, जिसके परिवार की सालाना आय ₹2,50,000 तक हो। पोस्ट-मैट्रिक के लिए कोर्स 10वीं के बाद का हो, और आपका संस्थान ई-कल्याण पोर्टल पर पंजीकृत हो।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'ekalyan.cgg.gov.in। आधार से रजिस्टर करें, फॉर्म भरें और ऑनलाइन बने आय, जाति व निवास प्रमाण पत्र अपलोड करें; आपका संस्थान आवेदन सत्यापित करता है। 2026-27 की पोस्ट-मैट्रिक आवेदन की अंतिम तिथि 31 दिसंबर 2026 तक बढ़ाई गई है। टोल-फ्री हेल्पलाइन: 1800-599-1289।',
        },
      ],
    },
  ] as JharkhandSchemeItem[],
  compareHeading_en: 'All schemes at a glance',
  compareHeading_hi: 'सभी योजनाएँ एक नज़र में',
  compareHeaders_en: ['Scheme', 'Who gets it', 'How much', 'Where to apply'],
  compareHeaders_hi: ['योजना', 'किसे मिलती है', 'कितना मिलता है', 'आवेदन कहाँ'],
  compare: [
    {
      anchor: 'maiya-samman',
      scheme_en: 'Maiya Samman Yojana',
      scheme_hi: 'मंईयां सम्मान योजना',
      who_en: 'Women aged 18 to 50 with a ration card',
      who_hi: '18 से 50 वर्ष की महिलाएँ, राशन कार्ड वाली',
      amount_en: '₹2,500 a month',
      amount_hi: '₹2,500 प्रति माह',
      where_en: 'mmmsy.jharkhand.gov.in or panchayat camp',
      where_hi: 'mmmsy.jharkhand.gov.in या पंचायत शिविर',
    },
    {
      anchor: 'abua-awas',
      scheme_en: 'Abua Awas Yojana',
      scheme_hi: 'अबुआ आवास योजना',
      who_en: 'Rural families without a pucca house',
      who_hi: 'पक्का घर न होने वाले ग्रामीण परिवार',
      amount_en: '₹2,00,000 + up to 95 days of MGNREGA wages',
      amount_hi: '₹2,00,000 + 95 दिन तक MGNREGA मज़दूरी',
      where_en: 'Gram Panchayat / Block office, aay.jharkhand.gov.in',
      where_hi: 'ग्राम पंचायत / प्रखंड कार्यालय, aay.jharkhand.gov.in',
    },
    {
      anchor: 'sarvjan-pension',
      scheme_en: 'Sarvjan Pension Yojana',
      scheme_hi: 'सर्वजन पेंशन योजना',
      who_en: 'Older people, widows, destitute women, disabled persons, HIV/AIDS patients',
      who_hi: 'बुज़ुर्ग, विधवा, निराश्रित महिलाएँ, दिव्यांग, HIV/AIDS पीड़ित',
      amount_en: '₹1,000 a month',
      amount_hi: '₹1,000 प्रति माह',
      where_en: 'BDO (rural) / Circle Officer (urban) office, JharSewa',
      where_hi: 'BDO (ग्रामीण) / अंचल पदाधिकारी (शहरी) कार्यालय, झारसेवा',
    },
    {
      anchor: 'guruji-student-credit-card',
      scheme_en: 'Guruji Student Credit Card',
      scheme_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड',
      who_en: 'Students up to 40 years old with admission in a listed institution',
      who_hi: 'सूचीबद्ध संस्थान में नामांकित, 40 वर्ष तक के छात्र',
      amount_en: 'Loan ₹50,000 to ₹15 lakh at 4% a year (3% if interest paid during study)',
      amount_hi: '₹50,000 से ₹15 लाख तक का लोन, 4% सालाना (पढ़ाई में ब्याज भरने पर 3%)',
      where_en: 'gscc.jharkhand.gov.in',
      where_hi: 'gscc.jharkhand.gov.in',
    },
    {
      anchor: 'krishi-rin-mafi',
      scheme_en: 'Krishi Rin Mafi Yojana',
      scheme_hi: 'कृषि ऋण माफी योजना',
      who_en: 'KCC crop loan farmers, loan outstanding on 31 March 2020',
      who_hi: 'KCC फसल ऋण वाले किसान, 31 मार्च 2020 को बकाया',
      amount_en: 'Waiver up to ₹2,00,000',
      amount_hi: '₹2,00,000 तक माफी',
      where_en: 'jkrmy.jharkhand.gov.in, CSC or bank (₹1 token)',
      where_hi: 'jkrmy.jharkhand.gov.in, CSC या बैंक (₹1 टोकन)',
    },
    {
      anchor: 'birsa-fasal-bima',
      scheme_en: 'Birsa Fasal Bima Yojana',
      scheme_hi: 'बिरसा फसल बीमा योजना',
      who_en: 'Farmers growing a notified crop in the notified area',
      who_hi: 'अधिसूचित क्षेत्र में अधिसूचित फसल उगाने वाले किसान',
      amount_en: 'Kharif 2026: ₹1 per hectare premium for paddy and maize, cover up to 80%',
      amount_hi: 'खरीफ 2026: धान-मक्का पर ₹1 प्रति हेक्टेयर प्रीमियम, 80% तक कवर',
      where_en: 'Pragya Kendra (CSC), bank or block agriculture office',
      where_hi: 'प्रज्ञा केंद्र (CSC), बैंक या प्रखंड कृषि कार्यालय',
    },
    {
      anchor: 'savitribai-phule-kishori-samriddhi',
      scheme_en: 'Savitribai Phule Kishori Samriddhi Yojana',
      scheme_hi: 'सावित्रीबाई फुले किशोरी समृद्धि योजना',
      who_en: 'Girls studying in Class 8 to 12',
      who_hi: 'कक्षा 8 से 12 में पढ़ने वाली छात्राएँ',
      amount_en: 'Up to ₹40,000 in stages, including ₹20,000 at age 18-19',
      amount_hi: 'चरणों में ₹40,000 तक, जिसमें 18-19 साल पर ₹20,000',
      where_en: 'School / Anganwadi, savitribaipksy.jharkhand.gov.in',
      where_hi: 'विद्यालय / आंगनवाड़ी, savitribaipksy.jharkhand.gov.in',
    },
    {
      anchor: 'mukhyamantri-kanyadan',
      scheme_en: 'Mukhyamantri Kanyadan Yojana',
      scheme_hi: 'मुख्यमंत्री कन्यादान योजना',
      who_en: 'Bride 18+, groom 21+, low-income family',
      who_hi: 'वधू 18+, वर 21+, कम आय वाला परिवार',
      amount_en: '₹30,000 one-time',
      amount_hi: '₹30,000 एक बार',
      where_en: 'CDPO, Block or District Social Welfare office',
      where_hi: 'CDPO, प्रखंड या जिला समाज कल्याण कार्यालय',
    },
    {
      anchor: 'green-ration-card',
      scheme_en: 'Green Ration Card (JSFSS)',
      scheme_hi: 'हरा राशन कार्ड (JSFSS)',
      who_en: 'Poor families not covered by NFSA',
      who_hi: 'NFSA से छूटे गरीब परिवार',
      amount_en: '5 kg rice per member + 1 kg dal and 1 kg salt per card, monthly',
      amount_hi: 'हर सदस्य 5 किलो चावल + हर कार्ड 1 किलो दाल व 1 किलो नमक, हर महीने',
      where_en: 'jsfss.jharkhand.gov.in or Block Supply Office',
      where_hi: 'jsfss.jharkhand.gov.in या प्रखंड आपूर्ति कार्यालय',
    },
    {
      anchor: 'e-kalyan',
      scheme_en: 'E-Kalyan scholarship',
      scheme_hi: 'ई-कल्याण छात्रवृत्ति',
      who_en: 'SC, ST and BC students with family income up to ₹2.5 lakh',
      who_hi: 'SC, ST और BC छात्र, परिवार की आय ₹2.5 लाख तक',
      amount_en: 'Fee and allowance support, up to ₹1,00,000 a year for hostellers',
      amount_hi: 'फीस व भत्ता सहायता, हॉस्टलर के लिए ₹1,00,000 सालाना तक',
      where_en: 'ekalyan.cgg.gov.in through your institution',
      where_hi: 'अपने संस्थान के ज़रिए ekalyan.cgg.gov.in',
    },
  ],
  downloadsHeading_en: 'Forms and documents to download',
  downloadsHeading_hi: 'फॉर्म और दस्तावेज़ डाउनलोड करें',
  downloadsIntro_en: 'Each download below says where it comes from.',
  downloadsIntro_hi: 'नीचे हर डाउनलोड के साथ लिखा है कि वह कहाँ से है।',
  downloadsNote_en: "Scheme forms are free. If someone tries to sell you a form, don't buy it.",
  downloadsNote_hi: 'योजना के फॉर्म मुफ्त होते हैं। कोई फॉर्म बेचने की कोशिश करे तो न खरीदें।',
  downloads: [
    {
      title_en: 'Guruji Student Credit Card guidelines',
      title_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड दिशा-निर्देश',
      desc_en: '(official, Department of Higher and Technical Education, Government of Jharkhand). Source: gscc.jharkhand.gov.in',
      desc_hi: '(आधिकारिक, उच्च एवं तकनीकी शिक्षा विभाग, झारखंड सरकार)। स्रोत: gscc.jharkhand.gov.in',
      sourceBadge_en: 'Official, Government of Jharkhand',
      sourceBadge_hi: 'आधिकारिक, झारखंड सरकार',
      href_en: '/downloads/gscc-guidelines.pdf',
      href_hi: '/downloads/gscc-guidelines.pdf',
      size_en: '188 KB',
      size_hi: '188 KB',
    },
    {
      title_en: 'Jharkhand schemes checklist',
      title_hi: 'झारखंड योजना चेकलिस्ट',
      desc_en: '(made by JanLabh). A one-page printout of the schemes on this page: who each one is for, its official portal, and the documents to carry. It is a summary to help you prepare. It is not a government document.',
      desc_hi: '(JanLabh द्वारा तैयार)। इस पेज की योजनाओं का एक पन्ने का प्रिंट: कौन सी योजना किसके लिए है, उसका आधिकारिक पोर्टल, और कौन से कागज़ ले जाने हैं। यह तैयारी में मदद के लिए एक सारांश है, कोई सरकारी दस्तावेज़ नहीं।',
      sourceBadge_en: 'Made by JanLabh',
      sourceBadge_hi: 'JanLabh द्वारा तैयार',
      href_en: '/downloads/jharkhand-yojana-checklist-en.pdf',
      href_hi: '/downloads/jharkhand-yojana-checklist-hi.pdf',
      size_en: '173 KB',
      size_hi: '224 KB',
    },
  ],
  beforeHeading_en: 'Before you apply: get these ready',
  beforeHeading_hi: 'आवेदन से पहले ये तैयार रखें',
  beforeIntro_en: 'Almost every scheme asks for the same set. Getting these first saves you two or three trips.',
  beforeIntro_hi: 'लगभग हर योजना यही कागज़ माँगती है। ये पहले से बनवा लेने पर दो-तीन चक्कर बच जाते हैं।',
  beforeItems_en: [
    'Aadhaar card, linked to a mobile number you use.',
    'A bank account in your own name, Aadhaar-seeded for DBT.',
    'Residential certificate (Niwas Praman Patra) from jharsewa.jharkhand.gov.in.',
    'Caste certificate and income certificate, if the scheme asks for them.',
    'Ration card.',
    'Passport-size photographs.',
  ],
  beforeItems_hi: [
    'आधार कार्ड, जिससे आपका चालू मोबाइल नंबर जुड़ा हो।',
    'अपने नाम का बैंक खाता, जो DBT के लिए आधार से सीड हो।',
    'आवासीय प्रमाण पत्र (निवास प्रमाण पत्र), jharsewa.jharkhand.gov.in से।',
    'जाति प्रमाण पत्र और आय प्रमाण पत्र, अगर योजना माँगे।',
    'राशन कार्ड।',
    'पासपोर्ट साइज फोटो।',
  ],
  moneyHeading_en: 'If your money has not arrived',
  moneyHeading_hi: 'अगर पैसा नहीं आया',
  moneyPara1_en: 'Most "payment failed" cases have nothing to do with the scheme. The money is sent against your Aadhaar number to whichever bank is listed in the NPCI mapper, so if that mapping points to an old or closed account, the payment does not reach you.',
  moneyPara1_hi: '"पेमेंट फेल" के ज़्यादातर मामलों का योजना से कोई लेना-देना नहीं होता। पैसा आपके आधार नंबर के आधार पर उसी बैंक में भेजा जाता है जो NPCI मैपर में दर्ज है। अगर वह मैपिंग किसी पुराने या बंद खाते की ओर है, तो पैसा आप तक नहीं पहुँचेगा।',
  moneyLinkPhrase_en: 'Check which bank your Aadhaar is seeded with',
  moneyAfterLink_en: ' before you visit any office.',
  moneyBeforeLink_hi: 'किसी भी दफ्तर जाने से पहले यह देख लें कि ',
  moneyLinkPhrase_hi: 'आपका आधार किस बैंक से सीड है',
  moneyAfterLink_hi: '।',
  cautionHeading_en: 'A word of caution',
  cautionHeading_hi: 'एक ज़रूरी सावधानी',
  cautionParas_en: [
    'Applying is free. No scheme on this page charges a fee to apply, and nobody has to be paid to "get your file passed". If someone asks for money, report it at the Block office.',
    'Scheme rules change. Amounts, age limits and cut-off dates are revised by the state from time to time. Check the official portal of the scheme, or your Block office, before you act on anything here.',
  ],
  cautionParas_hi: [
    'आवेदन मुफ्त है। इस पेज की किसी भी योजना में आवेदन का कोई शुल्क नहीं है, और "फाइल पास करवाने" के लिए किसी को पैसे देने की ज़रूरत नहीं है। कोई पैसे माँगे तो प्रखंड कार्यालय में शिकायत करें।',
    'योजनाओं के नियम बदलते रहते हैं। राशि, उम्र सीमा और कट-ऑफ तारीख राज्य सरकार समय-समय पर संशोधित करती है। कुछ भी करने से पहले योजना के आधिकारिक पोर्टल या अपने प्रखंड कार्यालय से पुष्टि कर लें।',
  ],
  faqHeading_en: 'Frequently asked questions',
  faqHeading_hi: 'अक्सर पूछे जाने वाले सवाल',
  faqs_en: [
    {
      q: 'Where do I get a residential, caste or income certificate?',
      a: 'From jharsewa.jharkhand.gov.in, or from your nearest Pragya Kendra. You can track the application on the same portal with the reference number on your receipt.',
    },
    {
      q: 'How much loan can a student get under the Guruji Student Credit Card?',
      a: "Up to ₹15 lakh, without collateral. After the state's interest support the rate works out to 4 per cent, or 3 per cent if you pay the interest during your study period.",
    },
    {
      q: 'What is the age limit for the Guruji Student Credit Card?',
      a: 'You must not be more than 40 years old on the date you apply.',
    },
    {
      q: 'My college is not in the Guruji Student Credit Card list. What now?',
      a: 'If your college meets the criteria, the portal asks you to email its accreditation certificate or ranking proof to highereducationjharkhand@gmail.com, with a copy to nepdhte.jharkhand@gmail.com.',
    },
    {
      q: 'Who can apply for Maiya Samman Yojana?',
      a: 'A woman who lives in Jharkhand, has completed 18 years and is under 50 at the time of applying, has an Aadhaar card and an Aadhaar-linked single bank account, and whose family holds a yellow, pink, white K-Oil or green ration card.',
    },
    {
      q: 'The scheme says payment is done but my account is empty. What do I do?',
      a: 'Check which bank account your Aadhaar is seeded with for DBT. If it points to an old or closed account, the payment will not reach you even when the scheme shows it as paid.',
    },
    {
      q: 'How much pension does Sarvjan Pension Yojana pay and who is eligible?',
      a: '₹1,000 a month, paid into the bank account by DBT. It covers residents aged 60 or above, destitute women aged 18 or above, single women aged 45 or above, persons with 40% or more disability, and people living with HIV/AIDS. The applicant or spouse must not be a government employee or pensioner, and the family must not pay income tax.',
    },
    {
      q: 'How much does Mukhyamantri Kanyadan Yojana give?',
      a: '₹30,000, paid once into the bride\'s bank account. The bride must be 18 or older and the groom 21 or older on the marriage date. Apply at the CDPO or Block office within one year of the marriage.',
    },
    {
      q: 'How much does Savitribai Phule Kishori Samriddhi Yojana pay in total?',
      a: 'Up to ₹40,000 from Class 8 to Class 12: ₹2,500 each in Class 8 and 9, ₹5,000 each in Class 10, 11 and 12, and a one-time ₹20,000 when the girl is 18 to 19.',
    },
    {
      q: 'How much does Abua Awas Yojana give?',
      a: '₹2,00,000 to build a three-room pucca house with a kitchen of about 31 square metres, plus up to 95 days of unskilled wages under MGNREGA. The money comes in instalments as the house is built.',
    },
  ],
  faqs_hi: [
    {
      q: 'आवासीय, जाति और आय प्रमाण पत्र कहाँ से बनेगा?',
      a: 'jharsewa.jharkhand.gov.in से, या अपने नज़दीकी प्रज्ञा केंद्र से। रसीद पर लिखे रेफरेंस नंबर से उसी पोर्टल पर स्थिति भी देख सकते हैं।',
    },
    {
      q: 'गुरुजी स्टूडेंट क्रेडिट कार्ड में कितना ऋण मिलता है?',
      a: '₹15 लाख तक, बिना कुछ गिरवी रखे। राज्य सरकार की ब्याज सहायता के बाद दर 4 प्रतिशत बैठती है, और पढ़ाई के दौरान ब्याज भरने पर 3 प्रतिशत।',
    },
    {
      q: 'गुरुजी स्टूडेंट क्रेडिट कार्ड के लिए उम्र सीमा क्या है?',
      a: 'आवेदन की तारीख को उम्र 40 वर्ष से अधिक नहीं होनी चाहिए।',
    },
    {
      q: 'मेरा कॉलेज गुरुजी स्टूडेंट क्रेडिट कार्ड की सूची में नहीं है, अब क्या करूँ?',
      a: 'अगर आपका कॉलेज शर्तें पूरी करता है, तो पोर्टल के अनुसार उसका मान्यता प्रमाण पत्र या रैंकिंग प्रमाण highereducationjharkhand@gmail.com पर, और कॉपी nepdhte.jharkhand@gmail.com पर भेजें।',
    },
    {
      q: 'मंईयां सम्मान योजना के लिए कौन आवेदन कर सकता है?',
      a: 'वह महिला जो झारखंड की निवासी हो, आवेदन के समय 18 वर्ष पूरे कर चुकी हो और 50 वर्ष से कम उम्र की हो, जिसके पास आधार कार्ड और आधार लिंक्ड सिंगल बैंक खाता हो, और जिसका परिवार पीला, गुलाबी, सफेद K-Oil या हरा राशन कार्ड रखता हो।',
    },
    {
      q: 'योजना में भुगतान दिख रहा है पर खाते में पैसा नहीं आया, क्या करें?',
      a: 'देखें कि DBT के लिए आपका आधार किस बैंक खाते से सीड है। अगर वह पुराने या बंद खाते की ओर है, तो योजना में "भुगतान हो गया" दिखने पर भी पैसा आप तक नहीं पहुँचेगा।',
    },
    {
      q: 'सर्वजन पेंशन योजना में कितनी पेंशन मिलती है और कौन पात्र है?',
      a: '₹1,000 प्रति माह, जो DBT से बैंक खाते में आती है। इसमें 60 वर्ष या अधिक उम्र के निवासी, 18 वर्ष या अधिक की निराश्रित महिलाएँ, 45 वर्ष या अधिक की एकल महिलाएँ, 40 प्रतिशत या अधिक दिव्यांगता वाले व्यक्ति और HIV/AIDS पीड़ित लोग शामिल हैं। आवेदक या जीवनसाथी सरकारी कर्मचारी या पेंशनभोगी न हो, और परिवार आयकर न देता हो।',
    },
    {
      q: 'मुख्यमंत्री कन्यादान योजना में कितना पैसा मिलता है?',
      a: '₹30,000, जो एक बार वधू के बैंक खाते में दिया जाता है। शादी की तारीख को वधू की उम्र 18 वर्ष या अधिक और वर की 21 वर्ष या अधिक होनी चाहिए। शादी के एक साल के भीतर CDPO या प्रखंड कार्यालय में आवेदन करें।',
    },
    {
      q: 'सावित्रीबाई फुले किशोरी समृद्धि योजना में कुल कितना पैसा मिलता है?',
      a: 'कक्षा 8 से 12 तक कुल ₹40,000 तक: कक्षा 8 और 9 में ₹2,500-₹2,500, कक्षा 10, 11 और 12 में ₹5,000-₹5,000-₹5,000, और 18 से 19 साल की उम्र में एक बार ₹20,000।',
    },
    {
      q: 'अबुआ आवास योजना में कितना पैसा मिलता है?',
      a: 'तीन कमरे और रसोई वाला लगभग 31 वर्ग मीटर का पक्का घर बनाने के लिए ₹2,00,000, और MGNREGA के तहत 95 दिन तक की अकुशल मज़दूरी। पैसा घर बनने के साथ किस्तों में दिया जाता है।',
    },
  ],
  sources: [
    'mmmsy.jharkhand.gov.in',
    'aay.jharkhand.gov.in',
    'gscc.jharkhand.gov.in',
    'savitribaipksy.jharkhand.gov.in',
    'jsfss.jharkhand.gov.in',
    'jkrmy.jharkhand.gov.in',
    'ekalyan.cgg.gov.in',
    'pmfby.gov.in',
    'jharsewa.jharkhand.gov.in',
  ],
};
