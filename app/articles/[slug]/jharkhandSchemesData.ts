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
  h1_en: 'Jharkhand Government Schemes: Who Gets What, and How to Apply',
  h1_hi: 'झारखंड सरकारी योजना लिस्ट: किसे क्या मिलता है और आवेदन कैसे करें',
  lastChecked_en: 'Last checked: December 2026',
  lastChecked_hi: 'आखिरी बार जाँचा गया: दिसंबर 2026',
  opening_en: [
    "Most people lose out on a scheme for one of two reasons. They don't know it exists, or they apply at the wrong place.",
    'This page lists the main welfare schemes run by the Government of Jharkhand, with the same three things for each one: how much you get, who can apply, and where to apply. Every scheme here links to its own official portal, so you can check your own case instead of trusting a forwarded message.',
  ],
  opening_hi: [
    'योजना का लाभ ज़्यादातर लोगों से दो वजहों से छूटता है। या तो उन्हें पता ही नहीं होता कि ऐसी कोई योजना है, या वे आवेदन गलत जगह कर देते हैं।',
    'इस पेज पर झारखंड सरकार की मुख्य कल्याणकारी योजनाएँ हैं, और हर योजना के साथ तीन ही बातें: कितना पैसा मिलता है, कौन आवेदन कर सकता है, और कहाँ आवेदन करना है। हर योजना के साथ उसका आधिकारिक पोर्टल दिया है, ताकि आप किसी फॉरवर्ड मैसेज पर भरोसा करने के बजाय अपना मामला खुद देख सकें।',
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
      intro_en: "Monthly cash support for women, paid straight into the woman's own bank account.",
      intro_hi: 'महिलाओं को हर महीने आर्थिक सहायता, जो सीधे महिला के अपने बैंक खाते में जाती है।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'You must be a resident of Jharkhand. At the time of applying you must have completed 18 years and be under 50. You need an Aadhaar card, and an Aadhaar-linked single bank account, because the money is paid only into that kind of account. Your family must hold one of these ration cards: Antyodaya Anna Yojana (yellow), Priority Household (pink), K-Oil (white), or the separate green card.',
        },
        {
          label: 'Where to apply.',
          text: 'mmmsy.jharkhand.gov.in, or at the camps held in your panchayat or ward.',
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
          text: 'mmmsy.jharkhand.gov.in, या अपने पंचायत/वार्ड में लगने वाले शिविर में।',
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
          text: 'aay.jharkhand.gov.in, or through the Abua Awas camps and your Gram Panchayat.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'कच्चे या जीर्ण-शीर्ण घरों में रहने वाले ग्रामीण परिवार, जिन्हें प्रधानमंत्री आवास योजना के तहत घर नहीं मिला है।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'aay.jharkhand.gov.in, या अबुआ आवास शिविर और अपने ग्राम पंचायत के ज़रिए।',
        },
      ],
      internalHref: '/schemes/jharkhand-abua-awas-yojana-housing',
    },
    {
      id: 'sarvjan-pension',
      anchor: 'sarvjan-pension',
      title_en: 'Sarvjan Pension Yojana',
      title_hi: 'सर्वजन पेंशन योजना',
      intro_en: 'A monthly pension from the Government of Jharkhand for older people, widows and persons with disabilities.',
      intro_hi: 'झारखंड सरकार की हर महीने मिलने वाली पेंशन, बुज़ुर्गों, विधवाओं और दिव्यांगों के लिए।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'Residents of Jharkhand in the old age, widow or disability category. The age limit and the other conditions are different for each category, so confirm yours at your Block office before you apply.',
        },
        {
          label: 'Where to apply.',
          text: 'Your Block office, or through your Panchayat. Certificates come from jharsewa.jharkhand.gov.in.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'झारखंड के निवासी जो वृद्धावस्था, विधवा या दिव्यांग श्रेणी में आते हों। हर श्रेणी की उम्र सीमा और बाकी शर्तें अलग हैं, इसलिए आवेदन से पहले अपने प्रखंड कार्यालय से अपनी श्रेणी की शर्तें पक्की कर लें।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'अपने प्रखंड कार्यालय में, या पंचायत के ज़रिए। प्रमाण पत्र jharsewa.jharkhand.gov.in से बनते हैं।',
        },
      ],
    },
    {
      id: 'guruji-student-credit-card',
      anchor: 'guruji-student-credit-card',
      title_en: 'Guruji Student Credit Card',
      title_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड',
      intro_en: 'A collateral-free education loan of up to ₹15 lakh for students from Jharkhand, with the state paying part of the interest.',
      intro_hi: 'झारखंड के छात्रों के लिए ₹15 लाख तक का बिना गारंटी वाला शिक्षा ऋण, जिसमें ब्याज का एक हिस्सा राज्य सरकार वहन करती है।',
      paras_en: [
        {
          label: 'What you get.',
          text: "From ₹50,000 up to ₹15,00,000. You do not have to give collateral, and the bank does not ask for proof of a co-applicant's income, because the state gives the bank a full credit guarantee for the loan.",
        },
        {
          label: 'What the interest works out to.',
          text: "The interest is linked to the bank's EBLR. At an SBI EBLR of 8.15 per cent, the bank's rate is 9.65 per cent for male students and 9.25 per cent for female students, and the state pays about 5.65 per cent of that. What you actually pay works out to 4 per cent a year, simple interest. If you pay the interest yourself while you are studying, it works out to 3 per cent. EBLR changes from time to time, so check the current figure on the portal.",
        },
        {
          label: 'When repayment starts.',
          text: 'One year after your course ends, or six months after you get a job, whichever comes first. The repayment period runs up to 15 years.',
        },
        {
          label: 'Who can apply.',
          text: "You need a valid Jharkhand Local Residence Certificate issued by the competent authority, or Class 10 passed from a recognised school in Jharkhand if you are applying for a diploma, or Class 10 and Class 12 or a diploma from a school, college or university in Jharkhand if you are applying for a degree. You must not be more than 40 years old when you apply, you must not have taken this scheme's benefit before, and you must have admission in an eligible college or university under the scheme.",
        },
        {
          label: 'Where to apply.',
          text: 'gscc.jharkhand.gov.in. Register on the student portal, upload your Class 10 and 12 marksheets, Aadhaar, admission letter, fee structure and bank passbook. The bank verifies the application, signs the agreement and releases the loan.',
        },
        {
          label: 'Work out your own numbers first.',
          text: 'The scheme portal has a loan and interest subsidy calculator under Student Corner. Put in your loan amount and course duration, and it shows your monthly EMI, the interest that builds up during the moratorium, and how much of the interest the state pays. Do this before you decide how much to borrow.',
        },
        {
          label: 'Is your college on the list?',
          text: 'The scheme covers 1,815 institutions across India, and 10 banks are empanelled. The full list is on the portal. If your college meets the criteria but is not listed, the portal asks you to email your accreditation certificate or ranking proof to highereducationjharkhand@gmail.com, with a copy to nepdhte.jharkhand@gmail.com, with the subject "Inclusion of University / College under the Guruji Student Credit Card Scheme".',
        },
        {
          label: 'Help.',
          text: 'Toll-free 1800-569-3311. For questions about your loan file, contact the nodal officer of your bank. For questions about the scheme, write to the Guruji Student Credit Card Cell, Department of Higher and Technical Education, 3rd Floor, Yojna Bhawan, Nepal House, Doranda, Ranchi 834002, or email nepdhte.jharkhand@gmail.com.',
        },
      ],
      paras_hi: [
        {
          label: 'क्या मिलता है।',
          text: '₹50,000 से लेकर ₹15,00,000 तक। न कुछ गिरवी रखना पड़ता है, न बैंक सह-आवेदक की आय का प्रमाण माँगता है, क्योंकि इस ऋण पर राज्य सरकार बैंक को पूरी क्रेडिट गारंटी देती है।',
        },
        {
          label: 'ब्याज कितना पड़ता है।',
          text: 'ब्याज बैंक के EBLR से जुड़ा होता है। SBI का EBLR 8.15 प्रतिशत होने पर बैंक की दर छात्रों के लिए 9.65 प्रतिशत और छात्राओं के लिए 9.25 प्रतिशत बैठती है, जिसमें से करीब 5.65 प्रतिशत राज्य सरकार वहन करती है। आपको असल में जो देना पड़ता है वह 4 प्रतिशत सालाना साधारण ब्याज बैठता है। अगर आप पढ़ाई के दौरान ब्याज खुद भरते हैं, तो यह 3 प्रतिशत बैठता है। EBLR समय-समय पर बदलता रहता है, इसलिए मौजूदा दर पोर्टल पर देख लें।',
        },
        {
          label: 'किस्त कब से शुरू होती है।',
          text: 'कोर्स खत्म होने के एक साल बाद, या नौकरी लगने के छह महीने बाद, इन दोनों में से जो पहले हो। चुकाने की अवधि 15 साल तक होती है।',
        },
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'सक्षम प्राधिकार से जारी झारखंड का वैध स्थानीय निवास प्रमाण पत्र हो; या डिप्लोमा के लिए आवेदन कर रहे हैं तो झारखंड के किसी मान्यता प्राप्त विद्यालय से 10वीं पास हो; या डिग्री के लिए आवेदन कर रहे हैं तो झारखंड के किसी विद्यालय, कॉलेज या विश्वविद्यालय से 10वीं और 12वीं या डिप्लोमा हो। आवेदन के समय उम्र 40 वर्ष से अधिक नहीं होनी चाहिए, आपने पहले इस योजना का लाभ न लिया हो, और योजना के तहत पात्र कॉलेज या विश्वविद्यालय में आपका नामांकन हो।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'gscc.jharkhand.gov.in। छात्र पोर्टल पर रजिस्टर करें, फिर 10वीं और 12वीं की मार्कशीट, आधार, नामांकन पत्र, फीस स्ट्रक्चर और बैंक पासबुक अपलोड करें। बैंक आवेदन की जाँच करता है, एकरारनामा करता है और ऋण जारी करता है।',
        },
        {
          label: 'पहले अपना हिसाब लगा लें।',
          text: 'योजना के पोर्टल पर Student Corner में लोन और ब्याज सब्सिडी कैलकुलेटर दिया गया है। उसमें अपनी ऋण राशि और कोर्स की अवधि डालें, और वह आपकी मासिक EMI, मोराटोरियम अवधि में जुड़ने वाला ब्याज, और राज्य सरकार कितना ब्याज वहन करेगी, ये सब दिखा देता है। कितना ऋण लेना है, यह तय करने से पहले यह हिसाब देख लें।',
        },
        {
          label: 'आपका कॉलेज सूची में है या नहीं।',
          text: 'योजना में पूरे भारत के 1,815 संस्थान शामिल हैं और 10 बैंक सूचीबद्ध हैं। पूरी सूची पोर्टल पर है। अगर आपका कॉलेज शर्तें पूरी करता है पर सूची में नहीं है, तो पोर्टल के अनुसार उसका मान्यता प्रमाण पत्र या रैंकिंग प्रमाण highereducationjharkhand@gmail.com पर, और कॉपी nepdhte.jharkhand@gmail.com पर, "Inclusion of University / College under the Guruji Student Credit Card Scheme" विषय से भेजें।',
        },
        {
          label: 'मदद के लिए।',
          text: 'टोल-फ्री 1800-569-3311। लोन फाइल से जुड़े सवालों के लिए अपने बैंक के नोडल पदाधिकारी से संपर्क करें। योजना से जुड़े सवालों के लिए गुरुजी स्टूडेंट क्रेडिट कार्ड सेल, उच्च एवं तकनीकी शिक्षा विभाग, तीसरा तल, योजना भवन, नेपाल हाउस, डोरंडा, राँची 834002 को लिखें, या nepdhte.jharkhand@gmail.com पर ई-मेल करें।',
        },
      ],
    },
    {
      id: 'krishi-rin-mafi',
      anchor: 'krishi-rin-mafi',
      title_en: 'Krishi Rin Mafi Yojana',
      title_hi: 'कृषि ऋण माफी योजना',
      intro_en: 'A loan waiver for farmers in Jharkhand who have taken a Kisan Credit Card (KCC) loan.',
      intro_hi: 'झारखंड के उन किसानों के लिए ऋण माफी योजना, जिन्होंने किसान क्रेडिट कार्ड (KCC) पर ऋण लिया है।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'Resident farmers with a KCC loan. The state sets the waiver limit and the loan cut-off date, so check both on the portal before you apply.',
        },
        {
          label: 'Where to apply.',
          text: 'jkrmy.jharkhand.gov.in.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'राज्य के निवासी किसान जिनका KCC ऋण है। माफी की सीमा और ऋण की कट-ऑफ तारीख राज्य सरकार तय करती है, इसलिए आवेदन से पहले दोनों पोर्टल पर देख लें।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'jkrmy.jharkhand.gov.in।',
        },
      ],
    },
    {
      id: 'birsa-fasal-bima',
      anchor: 'birsa-fasal-bima',
      title_en: 'Birsa Fasal Bima Yojana',
      title_hi: 'बिरसा फसल बीमा योजना',
      intro_en: "The Government of Jharkhand's crop insurance scheme, which pays farmers for crop loss.",
      intro_hi: 'झारखंड सरकार की फसल बीमा योजना, जिसमें फसल के नुकसान पर किसानों को मुआवज़ा मिलता है।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'Farmers in Jharkhand who grow a crop notified for that season. Registration is open only during the window announced for each season.',
        },
        {
          label: 'Where to apply.',
          text: 'Your Block agriculture office.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'झारखंड के वे किसान जो उस मौसम के लिए अधिसूचित फसल उगाते हैं। पंजीकरण हर मौसम के लिए घोषित अवधि के भीतर ही होता है।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'अपने प्रखंड का कृषि कार्यालय।',
        },
      ],
    },
    {
      id: 'savitribai-phule-kishori-samriddhi',
      anchor: 'savitribai-phule-kishori-samriddhi',
      title_en: 'Savitribai Phule Kishori Samriddhi Yojana',
      title_hi: 'सावित्रीबाई फुले किशोरी समृद्धि योजना',
      intro_en: 'Support for girls studying in school, paid in stages as the girl moves up through the classes.',
      intro_hi: 'स्कूल में पढ़ रही छात्राओं के लिए सहायता, जो कक्षा बढ़ने के साथ चरणों में मिलती है।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'Girl students studying in schools in Jharkhand. The department sets the amount for each class and the exact conditions, so ask your school.',
        },
        {
          label: 'Where to apply.',
          text: 'Through your school.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'झारखंड के विद्यालयों में पढ़ रही छात्राएँ। हर कक्षा की राशि और बाकी शर्तें विभाग तय करता है, इसलिए अपने विद्यालय से पूछें।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'अपने विद्यालय के माध्यम से।',
        },
      ],
    },
    {
      id: 'mukhyamantri-kanyadan',
      anchor: 'mukhyamantri-kanyadan',
      title_en: 'Mukhyamantri Kanyadan Yojana',
      title_hi: 'मुख्यमंत्री कन्यादान योजना',
      intro_en: "One-time marriage assistance paid into the bride's bank account.",
      intro_hi: 'विवाह के लिए एकमुश्त सहायता, जो सीधे वधू के बैंक खाते में जाती है।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'Girls aged 18 or above from low-income families in Jharkhand.',
        },
        {
          label: 'Where to apply.',
          text: 'Your Block office or the Social Welfare department, swd.jharkhand.gov.in.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'झारखंड के कम आय वाले परिवारों की 18 वर्ष या उससे अधिक उम्र की लड़कियाँ।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'अपने प्रखंड कार्यालय या समाज कल्याण विभाग, swd.jharkhand.gov.in।',
        },
      ],
    },
    {
      id: 'green-ration-card',
      anchor: 'green-ration-card',
      title_en: 'Green Ration Card',
      title_hi: 'हरा राशन कार्ड',
      intro_en: 'A separate ration card for families that are not on the National Food Security Act list. Holders of this green card are also eligible for Maiya Samman Yojana.',
      intro_hi: 'उन परिवारों के लिए अलग राशन कार्ड जो राष्ट्रीय खाद्य सुरक्षा अधिनियम (NFSA) की सूची में नहीं हैं। यह हरा कार्ड रखने वाले परिवार की महिलाएँ मंईयां सम्मान योजना के लिए भी पात्र हैं।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'Families in Jharkhand who are not on the NFSA list. Ask at your Block supply office about the current conditions.',
        },
        {
          label: 'Where to apply.',
          text: 'aahar.jharkhand.gov.in, or your Block office.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'झारखंड के वे परिवार जो NFSA सूची में नहीं हैं। मौजूदा शर्तों के लिए अपने प्रखंड आपूर्ति कार्यालय में पूछें।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'aahar.jharkhand.gov.in, या अपने प्रखंड कार्यालय में।',
        },
      ],
    },
    {
      id: 'e-kalyan',
      anchor: 'e-kalyan',
      title_en: 'E-Kalyan scholarship',
      title_hi: 'ई-कल्याण छात्रवृत्ति',
      intro_en: 'Scholarships for students from SC, ST and OBC communities in Jharkhand, applied for through the e-Kalyan portal.',
      intro_hi: 'झारखंड के अनुसूचित जाति, अनुसूचित जनजाति और पिछड़ा वर्ग के छात्रों के लिए छात्रवृत्ति, जिसका आवेदन ई-कल्याण पोर्टल से होता है।',
      paras_en: [
        {
          label: 'Who can apply.',
          text: 'SC, ST and OBC students studying in recognised institutions, whose family income is within the limit set for that year.',
        },
        {
          label: 'Where to apply.',
          text: 'ekalyan.cgg.gov.in. You apply through your institution, which verifies the application.',
        },
      ],
      paras_hi: [
        {
          label: 'कौन आवेदन कर सकता है।',
          text: 'इन वर्गों के छात्र जो मान्यता प्राप्त संस्थानों में पढ़ रहे हों, और जिनके परिवार की आय उस साल तय सीमा के भीतर हो।',
        },
        {
          label: 'कहाँ आवेदन करें।',
          text: 'ekalyan.cgg.gov.in। आवेदन संस्थान के माध्यम से होता है, जो उसे सत्यापित करता है।',
        },
      ],
    },
  ] as JharkhandSchemeItem[],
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
  ],
  sources: [
    'mmmsy.jharkhand.gov.in',
    'aay.jharkhand.gov.in',
    'gscc.jharkhand.gov.in',
    'jharsewa.jharkhand.gov.in',
  ],
};
