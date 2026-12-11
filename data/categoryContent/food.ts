import { CategoryContent, CategoryFaq } from '@/types';

export const FOOD_CONTENT: CategoryContent = {
  h1_en: 'Food Security & Ration Card Schemes',
  h1_hi: 'खाद्य सुरक्षा व राशन कार्ड योजनाएं',
  seoTitle_en: 'Ration Card & Food Security Schemes: NFSA, AAY, Green Card',
  seoTitle_hi: 'राशन कार्ड व खाद्य सुरक्षा योजना: NFSA, AAY व ग्रीन कार्ड',
  metaDescription_en:
    'How the ration card works: NFSA priority and AAY quotas, Jharkhand’s Green and White cards, free grain under PMGKAY, e-KYC, and the documents a family needs.',
  metaDescription_hi:
    'राशन कार्ड कैसे काम करता है: NFSA प्राथमिकता व AAY कोटा, झारखंड का हरा व सफेद कार्ड, पीएमजीकेवाई के तहत मुफ्त अनाज, e-KYC और जरूरी दस्तावेज।',
  lastUpdated: 'December 2026',
  intro_en: [
    'A ration card is the one welfare document that almost every poor household in India holds, and the one most often used as proof of address, family and income. It is issued under the National Food Security Act, 2013, and it decides how much subsidised or free grain a family can draw from a Fair Price Shop each month.',
    'The card is not a single scheme. Under NFSA there are two quotas: Priority Households (PHH), where each member gets 5 kg a month, and Antyodaya Anna Yojana (AAY), where the poorest families get 35 kg a month regardless of family size. States add their own cards for families who are poor but were left out of the national quota — Jharkhand calls this the Green Card, issued under the Jharkhand State Food Security Scheme (JSFSS).',
    'Since January 2024 the grain under both NFSA quotas is free under the Pradhan Mantri Garib Kalyan Anna Yojana, which runs to 31 December 2028. That single change is why a card that used to cost ₹2 to ₹3 a kg now delivers rice and wheat at zero price — and why the card is worth keeping current even in a year when the shop runs short.',
  ],
  intro_hi: [
    'राशन कार्ड वह अकेला कल्याणकारी दस्तावेज है जो भारत के लगभग हर गरीब घर के पास होता है, और जिसे पता, परिवार व आय के प्रमाण के रूप में सबसे ज्यादा इस्तेमाल किया जाता है। यह राष्ट्रीय खाद्य सुरक्षा अधिनियम, 2013 के तहत बनता है और तय करता है कि परिवार हर महीने उचित दर दुकान से कितना सस्ता या मुफ्त अनाज ले सकता है।',
    'कार्ड कोई एक योजना नहीं है। NFSA में दो कोटा हैं: प्राथमिकता परिवार (PHH), जिसमें हर सदस्य को महीने में 5 kg मिलता है, और अंत्योदय अन्न योजना (AAY), जिसमें सबसे गरीब परिवारों को परिवार के आकार की परवाह किए बिना महीने में 35 kg मिलता है। राज्य उन परिवारों के लिए अपना कार्ड भी देते हैं जो गरीब हैं पर राष्ट्रीय कोटे से छूट गए — झारखंड इसे झारखंड राज्य खाद्य सुरक्षा योजना (JSFSS) के तहत हरा कार्ड कहता है।',
    'जनवरी 2024 से दोनों NFSA कोटे का अनाज प्रधानमंत्री गरीब कल्याण अन्न योजना के तहत मुफ्त है, जो 31 दिसंबर 2028 तक चलेगी। इसी बदलाव के कारण जो कार्ड पहले ₹2 से ₹3 किलो पर अनाज देता था, अब चावल और गेहूं शून्य दाम पर देता है — और इसी कारण जिस साल दुकान पर अनाज कम पड़े, उस साल भी कार्ड को चालू रखना जरूरी है।',
  ],
  stats: [
    { value_en: '35 kg', value_hi: '35 kg', label_en: 'Free grain per AAY family per month, whatever the family size', label_hi: 'प्रति AAY परिवार मुफ्त अनाज हर महीने, परिवार के आकार की परवाह नहीं' },
    { value_en: '5 kg / member', value_hi: '5 kg / सदस्य', label_en: 'Monthly NFSA priority household and Green Card quota per person', label_hi: 'NFSA प्राथमिकता परिवार व हरा कार्ड में प्रति व्यक्ति मासिक कोटा' },
    { value_en: 'Free till 2028', value_hi: '2028 तक मुफ्त', label_en: 'PMGKAY free grain for NFSA families to 31 December 2028', label_hi: 'NFSA परिवारों के लिए 31 दिसंबर 2028 तक पीएमजीकेवाई मुफ्त अनाज' },
    { value_en: '1 kg dal + 1 kg salt', value_hi: '1 kg दाल + 1 kg नमक', label_en: 'Extra free Chana Dal and salt per card each month in Jharkhand', label_hi: 'झारखंड में हर महीने प्रति कार्ड अतिरिक्त मुफ्त चना दाल व नमक' },
  ],
  sections: [
    {
      id: 'four-cards',
      heading_en: 'The four cards a Jharkhand family can hold',
      heading_hi: 'झारखंड का परिवार किन चार कार्डों में से एक रख सकता है',
      paragraphs_en: [
        'The Yellow card is AAY, meant for the poorest households — widows, abandoned women, transgender persons, elderly people without support, persons with more than 40% disability and Particularly Vulnerable Tribal Groups. It carries 35 kg a month for the family: 28 kg fortified rice and 7 kg wheat, free under PMGKAY.',
        'The Pink or Red card is PHH, the ordinary NFSA priority card. Every listed member gets 5 kg a month — 4 kg rice and 1 kg wheat. A family of five therefore draws 25 kg, not a flat 35 kg.',
        'The Green card is the state’s own JSFSS card for poor families who do not fit in the NFSA quota. It gives 5 kg rice per member per month, funded by the state rather than the Centre. The White card is not a food card at all: it records the household for identity and address proof only, with no grain entitlement.',
        'Yellow, Pink and Green cards also carry two linked benefits — one dhoti or lungi and one saree at ₹10 each twice a year under Sona Sobran, and cashless hospital treatment up to ₹15 lakh a family a year under Mukhyamantri Abua Swasthya Suraksha Yojana. A White card does not qualify for either on the strength of the card alone.',
      ],
      paragraphs_hi: [
        'पीला कार्ड AAY है, जो सबसे गरीब परिवारों के लिए है — विधवा, परित्यक्ता महिला, ट्रांसजेंडर, असहाय वृद्ध, 40% से अधिक दिव्यांगता वाले सदस्य और आदिम जनजाति (PVTG) परिवार। इसमें परिवार को महीने में 35 kg मिलता है: 28 kg फोर्टिफाइड चावल और 7 kg गेहूं, पीएमजीकेवाई के तहत मुफ्त।',
        'गुलाबी या लाल कार्ड PHH है, सामान्य NFSA प्राथमिकता कार्ड। सूची में दर्ज हर सदस्य को महीने में 5 kg मिलता है — 4 kg चावल और 1 kg गेहूं। इसलिए पांच सदस्यों का परिवार 25 kg लेता है, सीधे 35 kg नहीं।',
        'हरा कार्ड राज्य का अपना JSFSS कार्ड है, उन गरीब परिवारों के लिए जो NFSA कोटे में नहीं आते। इसमें प्रति सदस्य प्रति माह 5 kg चावल मिलता है, जिसका खर्च केंद्र नहीं, राज्य उठाता है। सफेद कार्ड खाद्य कार्ड नहीं है: यह परिवार को केवल पहचान व पते के प्रमाण के रूप में दर्ज करता है, अनाज का अधिकार नहीं देता।',
        'पीला, गुलाबी और हरा कार्ड दो जुड़े लाभ भी देते हैं — सोना सोबरन के तहत साल में दो बार ₹10 प्रति वस्त्र एक धोती या लुंगी और एक साड़ी, और मुख्यमंत्री अबुआ स्वास्थ्य सुरक्षा योजना के तहत प्रति परिवार प्रति वर्ष ₹15 लाख तक मुफ्त अस्पताल इलाज। सफेद कार्ड इनमें से किसी का हकदार केवल कार्ड के आधार पर नहीं है।',
      ],
      bullets_en: [
        'Yellow (AAY): 28 kg rice + 7 kg wheat, free, per family per month.',
        'Pink / Red (PHH): 4 kg rice + 1 kg wheat per member per month.',
        'Green (JSFSS): 5 kg rice per member per month, state funded.',
        'White (Non-NFSA): identity and address proof, no grain.',
        'AAY, PHH and Green also get 1 kg free Chana Dal and 1 kg free salt per card each month.',
      ],
      bullets_hi: [
        'पीला (AAY): प्रति परिवार प्रति माह 28 kg चावल + 7 kg गेहूं, मुफ्त।',
        'गुलाबी / लाल (PHH): प्रति सदस्य प्रति माह 4 kg चावल + 1 kg गेहूं।',
        'हरा (JSFSS): प्रति सदस्य प्रति माह 5 kg चावल, राज्य वित्तपोषित।',
        'सफेद (गैर-NFSA): पहचान व पता प्रमाण, अनाज नहीं।',
        'AAY, PHH व हरे कार्ड पर हर महीने प्रति कार्ड 1 kg मुफ्त चना दाल व 1 kg मुफ्त नमक भी मिलता है।',
      ],
    },
    {
      id: 'nfsa-vs-jsfss',
      heading_en: 'NFSA quota or state Green card: why the difference matters',
      heading_hi: 'NFSA कोटा या राज्य का हरा कार्ड: यह अंतर क्यों मायने रखता है',
      paragraphs_en: [
        'The national quota is capped. The Centre fixes how many priority and AAY cards each state may issue, and the state cannot print more when the cap is full. That is why a genuinely poor family can be refused an NFSA card even when its documents are complete.',
        'The Green card exists to cover exactly that gap. It is funded from the state budget, has its own eligibility list, and a family on it draws rice at the same Fair Price Shop. The trade-off is that a Green card is not valid outside Jharkhand under portability, while an NFSA card can be used at any e-PoS dealer in the country under One Nation One Ration Card.',
        'A Green card holder found eligible for NFSA can apply for conversion to a Yellow or Pink card when the state opens that window. Until then, the Green card remains the family’s food entitlement — it is not a temporary slip.',
      ],
      paragraphs_hi: [
        'राष्ट्रीय कोटा सीमित है। केंद्र तय करता है कि हर राज्य कितने प्राथमिकता और AAY कार्ड जारी कर सकता है, और कोटा भर जाने पर राज्य उससे ज्यादा कार्ड नहीं बना सकता। इसी कारण कागजात पूरे होने पर भी सच में गरीब परिवार को NFSA कार्ड मना कर दिया जाता है।',
        'हरा कार्ड इसी कमी को भरने के लिए है। यह राज्य के बजट से चलता है, इसकी अपनी पात्रता सूची है, और इस पर परिवार उसी उचित दर दुकान से चावल लेता है। अंतर यह है कि पोर्टेबिलिटी में हरा कार्ड झारखंड के बाहर नहीं चलता, जबकि NFSA कार्ड वन नेशन वन राशन कार्ड के तहत देश के किसी भी e-PoS डीलर से लिया जा सकता है।',
        'हरे कार्ड वाला परिवार NFSA में पात्र पाया जाए तो राज्य के खिड़की खुलने पर पीले या गुलाबी कार्ड में बदलने के लिए आवेदन कर सकता है। तब तक हरा कार्ड ही परिवार का खाद्य अधिकार है — यह कोई अस्थायी पर्ची नहीं है।',
      ],
    },
    {
      id: 'exclusion',
      heading_en: 'Who is kept out of the food quota',
      heading_hi: 'खाद्य कोटे से कौन बाहर रहता है',
      paragraphs_en: [
        'Eligibility is tested twice. First the household must pass the inclusion criteria; then it must clear the exclusion list. The exclusion conditions used in Jharkhand are common across India: a member in a regular or retired government, PSU or autonomous body job; an income-tax, professional-tax or GST payer; ownership of a motorised four-wheeler, jeep or tractor; five acres or more of irrigated land; a pucca concrete house with more than three rooms that was not given under a housing scheme; and a registered non-agricultural enterprise.',
        'The self-declaration form, or Swaghoshana Patra, is where the family states that none of these apply. A false declaration is the fastest way to lose a card that is already in hand, so read the form before signing it at the counter.',
        'A daughter-in-law or newborn is not automatically on the card. A member must be added with an Aadhaar-linked request, and in Jharkhand ration on the new member starts two months after the addition. Families that wait for the child’s first birthday usually lose several months of grain.',
      ],
      paragraphs_hi: [
        'पात्रता की दो जांच होती हैं। पहले परिवार को समावेशन मानक पूरे करने होते हैं, फिर अपवर्जन सूची से बाहर होना होता है। झारखंड में लागू अपवर्जन शर्तें देश भर में आम हैं: किसी सदस्य का सरकार, PSU या स्वायत्त निकाय में नियमित या सेवानिवृत्त कर्मचारी होना; आयकर, प्रोफेशनल टैक्स या GST देना; चार-पहिया वाहन, जीप या ट्रैक्टर होना; पांच एकड़ या अधिक सिंचित भूमि होना; आवास योजना से न मिला तीन से अधिक पक्के कमरों वाला मकान होना; और सरकार में पंजीकृत गैर-कृषि व्यवसाय होना।',
        'स्वघोषणा पत्र वह जगह है जहां परिवार लिखता है कि इनमें से कोई शर्त लागू नहीं होती। गलत घोषणा हाथ में मौजूद कार्ड खोने का सबसे तेज रास्ता है, इसलिए काउंटर पर हस्ताक्षर से पहले फॉर्म पढ़ें।',
        'बहू या नवजात अपने आप कार्ड में नहीं आते। सदस्य को आधार से जुड़े अनुरोध से जोड़ना पड़ता है, और झारखंड में नए सदस्य को जोड़ने के दो महीने बाद से राशन मिलता है। जो परिवार बच्चे के पहले जन्मदिन तक रुकते हैं, वे कई महीने का अनाज खो देते हैं।',
      ],
    },
    {
      id: 'ekyc-status',
      heading_en: 'e-KYC and the status screen every applicant must learn to read',
      heading_hi: 'e-KYC और वह स्टेटस स्क्रीन जिसे हर आवेदक को पढ़ना आना चाहिए',
      paragraphs_en: [
        'Aadhaar e-KYC is not optional. Until the head of family and each member complete biometric, iris or face authentication, the application stays incomplete and the block supply office cannot approve it. The authentication is free at any PDS dealer’s e-PoS machine, and face authentication can be done at home with the Mera eKYC app.',
        'The status page shows four stages: Pending at Operator, Pending at BSO, Pending at DSO and Approved. “Pending at BSO” is a stage in the queue, not a rejection. The line beside it decides the next step: if ekyc Status reads “Not Completed”, do the e-KYC first; if e-KYC is complete and the file has not moved for weeks, submit the printed slip at the block office and raise a ticket on the department’s grievance portal.',
        'Once the card is approved, the cardholder list and the card details can be searched on the Aahar portal with the ration card number, and a printout can be kept. Dealers are open from 8 am to 2 pm in most blocks, and the monthly quota is generally lifted in one visit.',
      ],
      paragraphs_hi: [
        'आधार e-KYC वैकल्पिक नहीं है। जब तक परिवार का मुखिया और हर सदस्य बायोमेट्रिक, आइरिस या फेस ऑथेंटिकेशन पूरा नहीं करता, आवेदन अपूर्ण रहता है और प्रखंड आपूर्ति कार्यालय उसे अप्रूव नहीं कर सकता। यह सत्यापन किसी भी PDS डीलर की e-PoS मशीन पर मुफ्त होता है, और फेस ऑथेंटिकेशन घर पर Mera eKYC ऐप से किया जा सकता है।',
        'स्टेटस पेज चार स्तर दिखाता है: Pending at Operator, Pending at BSO, Pending at DSO और Approved। “Pending at BSO” कतार का एक स्तर है, अस्वीकृति नहीं। उसके साथ लिखी लाइन अगला कदम तय करती है: यदि ekyc Status में “Not Completed” है तो पहले e-KYC कराएं; यदि e-KYC पूरी है और फाइल हफ्तों से नहीं बढ़ी तो प्रिंटेड रसीद प्रखंड कार्यालय में जमा करें और विभाग के शिकायत पोर्टल पर टिकट डालें।',
        'कार्ड अप्रूव होने के बाद राशन कार्ड नंबर से आहार पोर्टल पर कार्डधारक सूची और कार्ड का विवरण खोजा जा सकता है और प्रिंट रखा जा सकता है। ज्यादातर प्रखंडों में डीलर सुबह 8 से दोपहर 2 बजे तक खुले रहते हैं और महीने का कोटा आमतौर पर एक ही बार में उठाया जाता है।',
      ],
    },
  ],
  eligibilityRows: [
    {
      scheme_en: 'Yellow card (AAY)',
      scheme_hi: 'पीला कार्ड (AAY)',
      who_en: 'Poorest households: widows, abandoned women, transgender persons, unsupported elderly, 40%+ disability, PVTG families.',
      who_hi: 'सबसे गरीब परिवार: विधवा, परित्यक्ता महिला, ट्रांसजेंडर, असहाय वृद्ध, 40%+ दिव्यांगता, PVTG परिवार।',
      proof_en: 'Aadhaar of all members, residence proof, self-declaration of non-exclusion, bank passbook.',
      proof_hi: 'सभी सदस्यों का आधार, निवास प्रमाण, अपवर्जन न होने का स्वघोषणा पत्र, बैंक पासबुक।',
      slug: 'jharkhand-ration-card',
    },
    {
      scheme_en: 'Pink / Red card (PHH)',
      scheme_hi: 'गुलाबी / लाल कार्ड (PHH)',
      who_en: 'NFSA priority households that pass the inclusion test and clear every exclusion condition.',
      who_hi: 'NFSA प्राथमिकता परिवार जो समावेशन मानक पूरे करते हैं और हर अपवर्जन शर्त से बाहर हैं।',
      proof_en: 'Aadhaar, residence proof, income or self-declaration form, Aadhaar-seeded bank account.',
      proof_hi: 'आधार, निवास प्रमाण, आय प्रमाण या स्वघोषणा पत्र, आधार से जुड़ा बैंक खाता।',
      slug: 'jharkhand-ration-card',
    },
    {
      scheme_en: 'Green card (JSFSS)',
      scheme_hi: 'हरा कार्ड (JSFSS)',
      who_en: 'Poor Jharkhand families left out of the NFSA quota who clear the state exclusion checks.',
      who_hi: 'झारखंड के वे गरीब परिवार जो NFSA कोटे से छूट गए और राज्य के अपवर्जन मानक पूरे करते हैं।',
      proof_en: 'Aadhaar, residence proof, bank passbook of the female head, self-declaration, photograph.',
      proof_hi: 'आधार, निवास प्रमाण, महिला मुखिया की पासबुक, स्वघोषणा पत्र, फोटो।',
      slug: 'jharkhand-ration-card',
    },
    {
      scheme_en: 'White card (Non-NFSA)',
      scheme_hi: 'सफेद कार्ड (गैर-NFSA)',
      who_en: 'Any Jharkhand household that wants a state identity and address document, with no grain entitlement.',
      who_hi: 'झारखंड का कोई भी परिवार जिसे राज्य का पहचान व पता दस्तावेज चाहिए, अनाज का अधिकार नहीं।',
      proof_en: 'Aadhaar, residence proof and photograph; e-KYC is still compulsory.',
      proof_hi: 'आधार, निवास प्रमाण और फोटो; e-KYC फिर भी अनिवार्य है।',
      slug: 'jharkhand-ration-card',
    },
  ],
  documents_en: [
    'Aadhaar card of every family member, with the name and date of birth matching the application',
    'Jharkhand residence proof — voter ID, electricity or water bill, khatiyan, or residential certificate',
    'Bank passbook of the female head of household, seeded with Aadhaar',
    'Self-declaration (Swaghoshana Patra) that no exclusion condition applies',
    'Passport-size photograph of the head of family',
    'Deletion or surrender slip if a member’s Aadhaar is already linked to another card',
    'Active mobile number for the ERCMS OTP and status alerts',
  ],
  documents_hi: [
    'परिवार के हर सदस्य का आधार कार्ड, जिसमें नाम और जन्म तिथि आवेदन से मेल खाए',
    'झारखंड निवास प्रमाण — वोटर आईडी, बिजली या पानी बिल, खतियान या आवासीय प्रमाण पत्र',
    'महिला मुखिया की बैंक पासबुक, आधार से जुड़ी हुई',
    'स्वघोषणा पत्र कि कोई अपवर्जन शर्त लागू नहीं होती',
    'परिवार के मुखिया की पासपोर्ट साइज फोटो',
    'डिलीशन या सरेंडर स्लिप, यदि किसी सदस्य का आधार पहले किसी दूसरे कार्ड में जुड़ा है',
    'ERCMS OTP और स्टेटस अलर्ट के लिए चालू मोबाइल नंबर',
  ],
  steps_en: [
    'Confirm which card is open for fresh applications in your state — in Jharkhand only the Green and White cards are open at present.',
    'Register on the official portal with the head of family’s Aadhaar details, then pick the card type and mapped Fair Price Shop.',
    'Add every family member with their Aadhaar number and upload the residence proof, bank passbook, self-declaration and photograph.',
    'Save the acknowledgement number the portal generates.',
    'Complete Aadhaar e-KYC at the dealer’s e-PoS machine or with face authentication on the Mera eKYC app — approval does not move without it.',
    'Submit the printed application and self-attested copies at the Block Supply Office, then track the file on the status page until it reads Approved.',
  ],
  steps_hi: [
    'पहले पक्का करें कि आपके राज्य में नए आवेदन के लिए कौन सा कार्ड खुला है — झारखंड में अभी केवल हरा और सफेद कार्ड खुले हैं।',
    'आधिकारिक पोर्टल पर परिवार के मुखिया के आधार विवरण से पंजीकरण करें, फिर कार्ड प्रकार और मैप्ड उचित दर दुकान चुनें।',
    'हर सदस्य को आधार नंबर के साथ जोड़ें और निवास प्रमाण, बैंक पासबुक, स्वघोषणा पत्र व फोटो अपलोड करें।',
    'पोर्टल जो Acknowledgement Number दे, उसे सुरक्षित रखें।',
    'डीलर की e-PoS मशीन पर या Mera eKYC ऐप के फेस ऑथेंटिकेशन से आधार e-KYC पूरी करें — इसके बिना अप्रूवल नहीं बढ़ता।',
    'प्रिंटेड आवेदन और स्व-सत्यापित कॉपियां प्रखंड आपूर्ति कार्यालय में जमा करें, फिर स्टेटस पेज पर फाइल Approved होने तक देखें।',
  ],
  faqs: [
    {
      q_en: 'How much grain does a ration card give each month?',
      a_en:
        'Under NFSA, a priority household (PHH) card gives 5 kg per member per month and an AAY card gives 35 kg per family per month. Jharkhand adds 1 kg free Chana Dal and 1 kg free salt per card, and its Green card gives 5 kg rice per member per month to families outside the NFSA quota.',
      q_hi: 'राशन कार्ड पर हर महीने कितना अनाज मिलता है?',
      a_hi:
        'NFSA में प्राथमिकता परिवार (PHH) कार्ड पर प्रति सदस्य प्रति माह 5 kg और AAY कार्ड पर प्रति परिवार प्रति माह 35 kg मिलता है। झारखंड प्रति कार्ड 1 kg मुफ्त चना दाल व 1 kg मुफ्त नमक भी देता है, और हरा कार्ड NFSA कोटे से बाहर के परिवारों को प्रति सदस्य प्रति माह 5 kg चावल देता है।',
    },
    {
      q_en: 'Is the grain free or do I pay per kilogram?',
      a_en:
        'For NFSA cards the grain is free while the Pradhan Mantri Garib Kalyan Anna Yojana runs, which the Cabinet extended to 31 December 2028. A dealer cannot charge for the monthly NFSA quota during this period. If you are asked for money, note the dealer’s name and complain on the state food department helpline.',
      q_hi: 'अनाज मुफ्त है या किलो के हिसाब से पैसा देना पड़ता है?',
      a_hi:
        'NFSA कार्ड पर अनाज तब तक मुफ्त है जब तक प्रधानमंत्री गरीब कल्याण अन्न योजना चलती है, जिसे कैबिनेट ने 31 दिसंबर 2028 तक बढ़ाया है। इस अवधि में डीलर महीने का NFSA कोटा का पैसा नहीं ले सकता। पैसा मांगा जाए तो डीलर का नाम लिखकर खाद्य विभाग की हेल्पलाइन पर शिकायत करें।',
    },
    {
      q_en: 'Can I use my ration card in another district or state?',
      a_en:
        'An NFSA card can be used at any e-PoS enabled Fair Price Shop anywhere in India under One Nation One Ration Card, which is useful when a worker migrates for a job. A state-funded card such as Jharkhand’s Green card works only inside the state, because the grain is paid for by the state budget.',
      q_hi: 'क्या राशन कार्ड दूसरे जिले या राज्य में चलेगा?',
      a_hi:
        'NFSA कार्ड वन नेशन वन राशन कार्ड के तहत देश के किसी भी e-PoS वाली उचित दर दुकान पर चलता है, जो काम के लिए दूसरे राज्य जाने वाले श्रमिक के लिए उपयोगी है। झारखंड के हरे कार्ड जैसा राज्य वित्तपोषित कार्ड केवल राज्य के भीतर चलता है, क्योंकि उसका अनाज राज्य के बजट से आता है।',
    },
    {
      q_en: 'How do I add a newborn, a daughter-in-law or a parent to my card?',
      a_en:
        'Submit a member addition request with the new member’s Aadhaar, photograph and relationship proof, either at the dealer or on the state portal, and complete the member’s e-KYC. In Jharkhand ration on the added member begins two months after the addition, so an early request saves grain.',
      q_hi: 'नवजात, बहू या माता-पिता को कार्ड में कैसे जोड़ें?',
      a_hi:
        'नए सदस्य के आधार, फोटो और संबंध प्रमाण के साथ सदस्य जोड़ने का अनुरोध डीलर पर या राज्य पोर्टल पर दें और सदस्य की e-KYC पूरी कराएं। झारखंड में जोड़े गए सदस्य को दो महीने बाद से राशन मिलता है, इसलिए जल्दी आवेदन करने से अनाज बचता है।',
    },
    {
      q_en: 'Why is my card blocked or my name missing from the dealer’s list?',
      a_en:
        'The usual causes are incomplete e-KYC, a duplicate Aadhaar already linked to another card, or a record marked ineligible during verification. Check the status screen first, then the dealer’s list. If the error is on the department’s side, file a grievance on the food department portal with the card number and the dealer’s name.',
      q_hi: 'मेरा कार्ड ब्लॉक क्यों है या डीलर की सूची में नाम क्यों नहीं है?',
      a_hi:
        'आम कारण हैं अधूरी e-KYC, किसी दूसरे कार्ड में पहले से जुड़ा डुप्लीकेट आधार, या सत्यापन में परिवार को अपात्र चिह्नित कर देना। पहले स्टेटस स्क्रीन देखें, फिर डीलर की सूची। यदि गलती विभाग की ओर से है तो राशन कार्ड नंबर और डीलर के नाम के साथ खाद्य विभाग के पोर्टल पर शिकायत दर्ज करें।',
    },
  ] as CategoryFaq[],
  keywords: [
    'ration card',
    'ration card list',
    'nfsa ration card',
    'aay ration card',
    'priority household ration card',
    'jharkhand ration card',
    'jharkhand green card',
    'jsfss green card',
    'one nation one ration card',
    'pmgkay free ration',
    'ration card ekyc',
    'राशन कार्ड',
    'राशन कार्ड सूची',
    'झारखंड राशन कार्ड',
    'हरा कार्ड',
    'खाद्य सुरक्षा योजना',
  ],
  sources: [
    {
      name: 'National Food Security Portal (NFSA)',
      authority: 'Department of Food and Public Distribution, Government of India',
      url: 'https://nfsa.gov.in',
      verificationDate: '2026-12-11',
    },
    {
      name: 'Aahar Jharkhand — ERCMS, cardholder search and PDS services',
      authority: 'Department of Food, Public Distribution and Consumer Affairs, Government of Jharkhand',
      url: 'https://aahar.jharkhand.gov.in',
      verificationDate: '2026-12-11',
    },
    {
      name: 'JSFSS Green Ration Card portal (apply and status)',
      authority: 'Department of Food, Public Distribution and Consumer Affairs, Government of Jharkhand',
      url: 'https://jsfss.jharkhand.gov.in',
      verificationDate: '2026-12-11',
    },
    {
      name: 'Jharkhand Food Department FAQ — entitlements, e-KYC and helplines',
      authority: 'Department of Food, Public Distribution and Consumer Affairs, Government of Jharkhand',
      url: 'https://aahar.jharkhand.gov.in/policy-temps/faq-pgms-aahar',
      verificationDate: '2026-12-11',
    },
    {
      name: 'PGMS grievance portal for ration and PDS complaints',
      authority: 'Department of Food, Public Distribution and Consumer Affairs, Government of Jharkhand',
      url: 'https://pgms.dfcajharkhand.in',
      verificationDate: '2026-12-11',
    },
  ],
};
