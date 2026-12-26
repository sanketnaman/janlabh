import { CategoryInfo, StateInfo } from '@/types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'farmers',
    name_en: 'Farmers & Agriculture',
    name_hi: 'किसान और कृषि कल्याण',
    iconName: 'Tractor',
    description_en: 'Direct income support, crop insurance, solar pump subsidies, and agricultural credit schemes for cultivators.',
    description_hi: 'प्रत्यक्ष आय सहायता, फसल बीमा, सोलर पंप सब्सिडी और किसानों के लिए रियायती कृषि ऋण योजनाएं।',
    priorityCriteria_en: 'Landholding records (Khata/Khesra), Aadhaar-linked DBT account, and e-KYC compliance.',
    priorityCriteria_hi: 'भूमि रिकॉर्ड (खाता/खसरा), आधार लिंक डीबीटी बैंक खाता, और ई-केवाईसी पूर्णता।'
  },
  {
    id: 'women',
    name_en: 'Women Empowerment',
    name_hi: 'महिला सशक्तिकरण व सहायता',
    iconName: 'HeartHandshake',
    description_en: 'Direct financial assistance, maternity benefits, self-help group livelihood loans, and safety initiatives.',
    description_hi: 'मासिक आर्थिक सहायता, मातृत्व पोषण लाभ, स्वयं सहायता समूह (SHG) ऋण और आजीविका कार्यक्रम।',
    priorityCriteria_en: 'Age brackets (18–50/60 years), family annual income thresholds, and non-taxpayer status.',
    priorityCriteria_hi: 'आयु सीमा (18 से 50/60 वर्ष), पारिवारिक आय सीमा और गैर-आयकरदाता प्रमाण।'
  },
  {
    id: 'students',
    name_en: 'Students & Higher Education',
    name_hi: 'छात्र व उच्च शिक्षा',
    iconName: 'GraduationCap',
    description_en: 'Zero or low-interest education loans, laptop distributions, tuition fee waivers, and coaching support.',
    description_hi: 'सस्ती शिक्षा ऋण योजनाएं, लैपटॉप वितरण, शिक्षण शुल्क प्रतिपूर्ति और प्रतियोगी कोचिंग सहायता।',
    priorityCriteria_en: 'Enrollment in recognized institutions, minimum percentage in qualifying examination.',
    priorityCriteria_hi: 'मान्यता प्राप्त संस्थान में प्रवेश, पिछली कक्षा में न्यूनतम आवश्यक अंक प्रतिशत।'
  },
  {
    id: 'scholarships',
    name_en: 'Scholarships (Pre & Post Matric)',
    name_hi: 'छात्रवृत्ति (प्री व पोस्ट मैट्रिक)',
    iconName: 'Award',
    description_en: 'National and state merit-cum-means financial aid for SC, ST, OBC, EWS, and minority candidates.',
    description_hi: 'एससी, एसटी, ओबीसी, ईडब्ल्यूएस और अल्पसंख्यक छात्रों के लिए राष्ट्रीय व राज्य स्तरीय वित्तीय सहायता।',
    priorityCriteria_en: 'Income certificate (under ₹2.5 Lakh/annum for post-matric), OTR registration, and biometric KYC.',
    priorityCriteria_hi: 'पारिवारिक आय प्रमाण पत्र (सालाना ₹2.5 लाख से कम), ओसीआर/एनएसपी पंजीकरण और बायोमेट्रिक।'
  },
  {
    id: 'health',
    name_en: 'Health & Medical Cover',
    name_hi: 'स्वास्थ्य और मुफ्त इलाज',
    iconName: 'ShieldPlus',
    description_en: 'Cashless inpatient treatment up to ₹5 Lakh/year in empanelled hospitals for families and senior citizens.',
    description_hi: 'सूचीबद्ध अस्पतालों में प्रति वर्ष ₹5 लाख तक का कैशलेस इलाज व 70+ वरिष्ठ नागरिकों के लिए विशेष कार्ड।',
    priorityCriteria_en: 'SECC 2011 inclusion, active Ration card, or Age 70+ for Vaya Vandana card.',
    priorityCriteria_hi: 'राशन कार्ड में नाम, एसईसीसी 2011 डेटाबेस या 70 वर्ष से अधिक आयु (वय वंदना कार्ड)।'
  },
  {
    id: 'housing',
    name_en: 'Housing & Shelter (Awas)',
    name_hi: 'आवास व पक्का मकान',
    iconName: 'Home',
    description_en: 'Financial grants to construct permanent pucca homes in rural and urban areas for homeless or kutcha householders.',
    description_hi: 'कच्चे घरों या बेघर परिवारों को पक्का मकान निर्माण हेतु सीधी सरकारी वित्तीय सहायता।',
    priorityCriteria_en: 'Kutcha roof/wall house, absence of motorized vehicles or government salaried family members.',
    priorityCriteria_hi: 'कच्चा मकान होना, परिवार में कोई सरकारी नौकरी या चार पहिया वाहन न होना।'
  },
  {
    id: 'food',
    name_en: 'Food Security & Ration Card',
    name_hi: 'खाद्य सुरक्षा व राशन कार्ड',
    iconName: 'Wheat',
    description_en: 'NFSA priority and AAY grain quotas, state Green cards for families outside the national quota, free grain under PMGKAY, and linked ration-card benefits.',
    description_hi: 'NFSA प्राथमिकता व AAY अनाज कोटा, राष्ट्रीय कोटे से बाहर के परिवारों का राज्य हरा कार्ड, पीएमजीकेवाई मुफ्त अनाज और राशन कार्ड से जुड़े लाभ।',
    priorityCriteria_en: 'Jharkhand residence, Aadhaar e-KYC of every member, and no exclusion condition (no income tax, government job, four-wheeler, 5 acres irrigated land or 3+ room pucca house).',
    priorityCriteria_hi: 'झारखंड निवास, हर सदस्य की आधार e-KYC, और कोई अपवर्जन शर्त न हो (आयकर, सरकारी नौकरी, चार-पहिया वाहन, 5 एकड़ सिंचित भूमि या 3+ कमरे का पक्का मकान)।'
  },
  {
    id: 'pension',
    name_en: 'Social Security & Pension',
    name_hi: 'पेंशन व सामाजिक सुरक्षा',
    iconName: 'UserCheck',
    description_en: 'Monthly financial security for senior citizens, widows, differently-abled persons, and unorganized workers.',
    description_hi: 'वृद्धावस्था, विधवा, दिव्यांगजनों और असंगठित क्षेत्र के कामगारों के लिए मासिक सम्मान पेंशन।',
    priorityCriteria_en: 'Age 60+ (Old Age), death certificate of spouse (Widow), disability certificate 40%+ (Divyang).',
    priorityCriteria_hi: 'आयु 60 वर्ष या अधिक (वृद्धा), पति का मृत्यु प्रमाण पत्र (विधवा), 40% दिव्यांगता प्रमाण पत्र।'
  },
  {
    id: 'employment',
    name_en: 'Skills & Employment',
    name_hi: 'कौशल विकास व स्वरोजगार',
    iconName: 'Briefcase',
    description_en: 'Government subsidized artisan loans, toolkits, 100-day wage guarantee (MGNREGS), and apprenticeship stipends.',
    description_hi: 'कारीगरों के लिए सस्ता ऋण, मुफ्त टूलकिट, 100 दिन का कानूनी रोजगार और अप्रेंटिसशिप वजीफा।',
    priorityCriteria_en: 'Traditional craft practice (Vishwakarma), job card registration (MGNREGA), age 18–45.',
    priorityCriteria_hi: 'पारंपरिक 18 ट्रेड कारीगर (विश्वकर्मा), जॉब कार्डधारक (मनरेगा), आयु 18 से 45 वर्ष।'
  }
];

export const STATES: StateInfo[] = [
  {
    id: 'all-india',
    name_en: 'Central Government (All India)',
    name_hi: 'केंद्र सरकार (अखिल भारतीय)',
    capital_en: 'New Delhi',
    capital_hi: 'नई दिल्ली',
    activeSchemesCount: 20,
    description_en: 'Flagship nationwide welfare schemes funded fully or centrally sponsored by Ministries of Government of India.',
    description_hi: 'भारत सरकार के मंत्रालयों द्वारा देश भर के पात्र नागरिकों के लिए संचालित केंद्रीय योजनाएं।',
    flagshipPrograms_en: ['MGNREGA Job Card', 'PM-Kisan', 'Ayushman Bharat', 'PM Awas Yojana', 'PM Vishwakarma', 'PM Surya Ghar'],
    flagshipPrograms_hi: ['मनरेगा जॉब कार्ड', 'पीएम किसान', 'आयुष्मान भारत', 'पीएम आवास योजना', 'पीएम विश्वकर्मा', 'पीएम सूर्य घर']
  },
  {
    id: 'jharkhand',
    name_en: 'Jharkhand',
    name_hi: 'झारखंड',
    capital_en: 'Ranchi',
    capital_hi: 'राँची',
    activeSchemesCount: 22,
    description_en: 'Comprehensive state-funded welfare programs focusing on tribal welfare, women monthly support, and housing.',
    description_hi: 'महिला सम्मान, अबुआ आवास, मरांग गोमके छात्रवृत्ति और सर्वजन पेंशन जैसे प्रमुख राज्य कल्याणकारी कार्यक्रम।',
    flagshipPrograms_en: ['Mukhyamantri Maiya Samman', 'Abua Awas Yojana', 'Jharkhand Ration Card', 'PM-Kisan', 'Ayushman Bharat'],
    flagshipPrograms_hi: ['मुख्यमंत्री मंईयां सम्मान योजना', 'अबुआ आवास योजना', 'झारखंड राशन कार्ड', 'पीएम किसान', 'आयुष्मान भारत']
  },
  {
    id: 'bihar',
    name_en: 'Bihar',
    name_hi: 'बिहार',
    capital_en: 'Patna',
    capital_hi: 'पटना',
    activeSchemesCount: 21,
    description_en: 'Saat Nischay-II flagship youth, higher education, women employment, and entrepreneurship initiatives.',
    description_hi: 'सात निश्चय-2 के तहत बिहार स्टूडेंट क्रेडिट कार्ड, मुख्यमंत्री कन्या उत्थान और उद्यमी सहायता योजनाएं।',
    flagshipPrograms_en: ['Bihar Student Credit Card', 'Mukhyamantri Kanya Utthan', 'PM-Kisan', 'Ayushman Bharat'],
    flagshipPrograms_hi: ['बिहार स्टूडेंट क्रेडिट कार्ड', 'मुख्यमंत्री कन्या उत्थान', 'पीएम किसान', 'आयुष्मान भारत']
  },
  {
    id: 'uttar-pradesh',
    name_en: 'Uttar Pradesh',
    name_hi: 'उत्तर प्रदेश',
    capital_en: 'Lucknow',
    capital_hi: 'लखनऊ',
    activeSchemesCount: 20,
    description_en: 'Social security pensions, rural banking correspondent (BC Sakhi) livelihood, and daughter marriage aid.',
    description_hi: 'वृद्धावस्था पेंशन, बीसी सखी, शादी अनुदान, मुख्यमंत्री कन्या सुमंगला और अभ्युदय मुफ्त कोचिंग।',
    flagshipPrograms_en: ['UP Kanya Sumangala', 'PM Awas Yojana', 'PM-Kisan', 'Ayushman Bharat'],
    flagshipPrograms_hi: ['कन्या सुमंगला योजना', 'पीएम आवास योजना', 'पीएम किसान', 'आयुष्मान भारत']
  },
  {
    id: 'rajasthan',
    name_en: 'Rajasthan',
    name_hi: 'राजस्थान',
    capital_en: 'Jaipur',
    capital_hi: 'जयपुर',
    activeSchemesCount: 20,
    description_en: 'Direct social security pensions, free medicine programs, and agricultural subsidy schemes.',
    description_hi: 'सामाजिक सुरक्षा पेंशन, निःशुल्क दवा योजना और किसान साथी सब्सिडी कार्यक्रम।',
    flagshipPrograms_en: ['Mukhyamantri Anupriti Coaching', 'PM-Kisan', 'PM Awas Yojana', 'Ayushman Bharat'],
    flagshipPrograms_hi: ['मुख्यमंत्री अनुप्रति कोचिंग योजना', 'पीएम किसान', 'पीएम आवास योजना', 'आयुष्मान भारत']
  },
  {
    id: 'madhya-pradesh',
    name_en: 'Madhya Pradesh',
    name_hi: 'मध्य प्रदेश',
    capital_en: 'Bhopal',
    capital_hi: 'भोपाल',
    activeSchemesCount: 20,
    description_en: 'Direct cash transfer schemes for rural and urban women, crop loss compensation, and education incentives.',
    description_hi: 'लाडली बहना योजना, किसान कल्याण और मेधावी विद्यार्थी प्रोत्साहन योजना।',
    flagshipPrograms_en: ['Ladli Behna Yojana', 'PM-Kisan', 'PM Awas Yojana', 'Ayushman Bharat'],
    flagshipPrograms_hi: ['लाड़ली बहना योजना', 'पीएम किसान', 'पीएम आवास योजना', 'आयुष्मान भारत']
  },
  {
    id: 'maharashtra',
    name_en: 'Maharashtra',
    name_hi: 'महाराष्ट्र',
    capital_en: 'Mumbai',
    capital_hi: 'मुंबई',
    activeSchemesCount: 20,
    description_en: 'Majhi Ladki Bahin direct financial assistance, crop insurance, and state youth apprenticeship stipend.',
    description_hi: 'माझी लाडकी बहीण योजना, ₹1 में फसल बीमा और युवा कार्यप्रशिक्षण योजना।',
    flagshipPrograms_en: ['Majhi Ladki Bahin Yojana', 'PM-Kisan', 'PM Awas Yojana', 'Ayushman Bharat'],
    flagshipPrograms_hi: ['माझी लाडकी बहीण योजना', 'पीएम किसान', 'पीएम आवास योजना', 'आयुष्मान भारत']
  },
  {
    id: 'gujarat',
    name_en: 'Gujarat',
    name_hi: 'गुजरात',
    capital_en: 'Gandhinagar',
    capital_hi: 'गांधीनगर',
    activeSchemesCount: 21,
    description_en: 'Flagship women empowerment with 0% interest-free group loans, farmers support, and citizen health security initiatives.',
    description_hi: 'मुख्यमंत्री महिला उत्कर्ष योजना के तहत 0% ब्याज-मुक्त समूह ऋण, किसान कल्याण और व्यापक स्वास्थ्य सुरक्षा कार्यक्रम।',
    flagshipPrograms_en: ['Mukhyamantri Mahila Utkarsh Yojana', 'PM-Kisan', 'PM Awas Yojana', 'Ayushman Bharat'],
    flagshipPrograms_hi: ['मुख्यमंत्री महिला उत्कर्ष योजना', 'पीएम किसान', 'पीएम आवास योजना', 'आयुष्मान भारत']
  },
  {
    id: 'chhattisgarh',
    name_en: 'Chhattisgarh',
    name_hi: 'छत्तीसगढ़',
    capital_en: 'Raipur (Nava Raipur Atal Nagar)',
    capital_hi: 'रायपुर (नवा रायपुर अटल नगर)',
    activeSchemesCount: 20,
    description_en: 'Mahtari Vandan Yojana monthly ₹1,000 DBT for women, Sewa Setu citizen certificates and state welfare programs.',
    description_hi: 'महतारी वंदन योजना ₹1,000 मासिक सहायता, सेवा सेतु नागरिक प्रमाण पत्र और राज्य की प्रमुख कल्याणकारी योजनाएं।',
    flagshipPrograms_en: ['Mahtari Vandan Yojana', 'PM-Kisan', 'PM Awas Yojana', 'Ayushman Bharat'],
    flagshipPrograms_hi: ['महतारी वंदन योजना', 'पीएम किसान', 'पीएम आवास योजना', 'आयुष्मान भारत']
  },
  {
    id: 'west-bengal',
    name_en: 'West Bengal',
    name_hi: 'पश्चिम बंगाल',
    capital_en: 'Kolkata',
    capital_hi: 'कोलकाता',
    activeSchemesCount: 21,
    description_en: 'Atal Krishak Samman Nidhi (earlier Krishak Bandhu) farmer income support, PM-Kisan top-up, and central schemes active in the state.',
    description_hi: 'अटल कृषक सम्मान निधि (पहले कृषक बंधु) किसान आय सहायता, पीएम-किसान टॉप-अप और राज्य में लागू केंद्रीय योजनाएं।',
    flagshipPrograms_en: ['Atal Krishak Samman Nidhi', 'PM-Kisan', 'PM Awas Yojana', 'Ayushman Bharat'],
    flagshipPrograms_hi: ['अटल कृषक सम्मान निधि', 'पीएम किसान', 'पीएम आवास योजना', 'आयुष्मान भारत']
  },
  {
    id: 'goa',
    name_en: 'Goa',
    name_hi: 'गोवा',
    capital_en: 'Panaji',
    capital_hi: 'पणजी',
    activeSchemesCount: 7,
    description_en: 'Goa Seva Gaurav Yojana one-time ₹15,000 aid for workers with 20 years of service, plus central schemes active in the state.',
    description_hi: 'गोवा सेवा गौरव योजना में 20 साल सेवा वाले कामगारों को एक बार ₹15,000, और राज्य में लागू केंद्रीय योजनाएं।',
    flagshipPrograms_en: ['Goa Seva Gaurav Yojana', 'PM-Kisan', 'PM Awas Yojana', 'Ayushman Bharat'],
    flagshipPrograms_hi: ['गोवा सेवा गौरव योजना', 'पीएम किसान', 'पीएम आवास योजना', 'आयुष्मान भारत']
  }
];
