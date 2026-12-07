import { CategoryContent } from '@/types';

export const PENSION_CONTENT: CategoryContent = {
  h1_en: 'Social Security & Pension Schemes',
  h1_hi: 'पेंशन व सामाजिक सुरक्षा योजनाएं',
  seoTitle_en: 'Pension Schemes 2026: APY ₹5,000 & PM-SYM ₹3,000',
  seoTitle_hi: 'पेंशन योजना 2026: एपीवाई ₹5,000 व पीएम-एसवाईएम',
  metaDescription_en:
    'Atal Pension Yojana guaranteed ₹1,000–₹5,000 pension, PM Shram Yogi Maan-dhan ₹3,000 pension for unorganised workers, plus ₹2 lakh life and accident cover for a few hundred rupees a year.',
  metaDescription_hi:
    'अटल पेंशन योजना में ₹1,000–₹5,000 गारंटीड पेंशन, असंगठित कामगारों के लिए पीएम श्रम योगी मान-धन ₹3,000 पेंशन, और सालाना कुछ सौ रुपये में ₹2 लाख जीवन व दुर्घटना कवर।',
  lastUpdated: 'December 2026',
  intro_en: [
    '“Pension” in India means two completely different things, and mixing them up wastes years. A contributory pension such as Atal Pension Yojana or PM Shram Yogi Maan-dhan is bought with your own monthly contributions, matched in some cases by the government, and pays a fixed amount from age 60. A social assistance pension — old age, widow or disability pension — is a small state-funded monthly amount for households below the poverty line.',
    'The contributory schemes are the ones worth joining early, because the payout depends on how many years of contribution you accumulate. Joining APY at 18 for a ₹5,000 pension costs far less per month than joining at 40 for the same amount, and the entry window closes at 40.',
    'The third layer is small-ticket insurance sold through the same bank account: PM Jeevan Jyoti Bima for ₹2 lakh of life cover at ₹436 a year, and PM Suraksha Bima for ₹2 lakh of accident cover at ₹20 a year. Both are auto-debited, both lapse silently if the balance is short, and both are frequently discovered to be inactive only when a family tries to claim.',
  ],
  intro_hi: [
    'भारत में “पेंशन” का मतलब दो बिल्कुल अलग चीजें हैं और इन्हें मिला देना सालों की मेहनत बर्बाद करता है। अटल पेंशन योजना या पीएम श्रम योगी मान-धन जैसी अंशदायी पेंशन अपने मासिक अंशदान से खरीदी जाती है, जिसमें कुछ मामलों में सरकार भी बराबर जोड़ती है, और 60 वर्ष से तय राशि मिलती है। सामाजिक सहायता पेंशन — वृद्धावस्था, विधवा या दिव्यांगता पेंशन — गरीबी रेखा से नीचे के घरों के लिए राज्य सरकार की छोटी मासिक राशि है।',
    'अंशदायी योजनाओं में जल्दी जुड़ना फायदेमंद है, क्योंकि भुगतान इस पर निर्भर करता है कि आपने कितने साल अंशदान जमा किया। ₹5,000 पेंशन के लिए 18 साल की उम्र में एपीवाई जॉइन करना 40 साल में जॉइन करने से हर महीने कहीं कम पड़ता है, और प्रवेश की खिड़की 40 पर बंद हो जाती है।',
    'तीसरी परत उसी बैंक खाते से बिकने वाला छोटा बीमा है: ₹436 सालाना में ₹2 लाख जीवन कवर का पीएम जीवन ज्योति बीमा और ₹20 सालाना में ₹2 लाख दुर्घटना कवर का पीएम सुरक्षा बीमा। दोनों ऑटो-डेबिट होते हैं, बैलेंस कम होने पर दोनों चुपचाप बंद हो जाते हैं, और अक्सर पता तब चलता है जब परिवार दावा करने जाता है।',
  ],
  stats: [
    { value_en: '₹1,000 – ₹5,000', value_hi: '₹1,000 – ₹5,000', label_en: 'Guaranteed monthly pension slabs under Atal Pension Yojana', label_hi: 'अटल पेंशन योजना में गारंटीड मासिक पेंशन के स्लैब' },
    { value_en: '₹3,000', value_hi: '₹3,000', label_en: 'Monthly pension under PM Shram Yogi Maan-dhan from age 60', label_hi: 'पीएम श्रम योगी मान-धन में 60 वर्ष से मासिक पेंशन' },
    { value_en: '₹436 / year', value_hi: '₹436 / वर्ष', label_en: 'PM Jeevan Jyoti Bima premium for ₹2 lakh life cover', label_hi: '₹2 लाख जीवन कवर के लिए पीएम जीवन ज्योति बीमा प्रीमियम' },
    { value_en: 'Age 18–40', value_hi: 'आयु 18–40', label_en: 'Entry window for both contributory pension schemes', label_hi: 'दोनों अंशदायी पेंशन योजनाओं में प्रवेश की आयु सीमा' },
  ],
  sections: [
    {
      id: 'two-kinds',
      heading_en: 'Contributory pension or social assistance — know which one you are applying for',
      heading_hi: 'अंशदायी पेंशन या सामाजिक सहायता — जानें किसके लिए आवेदन कर रहे हैं',
      paragraphs_en: [
        'A contributory pension is a contract: you pay a fixed monthly amount until 60, and the fund pays you a fixed monthly pension after that, with the spouse getting a family pension and the nominee receiving the corpus. If you stop paying, the account does not disappear — it continues with whatever has accumulated, but the pension falls.',
        'A social assistance pension is a welfare payment, usually ₹200 to ₹2,000 a month depending on the state, given to old, widowed or disabled persons from households below the poverty line. It requires a BPL or income certificate every year and is often paid quarterly rather than monthly.',
        'The two can coexist in some states but not all, and a family should never stop contributing to APY assuming the state pension will be enough. The state pension is a supplement, not a replacement.',
      ],
      paragraphs_hi: [
        'अंशदायी पेंशन एक अनुबंध है: आप 60 वर्ष तक तय मासिक राशि देते हैं और उसके बाद फंड तय मासिक पेंशन देता है, जिसमें पति या पत्नी को पारिवारिक पेंशन और नामांकित व्यक्ति को कॉर्पस मिलता है। भुगतान रोकने पर खाता खत्म नहीं होता — जो जमा हुआ है उस पर चलता रहता है, लेकिन पेंशन कम हो जाती है।',
        'सामाजिक सहायता पेंशन कल्याण भुगतान है, आमतौर पर राज्य के अनुसार ₹200 से ₹2,000 मासिक, जो गरीबी रेखा से नीचे के घरों के वृद्ध, विधवा या दिव्यांगजनों को मिलती है। इसमें हर साल बीपीएल या आय प्रमाण चाहिए और भुगतान अक्सर मासिक नहीं, तिमाही होता है।',
        'कुछ राज्यों में दोनों साथ चल सकती हैं, सभी में नहीं, और परिवार को यह मानकर एपीवाई का अंशदान बंद नहीं करना चाहिए कि राज्य पेंशन काफी होगी। राज्य पेंशन पूरक है, विकल्प नहीं।',
      ],
    },
    {
      id: 'apy',
      heading_en: 'Atal Pension Yojana: contribution, slabs and the exit rule',
      heading_hi: 'अटल पेंशन योजना: अंशदान, स्लैब और निकास नियम',
      paragraphs_en: [
        'Any Indian citizen aged 18 to 40 with a savings bank account can join. You choose a pension slab of ₹1,000, ₹2,000, ₹3,000, ₹4,000 or ₹5,000 a month, and the contribution is fixed by your age at joining — the earlier you start, the smaller the monthly amount for the same slab.',
        'Contributions are auto-debited monthly, quarterly or half-yearly. At 60 the subscriber receives the chosen pension for life, the spouse receives the same amount as a family pension after the subscriber’s death, and the nominee receives the accumulated corpus.',
        'Exit before 60 is allowed only in narrow cases such as the subscriber’s death or a terminal illness, and the corpus then goes to the spouse or nominee. A subscriber who simply stops paying remains in the scheme with a reduced corpus, so it is better to continue than to default.',
      ],
      paragraphs_hi: [
        '18 से 40 वर्ष का कोई भी भारतीय नागरिक, जिसका बचत बैंक खाता है, जुड़ सकता है। आप ₹1,000, ₹2,000, ₹3,000, ₹4,000 या ₹5,000 मासिक पेंशन का स्लैब चुनते हैं और अंशदान जुड़ने की आयु से तय होता है — जितनी जल्दी शुरू करें, उसी स्लैब के लिए मासिक राशि उतनी कम।',
        'अंशदान मासिक, तिमाही या छमाही ऑटो-डेबिट होता है। 60 वर्ष पर ग्राहक को चुनी हुई पेंशन जीवनभर मिलती है, ग्राहक की मृत्यु के बाद पति या पत्नी को उतनी ही राशि पारिवारिक पेंशन के रूप में, और नामांकित व्यक्ति को जमा कॉर्पस मिलता है।',
        '60 से पहले निकास केवल ग्राहक की मृत्यु या असाध्य रोग जैसी सीमित स्थितियों में मिलता है, और तब कॉर्पस पति-पत्नी या नामांकित को जाता है। जो ग्राहक भुगतान बस बंद कर देता है वह कम कॉर्पस के साथ योजना में बना रहता है, इसलिए डिफॉल्ट से बेहतर है जारी रखना।',
      ],
    },
    {
      id: 'pmsym',
      heading_en: 'PM Shram Yogi Maan-dhan for unorganised workers',
      heading_hi: 'असंगठित कामगारों के लिए पीएम श्रम योगी मान-धन',
      paragraphs_en: [
        'PM-SYM is for unorganised workers aged 18 to 40 with a monthly income below the notified ceiling, who are not members of EPFO, ESIC or NPS and are not income-tax payers. The contribution ranges from ₹55 to ₹200 a month depending on the age at joining, and the government contributes an equal amount.',
        'From 60 the subscriber receives ₹3,000 a month, and the spouse receives ₹1,500 as a family pension. If the subscriber dies before 60, the spouse can continue the scheme by paying the remaining contribution; if both die, the nominee gets the accumulated contribution with interest.',
        'Enrolment happens at a Common Service Centre or a bank branch with an Aadhaar-linked savings account. The scheme does allow exit before 60 with the subscriber’s own contribution plus interest, unlike APY where exit is far more restricted — a point worth knowing if your income is irregular.',
      ],
      paragraphs_hi: [
        'पीएम-एसवाईएम 18 से 40 वर्ष के उन असंगठित कामगारों के लिए है जिनकी मासिक आय अधिसूचित सीमा से कम है, जो ईपीएफओ, ईएसआईसी या एनपीएस के सदस्य नहीं हैं और आयकरदाता नहीं हैं। अंशदान जुड़ने की आयु के अनुसार ₹55 से ₹200 मासिक तक होता है, और सरकार बराबर राशि जोड़ती है।',
        '60 वर्ष से ग्राहक को ₹3,000 मासिक मिलता है और पति या पत्नी को ₹1,500 पारिवारिक पेंशन। 60 से पहले ग्राहक की मृत्यु हो जाए तो पति या पत्नी शेष अंशदान देकर योजना जारी रख सकते हैं; दोनों का देहांत हो जाए तो नामांकित को ब्याज सहित जमा अंशदान मिलता है।',
        'नामांकन आधार से जुड़े बचत खाते के साथ सीएससी या बैंक शाखा में होता है। योजना में 60 से पहले निकास पर ग्राहक का अपना अंशदान ब्याज सहित मिल जाता है, जबकि एपीवाई में निकास बहुत सीमित है — अनियमित आय वालों के लिए यह जानना जरूरी है।',
      ],
    },
    {
      id: 'insurance',
      heading_en: 'The two insurance add-ons most families forget',
      heading_hi: 'वे दो बीमा जोड़ ज्यादातर परिवार भूल जाते हैं',
      paragraphs_en: [
        'PM Jeevan Jyoti Bima gives ₹2 lakh to the nominee on death from any cause, for a ₹436 annual premium, for account holders aged 18 to 50. PM Suraksha Bima gives ₹2 lakh on accidental death or total disability and ₹1 lakh on partial disability, for ₹20 a year, for ages 18 to 70.',
        'Both are annual and both are renewed by auto-debit every June. If the balance is not enough on the debit date, the cover lapses without an SMS in many accounts. The family usually discovers this at the branch counter after a death, when it is too late to reinstate.',
        'The fix is simple: keep at least ₹500 in the account in late May, confirm the debit in June, and record the nominee in the bank’s records — not just in the scheme form. A claim without a registered nominee can take months to settle.',
      ],
      paragraphs_hi: [
        'पीएम जीवन ज्योति बीमा 18 से 50 वर्ष के खाताधारकों को ₹436 सालाना प्रीमियम पर किसी भी कारण से मृत्यु पर नामांकित व्यक्ति को ₹2 लाख देता है। पीएम सुरक्षा बीमा 18 से 70 वर्ष तक ₹20 सालाना पर दुर्घटना में मृत्यु या पूर्ण दिव्यांगता पर ₹2 लाख और आंशिक दिव्यांगता पर ₹1 लाख देता है।',
        'दोनों सालाना हैं और दोनों हर जून ऑटो-डेबिट से नवीनीकृत होते हैं। यदि डेबिट की तारीख पर बैलेंस कम है तो कई खातों में बिना एसएमएस कवर बंद हो जाता है। परिवार को इसका पता अक्सर मृत्यु के बाद शाखा काउंटर पर चलता है, जब बहाली संभव नहीं रहती।',
        'समाधान आसान है: मई के अंत में खाते में कम से कम ₹500 रखें, जून में डेबिट की पुष्टि करें, और नामांकन बैंक के रिकॉर्ड में दर्ज कराएं — केवल योजना फॉर्म में नहीं। बैंक रिकॉर्ड में नामांकित के बिना दावा महीनों ले सकता है।',
      ],
      bullets_en: [
        'Set a reminder to check the June auto-debit every year.',
        'Register the nominee at the branch, not only in the online form.',
        'Keep the passbook entry that shows the premium debit — it is your proof of cover.',
        'A lapsed year cannot be claimed even if the death happens days later.',
      ],
      bullets_hi: [
        'हर साल जून के ऑटो-डेबिट की जांच के लिए रिमाइंडर रखें।',
        'नामांकन केवल ऑनलाइन फॉर्म में नहीं, शाखा में भी दर्ज कराएं।',
        'प्रीमियम डेबिट दिखाने वाली पासबुक प्रविष्टि संभालें — यही कवर का प्रमाण है।',
        'बंद हुए साल का दावा नहीं मिलता, चाहे मृत्यु कुछ दिन बाद ही हो।',
      ],
    },
  ],
  eligibilityRows: [
    {
      scheme_en: 'Atal Pension Yojana',
      scheme_hi: 'अटल पेंशन योजना',
      who_en: 'Indian citizens aged 18–40 with a savings account who are not income-tax payers',
      who_hi: 'बचत खाता रखने वाले 18–40 वर्ष के भारतीय नागरिक, जो आयकरदाता न हों',
      proof_en: 'Aadhaar, savings account, mobile number, auto-debit mandate',
      proof_hi: 'आधार, बचत खाता, मोबाइल नंबर, ऑटो-डेबिट मैंडेट',
      slug: 'atal-pension-yojana-apy-retirement',
    },
    {
      scheme_en: 'PM Shram Yogi Maan-dhan',
      scheme_hi: 'पीएम श्रम योगी मान-धन',
      who_en: 'Unorganised workers aged 18–40 below the income ceiling, not in EPFO/ESIC/NPS',
      who_hi: 'आय सीमा से नीचे के 18–40 वर्ष के असंगठित कामगार, ईपीएफओ/ईएसआईसी/एनपीएस में नहीं',
      proof_en: 'Aadhaar, savings account, self-declaration of occupation and income',
      proof_hi: 'आधार, बचत खाता, व्यवसाय व आय की स्व-घोषणा',
      slug: 'pm-shram-yogi-maan-dhan-pension',
    },
    {
      scheme_en: 'PM Jeevan Jyoti Bima',
      scheme_hi: 'पीएम जीवन ज्योति बीमा',
      who_en: 'Savings account holders aged 18–50 who consent to the annual auto-debit',
      who_hi: '18–50 वर्ष के बचत खाताधारक, जो सालाना ऑटो-डेबिट की सहमति दें',
      proof_en: 'Active savings account, Aadhaar, nominee details',
      proof_hi: 'सक्रिय बचत खाता, आधार, नामांकन विवरण',
      slug: 'pm-jeevan-jyoti-bima-yojana-life-cover',
    },
  ],
  documents_en: [
    'Aadhaar card linked to an active savings bank account',
    'Savings account passbook with the correct name and IFSC',
    'Mobile number for OTP and auto-debit alerts',
    'Nominee name, relationship, date of birth and address',
    'Income or occupation self-declaration for PM-SYM',
    'Bank account standing instructions for the monthly contribution',
  ],
  documents_hi: [
    'सक्रिय बचत बैंक खाते से जुड़ा आधार कार्ड',
    'सही नाम और आईएफएससी वाली बचत खाता पासबुक',
    'ओटीपी और ऑटो-डेबिट अलर्ट के लिए मोबाइल नंबर',
    'नामांकित व्यक्ति का नाम, संबंध, जन्म तिथि और पता',
    'पीएम-एसवाईएम के लिए आय या व्यवसाय की स्व-घोषणा',
    'मासिक अंशदान के लिए बैंक खाते का स्थायी निर्देश',
  ],
  steps_en: [
    'Decide the pension amount you need, then check the contribution for your current age.',
    'Open or activate a savings account and complete Aadhaar seeding.',
    'Register for APY at the bank, or for PM-SYM at a CSC or bank branch.',
    'Set the auto-debit and keep the balance ready before the debit date.',
    'Register the nominee at the branch and keep the acknowledgement.',
    'Confirm the June insurance renewals every year and check the passbook entry.',
  ],
  steps_hi: [
    'पहले तय करें कि कितनी पेंशन चाहिए, फिर अपनी मौजूदा आयु का अंशदान देखें।',
    'बचत खाता खोलें या सक्रिय करें और आधार सीडिंग पूरी करें।',
    'एपीवाई के लिए बैंक में, या पीएम-एसवाईएम के लिए सीएससी या बैंक शाखा में पंजीकरण करें।',
    'ऑटो-डेबिट सेट करें और डेबिट तारीख से पहले बैलेंस तैयार रखें।',
    'शाखा में नामांकन दर्ज कराएं और पावती संभालें।',
    'हर साल जून में बीमा नवीनीकरण की पुष्टि करें और पासबुक प्रविष्टि देखें।',
  ],
  faqs: [
    {
      q_en: 'What happens if an Atal Pension Yojana auto-debit fails?',
      a_en:
        'The account is not closed immediately. Pay the overdue contribution through the bank along with the applicable charges to keep the pension amount intact; repeated failures over a long period can reduce the pension or lead to closure under the scheme rules.',
      q_hi: 'अटल पेंशन योजना की ऑटो-डेबिट फेल हो जाए तो क्या होता है?',
      a_hi:
        'खाता तुरंत बंद नहीं होता। पेंशन राशि बनी रहे इसके लिए बैंक से बकाया अंशदान लागू शुल्क के साथ जमा करें; लंबे समय तक बार-बार फेल होने पर योजना नियमों के तहत पेंशन घट सकती है या खाता बंद हो सकता है।',
    },
    {
      q_en: 'Can a person receive a state old-age pension and PM-SYM together?',
      a_en:
        'Usually yes, because a state old-age pension is a welfare assistance payment and PM-SYM is a contributory pension funded by the subscriber and the Centre. State rules differ and some states count the central pension while fixing assistance, so confirm with the social welfare office before assuming both will continue.',
      q_hi: 'क्या राज्य वृद्धावस्था पेंशन और पीएम-एसवाईएम साथ मिल सकते हैं?',
      a_hi:
        'आमतौर पर हां, क्योंकि राज्य वृद्धावस्था पेंशन कल्याण सहायता है और पीएम-एसवाईएम अंशदायी पेंशन है जिसे ग्राहक और केंद्र मिलकर देते हैं। राज्य नियम अलग हैं और कुछ राज्य सहायता तय करते समय केंद्रीय पेंशन जोड़कर देखते हैं, इसलिए दोनों जारी रहेंगे मानने से पहले समाज कल्याण कार्यालय से पुष्टि करें।',
    },
    {
      q_en: 'Can I join Atal Pension Yojana after 40?',
      a_en:
        'No. The entry age for APY is 18 to 40, and the window does not reopen. A person above 40 can look at other options such as NPS or a state pension scheme, but APY itself cannot be started after the fortieth birthday.',
      q_hi: '40 साल के बाद अटल पेंशन योजना में जुड़ सकते हैं?',
      a_hi:
        'नहीं। एपीवाई में प्रवेश की आयु 18 से 40 है और यह खिड़की दोबारा नहीं खुलती। 40 से अधिक व्यक्ति एनपीएस या राज्य पेंशन योजना जैसे विकल्प देख सकता है, लेकिन एपीवाई चालीसवें जन्मदिन के बाद शुरू नहीं हो सकती।',
    },
    {
      q_en: 'What happens if I stop paying my APY contribution?',
      a_en:
        'The account is not closed. It continues with the amount already accumulated, and the pension at 60 is lower than the slab you had chosen. Contributions can be resumed with the overdue amounts, so a gap is recoverable — but the earlier you resume, the better the final pension.',
      q_hi: 'एपीवाई का अंशदान बंद कर दें तो क्या होगा?',
      a_hi:
        'खाता बंद नहीं होता। जो राशि जमा है उस पर चलता रहता है और 60 वर्ष पर पेंशन चुने हुए स्लैब से कम होती है। बकाया राशि देकर अंशदान फिर शुरू किया जा सकता है, यानी अंतराल पूरा हो सकता है — लेकिन जितनी जल्दी शुरू करें, अंतिम पेंशन उतनी बेहतर।',
    },
    {
      q_en: 'Is PM-SYM better than APY for a daily-wage worker?',
      a_en:
        'PM-SYM is designed for unorganised workers with income below the ceiling and offers a fixed ₹3,000 pension with an equal government contribution, plus easier exit before 60. APY offers flexible slabs and a spouse pension but restricts early exit. A worker eligible for both should compare the monthly contribution for their age.',
      q_hi: 'दिहाड़ी मजदूर के लिए पीएम-एसवाईएम एपीवाई से बेहतर है?',
      a_hi:
        'पीएम-एसवाईएम आय सीमा से नीचे के असंगठित कामगारों के लिए बनी है और सरकार के बराबर अंशदान के साथ तय ₹3,000 पेंशन देती है, साथ ही 60 से पहले निकास आसान है। एपीवाई लचीले स्लैब और पति-पत्नी पेंशन देती है लेकिन जल्दी निकास सीमित है। दोनों के पात्र कामगार को अपनी आयु के मासिक अंशदान की तुलना करनी चाहिए।',
    },
    {
      q_en: 'Why was my PMJJBY claim rejected?',
      a_en:
        'The most common reason is that the cover had lapsed because the annual auto-debit failed, or that the death was recorded more than the allowed period after the policy year ended. Claims are also delayed when no nominee is registered with the bank.',
      q_hi: 'मेरा पीएमजेजेबीवाई दावा क्यों अस्वीकृत हुआ?',
      a_hi:
        'सबसे आम कारण है सालाना ऑटो-डेबिट फेल होने से कवर बंद हो जाना, या पॉलिसी वर्ष खत्म होने के बाद अनुमत अवधि से देर से मृत्यु दर्ज होना। बैंक में नामांकित व्यक्ति दर्ज न हो तो दावा देरी से भी निपटता है।',
    },
    {
      q_en: 'Can I get a state old-age pension and APY together?',
      a_en:
        'In many states yes, because the state pension is social assistance and APY is a contributory pension bought with your own money. Rules differ by state, so confirm with the social welfare office before assuming the two are mutually exclusive.',
      q_hi: 'क्या राज्य की वृद्धावस्था पेंशन और एपीवाई साथ मिल सकती हैं?',
      a_hi:
        'कई राज्यों में हां, क्योंकि राज्य पेंशन सामाजिक सहायता है और एपीवाई अपने पैसे से खरीदी अंशदायी पेंशन। नियम राज्य-राज्य में अलग हैं, इसलिए दोनों को परस्पर विशिष्ट मानने से पहले समाज कल्याण कार्यालय से पुष्टि करें।',
    },
  ],
  keywords: [
    'atal pension yojana chart',
    'apy contribution table',
    'pm shram yogi maan dhan apply',
    'pmjjby 436 premium',
    'pension scheme for unorganised workers',
    'पेंशन योजना 2026',
    'अटल पेंशन योजना',
    'पीएम श्रम योगी मान धन',
    'जीवन ज्योति बीमा',
  ],
  sources: [
    {
      name: 'Atal Pension Yojana — subscriber portal',
      authority: 'PFRDA / NPS Trust',
      url: 'https://www.npscra.nsdl.co.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'PM Shram Yogi Maan-dhan',
      authority: 'Ministry of Labour & Employment',
      url: 'https://maandhan.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'Jan Suraksha — PMJJBY and PMSBY',
      authority: 'Department of Financial Services',
      url: 'https://www.jansuraksha.gov.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'Pension schemes and social security',
      authority: 'Ministry of Labour & Employment',
      url: 'https://labour.gov.in',
      verificationDate: '2026-12-07',
    },
  ],
};
