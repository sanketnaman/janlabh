import { SchemeGuide } from '@/types';

export const SURYA_GHAR_GUIDE: SchemeGuide = {
  slug: 'pm-surya-ghar-muft-bijli-yojana',
  seoTitle_en: 'PM Surya Ghar 2026: ₹78,000 Solar Subsidy',
  seoTitle_hi: 'पीएम सूर्य घर 2026: ₹78,000 सोलर सब्सिडी',
  metaDescription_en:
    'PM Surya Ghar gives ₹30,000 per kW for the first 2 kW and ₹18,000 for the third, capped at ₹78,000, plus up to 300 free units a month. Subsidy slabs, net metering and the application order.',
  metaDescription_hi:
    'पीएम सूर्य घर पहले 2 किलोवाट पर ₹30,000 प्रति किलोवाट और तीसरे पर ₹18,000 देती है, अधिकतम ₹78,000, साथ में 300 यूनिट तक मुफ्त बिजली। सब्सिडी स्लैब, नेट मीटरिंग और आवेदन क्रम।',
  h1_en: 'PM Surya Ghar: Muft Bijli Yojana — Rooftop Solar Subsidy up to ₹78,000',
  h1_hi: 'पीएम सूर्य घर: मुफ्त बिजली योजना — ₹78,000 तक रूफटॉप सोलर सब्सिडी',
  lastUpdated: 'December 2026',
  quickFacts: [
    {
      label_en: 'Subsidy structure',
      label_hi: 'सब्सिडी ढांचा',
      value_en: '₹30,000/kW up to 2 kW, then ₹18,000/kW for the third kW',
      value_hi: '2 किलोवाट तक ₹30,000/किलोवाट, तीसरे किलोवाट पर ₹18,000/किलोवाट',
    },
    {
      label_en: 'Maximum subsidy',
      label_hi: 'अधिकतम सब्सिडी',
      value_en: '₹78,000 for a 3 kW residential system; larger systems stay at this cap',
      value_hi: '3 किलोवाट आवासीय सिस्टम पर ₹78,000; बड़े सिस्टम पर भी यही सीमा',
    },
    {
      label_en: 'Free electricity',
      label_hi: 'मुफ्त बिजली',
      value_en: 'Up to 300 units per month for a 3 kW installation',
      value_hi: '3 किलोवाट स्थापना पर प्रति माह 300 यूनिट तक',
    },
    {
      label_en: 'Where to apply',
      label_hi: 'कहां आवेदन',
      value_en: 'pmsuryaghar.gov.in, then a vendor registered on the national portal',
      value_hi: 'pmsuryaghar.gov.in, फिर राष्ट्रीय पोर्टल पर पंजीकृत वेंडर',
    },
  ],
  sections: [
    {
      id: 'how-subsidy-works',
      heading_en: 'How the ₹78,000 is actually calculated',
      heading_hi: '₹78,000 असल में कैसे जुड़ता है',
      paragraphs_en: [
        'The subsidy is per kilowatt, not a flat amount. A 1 kW system gets ₹30,000, a 2 kW system gets ₹60,000, and a 3 kW system gets ₹78,000 because the third kilowatt is paid at the lower rate of ₹18,000 [Source 1]. Above 3 kW the residential subsidy stays capped at ₹78,000, so a 5 kW roof does not get ₹1.3 lakh.',
        'For group housing societies and resident welfare associations the calculation changes: common facilities get ₹18,000 per kW, up to 500 kW at 3 kW per house, including EV charging points [Source 1]. Special category states get an additional 10% per kW, which is added on top of the central slab.',
        'The money is not paid to you before installation. You pay the vendor, the plant is installed and net-metered, and the subsidy is then transferred to your bank account after the discom verifies the commissioning report on the national portal.',
      ],
      paragraphs_hi: [
        'सब्सिडी प्रति किलोवाट है, एकमुश्त राशि नहीं। 1 किलोवाट पर ₹30,000, 2 किलोवाट पर ₹60,000 और 3 किलोवाट पर ₹78,000 मिलते हैं क्योंकि तीसरा किलोवाट ₹18,000 की कम दर से जुड़ता है [Source 1]। 3 किलोवाट से ऊपर आवासीय सब्सिडी ₹78,000 पर सीमित रहती है, इसलिए 5 किलोवाट की छत पर ₹1.3 लाख नहीं मिलते।',
        'ग्रुप हाउसिंग सोसाइटी और रेजिडेंट वेलफेयर एसोसिएशन के लिए गणना बदलती है: साझा सुविधाओं पर ₹18,000 प्रति किलोवाट, प्रति घर 3 किलोवाट के हिसाब से 500 किलोवाट तक, ईवी चार्जिंग पॉइंट सहित [Source 1]। विशेष श्रेणी राज्यों को प्रति किलोवाट अतिरिक्त 10% मिलता है, जो केंद्रीय स्लैब के ऊपर जुड़ता है।',
        'पैसा स्थापना से पहले नहीं मिलता। आप वेंडर को भुगतान करते हैं, प्लांट लगता है और नेट मीटर होता है, उसके बाद डिस्कॉम द्वारा राष्ट्रीय पोर्टल पर कमीशनिंग रिपोर्ट सत्यापित करने पर सब्सिडी आपके बैंक खाते में आती है।',
      ],
    },
    {
      id: 'sizing',
      heading_en: 'Sizing the system to your bill, not to the subsidy',
      heading_hi: 'सब्सिडी नहीं, अपने बिल के हिसाब से सिस्टम चुनें',
      paragraphs_en: [
        'The portal’s own guidance maps consumption to capacity: 0–150 units a month suits 1–2 kW, 150–300 units suits 2–3 kW, and above 300 units needs more than 3 kW [Source 1]. Oversizing wastes capital because exported units are settled at the discom’s net-metering rate, not at the retail tariff you pay.',
        'A 3 kW system needs roughly 300 square feet of shadow-free roof, and the structure has to hold the module weight plus wind load. If the roof is shared, get written consent from the society or the co-owners before the feasibility approval, because the discom asks for it at the net-metering stage.',
        'Sanctioned load matters too. If your connection is 2 kW and you install 3 kW, the discom may restrict the inverter capacity to the sanctioned load unless you first apply for an increase.',
      ],
      paragraphs_hi: [
        'पोर्टल का अपना मार्गदर्शन खपत को क्षमता से जोड़ता है: 0–150 यूनिट मासिक पर 1–2 किलोवाट, 150–300 यूनिट पर 2–3 किलोवाट और 300 से ऊपर के लिए 3 किलोवाट से अधिक [Source 1]। जरूरत से बड़ा सिस्टम पूंजी बर्बाद करता है क्योंकि निर्यात यूनिट डिस्कॉम की नेट-मीटरिंग दर पर बिकती हैं, उस खुदरा दर पर नहीं जो आप देते हैं।',
        '3 किलोवाट सिस्टम को लगभग 300 वर्ग फुट छाया-मुक्त छत चाहिए और ढांचे को मॉड्यूल का वजन और हवा का दबाव दोनों झेलना होता है। छत साझा हो तो फिजिबिलिटी स्वीकृति से पहले सोसाइटी या सह-मालिकों की लिखित सहमति लें, क्योंकि नेट-मीटरिंग चरण पर डिस्कॉम इसे मांगता है।',
        'स्वीकृत लोड भी मायने रखता है। यदि कनेक्शन 2 किलोवाट का है और 3 किलोवाट लगा रहे हैं, तो डिस्कॉम इनवर्टर क्षमता को स्वीकृत लोड तक सीमित कर सकता है, जब तक पहले लोड बढ़वाने का आवेदन न किया जाए।',
      ],
    },
    {
      id: 'application-order',
      heading_en: 'The application order that avoids a rejected subsidy',
      heading_hi: 'वह आवेदन क्रम जो सब्सिडी अस्वीकृत होने से बचाता है',
      paragraphs_en: [
        'Register on the national portal with your electricity consumer number and Aadhaar, then wait for feasibility approval from the discom [Source 1]. Do not let a vendor install anything before that approval — a plant installed first often cannot be regularised for subsidy.',
        'After approval, choose a vendor registered on the portal for your district, get the quotation and the warranty terms in writing, and only then sign. The vendor submits the installation and commissioning details, and the discom installs the net meter [Source 3].',
        'The subsidy is released to the bank account seeded in the portal application. A name mismatch between the electricity connection, Aadhaar and the bank account is the most common reason a completed installation still shows “subsidy pending”.',
      ],
      paragraphs_hi: [
        'राष्ट्रीय पोर्टल पर अपने बिजली उपभोक्ता संख्या और आधार से पंजीकरण करें, फिर डिस्कॉम की फिजिबिलिटी स्वीकृति का इंतजार करें [Source 1]। उस स्वीकृति से पहले वेंडर से कुछ भी न लगवाएं — पहले लगाया गया प्लांट अक्सर सब्सिडी के लिए नियमित नहीं हो पाता।',
        'स्वीकृति के बाद अपने जिले के लिए पोर्टल पर पंजीकृत वेंडर चुनें, कोटेशन और वारंटी की शर्तें लिखित में लें, तभी हस्ताक्षर करें। वेंडर स्थापना और कमीशनिंग विवरण जमा करता है और डिस्कॉम नेट मीटर लगाता है [Source 3]।',
        'सब्सिडी उसी बैंक खाते में आती है जो पोर्टल आवेदन में जोड़ा गया था। बिजली कनेक्शन, आधार और बैंक खाते में नाम का मेल न होना ही सबसे आम कारण है कि पूरी स्थापना के बाद भी “सब्सिडी लंबित” दिखता है।',
      ],
      bullets_en: [
        'Portal registration with the consumer number — not a new connection request.',
        'Feasibility approval from the discom before any installation.',
        'Registered vendor, written quotation, and the portal’s commissioning form.',
        'Net meter installation, then subsidy credit after verification.',
      ],
      bullets_hi: [
        'उपभोक्ता संख्या के साथ पोर्टल पंजीकरण — नए कनेक्शन का आवेदन नहीं।',
        'किसी भी स्थापना से पहले डिस्कॉम की फिजिबिलिटी स्वीकृति।',
        'पंजीकृत वेंडर, लिखित कोटेशन और पोर्टल का कमीशनिंग फॉर्म।',
        'नेट मीटर स्थापना, फिर सत्यापन के बाद सब्सिडी जमा।',
      ],
    },
    {
      id: 'returns',
      heading_en: 'What the 300 free units really mean',
      heading_hi: '300 मुफ्त यूनिट का असली मतलब',
      paragraphs_en: [
        'A 3 kW plant generates roughly 12–15 units a day in most of India, which is about 360–450 units a month. The household consumes part of that directly, and the surplus is exported to the grid and adjusted in the bill, which is where the “up to 300 free units” figure comes from. The scheme was launched with a target of one crore rooftop households and the promise of up to 300 units of free electricity a month [Source 4].',
        'Net metering means you pay only for the difference between import and export in a billing cycle. If you export more than you import, the surplus is usually carried forward for a limited period rather than paid in cash, and the rule differs by state [Source 2].',
        'The plant needs cleaning every few weeks and an inverter replacement somewhere between year 8 and 12. Budget for both; a rooftop system is a 25-year asset but not a maintenance-free one.',
      ],
      paragraphs_hi: [
        '3 किलोवाट प्लांट भारत के अधिकांश हिस्सों में रोज लगभग 12–15 यूनिट बनाता है, यानी महीने में करीब 360–450 यूनिट। घर इसका कुछ हिस्सा सीधे खपत करता है और बाकी ग्रिड को निर्यात होकर बिल में समायोजित होता है — “300 मुफ्त यूनिट तक” का आंकड़ा यहीं से आता है। योजना एक करोड़ रूफटॉप घरों के लक्ष्य और महीने में 300 यूनिट तक मुफ्त बिजली के वादे के साथ शुरू हुई थी [Source 4]।',
        'नेट मीटरिंग का मतलब है कि आप बिलिंग चक्र में आयात और निर्यात के अंतर का ही भुगतान करते हैं। यदि निर्यात आयात से ज्यादा है तो अधिकांश राज्यों में अतिरिक्त यूनिट सीमित अवधि के लिए आगे बढ़ती हैं, नकद नहीं मिलतीं, और नियम राज्य-राज्य में अलग हैं [Source 2]।',
        'प्लांट को हर कुछ हफ्तों में सफाई चाहिए और इनवर्टर 8 से 12 साल के बीच बदलना पड़ सकता है। दोनों का बजट रखें; रूफटॉप सिस्टम 25 साल की संपत्ति है, लेकिन बिना रखरखाव नहीं चलती।',
      ],
    },
    {
      id: 'problems',
      heading_en: 'Where applications actually get stuck',
      heading_hi: 'आवेदन असल में कहां अटकते हैं',
      paragraphs_en: [
        'The first blockage is a vendor who is not registered on the national portal. Such a vendor can install a plant, but cannot upload the commissioning report, and without that upload the subsidy file does not move.',
        'The second is a mismatch in the consumer number or the bank account. The subsidy is mapped to the consumer number in the application, so a married daughter’s account, a joint account with a different first holder, or a closed account will hold the payment.',
        'The third is the net meter, which is a discom function and can take weeks after installation. Until the meter is changed, the plant may generate but the export is not credited, and the subsidy stays pending on the portal.',
      ],
      paragraphs_hi: [
        'पहली रुकावट ऐसा वेंडर है जो राष्ट्रीय पोर्टल पर पंजीकृत नहीं। वह प्लांट लगा सकता है, लेकिन कमीशनिंग रिपोर्ट अपलोड नहीं कर सकता, और उस अपलोड के बिना सब्सिडी फाइल आगे नहीं बढ़ती।',
        'दूसरी रुकावट उपभोक्ता संख्या या बैंक खाते में मेल न होना है। सब्सिडी आवेदन में दर्ज उपभोक्ता संख्या से जुड़ी होती है, इसलिए विवाहित बेटी का खाता, अलग पहले धारक वाला संयुक्त खाता या बंद खाता भुगतान रोक देता है।',
        'तीसरी रुकावट नेट मीटर है, जो डिस्कॉम का काम है और स्थापना के बाद हफ्तों ले सकता है। मीटर बदलने तक प्लांट बिजली बना सकता है पर निर्यात जमा नहीं होता और सब्सिडी पोर्टल पर लंबित रहती है।',
      ],
    },
  ],
  tables: [
    {
      title_en: 'Residential subsidy by system size',
      title_hi: 'सिस्टम आकार के अनुसार आवासीय सब्सिडी',
      note_en: 'Special category states get an additional 10% per kW. Figures as published on the national portal.',
      note_hi: 'विशेष श्रेणी राज्यों को प्रति किलोवाट अतिरिक्त 10% मिलता है। आंकड़े राष्ट्रीय पोर्टल पर प्रकाशित।',
      columns_en: ['System size', 'Subsidy', 'Suitable monthly consumption'],
      columns_hi: ['सिस्टम आकार', 'सब्सिडी', 'उपयुक्त मासिक खपत'],
      rows_en: [
        ['1 kW', '₹30,000', '0–150 units'],
        ['2 kW', '₹60,000', '150–300 units'],
        ['3 kW', '₹78,000', 'Above 300 units'],
        ['Above 3 kW', 'Capped at ₹78,000', 'Larger homes; surplus exported at net-metering rate'],
      ],
      rows_hi: [
        ['1 किलोवाट', '₹30,000', '0–150 यूनिट'],
        ['2 किलोवाट', '₹60,000', '150–300 यूनिट'],
        ['3 किलोवाट', '₹78,000', '300 यूनिट से अधिक'],
        ['3 किलोवाट से ऊपर', '₹78,000 पर सीमित', 'बड़े घर; अतिरिक्त बिजली नेट-मीटरिंग दर पर'],
      ],
    },
  ],
  eligible_en: [
    'An Indian household with its own roof and a valid, active electricity connection',
    'Residential consumers in any state or union territory covered by the national portal',
    'Group housing societies and RWAs, for common facilities including EV charging',
    'A consumer whose connection is in their own name, or a family member’s name with consent',
  ],
  eligible_hi: [
    'अपनी छत और वैध, सक्रिय बिजली कनेक्शन वाला भारतीय परिवार',
    'राष्ट्रीय पोर्टल से जुड़े किसी भी राज्य या केंद्रशासित प्रदेश का आवासीय उपभोक्ता',
    'ग्रुप हाउसिंग सोसाइटी और आरडब्ल्यूए, ईवी चार्जिंग सहित साझा सुविधाओं के लिए',
    'जिसका कनेक्शन अपने नाम पर हो, या परिवार के सदस्य के नाम पर हो और सहमति हो',
  ],
  notEligible_en: [
    'Commercial or industrial connections, which are outside the residential slab',
    'A property where a subsidised solar plant was already installed under another programme',
    'Installations started before feasibility approval — these cannot be regularised for subsidy',
    'A rooftop with no shadow-free area or without structural clearance',
  ],
  notEligible_hi: [
    'वाणिज्यिक या औद्योगिक कनेक्शन, जो आवासीय स्लैब से बाहर हैं',
    'जिस संपत्ति पर पहले किसी अन्य कार्यक्रम में सब्सिडी वाला सोलर प्लांट लग चुका है',
    'फिजिबिलिटी स्वीकृति से पहले शुरू की गई स्थापना — इन्हें सब्सिडी के लिए नियमित नहीं किया जा सकता',
    'ऐसी छत जहां छाया-मुक्त जगह नहीं या ढांचागत स्वीकृति नहीं',
  ],
  documents_en: [
    'Electricity bill or consumer number of the residential connection',
    'Aadhaar card of the connection holder',
    'Bank account passbook in the same name, seeded with Aadhaar',
    'Proof of roof ownership, or society NOC for a shared roof',
    'Mobile number linked to Aadhaar for portal OTP',
    'Registered vendor’s quotation and warranty documents',
    'Cancelled cheque for the subsidy credit',
    'Net-metering application acknowledgement from the discom',
  ],
  documents_hi: [
    'आवासीय कनेक्शन का बिजली बिल या उपभोक्ता संख्या',
    'कनेक्शन धारक का आधार कार्ड',
    'उसी नाम का बैंक खाता पासबुक, आधार से जुड़ा',
    'छत के स्वामित्व का प्रमाण, साझा छत पर सोसाइटी एनओसी',
    'पोर्टल ओटीपी के लिए आधार से जुड़ा मोबाइल नंबर',
    'पंजीकृत वेंडर का कोटेशन और वारंटी दस्तावेज',
    'सब्सिडी जमा के लिए रद्द चेक',
    'डिस्कॉम से नेट-मीटरिंग आवेदन की पावती',
  ],
  steps_en: [
    'Register on pmsuryaghar.gov.in with the consumer number and Aadhaar OTP.',
    'Wait for feasibility approval from your distribution company.',
    'Choose a vendor registered on the portal for your district and take a written quotation.',
    'Complete the installation and let the vendor upload the commissioning details.',
    'Get the net meter installed by the discom.',
    'Confirm the subsidy credit in the seeded bank account and keep the bank statement.',
  ],
  steps_hi: [
    'उपभोक्ता संख्या और आधार ओटीपी के साथ pmsuryaghar.gov.in पर पंजीकरण करें।',
    'अपनी वितरण कंपनी की फिजिबिलिटी स्वीकृति का इंतजार करें।',
    'अपने जिले के लिए पोर्टल पर पंजीकृत वेंडर चुनें और लिखित कोटेशन लें।',
    'स्थापना पूरी कराएं और वेंडर से कमीशनिंग विवरण अपलोड कराएं।',
    'डिस्कॉम से नेट मीटर लगवाएं।',
    'जुड़े बैंक खाते में सब्सिडी जमा होने की पुष्टि करें और स्टेटमेंट रखें।',
  ],
  statusCheck_en:
    'Log in to pmsuryaghar.gov.in with the same mobile number used at registration; the dashboard shows each stage — application submitted, feasibility approved, installation completed, net meter installed and subsidy credited [Source 1]. If the plant is installed but the status is still at feasibility, the vendor has not uploaded the commissioning report.',
  statusCheck_hi:
    'उसी मोबाइल नंबर से pmsuryaghar.gov.in पर लॉगिन करें जो पंजीकरण में दिया था; डैशबोर्ड हर चरण दिखाता है — आवेदन जमा, फिजिबिलिटी स्वीकृत, स्थापना पूर्ण, नेट मीटर लगा और सब्सिडी जमा [Source 1]। यदि प्लांट लग चुका है पर स्थिति फिजिबिलिटी पर है, तो वेंडर ने कमीशनिंग रिपोर्ट अपलोड नहीं की।',
  problems: [
    {
      problem_en: 'The vendor installed the plant but the portal shows no commissioning',
      problem_hi: 'वेंडर ने प्लांट लगाया पर पोर्टल पर कमीशनिंग नहीं दिखती',
      solution_en:
        'Only a vendor registered on the national portal can upload the commissioning report. Ask for the vendor’s portal ID, and if they are not registered, get the installation inspected by a registered vendor who can upload it.',
      solution_hi:
        'केवल राष्ट्रीय पोर्टल पर पंजीकृत वेंडर ही कमीशनिंग रिपोर्ट अपलोड कर सकता है। वेंडर की पोर्टल आईडी मांगें, और यदि वह पंजीकृत नहीं है तो ऐसे पंजीकृत वेंडर से जांच कराएं जो उसे अपलोड कर सके।',
    },
    {
      problem_en: 'Subsidy is pending although everything is complete',
      problem_hi: 'सब पूरा होने के बाद भी सब्सिडी लंबित है',
      solution_en:
        'Check the bank account seeded in the application. The subsidy is credited only to an Aadhaar-seeded account in the consumer’s name; a joint account, a closed account or a name mismatch will hold it indefinitely.',
      solution_hi:
        'आवेदन में जोड़ा गया बैंक खाता जांचें। सब्सिडी केवल उपभोक्ता के नाम के आधार से जुड़े खाते में आती है; संयुक्त खाता, बंद खाता या नाम का मेल न होना उसे अनिश्चित काल तक रोक देता है।',
    },
    {
      problem_en: 'The discom says the sanctioned load is too low for the plant',
      problem_hi: 'डिस्कॉम कहता है कि स्वीकृत लोड प्लांट के लिए कम है',
      solution_en:
        'Apply for a load increase before the net-metering inspection, or size the inverter to the existing sanctioned load. Installing first and asking later usually means a smaller inverter or no approval.',
      solution_hi:
        'नेट-मीटरिंग निरीक्षण से पहले लोड बढ़ाने का आवेदन करें, या इनवर्टर को मौजूदा स्वीकृत लोड के अनुसार रखें। पहले लगाकर बाद में पूछने पर अक्सर छोटा इनवर्टर या स्वीकृति न मिलना ही होता है।',
    },
    {
      problem_en: 'The bill did not fall as much as promised',
      problem_hi: 'बिल उतना कम नहीं हुआ जितना वादा किया गया',
      solution_en:
        'Compare import and export units on the bill, not the total. A plant that generates well but exports little usually has a sizing, orientation or shading problem, or the net meter is not yet functional.',
      solution_hi:
        'बिल पर कुल नहीं, आयात और निर्यात यूनिट की तुलना करें। जो प्लांट अच्छा बनाता है पर कम निर्यात करता है, उसमें आमतौर पर आकार, दिशा या छाया की समस्या होती है, या नेट मीटर अभी चालू नहीं है।',
    },
    {
      problem_en: 'A company is promising ₹78,000 cash before installation',
      problem_hi: 'कोई कंपनी स्थापना से पहले ₹78,000 नकद देने का वादा कर रही है',
      solution_en:
        'The subsidy is never paid in advance — it is credited after commissioning and discom verification [Source 1]. Any offer to pay it upfront, or to take your portal login, is a red flag; apply yourself and keep the login with you.',
      solution_hi:
        'सब्सिडी पहले कभी नहीं मिलती — यह कमीशनिंग और डिस्कॉम सत्यापन के बाद जमा होती है [Source 1]। पहले भुगतान का वादा या आपका पोर्टल लॉगिन मांगना खतरे का संकेत है; आवेदन खुद करें और लॉगिन अपने पास रखें।',
    },
  ],
  faqs: [
    {
      q_en: 'How many days does the Surya Ghar subsidy take to reach the bank account?',
      a_en:
        'The subsidy is credited only after the plant is commissioned, the net meter is installed and the discom verifies the installation. In practice that takes a few weeks to a few months depending on the discom and how complete the documents are, and the portal dashboard shows which stage is pending rather than a promised date.',
      q_hi: 'सूर्य घर की सब्सिडी बैंक खाते में कितने दिन में आती है?',
      a_hi:
        'सब्सिडी प्लांट कमीशन होने, नेट मीटर लगने और डिस्कॉम द्वारा सत्यापन के बाद ही जमा होती है। व्यवहार में इसमें कुछ हफ्तों से कुछ महीनों तक लग सकते हैं, यह डिस्कॉम और दस्तावेजों की पूर्णता पर निर्भर है, और पोर्टल डैशबोर्ड तय तारीख के बजाय यह दिखाता है कि कौन सा चरण लंबित है।',
    },
    {
      q_en: 'How many units does a 3 kW rooftop solar system generate?',
      a_en:
        'Roughly 12 to 15 units a day in most of India, which is about 360 to 450 units a month. The “up to 300 free units” figure is the scheme’s promise to households, not a guaranteed generation number, so a 3 kW plant usually covers a 300-unit bill and exports the rest at the net-metering rate.',
      q_hi: '3 किलोवाट का रूफटॉप सोलर सिस्टम कितनी यूनिट बनाता है?',
      a_hi:
        'भारत के अधिकांश हिस्सों में रोज लगभग 12 से 15 यूनिट, यानी महीने में करीब 360 से 450 यूनिट। “300 मुफ्त यूनिट तक” योजना का घरों से वादा है, उत्पादन की गारंटी नहीं, इसलिए 3 किलोवाट प्लांट आमतौर पर 300 यूनिट का बिल कवर करता है और बाकी नेट-मीटरिंग दर पर निर्यात होता है।',
    },
    {
      q_en: 'Is a loan available under PM Surya Ghar for the rooftop system?',
      a_en:
        'Yes. The scheme provides for collateral-free residential rooftop solar loans up to ₹2 lakh at concessional interest, with a lower rate for households in the eligible income band. The loan is sanctioned by a bank or NBFC and is separate from the subsidy, which is credited after commissioning.',
      q_hi: 'क्या पीएम सूर्य घर में रूफटॉप सिस्टम के लिए लोन मिलता है?',
      a_hi:
        'हां। योजना में ₹2 लाख तक का बिना गारंटी आवासीय रूफटॉप सोलर लोन रियायती ब्याज पर उपलब्ध है, और पात्र आय वर्ग के घरों के लिए दर कम है। लोन बैंक या एनबीएफसी स्वीकृत करता है और यह सब्सिडी से अलग है, जो कमीशनिंग के बाद जमा होती है।',
    },
    {
      q_en: 'How much subsidy will I get for a 3 kW rooftop system?',
      a_en:
        'A 3 kW residential system gets ₹78,000: ₹30,000 per kW for the first 2 kW and ₹18,000 for the third. Systems larger than 3 kW stay capped at ₹78,000 under the residential slab, and special category states get an additional 10% per kW.',
      q_hi: '3 किलोवाट रूफटॉप सिस्टम पर कितनी सब्सिडी मिलेगी?',
      a_hi:
        '3 किलोवाट आवासीय सिस्टम पर ₹78,000 मिलते हैं: पहले 2 किलोवाट पर ₹30,000 प्रति किलोवाट और तीसरे किलोवाट पर ₹18,000। 3 किलोवाट से बड़े सिस्टम आवासीय स्लैब में ₹78,000 पर सीमित रहते हैं, और विशेष श्रेणी राज्यों को प्रति किलोवाट अतिरिक्त 10% मिलता है।',
    },
    {
      q_en: 'Is the 300 free units a cash payment?',
      a_en:
        'No. It is the effect of net metering: a 3 kW plant generates roughly 360–450 units a month, the household uses part of it, and the rest is adjusted against consumption in the bill. Surplus above the adjusted units is carried forward under state rules rather than paid in cash.',
      q_hi: 'क्या 300 मुफ्त यूनिट नकद भुगतान हैं?',
      a_hi:
        'नहीं। यह नेट मीटरिंग का असर है: 3 किलोवाट प्लांट महीने में लगभग 360–450 यूनिट बनाता है, घर उसका कुछ हिस्सा खपत करता है और बाकी बिल में खपत के विरुद्ध समायोजित होता है। समायोजित यूनिट से अधिक बची बिजली राज्य नियमों के तहत आगे बढ़ती है, नकद नहीं मिलती।',
    },
    {
      q_en: 'Can I install the plant first and apply for the subsidy later?',
      a_en:
        'No. The installation must come after feasibility approval and through a vendor registered on the national portal, otherwise the commissioning report cannot be uploaded and the subsidy file cannot be created. Installations done before approval are generally not regularised.',
      q_hi: 'क्या पहले प्लांट लगाकर बाद में सब्सिडी के लिए आवेदन कर सकते हैं?',
      a_hi:
        'नहीं। स्थापना फिजिबिलिटी स्वीकृति के बाद और राष्ट्रीय पोर्टल पर पंजीकृत वेंडर से ही होनी चाहिए, अन्यथा कमीशनिंग रिपोर्ट अपलोड नहीं हो सकती और सब्सिडी फाइल नहीं बन सकती। स्वीकृति से पहले की गई स्थापना सामान्यतः नियमित नहीं होती।',
    },
    {
      q_en: 'Is a rented house eligible?',
      a_en:
        'Only with the owner’s written consent and, for a shared building, the society’s NOC, because the net-metering application is tied to the electricity connection and the roof. Most landlords do not allow it, so confirm before spending on a survey.',
      q_hi: 'क्या किराए के मकान पर पात्रता है?',
      a_hi:
        'केवल मालिक की लिखित सहमति और साझा भवन में सोसाइटी की एनओसी के साथ, क्योंकि नेट-मीटरिंग आवेदन बिजली कनेक्शन और छत से जुड़ा होता है। अधिकांश मकान मालिक अनुमति नहीं देते, इसलिए सर्वे पर खर्च से पहले पुष्टि करें।',
    },
    {
      q_en: 'How long does the subsidy take to arrive?',
      a_en:
        'There is no fixed timeline. It depends on feasibility approval, installation, net-meter installation and discom verification of the commissioning report, and the payment is released after that verification. Check the stage on the portal rather than calling the vendor repeatedly.',
      q_hi: 'सब्सिडी आने में कितना समय लगता है?',
      a_hi:
        'कोई तय समयसीमा नहीं है। यह फिजिबिलिटी स्वीकृति, स्थापना, नेट मीटर लगने और कमीशनिंग रिपोर्ट के डिस्कॉम सत्यापन पर निर्भर है, और भुगतान उसी सत्यापन के बाद जारी होता है। वेंडर को बार-बार फोन करने के बजाय पोर्टल पर चरण देखें।',
    },
    {
      q_en: 'Does the scheme cover commercial shops or factories?',
      a_en:
        'No. The residential subsidy slabs apply to household connections. Commercial and industrial consumers can install rooftop solar but are outside this subsidy structure; group housing societies are covered only for common facilities.',
      q_hi: 'क्या योजना दुकान या फैक्ट्री पर लागू है?',
      a_hi:
        'नहीं। आवासीय सब्सिडी स्लैब घरेलू कनेक्शन पर लागू हैं। वाणिज्यिक और औद्योगिक उपभोक्ता रूफटॉप सोलर लगा सकते हैं पर इस सब्सिडी ढांचे से बाहर हैं; ग्रुप हाउसिंग सोसाइटी केवल साझा सुविधाओं के लिए शामिल हैं।',
    },
  ],
  sources: [
    {
      name: 'National Portal for Rooftop Solar — subsidy and application',
      authority: 'Ministry of New & Renewable Energy',
      url: 'https://pmsuryaghar.gov.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'Ministry of New & Renewable Energy — rooftop solar programme',
      authority: 'Government of India',
      url: 'https://mnre.gov.in',
      verificationDate: '2026-12-07',
    },
    {
      name: 'PM Surya Ghar guidelines and vendor registration',
      authority: 'Ministry of New & Renewable Energy',
      url: 'https://pmsuryaghar.gov.in/#/vendor',
      verificationDate: '2026-12-07',
    },
    {
      name: 'PM Surya Ghar: Muft Bijli Yojana — approval and one crore household target',
      authority: 'Press Information Bureau',
      url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2007652',
      verificationDate: '2026-12-07',
    },
  ],
  keywords: [
    'pm surya ghar subsidy 78000',
    'surya ghar 3 kw subsidy',
    'muft bijli yojana apply',
    'rooftop solar subsidy 300 units',
    'net metering apply',
    'सोलर सब्सिडी 2026',
    'पीएम सूर्य घर',
    'मुफ्त बिजली योजना',
    'रूफटॉप सोलर सब्सिडी',
  ],
};
