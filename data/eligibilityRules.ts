import { Scheme, SchemeEligibilityConfig, EligibilityEvaluation, EligibilityAnswerValue } from '@/types';
import { SCHEMES } from './schemes';

export const SCHEME_ELIGIBILITY_CONFIGS: Record<string, SchemeEligibilityConfig> = {
  // 1. PM-KISAN
  'pm-kisan': {
    schemeId: 'pm-kisan',
    schemeSlug: 'pm-kisan-samman-nidhi',
    schemeTitle_en: 'PM Kisan Samman Nidhi',
    schemeTitle_hi: 'पीएम किसान सम्मान निधि',
    questions: [
      {
        id: 'landholding',
        question_en: 'Are you applying as a person connected with eligible cultivable landholding in government revenue records?',
        question_hi: 'क्या आप सरकारी राजस्व अभिलेखों में दर्ज कृषि योग्य भूमि धारक के रूप में आवेदन कर रहे हैं?',
        helpText_en: 'Land title must be mutated in the applicant’s name as per scheme operational guidelines.',
        helpText_hi: 'योजना के नियमानुसार जमीन का दाखिल-खारिज/जमाबंदी आवेदक के नाम पर होना आवश्यक है।',
        options: [
          { label_en: 'Yes (I hold agricultural land in my name)', label_hi: 'हाँ (मेरे नाम पर कृषि भूमि दर्ज है)', value: 'yes' },
          { label_en: 'No (I do not own cultivable land)', label_hi: 'नहीं (मेरे नाम पर कृषि भूमि नहीं है)', value: 'no' },
          { label_en: 'Not sure / Joint family mutation pending', label_hi: 'निश्चित नहीं / वंशावली या म्यूटेशन लंबित है', value: 'not-sure' }
        ]
      },
      {
        id: 'exclusion',
        question_en: 'Does your situation fall into any officially listed exclusion category (e.g. income tax payer, constitutional post holder, serving/retired government employee, or monthly pension ≥ ₹10,000)?',
        question_hi: 'क्या आपका परिवार किसी आधिकारिक अपात्रता श्रेणी में आता है (उदा. आयकरदाता, संवैधानिक पदधारक, सेवारत/सेवानिवृत्त सरकारी कर्मचारी, अथवा ₹10,000+ मासिक पेंशनधारक)?',
        isExclusionCheck: true,
        helpText_en: 'Under operational guidelines, families of income tax payers and institutional landholders are excluded.',
        helpText_hi: 'मार्गदर्शिका के अनुसार आयकरदाता और संस्थागत भूमिधारक पीएम किसान के पात्र नहीं हैं।',
        options: [
          { label_en: 'No (None of these apply to my household)', label_hi: 'नहीं (इनमें से कोई भी हम पर लागू नहीं होता)', value: 'no' },
          { label_en: 'Yes (Someone in household is a taxpayer/govt servant)', label_hi: 'हाँ (परिवार में आयकरदाता अथवा सरकारी कर्मचारी हैं)', value: 'yes' },
          { label_en: 'Not sure about exact tax/exclusion status', label_hi: 'निश्चित नहीं / आयकर या पेंशन नियमों की स्पष्ट जानकारी नहीं है', value: 'not-sure' }
        ]
      },
      {
        id: 'ekyc_bank',
        question_en: 'Do you have an active Aadhaar-linked bank account (DBT/NPCI enabled) and completed biometric/face e-KYC?',
        question_hi: 'क्या आपके पास आधार से लिंक और डीबीटी-सक्षम सक्रिय बैंक खाता है और ई-केवाईसी पूर्ण है?',
        helpText_en: 'Mandatory for direct benefit installment transfers without intermediary delays.',
        helpText_hi: 'किस्त सीधे खाते में अंतरित होने के लिए एनपीसीआई मैपिंग और ई-केवाईसी अनिवार्य है।',
        options: [
          { label_en: 'Yes (Aadhaar linked & e-KYC verified)', label_hi: 'हाँ (आधार लिंक है और ई-केवाईसी हो चुका है)', value: 'yes' },
          { label_en: 'No (Not yet linked or pending biometric)', label_hi: 'नहीं (अभी लिंक नहीं हुआ या ई-केवाईसी बाकी है)', value: 'no' },
          { label_en: 'Not sure of NPCI / e-KYC status', label_hi: 'निश्चित नहीं (बैंक में डीबीटी स्टेटस की जानकारी नहीं)', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { landholding, exclusion, ekyc_bank } = answers;

      // Exclusion condition triggered
      if (exclusion === 'yes' || landholding === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: exclusion === 'yes'
            ? 'You indicated that someone in your household falls under an official exclusion category (such as income tax payment or government employment), which excludes households from PM-Kisan.'
            : 'You indicated that you do not hold cultivable agricultural land registered in revenue records, which is a mandatory statutory prerequisite for PM-Kisan.',
          explanation_hi: exclusion === 'yes'
            ? 'आपने संकेत दिया है कि परिवार में आयकरदाता अथवा सरकारी सेवा की श्रेणी लागू होती है, जो पीएम किसान नियमों के तहत अपात्रता कारक है।'
            : 'आपने संकेत दिया है कि आपके नाम पर राजस्व अभिलेखों में कृषि योग्य भूमि दर्ज नहीं है, जो पीएम किसान हेतु अनिवार्य शर्त है।',
          whatThisMeans_en: 'Based on published guidelines, applicants with institutional landholdings, taxpayer status, or zero revenue land title generally do not qualify. Government authorities make the final binding determination.',
          whatThisMeans_hi: 'प्रकाशित नियमों के अनुसार आयकरदाता परिवार अथवा भूमिहीन किसान सामान्यतः इसके पात्र नहीं हैं। अंतिम निर्णय संबंधित राजस्व प्राधिकारी का होता है।',
          nextSteps_en: [
            'If your land mutation was updated recently, verify revenue records at the Circle / Tehsil office.',
            'Explore other farmer welfare programs such as PM Krishi Sinchayee or Kisan Credit Card (KCC).'
          ],
          nextSteps_hi: [
            'यदि आपकी जमीन का हाल ही में म्यूटेशन हुआ है, तो अंचल/तहसील कार्यालय में अभिलेखों की जांच करें।',
            'अन्य किसान कल्याण योजनाओं जैसे किसान क्रेडिट कार्ड (KCC) अथवा फसल बीमा योजना का अन्वेषण करें।'
          ]
        };
      }

      // Uncertain answers
      if (landholding === 'not-sure' || exclusion === 'not-sure' || ekyc_bank === 'not-sure' || ekyc_bank === 'no') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'Some of your answers could not be evaluated with certainty. In particular, official land revenue mutation and biometric e-KYC verification are required before enrollment can be established.',
          explanation_hi: 'आपके कुछ उत्तरों के आधार पर पूर्ण पात्रता का निश्चय नहीं हो सका। विशेष रूप से भूमि जमाबंदी अभिलेख और बायोमेट्रिक ई-केवाईसी की सरकारी पुष्टि आवश्यक है।',
          whatThisMeans_en: 'You may meet primary prerequisites, but your revenue record status or e-KYC linkage must be verified through the PM-Kisan portal or your local Patwari/Tehsildar.',
          whatThisMeans_hi: 'आप बुनियादी मानदंडों को पूरा कर सकते हैं, परंतु बैंक डीबीटी लिंकिंग अथवा खतियान जांच स्थानीय राजस्व प्राधिकारी से सत्यापित करानी होगी।',
          nextSteps_en: [
            'Check your Aadhaar-DBT linking status at your nearest bank branch or CSC center.',
            'Visit pmkisan.gov.in to verify whether your land record is mapped under Farmer Registry.',
            'Complete pending OTP or Biometric e-KYC on the PM-Kisan portal.'
          ],
          nextSteps_hi: [
            'अपने नजदीकी बैंक शाखा या सीएससी केंद्र में आधार-डीबीटी लिंकिंग की स्थिति जांचें।',
            'pmkisan.gov.in पर जाकर जांचें कि क्या आपकी भूमि का विवरण किसान रजिस्ट्री में दर्ज है।',
            'पोर्टल पर फेस-आधार अथवा बायोमेट्रिक ई-केवाईसी प्रक्रिया पूर्ण करें।'
          ]
        };
      }

      // All clear
      return {
        resultState: 'potentially_eligible',
        explanation_en: 'Based on your answers, you appear to meet the primary landholding criteria and do not identify an officially listed exclusion category under PM-Kisan guidelines.',
        explanation_hi: 'आपके उत्तरों के अनुसार आपके पास वैध कृषि भूमि है, आप किसी अपात्रता श्रेणी (आयकरदाता आदि) में नहीं आते, और आधार लिंकिंग का पालन करते हैं।',
        whatThisMeans_en: 'This indicates potential eligibility under the published operational guidelines. Official enrollment requires validation against state land records and PM-Kisan registry.',
        whatThisMeans_hi: 'यह मूल्यांकन प्रकाशित नियमों के आधार पर संभावित पात्रता दर्शाता है। अंतिम लाभ राज्य सरकार के राजस्व सत्यापन के पश्चात ही स्वीकृत होता है।',
        nextSteps_en: [
          'Review the required documents: Land Jamabandi / Khata-Khesra copy, Aadhaar card, and bank passbook.',
          'Submit your new farmer registration on the official portal (pmkisan.gov.in) or visit your local CSC center.',
          'Track status in the "Beneficiary Status" tab after submission.'
        ],
        nextSteps_hi: [
          'जरूरी दस्तावेज तैयार रखें: जमीन की रसीद/जमाबंदी प्रति, आधार कार्ड और बैंक पासबुक।',
          'आधिकारिक पोर्टल (pmkisan.gov.in) पर "New Farmer Registration" करें अथवा सीएससी केंद्र पर जाएं।',
          'आवेदन के बाद पोर्टल पर "Beneficiary Status" के माध्यम से अनुमोदन ट्रैक करें।'
        ]
      };
    }
  },

  // 2. AYUSHMAN BHARAT
  'ayushman-bharat': {
    schemeId: 'ayushman-bharat',
    schemeSlug: 'ayushman-bharat-pmjay-health-card',
    schemeTitle_en: 'Ayushman Bharat PM-JAY (Including 70+ Vaya Vandana)',
    schemeTitle_hi: 'आयुष्मान भारत पीएम-जय (70+ वय वंदना सहित)',
    questions: [
      {
        id: 'senior_70',
        question_en: 'Is the applicant or any beneficiary family member aged 70 years or above (born in or before 1954)?',
        question_hi: 'क्या आवेदक अथवा परिवार का कोई सदस्य 70 वर्ष या उससे अधिक आयु का है (जन्म वर्ष 1954 या पूर्व)?',
        helpText_en: 'Universal coverage: All senior citizens aged 70+ qualify for a distinct ₹5 Lakh card irrespective of income or caste.',
        helpText_hi: 'सार्वभौमिक नियम: 70 वर्ष से अधिक आयु के सभी वरिष्ठ नागरिक बिना किसी आय सीमा के ₹5 लाख के कार्ड हेतु पात्र हैं।',
        options: [
          { label_en: 'Yes (Applicant is 70+ years old)', label_hi: 'हाँ (आवेदक 70 वर्ष या अधिक उम्र के हैं)', value: 'yes' },
          { label_en: 'No (Applicant is under 70 years)', label_hi: 'नहीं (आयु 70 वर्ष से कम है)', value: 'no' },
          { label_en: 'Not sure of exact age on Aadhaar', label_hi: 'निश्चित नहीं / आधार कार्ड पर जन्मतिथि की पुष्टि नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'secc_ration',
        question_en: 'If under 70, is your family listed in SECC 2011 Deprivation Criteria or holding an active NFSA Priority / Antyodaya (AAY) Ration Card?',
        question_hi: 'यदि 70 वर्ष से कम हैं, तो क्या आपका परिवार SECC 2011 अथवा खाद्य सुरक्षा प्राथमिकता/अंत्योदय (लाल/पीला) राशन कार्ड धारक है?',
        helpText_en: 'Family health cards for citizens under 70 require inclusion in identified economic categories.',
        helpText_hi: '70 वर्ष से कम आयु वाले परिवारों के लिए राशन कार्ड अथवा एसईसीसी सूची में नाम होना अनिवार्य है।',
        options: [
          { label_en: 'Yes (We have Priority/Antyodaya ration card or SECC entry)', label_hi: 'हाँ (हमारे पास प्राथमिकता/अंत्योदय राशन कार्ड अथवा एसईसीसी प्रविष्टि है)', value: 'yes' },
          { label_en: 'No (We do not hold priority ration card)', label_hi: 'नहीं (हमारे पास ऐसा राशन कार्ड नहीं है)', value: 'no' },
          { label_en: 'Not sure / Need to check beneficiary portal', label_hi: 'निश्चित नहीं / पोर्टल पर नाम खोजना बाकी है', value: 'not-sure' }
        ]
      },
      {
        id: 'other_govt_cover',
        question_en: 'Are you already enrolled in another central government health scheme such as CGHS, ECHS, or Railways?',
        question_hi: 'क्या आप पहले से किसी अन्य केंद्र सरकार स्वास्थ्य योजना (उदा. CGHS, ECHS अथवा रेलवे मेडिकल) से आच्छादित हैं?',
        isExclusionCheck: true,
        helpText_en: 'Senior citizens aged 70+ under CGHS/ECHS can choose either their existing scheme or Ayushman Vaya Vandana, but cannot claim duplicate concurrent benefits.',
        helpText_hi: 'सीजीएचएस/ईसीएचएस लाभार्थी वरिष्ठ नागरिक दोनों में से किसी एक योजना का चयन कर सकते हैं।',
        options: [
          { label_en: 'No (Not covered under CGHS/ECHS/Govt schemes)', label_hi: 'नहीं (अन्य किसी सरकारी योजना से आच्छादित नहीं हैं)', value: 'no' },
          { label_en: 'Yes (Covered under CGHS/ECHS/Railways)', label_hi: 'हाँ (सीजीएचएस/ईसीएचएस/रेलवे मेडिकल कार्ड है)', value: 'yes' },
          { label_en: 'Not sure of government coverage rules', label_hi: 'निश्चित नहीं / नियमों की जानकारी नहीं है', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { senior_70, secc_ration, other_govt_cover } = answers;

      // 70+ Path
      if (senior_70 === 'yes') {
        if (other_govt_cover === 'yes') {
          return {
            resultState: 'needs_verification',
            explanation_en: 'As a citizen aged 70+, you qualify for Ayushman Vaya Vandana, but since you are also covered by CGHS/ECHS, you must exercise a formal one-time option to either retain your existing scheme or migrate to Ayushman Vaya Vandana.',
            explanation_hi: '70+ वरिष्ठ नागरिक के रूप में आप पात्र हैं, परंतु सीजीएचएस/ईसीएचएस के लाभार्थी होने के कारण आपको दोनों में से किसी एक योजना का विकल्प चुनना होगा।',
            whatThisMeans_en: 'Dual coverage is prohibited. You can choose Ayushman Vaya Vandana with its dedicated ₹5 Lakh hospital network or continue your existing institutional card.',
            whatThisMeans_hi: 'दोहरा लाभ मान्य नहीं है। आप ₹5 लाख के आयुष्मान नेटवर्क का विकल्प चुन सकते हैं।',
            nextSteps_en: [
              'Visit beneficiary.nha.gov.in or download the Ayushman App.',
              'Authenticate via Aadhaar e-KYC to generate your golden Ayushman Vaya Vandana card.'
            ],
            nextSteps_hi: [
              'beneficiary.nha.gov.in पर जाएं अथवा आयुष्मान ऐप डाउनलोड करें।',
              'आधार ई-केवाईसी द्वारा अपना विशेष वय वंदना कार्ड जनरेट करें।'
            ]
          };
        }
        return {
          resultState: 'potentially_eligible',
          explanation_en: 'All citizens aged 70 and above qualify for the Ayushman Bharat Vaya Vandana Card with a distinct annual ₹5,00,000 free hospital treatment cover, with zero income ceilings.',
          explanation_hi: '70 वर्ष या उससे अधिक आयु के सभी नागरिक बिना किसी आय अथवा जाति सीमा के ₹5,00,000 के वार्षिक मुफ्त अस्पताल इलाज हेतु पूर्णतः पात्र हैं।',
          whatThisMeans_en: 'Universal age-based entitlement. The benefit is exclusively dedicated to the senior citizen and does not share quota with younger family members.',
          whatThisMeans_hi: 'यह सार्वभौमिक अधिकार है। यह ₹5 लाख का कवर केवल वरिष्ठ नागरिक के लिए आरक्षित रहता है।',
          nextSteps_en: [
            'Have the applicant’s Aadhaar card ready with registered mobile number for OTP.',
            'Visit beneficiary.nha.gov.in, select "Senior Citizen 70+", and download the card.',
            'Show the digital or printed card at any empanelled public or private hospital.'
          ],
          nextSteps_hi: [
            'आवेदक का आधार कार्ड और लिंक मोबाइल नंबर तैयार रखें।',
            'beneficiary.nha.gov.in पर जाएं और "Senior Citizen 70+" विकल्प चुनकर कार्ड डाउनलोड करें।',
            'सूचीबद्ध किसी भी सरकारी या निजी अस्पताल में कार्ड प्रस्तुत कर कैशलेस उपचार प्राप्त करें।'
          ]
        };
      }

      // Under 70 Path
      if (senior_70 === 'no') {
        if (secc_ration === 'yes') {
          return {
            resultState: 'potentially_eligible',
            explanation_en: 'Based on your possession of an active NFSA Priority/Antyodaya Ration Card or verified SECC 2011 entry, your family appears to meet the published criteria for the standard Ayushman Card.',
            explanation_hi: 'खाद्य सुरक्षा प्राथमिकता/अंत्योदय राशन कार्ड अथवा एसईसीसी 2011 पात्रता के आधार पर आपका परिवार सामान्य आयुष्मान कार्ड हेतु पात्र प्रतीत होता है।',
            whatThisMeans_en: 'Family floater cover of ₹5 Lakh per year for hospitalized secondary and tertiary care across empanelled hospitals in India.',
            whatThisMeans_hi: 'परिवार के सभी सदस्यों के लिए प्रति वर्ष ₹5 लाख का सामूहिक कैशलेस अस्पताल इलाज कवर।',
            nextSteps_en: [
              'Search your Ration Card or Aadhaar on beneficiary.nha.gov.in.',
              'Complete face/fingerprint e-KYC at your nearest CSC or Ayushman Mitra counter.',
              'Download the Ayushman PM-JAY card.'
            ],
            nextSteps_hi: [
              'beneficiary.nha.gov.in पर अपना राशन कार्ड या आधार नंबर डालकर पात्रता चेक करें।',
              'सीएससी या अस्पताल में आयुष्मान मित्र काउंटर पर ई-केवाईसी पूर्ण कराएं।',
              'कार्ड डाउनलोड करें।'
            ]
          };
        }
        if (secc_ration === 'no') {
          return {
            resultState: 'potentially_not_eligible',
            explanation_en: 'For citizens under 70 years of age, enrolment in the central Ayushman Bharat PM-JAY quota requires inclusion in the SECC 2011 deprivation list or an NFSA priority ration card.',
            explanation_hi: '70 वर्ष से कम आयु के नागरिकों के लिए केंद्र सरकार के आयुष्मान कोटे में एसईसीसी अथवा प्राथमिकता राशन कार्ड का होना आवश्यक है।',
            whatThisMeans_en: 'You may not qualify under central PM-JAY criteria, though your state may offer separate state health insurance programs.',
            whatThisMeans_hi: 'आप केंद्र सरकार के सामान्य कोटे में अपात्र हो सकते हैं, हालांकि राज्य सरकार की अन्य योजनाएं उपलब्ध हो सकती हैं।',
            nextSteps_en: [
              'Verify whether your state operates expanded universal health schemes (e.g. Chiranjeevi, Bima, etc.).',
              'If your family has senior members aged 70+, they can independently claim the Ayushman Vaya Vandana card.'
            ],
            nextSteps_hi: [
              'जांचें कि क्या आपके राज्य में विस्तारित राज्य स्वास्थ्य योजना लागू है।',
              'यदि परिवार में कोई 70+ बुजुर्ग हैं, तो उनका अलग से वय वंदना कार्ड बनवाया जा सकता है।'
            ]
          };
        }
      }

      // Fallback uncertain
      return {
        resultState: 'needs_verification',
        explanation_en: 'Your eligibility depends on verifying your Aadhaar date of birth or your family entry in the National Health Authority database.',
        explanation_hi: 'आपकी पात्रता की पुष्टि हेतु आधार जन्मतिथि अथवा स्वास्थ्य प्राधिकरण के डेटाबेस में राशन कार्ड नंबर की जांच आवश्यक है।',
        whatThisMeans_en: 'A live beneficiary search using your mobile or Aadhaar number is recommended to confirm your status.',
        whatThisMeans_hi: 'आधिकारिक पोर्टल पर लाइव सर्च करके राशन कार्ड नंबर से पुष्टि करना अनुशंसित है।',
        nextSteps_en: [
          'Visit beneficiary.nha.gov.in to search your name using your Aadhaar or Ration Card number.'
        ],
        nextSteps_hi: [
          'beneficiary.nha.gov.in पर आधार अथवा राशन कार्ड से अपना नाम खोजें।'
        ]
      };
    }
  },

  // 3. JHARKHAND MAIYA SAMMAN
  'jharkhand-maiya-samman': {
    schemeId: 'jharkhand-maiya-samman',
    schemeSlug: 'jharkhand-mukhyamantri-maiya-samman-yojana',
    schemeTitle_en: 'Jharkhand Mukhyamantri Maiya Samman Yojana',
    schemeTitle_hi: 'झारखंड मुख्यमंत्री मंईयां सम्मान योजना',
    questions: [
      {
        id: 'residency',
        question_en: 'Are you a woman permanent resident of Jharkhand state holding proof of local residence?',
        question_hi: 'क्या आप झारखंड राज्य की स्थायी निवासी महिला हैं और आपके पास स्थानीय निवास प्रमाण है?',
        options: [
          { label_en: 'Yes (Permanent resident woman of Jharkhand)', label_hi: 'हाँ (झारखंड की स्थायी निवासी महिला)', value: 'yes' },
          { label_en: 'No (Resident of another state or not female)', label_hi: 'नहीं (अन्य राज्य की निवासी अथवा महिला नहीं)', value: 'no' },
          { label_en: 'Not sure / Domicile documentation in progress', label_hi: 'निश्चित नहीं / आवासीय प्रमाण पत्र प्रक्रियाधीन है', value: 'not-sure' }
        ]
      },
      {
        id: 'age',
        question_en: 'Have you completed 18 years and are you below 50 years of age (as recorded on your Aadhaar card)?',
        question_hi: 'क्या आपकी आयु 18 वर्ष पूरी और 50 वर्ष से कम है (जैसा आधार कार्ड पर दर्ज है)?',
        helpText_en: 'The scheme covers women who have completed 18 years and are below 50; women aged 50 and above are not covered.',
        helpText_hi: 'योजना 18 वर्ष पूरी और 50 वर्ष से कम उम्र की महिलाओं के लिए है; 50 वर्ष या अधिक उम्र की महिलाएं शामिल नहीं हैं।',
        options: [
          { label_en: 'Yes (Aged between 18 and 50 years)', label_hi: 'हाँ (18 से 50 वर्ष के बीच)', value: 'yes' },
          { label_en: 'No (Under 18 or above 50 years)', label_hi: 'नहीं (18 से कम अथवा 50 वर्ष से अधिक)', value: 'no' },
          { label_en: 'Not sure of exact age on official records', label_hi: 'निश्चित नहीं (आधार जन्मतिथि में संशय है)', value: 'not-sure' }
        ]
      },
      {
        id: 'exclusion_tax',
        question_en: 'Does your family pay income tax, or does any family member hold permanent government service or an existing higher pension?',
        question_hi: 'क्या आपका परिवार आयकर देता है, या परिवार में कोई सदस्य नियमित सरकारी सेवा में है अथवा अन्य पेंशन ले रहा है?',
        isExclusionCheck: true,
        options: [
          { label_en: 'No (Non-taxpayer, no government employment)', label_hi: 'नहीं (गैर-आयकरदाता, कोई सरकारी नौकरी नहीं)', value: 'no' },
          { label_en: 'Yes (Family member pays tax or has govt job)', label_hi: 'हाँ (परिवार में आयकरदाता या सरकारी कर्मचारी हैं)', value: 'yes' },
          { label_en: 'Not sure of family exclusion criteria', label_hi: 'निश्चित नहीं / अपात्रता नियमों की जानकारी नहीं है', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { residency, age, exclusion_tax } = answers;

      if (residency === 'no' || age === 'no' || exclusion_tax === 'yes') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: residency === 'no'
            ? 'This welfare initiative is exclusively designated for permanent residents of Jharkhand state.'
            : age === 'no'
            ? 'The scheme rules cover women who have completed 18 years and are below 50 years of age.'
            : 'Households with income tax payers or permanent government employees are officially excluded from financial assistance under Maiya Samman guidelines.',
          explanation_hi: residency === 'no'
            ? 'यह योजना केवल झारखंड राज्य की स्थायी निवासी महिलाओं के लिए आरक्षित है।'
            : age === 'no'
            ? 'योजना के नियमों के अनुसार 18 वर्ष पूरी और 50 वर्ष से कम उम्र की महिलाएं शामिल हैं।'
            : 'आयकरदाता परिवार अथवा नियमित सरकारी सेवा वाले परिवार इस योजना के दायरे से बाहर हैं।',
          whatThisMeans_en: 'One or more mandatory eligibility requirements under the gazette resolution were not met.',
          whatThisMeans_hi: 'राजपत्र संकल्प के अंतर्गत निर्धारित अनिवार्य शर्तों में से एक या अधिक शर्त पूरी नहीं होती प्रतीत होती है।',
          nextSteps_en: [
            'If aged 50+, explore the Sarvajan Pension Yojana of Jharkhand.',
            'If resident of another state, explore local women welfare initiatives in your home state.'
          ],
          nextSteps_hi: [
            'यदि आयु 50+ है, तो झारखंड की सर्वजन पेंशन योजना का विकल्प देखें।',
            'यदि अन्य राज्य से हैं, तो अपने राज्य की संबंधित महिला कल्याण योजनाएं देखें।'
          ]
        };
      }

      if (residency === 'not-sure' || age === 'not-sure' || exclusion_tax === 'not-sure') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'Your residence proof or Aadhaar age bracket requires official verification at your local Panchayat camp or Block office.',
          explanation_hi: 'आपके स्थानीय निवास प्रमाण अथवा आधार आयु की पुष्टि हेतु पंचायत शिविर या प्रखण्ड कार्यालय में जांच आवश्यक है।',
          whatThisMeans_en: 'You may qualify once verified with your Ration Card and Aadhaar-linked single bank account.',
          whatThisMeans_hi: 'राशन कार्ड और आधार से जुड़े बैंक खाते की पुष्टि के बाद आप पात्र हो सकते हैं।',
          nextSteps_en: [
            'Obtain your residential certificate or ensure your name appears on Jharkhand Ration Card.',
            'Visit the nearest special camp organized by your Block Development Officer (BDO).'
          ],
          nextSteps_hi: [
            'झारखंड का आवासीय प्रमाण पत्र अथवा राशन कार्ड में नाम की पुष्टि करें।',
            'प्रखंड विकास पदाधिकारी द्वारा आयोजित विशेष शिविर में उपस्थित हों।'
          ]
        };
      }

      return {
        resultState: 'potentially_eligible',
        explanation_en: 'You appear to meet all primary criteria: adult female resident of Jharkhand aged 18–50 from a non-taxpayer household.',
        explanation_hi: 'आप सभी बुनियादी मानदंडों को पूरा करती हैं: झारखंड की निवासी, 18-50 वर्ष की आयु और गैर-आयकरदाता परिवार।',
        whatThisMeans_en: 'Entitlement to direct financial assistance of ₹2,500/month (revised from ₹1,000) directly into your single DBT-linked bank account.',
        whatThisMeans_hi: 'प्रति माह ₹2,500 की सीधी आर्थिक सहायता आपके एकल बैंक खाते में डीबीटी के माध्यम से मिलने की पात्रता।',
        nextSteps_en: [
          'Keep your Aadhaar card, Ration Card, and personal bank passbook ready.',
          'Submit the application form at your local Gram Panchayat / Ward special camp or CSC.',
          'Ensure your bank account is Aadhaar-seeded (DBT enabled).'
        ],
        nextSteps_hi: [
          'आधार कार्ड, राशन कार्ड और व्यक्तिगत बैंक पासबुक तैयार रखें।',
          'ग्राम पंचायत/वार्ड विशेष शिविर अथवा प्रज्ञा केंद्र में फॉर्म जमा करें।',
          'सुनिश्चित करें कि बैंक खाता आधार से एनपीसीआई लिंक (DBT सक्षम) है।'
        ]
      };
    }
  },

  // 3B. CHHATTISGARH MAHTARI VANDAN
  'chhattisgarh-mahtari-vandan': {
    schemeId: 'chhattisgarh-mahtari-vandan',
    schemeSlug: 'mahtari-vandan-yojana-chhattisgarh',
    schemeTitle_en: 'Chhattisgarh Mahtari Vandan Yojana',
    schemeTitle_hi: 'छत्तीसगढ़ महतारी वंदन योजना',
    questions: [
      {
        id: 'residency',
        question_en: 'Are you a woman local resident of Chhattisgarh state?',
        question_hi: 'क्या आप छत्तीसगढ़ राज्य की स्थानीय निवासी महिला हैं?',
        options: [
          { label_en: 'Yes (Local resident woman of Chhattisgarh)', label_hi: 'हाँ (छत्तीसगढ़ की स्थानीय निवासी महिला)', value: 'yes' },
          { label_en: 'No (Resident of another state or not female)', label_hi: 'नहीं (अन्य राज्य की निवासी अथवा महिला नहीं)', value: 'no' },
          { label_en: 'Not sure / residence proof pending', label_hi: 'निश्चित नहीं / निवास प्रमाण प्रक्रियाधीन है', value: 'not-sure' }
        ]
      },
      {
        id: 'marital_age',
        question_en: 'Are you married, widowed, divorced or deserted (parityakta), and at least 21 years old on 1 January of the application year?',
        question_hi: 'क्या आप विवाहित, विधवा, तलाकशुदा या परित्यक्ता हैं, और आवेदन वर्ष की 1 जनवरी को आपकी आयु 21 वर्ष या अधिक है?',
        helpText_en: 'Unmarried women are not covered. Widowed, divorced and deserted women are eligible.',
        helpText_hi: 'अविवाहित महिलाएं शामिल नहीं हैं। विधवा, तलाकशुदा और परित्यक्ता महिलाएं पात्र हैं।',
        options: [
          { label_en: 'Yes (Married/widowed/divorced/deserted and 21+ on 1 January)', label_hi: 'हाँ (विवाहित/विधवा/तलाकशुदा/परित्यक्ता और 1 जनवरी को 21+)', value: 'yes' },
          { label_en: 'No (Unmarried or under 21 on 1 January)', label_hi: 'नहीं (अविवाहित या 1 जनवरी को 21 वर्ष से कम)', value: 'no' },
          { label_en: 'Not sure of age or marital status proof', label_hi: 'निश्चित नहीं (आयु या वैवाहिक स्थिति के प्रमाण में संशय)', value: 'not-sure' }
        ]
      },
      {
        id: 'exclusion_tax',
        question_en: 'Does any family member pay income tax, work as a Class 1, 2 or 3 government officer/employee (permanent, temporary or contractual), or is a current or former MP or MLA?',
        question_hi: 'क्या परिवार का कोई सदस्य आयकरदाता है, प्रथम/द्वितीय/तृतीय श्रेणी का सरकारी अधिकारी/कर्मचारी (स्थायी, अस्थायी या संविदा) है, या वर्तमान/पूर्व सांसद/विधायक है?',
        isExclusionCheck: true,
        options: [
          { label_en: 'No (None of these apply to my family)', label_hi: 'नहीं (इनमें से कोई भी परिवार पर लागू नहीं होता)', value: 'no' },
          { label_en: 'Yes (Family has a taxpayer, government employee or MP/MLA)', label_hi: 'हाँ (परिवार में आयकरदाता, सरकारी कर्मचारी या सांसद/विधायक है)', value: 'yes' },
          { label_en: 'Not sure about family exclusion status', label_hi: 'निश्चित नहीं (परिवार की अपात्रता स्थिति स्पष्ट नहीं)', value: 'not-sure' }
        ]
      },
      {
        id: 'ekyc_bank',
        question_en: 'Do you have your own single Aadhaar-linked DBT bank account and is your Aadhaar e-KYC complete?',
        question_hi: 'क्या आपके पास अपने नाम का एकल आधार-लिंक्ड DBT बैंक खाता है और आपकी आधार e-KYC पूरी है?',
        helpText_en: 'A joint account is not accepted. Installments are paid only to women whose e-KYC is complete.',
        helpText_hi: 'संयुक्त खाता स्वीकार नहीं है। किस्त केवल उन्हीं महिलाओं को मिलती है जिनकी e-KYC पूरी है।',
        options: [
          { label_en: 'Yes (Single Aadhaar-linked DBT account and e-KYC complete)', label_hi: 'हाँ (एकल आधार-लिंक्ड DBT खाता और e-KYC पूरी)', value: 'yes' },
          { label_en: 'No (Joint account, not seeded or e-KYC pending)', label_hi: 'नहीं (संयुक्त खाता, सीडिंग नहीं या e-KYC बाकी)', value: 'no' },
          { label_en: 'Not sure of bank DBT or e-KYC status', label_hi: 'निश्चित नहीं (बैंक DBT या e-KYC स्थिति की जानकारी नहीं)', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { residency, marital_age, exclusion_tax, ekyc_bank } = answers;

      if (residency === 'no' || marital_age === 'no' || exclusion_tax === 'yes') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: residency === 'no'
            ? 'Mahtari Vandan Yojana is only for women who are local residents of Chhattisgarh.'
            : marital_age === 'no'
            ? 'The scheme covers married, widowed, divorced and deserted women who are at least 21 on 1 January of the application year. Unmarried women and women under 21 are not eligible.'
            : 'Families with an income-tax payer, a Class 1, 2 or 3 government officer/employee, or a current or former MP or MLA are excluded under the official guidelines.',
          explanation_hi: residency === 'no'
            ? 'महतारी वंदन योजना केवल छत्तीसगढ़ की स्थानीय निवासी महिलाओं के लिए है।'
            : marital_age === 'no'
            ? 'योजना विवाहित, विधवा, तलाकशुदा और परित्यक्ता महिलाओं के लिए है जिनकी आयु आवेदन वर्ष की 1 जनवरी को 21 वर्ष या अधिक हो। अविवाहित महिलाएं और 21 वर्ष से कम उम्र की महिलाएं पात्र नहीं हैं।'
            : 'आयकरदाता, प्रथम/द्वितीय/तृतीय श्रेणी के सरकारी अधिकारी/कर्मचारी, या वर्तमान/पूर्व सांसद/विधायक वाले परिवार आधिकारिक नियमों के तहत अपात्र हैं।',
          whatThisMeans_en: 'One or more mandatory eligibility conditions under the scheme guidelines do not appear to be met.',
          whatThisMeans_hi: 'योजना के दिशानिर्देशों की एक या अधिक अनिवार्य शर्तें पूरी नहीं होती प्रतीत होती हैं।',
          nextSteps_en: [
            'If you live in another state, check the women monthly scheme of your home state.',
            'If a family member is a government employee or taxpayer, the scheme guidelines exclude the family; verify the exact rule at your Anganwadi centre.'
          ],
          nextSteps_hi: [
            'यदि आप किसी अन्य राज्य में रहती हैं, तो अपने राज्य की महिला मासिक योजना देखें।',
            'यदि परिवार में कोई सरकारी कर्मचारी या आयकरदाता है, तो दिशानिर्देश परिवार को बाहर रखते हैं; सही नियम अपने आंगनबाड़ी केंद्र पर जांचें।'
          ]
        };
      }

      if (residency === 'not-sure' || marital_age === 'not-sure' || exclusion_tax === 'not-sure' || ekyc_bank === 'not-sure' || ekyc_bank === 'no') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'Some answers need official verification. Residence proof, age/marital status, bank Aadhaar seeding and e-KYC must be confirmed before payment can start.',
          explanation_hi: 'कुछ उत्तरों की आधिकारिक पुष्टि आवश्यक है। भुगतान शुरू होने से पहले निवास प्रमाण, आयु/वैवाहिक स्थिति, बैंक आधार सीडिंग और e-KYC की पुष्टि जरूरी है।',
          whatThisMeans_en: 'You may qualify, but the bank account (single, Aadhaar-seeded, NPCI active) and e-KYC must be complete.',
          whatThisMeans_hi: 'आप पात्र हो सकती हैं, पर बैंक खाता (एकल, आधार-सीडेड, NPCI सक्रिय) और e-KYC पूरी होनी चाहिए।',
          nextSteps_en: [
            'Complete e-KYC free at an Anganwadi centre, Gram Panchayat / ward office or CSC / Choice centre with your Aadhaar card.',
            'Visit your bank branch with Aadhaar and passbook to check Aadhaar seeding and NPCI/DBT mapping; a joint account is not accepted.',
            'Check the application and payment status on mahtarivandan.cgstate.gov.in.'
          ],
          nextSteps_hi: [
            'आधार कार्ड लेकर आंगनबाड़ी केंद्र, ग्राम पंचायत/वार्ड कार्यालय या CSC / चॉइस केंद्र पर मुफ्त e-KYC पूरी करें।',
            'आधार व पासबुक लेकर बैंक शाखा में आधार सीडिंग और NPCI/DBT मैपिंग जांचें; संयुक्त खाता स्वीकार नहीं है।',
            'mahtarivandan.cgstate.gov.in पर आवेदन और भुगतान स्थिति देखें।'
          ]
        };
      }

      return {
        resultState: 'potentially_eligible',
        explanation_en: 'You appear to meet the main criteria: a woman resident of Chhattisgarh, married/widowed/divorced/deserted, 21+ on 1 January, with no listed family exclusion and with e-KYC complete.',
        explanation_hi: 'आप मुख्य शर्तें पूरी करती प्रतीत होती हैं: छत्तीसगढ़ की निवासी महिला, विवाहित/विधवा/तलाकशुदा/परित्यक्ता, 1 जनवरी को 21+, परिवार में कोई सूचीबद्ध अपात्रता नहीं, और e-KYC पूरी।',
        whatThisMeans_en: 'Entitlement to ₹1,000 per month (₹12,000 a year) by Aadhaar DBT into your own single bank account, once your application is accepted.',
        whatThisMeans_hi: 'आवेदन स्वीकृत होने पर अपने एकल बैंक खाते में आधार DBT से ₹1,000 प्रति माह (सालाना ₹12,000) की पात्रता।',
        nextSteps_en: [
          'New registration is closed as of 18 December 2026. Watch mahtarivandan.cgstate.gov.in and your Anganwadi centre for the reopening notice; do not pay agents.',
          'Keep ready Aadhaar, own single bank passbook, income certificate, residence proof and the self-declaration affidavit (shapath patra) from the portal.',
          'Check payment status on mahtarivandan.cgstate.gov.in with your beneficiary number, Aadhaar number or registered mobile number.'
        ],
        nextSteps_hi: [
          '18 दिसंबर 2026 तक नया पंजीकरण बंद है। पुनः शुरू होने की सूचना के लिए mahtarivandan.cgstate.gov.in और अपने आंगनबाड़ी केंद्र पर नजर रखें; एजेंट को पैसे न दें।',
          'आधार, अपने नाम का एकल बैंक पासबुक, आय प्रमाण पत्र, निवास प्रमाण और पोर्टल से स्व-घोषणा शपथ पत्र तैयार रखें।',
          'mahtarivandan.cgstate.gov.in पर लाभार्थी क्रमांक, आधार नंबर या पंजीकृत मोबाइल से पेमेंट स्टेटस देखें।'
        ]
      };
    }
  },

  // 4. PM AWAS YOJANA (PMAY-G)
  'pm-awas-yojana': {
    schemeId: 'pm-awas-yojana',
    schemeSlug: 'pm-awas-yojana-pmay-housing',
    schemeTitle_en: 'Pradhan Mantri Awas Yojana (PMAY-G)',
    schemeTitle_hi: 'प्रधानमंत्री आवास योजना (ग्रामीण)',
    questions: [
      {
        id: 'kutcha_house',
        question_en: 'Does your family currently live in a kutcha, dilapidated, or temporary structure with no permanent concrete roof?',
        question_hi: 'क्या आपका परिवार वर्तमान में कच्चे, जर्जर अथवा बिना पक्की छत वाले मकान में निवास करता है?',
        options: [
          { label_en: 'Yes (Live in kutcha / temporary house)', label_hi: 'हाँ (कच्चे अथवा अस्थायी मकान में रहते हैं)', value: 'yes' },
          { label_en: 'No (Live in pucca house)', label_hi: 'नहीं (पक्के मकान में रहते हैं)', value: 'no' },
          { label_en: 'Not sure of official housing categorization', label_hi: 'निश्चित नहीं / आवास वर्गीकरण का संशय है', value: 'not-sure' }
        ]
      },
      {
        id: 'pucca_ownership',
        question_en: 'Does any member of your immediate household own a permanent pucca house anywhere in India?',
        question_hi: 'क्या आपके परिवार के किसी भी सदस्य के पास भारत में कहीं भी पक्का मकान उपलब्ध है?',
        isExclusionCheck: true,
        options: [
          { label_en: 'No (Zero pucca house ownership in family)', label_hi: 'नहीं (परिवार में किसी के पास पक्का मकान नहीं है)', value: 'no' },
          { label_en: 'Yes (Family member owns a pucca house)', label_hi: 'हाँ (परिवार के किसी सदस्य के पास पक्का मकान है)', value: 'yes' },
          { label_en: 'Not sure of ownership records', label_hi: 'निश्चित नहीं / मालिकाना हक का संशय है', value: 'not-sure' }
        ]
      },
      {
        id: 'govt_emp_tax',
        question_en: 'Does your family include any permanent government servant, motorized vehicle owner, or income tax payer?',
        question_hi: 'क्या आपके परिवार में कोई सरकारी नौकरी, चार पहिया वाहन, अथवा आयकरदाता शामिल है?',
        isExclusionCheck: true,
        options: [
          { label_en: 'No (None of these automatic exclusion parameters)', label_hi: 'नहीं (इनमें से कोई अपात्रता कारक नहीं है)', value: 'no' },
          { label_en: 'Yes (Family has vehicle/govt job/taxpayer)', label_hi: 'हाँ (परिवार में वाहन/सरकारी नौकरी/आयकरदाता है)', value: 'yes' },
          { label_en: 'Not sure of exclusion details', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { kutcha_house, pucca_ownership, govt_emp_tax } = answers;

      if (kutcha_house === 'no' || pucca_ownership === 'yes' || govt_emp_tax === 'yes') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: pucca_ownership === 'yes'
            ? 'Families owning a permanent pucca house anywhere in India are officially ineligible for rural housing grants under PMAY-G.'
            : 'Households with pucca dwellings, motorized vehicles, or government employees trigger automatic exclusion parameters under SECC criteria.',
          explanation_hi: pucca_ownership === 'yes'
            ? 'जिन परिवारों के पास पहले से पक्का मकान उपलब्ध है, वे पीएम आवास योजना के नियमों के अनुसार अपात्र हैं।'
            : 'पक्के मकान, चार पहिया वाहन अथवा सरकारी नौकरी वाले परिवार एसईसीसी अपात्रता सूची में आते हैं।',
          whatThisMeans_en: 'PMAY-G prioritizes houseless families and those living in 0, 1, or 2 room kutcha houses with temporary walls and roofs.',
          whatThisMeans_hi: 'पीएम आवास योजना केवल बेघर और कच्चे मकान में रहने वाले परिवारों के लिए है।',
          nextSteps_en: [
            'If you live in an urban area and seek home purchase assistance, check PMAY Urban (Interest Subsidy scheme).',
            'Verify your inclusion in Gram Sabha deprivation waitlists.'
          ],
          nextSteps_hi: [
            'यदि आप शहरी क्षेत्र में हैं, तो पीएम आवास (शहरी) ब्याज सब्सिडी योजना की जांच करें।',
            'ग्राम सभा की वरीयता प्रतीक्षा सूची में अपने नाम की स्थिति देखें।'
          ]
        };
      }

      if (kutcha_house === 'not-sure' || pucca_ownership === 'not-sure' || govt_emp_tax === 'not-sure') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'Your eligibility requires geo-tagging and verification of your current dwelling by the local Panchayat Secretary or Gram Rozgar Sahayak.',
          explanation_hi: 'आपकी पात्रता की पुष्टि हेतु पंचायत सचिव अथवा ग्राम रोजगार सेवक द्वारा मकान की जियो-टैगिंग व भौतिक सत्यापन आवश्यक है।',
          whatThisMeans_en: 'Inclusion in the Awaas+ survey list is necessary for sanctioning construction assistance.',
          whatThisMeans_hi: 'आवास+ सर्वेक्षण सूची में नाम दर्ज होने पर ही पक्का मकान निर्माण सहायता स्वीकृत होती है।',
          nextSteps_en: [
            'Contact your Gram Panchayat Secretary to verify your name in the Awaas+ waitlist.',
            'Keep your Aadhaar, bank passbook, and Job Card ready for geo-tagging.'
          ],
          nextSteps_hi: [
            'अपने पंचायत सचिव से आवास+ सूची में नाम की जांच कराएं।',
            'जियो-टैगिंग हेतु आधार, बैंक पासबुक और मनरेगा जॉब कार्ड तैयार रखें।'
          ]
        };
      }

      return {
        resultState: 'potentially_eligible',
        explanation_en: 'Based on your answers, you appear to meet the core criteria: living in a kutcha house, zero family pucca house ownership, and no exclusion factors.',
        explanation_hi: 'आपके उत्तरों के अनुसार आप मुख्य मानदंडों को पूरा करते हैं: कच्चे मकान में निवास, परिवार में कोई पक्का मकान न होना और गैर-अपवर्जित श्रेणी।',
        whatThisMeans_en: 'Potential entitlement to ₹1,20,000 (plains) to ₹1,30,000 (hilly/difficult areas) direct housing grant plus 90–95 days of MGNREGA wages and ₹12,000 toilet grant under SBM.',
        whatThisMeans_hi: 'मकान निर्माण हेतु ₹1.20 लाख से ₹1.30 लाख की सीधी सहायता, 90-95 दिनों की मनरेगा मजदूरी और ₹12,000 शौचालय निर्माण सहायता की पात्रता।',
        nextSteps_en: [
          'Verify your registration priority on pmayg.nic.in (AwaasSoft portal).',
          'Attend your local Gram Sabha meeting to ensure your name is in the priority verification list.'
        ],
        nextSteps_hi: [
          'pmayg.nic.in (AwaasSoft) पर अपनी ग्राम पंचायत की सूची देखें।',
          'ग्राम सभा की बैठक में भाग लेकर अपने नाम का अनुमोदन कराएं।'
        ]
      };
    }
  },

  // 5. PM VISHWAKARMA
  'pm-vishwakarma': {
    schemeId: 'pm-vishwakarma',
    schemeSlug: 'pm-vishwakarma-yojana-artisan-support',
    schemeTitle_en: 'PM Vishwakarma Scheme',
    schemeTitle_hi: 'पीएम विश्वकर्मा योजना',
    questions: [
      {
        id: 'trade',
        question_en: 'Are you an artisan or craftsperson working hands-on in one of the 18 officially designated traditional trades (e.g. Carpenter, Blacksmith, Potter, Tailor, Cobbler, Mason, Barber, Washerman, Basket Maker)?',
        question_hi: 'क्या आप सरकार द्वारा सूचीबद्ध 18 पारंपरिक शिल्पों में से किसी एक में हाथों से काम करने वाले कारीगर हैं (उदा. बढ़ई, लोहार, कुम्हार, दर्जी, मोची, राजमिस्त्री, नाई, धोबी)?',
        options: [
          { label_en: 'Yes (Engaged in one of the 18 traditional trades)', label_hi: 'हाँ (18 पारंपरिक शिल्पों में से एक में कार्यरत हैं)', value: 'yes' },
          { label_en: 'No (General worker, student, or trader)', label_hi: 'नहीं (सामान्य मजदूर, छात्र अथवा व्यापारी हैं)', value: 'no' },
          { label_en: 'Not sure if my trade is recognized under the 18 crafts', label_hi: 'निश्चित नहीं (मेरा शिल्प सूचीबद्ध है या नहीं, संशय है)', value: 'not-sure' }
        ]
      },
      {
        id: 'age',
        question_en: 'Is your age 18 years or older on the date of registration?',
        question_hi: 'क्या पंजीकरण की तिथि पर आपकी आयु 18 वर्ष या उससे अधिक है?',
        options: [
          { label_en: 'Yes (18 years or older)', label_hi: 'हाँ (18 वर्ष या अधिक)', value: 'yes' },
          { label_en: 'No (Under 18 years)', label_hi: 'नहीं (18 वर्ष से कम)', value: 'no' },
          { label_en: 'Not sure of date of birth record', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'family_limit',
        question_en: 'Has any other member of your immediate family (husband/wife/unmarried children) already registered or availed benefits under PM Vishwakarma?',
        question_hi: 'क्या आपके परिवार के किसी अन्य सदस्य (पति/पत्नी/अविवाहित बच्चे) ने पहले से पीएम विश्वकर्मा योजना का लाभ लिया है?',
        isExclusionCheck: true,
        helpText_en: 'Under operational guidelines, registration is strictly restricted to one beneficiary per family.',
        helpText_hi: 'योजना के नियमानुसार प्रति परिवार केवल एक सदस्य को ही लाभ दिया जा सकता है।',
        options: [
          { label_en: 'No (Nobody else in family has applied)', label_hi: 'नहीं (परिवार में किसी अन्य ने आवेदन नहीं किया है)', value: 'no' },
          { label_en: 'Yes (Another family member has registered)', label_hi: 'हाँ (परिवार का एक सदस्य पहले से पंजीकृत है)', value: 'yes' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { trade, age, family_limit } = answers;

      if (trade === 'no' || age === 'no' || family_limit === 'yes') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: trade === 'no'
            ? 'PM Vishwakarma is strictly reserved for hands-on artisans in the 18 notified traditional trades. General traders and unorganized labor outside these trades are not covered.'
            : family_limit === 'yes'
            ? 'The scheme explicitly limits benefits to one member per family. Multiple registrations from the same ration card / household are rejected.'
            : 'Applicants must be at least 18 years old on the date of application.',
          explanation_hi: trade === 'no'
            ? 'पीएम विश्वकर्मा केवल 18 अधिसूचित पारंपरिक शिल्पों के कारीगरों के लिए है। सामान्य मजदूर अथवा व्यापारी इसके पात्र नहीं हैं।'
            : family_limit === 'yes'
            ? 'योजना के तहत एक परिवार से केवल एक ही सदस्य लाभ प्राप्त कर सकता है।'
            : 'पंजीकरण के समय आवेदक की आयु न्यूनतम 18 वर्ष होना अनिवार्य है।',
          whatThisMeans_en: 'You do not currently meet the published requirements for PM Vishwakarma.',
          whatThisMeans_hi: 'आप वर्तमान में पीएम विश्वकर्मा के प्रकाशित मानदंडों को पूरा नहीं करते हैं।',
          nextSteps_en: [
            'Explore other MSME schemes such as PMEGP (Prime Minister Employment Generation Programme).',
            'Check Mudra Shishu loans (up to ₹50,000) for general small business finance.'
          ],
          nextSteps_hi: [
            'पीएमईजीपी (PMEGP) अथवा मुद्रा लोन योजनाओं का अन्वेषण करें।'
          ]
        };
      }

      if (trade === 'not-sure' || age === 'not-sure' || family_limit === 'not-sure') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'Your specific craft practice must be verified against the official schedule of 18 trades during Gram Panchayat or Urban Local Body verification.',
          explanation_hi: 'आपके शिल्प की जांच ग्राम पंचायत या नगर निकाय द्वारा 18 आधिकारिक शिल्पों की सूची के तहत की जाएगी।',
          whatThisMeans_en: 'Stage 1 verification by Gram Panchayat head and Stage 2 screening by District Implementation Committee are required.',
          whatThisMeans_hi: 'ग्राम प्रधान एवं जिला समिति द्वारा सत्यापन के उपरांत ही प्रशिक्षण एवं टूलकिट स्वीकृत होती है।',
          nextSteps_en: [
            'Review the 18 trade list on pmvishwakarma.gov.in.',
            'Visit your nearest CSC with Aadhaar and bank details.'
          ],
          nextSteps_hi: [
            'pmvishwakarma.gov.in पर 18 शिल्पों की सूची देखें।',
            'सीएससी केंद्र पर जाकर ट्रेड सत्यापन कराएं।'
          ]
        };
      }

      return {
        resultState: 'potentially_eligible',
        explanation_en: 'Based on your answers, you appear to meet all primary criteria: practicing an authorized traditional craft, 18+ years of age, and first applicant from your household.',
        explanation_hi: 'आपके उत्तरों के अनुसार आप पात्र हैं: 18 अधिसूचित शिल्पों में कार्यरत कारीगर, 18+ उम्र और परिवार से प्रथम आवेदक।',
        whatThisMeans_en: 'Entitlement to free basic skill training (5–7 days) with ₹500/day stipend, ₹15,000 digital e-voucher for modern toolkits, and collateral-free enterprise loan at concessional 5% interest.',
        whatThisMeans_hi: '₹500/दिन वजीफे के साथ मुफ्त कौशल प्रशिक्षण, ₹15,000 का टूलकिट ई-वाउचर और 5% रियायती ब्याज पर बिना गारंटी ऋण की पात्रता।',
        nextSteps_en: [
          'Visit any Common Services Center (CSC) with your Aadhaar and mobile number.',
          'Complete biometric authentication and submit trade verification.',
          'Download your official PM Vishwakarma Certificate & ID Card.'
        ],
        nextSteps_hi: [
          'आधार कार्ड और मोबाइल नंबर के साथ नजदीकी सीएससी (CSC) केंद्र जाएं।',
          'बायोमेट्रिक प्रमाणीकरण कराकर ट्रेड फॉर्म सबमिट करें।',
          'पीएम विश्वकर्मा प्रमाणपत्र व पहचान पत्र डाउनलोड करें।'
        ]
      };
    }
  },

  // 6. JHARKHAND ABUA AWAS
  'jharkhand-abua-awas': {
    schemeId: 'jharkhand-abua-awas',
    schemeSlug: 'jharkhand-abua-awas-yojana-housing',
    schemeTitle_en: 'Jharkhand Abua Awas Yojana',
    schemeTitle_hi: 'झारखंड अबुआ आवास योजना',
    questions: [
      {
        id: 'resident',
        question_en: 'Are you a permanent resident of Jharkhand state?',
        question_hi: 'क्या आप झारखंड राज्य के स्थायी निवासी हैं?',
        options: [
          { label_en: 'Yes (Jharkhand permanent resident)', label_hi: 'हाँ (झारखंड के स्थायी निवासी)', value: 'yes' },
          { label_en: 'No (Other state resident)', label_hi: 'नहीं (अन्य राज्य के निवासी)', value: 'no' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'kutcha',
        question_en: 'Do you live in a kutcha, mud, or dilapidated house and have NO permanent pucca house?',
        question_hi: 'क्या आप कच्चे/मिट्टी/जर्जर मकान में रहते हैं और आपके पास कोई पक्का मकान नहीं है?',
        options: [
          { label_en: 'Yes (Live in kutcha house, zero pucca house)', label_hi: 'हाँ (कच्चे मकान में रहते हैं, कोई पक्का मकान नहीं है)', value: 'yes' },
          { label_en: 'No (Already own a pucca house)', label_hi: 'नहीं (पहले से पक्का मकान है)', value: 'no' },
          { label_en: 'Not sure of categorization', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'prior_pmay',
        question_en: 'Have you or your family ever received house construction assistance under PM Awas Yojana, Baba Saheb Bhimrao Ambedkar Awas, or any other government housing scheme?',
        question_hi: 'क्या आपको या आपके परिवार को पहले कभी पीएम आवास, अंबेडकर आवास अथवा किसी अन्य सरकारी योजना से पक्का मकान मिला है?',
        isExclusionCheck: true,
        options: [
          { label_en: 'No (Never received government housing grant)', label_hi: 'नहीं (पहले कभी सरकारी आवास का लाभ नहीं मिला)', value: 'no' },
          { label_en: 'Yes (Prior beneficiary of housing scheme)', label_hi: 'हाँ (पूर्व में सरकारी आवास का लाभ मिल चुका है)', value: 'yes' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { resident, kutcha, prior_pmay } = answers;
      if (resident === 'no' || kutcha === 'no' || prior_pmay === 'yes') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: prior_pmay === 'yes'
            ? 'Families who have already received benefits under PM Awas or any previous government housing scheme are excluded from Abua Awas.'
            : 'Abua Awas is strictly intended for houseless or kutcha-house residing permanent citizens of Jharkhand.',
          explanation_hi: prior_pmay === 'yes'
            ? 'जिन परिवारों को पूर्व में पीएम आवास अथवा अन्य योजना से मकान मिल चुका है, वे अबुआ आवास के पात्र नहीं हैं।'
            : 'यह योजना केवल झारखंड के बेघर अथवा कच्चे मकान वाले स्थायी निवासियों के लिए है।',
          whatThisMeans_en: 'Prior housing beneficiaries and permanent pucca house owners are disqualified.',
          whatThisMeans_hi: 'पूर्व लाभार्थी अथवा पक्के मकान वाले परिवार अपात्र हैं।',
          nextSteps_en: ['Verify your household status at the local Panchayat desk.'],
          nextSteps_hi: ['पंचायत भवन में आवास सूची की जांच करें।']
        };
      }
      if (resident === 'not-sure' || kutcha === 'not-sure' || prior_pmay === 'not-sure') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'Your inclusion in the "Aapki Yojana, Aapki Sarkar, Aapke Dwar" verified camp database must be checked.',
          explanation_hi: 'सरकार आपके द्वार शिविर में दर्ज आवेदन की जांच पंचायत स्तर पर आवश्यक है।',
          whatThisMeans_en: 'Gram Sabha prioritizes target beneficiaries across 31 criteria categories.',
          whatThisMeans_hi: 'ग्राम सभा द्वारा वरीयता क्रम निर्धारित किया जाता है।',
          nextSteps_en: ['Check the Abua Awas verification list displayed at your Gram Panchayat.'],
          nextSteps_hi: ['ग्राम पंचायत में चस्पा अबुआ आवास सूची में नाम देखें।']
        };
      }
      return {
        resultState: 'potentially_eligible',
        explanation_en: 'You appear to meet all primary conditions: Jharkhand resident, kutcha dwelling, and no prior government housing grant.',
        explanation_hi: 'आप सभी शर्तों को पूरा करते हैं: झारखंड के निवासी, कच्चे मकान में निवास और पूर्व में किसी योजना का लाभ न मिलना।',
        whatThisMeans_en: 'Entitlement to ₹2,00,000 for a 3-room permanent pucca house with kitchen, disbursed in 4 installments, plus MGNREGA wages.',
        whatThisMeans_hi: 'रसोई सहित 3 कमरों के पक्के मकान हेतु ₹2,00,000 की सहायता (4 किस्तों में) और मनरेगा मजदूरी की पात्रता।',
        nextSteps_en: [
          'Track your application tracking ID on the Jharkhand state housing portal.',
          'Ensure your Aadhaar and bank passbook are ready for field inspection.'
        ],
        nextSteps_hi: [
          'अपने आवेदन की ट्रैकिंग आईडी से स्थिति की जांच करें।',
          'भौतिक जांच हेतु आधार और बैंक पासबुक तैयार रखें।'
        ]
      };
    }
  },

  // 7. NATIONAL SCHOLARSHIP PORTAL
  'national-scholarship-portal': {
    schemeId: 'national-scholarship-portal',
    schemeSlug: 'national-scholarship-portal-nsp-guide',
    schemeTitle_en: 'National Scholarship Portal (NSP)',
    schemeTitle_hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP)',
    questions: [
      {
        id: 'student_status',
        question_en: 'Are you currently enrolled as a regular student in a recognized school, college, institute, or university (with valid AISHE/UDISE code)?',
        question_hi: 'क्या आप किसी मान्यता प्राप्त स्कूल, कॉलेज अथवा विश्वविद्यालय में नियमित छात्र के रूप में अध्ययनरत हैं?',
        options: [
          { label_en: 'Yes (Regular enrolled student)', label_hi: 'हाँ (नियमित नामांकित छात्र)', value: 'yes' },
          { label_en: 'No (Not currently enrolled)', label_hi: 'नहीं (वर्तमान में अध्ययनरत नहीं हैं)', value: 'no' },
          { label_en: 'Not sure of institute registration status', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'academic_marks',
        question_en: 'Did you score at least 50% or above in your previous year qualifying examination?',
        question_hi: 'क्या आपने अपनी पिछली वार्षिक/बोर्ड परीक्षा में न्यूनतम 50% या उससे अधिक अंक प्राप्त किए हैं?',
        options: [
          { label_en: 'Yes (Scored 50% or more)', label_hi: 'हाँ (50% या अधिक अंक)', value: 'yes' },
          { label_en: 'No (Under 50% marks)', label_hi: 'नहीं (50% से कम अंक)', value: 'no' },
          { label_en: 'Not sure of exact percentage', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'family_income',
        question_en: 'Does your annual family income fall within published ceilings (typically ≤ ₹2.5 Lakh/year for post-matric/minority/SC-ST schemes)?',
        question_hi: 'क्या आपके परिवार की वार्षिक आय निर्धारित सीमा के भीतर है (अधिकांश योजनाओं हेतु ₹2.5 लाख/वर्ष तक)?',
        options: [
          { label_en: 'Yes (Annual income within ₹2.5 Lakh)', label_hi: 'हाँ (वार्षिक आय ₹2.5 लाख से कम है)', value: 'yes' },
          { label_en: 'No (Annual income exceeds ₹2.5 Lakh)', label_hi: 'नहीं (आय ₹2.5 लाख से अधिक है)', value: 'no' },
          { label_en: 'Not sure / Income certificate pending', label_hi: 'निश्चित नहीं / आय प्रमाण पत्र लंबित है', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { student_status, academic_marks, family_income } = answers;
      if (student_status === 'no' || academic_marks === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: 'NSP scholarships require active enrollment in recognized educational institutes and minimum 50% academic performance in prior qualifying examinations.',
          explanation_hi: 'एनएसपी छात्रवृत्ति हेतु मान्यता प्राप्त संस्थान में नियमित नामांकन और पिछली परीक्षा में न्यूनतम 50% अंक अनिवार्य हैं।',
          whatThisMeans_en: 'Merit and regular attendance are statutory prerequisites across central scholarship schemes.',
          whatThisMeans_hi: 'नियमित उपस्थिति और न्यूनतम प्राप्तांक अनिवार्य शर्तें हैं।',
          nextSteps_en: ['Focus on upcoming academic exams to meet the 50% threshold for next academic year.'],
          nextSteps_hi: ['आगामी परीक्षा में 50%+ अंक प्राप्त करने पर अगले सत्र में आवेदन करें।']
        };
      }
      if (student_status === 'not-sure' || academic_marks === 'not-sure' || family_income === 'not-sure' || family_income === 'no') {
        return {
          resultState: 'needs_verification',
          explanation_en: family_income === 'no'
            ? 'Your family income exceeds the ₹2.5 Lakh ceiling for means-based scholarships; however, you may still qualify for merit-based schemes (e.g. Central Sector Scheme based on top 20th percentile board marks).'
            : 'Your institute verification code (AISHE/UDISE) and income certificate must be checked against scheme requirements.',
          explanation_hi: family_income === 'no'
            ? 'पारिवारिक आय ₹2.5 लाख से अधिक होने पर सामान्य छात्रवृत्ति नहीं मिलेगी, परंतु बोर्ड मेरिट (शीर्ष 20 प्रतिशत) छात्रवृत्ति हेतु विचार हो सकता है।'
            : 'संस्थान कोड और आय प्रमाण पत्र की जांच आवश्यक है।',
          whatThisMeans_en: 'OTR (One-Time Registration) and institute verification will finalize eligibility.',
          whatThisMeans_hi: 'ओटीआर (OTR) और संस्थान स्तर पर सत्यापन के बाद ही अंतिम स्वीकृति मिलती है।',
          nextSteps_en: [
            'Generate your One Time Registration (NSP OTR) using Aadhaar Face RD app.',
            'Consult your institute Nodal Officer for Scholarship (INO).'
          ],
          nextSteps_hi: [
            'NSP OTR ऐप से वन-टाइम रजिस्ट्रेशन पूर्ण करें।',
            'अपने स्कूल/कॉलेज के छात्रवृत्ति नोडल अधिकारी से संपर्क करें।'
          ]
        };
      }
      return {
        resultState: 'potentially_eligible',
        explanation_en: 'Based on your answers, you appear to meet the primary criteria for central pre-matric / post-matric / merit-cum-means scholarship schemes.',
        explanation_hi: 'आपके उत्तरों के अनुसार आप नियमित छात्र हैं, 50%+ अंक हैं और पारिवारिक आय सीमा के अंतर्गत हैं।',
        whatThisMeans_en: 'Entitlement to direct tuition fee reimbursement and monthly maintenance allowances directly into your Aadhaar-seeded bank account.',
        whatThisMeans_hi: 'सीधे बैंक खाते में शिक्षण शुल्क प्रतिपूर्ति और मासिक अनुरक्षण भत्ते की पात्रता।',
        nextSteps_en: [
          'Complete OTR registration on scholarships.gov.in using Aadhaar.',
          'Upload your income certificate, mark sheet, and Bonafide student certificate.',
          'Submit the application before the published scheme deadline.'
        ],
        nextSteps_hi: [
          'scholarships.gov.in पर जाकर OTR पंजीकरण पूर्ण करें।',
          'आय प्रमाण पत्र, अंकतालिका और बोनाफाइड प्रमाणपत्र अपलोड करें।',
          'अंतिम तिथि से पूर्व ऑनलाइन आवेदन जमा करें।'
        ]
      };
    }
  },

  // 8. ATAL PENSION YOJANA
  'atal-pension-yojana': {
    schemeId: 'atal-pension-yojana',
    schemeSlug: 'atal-pension-yojana-apy-retirement',
    schemeTitle_en: 'Atal Pension Yojana (APY)',
    schemeTitle_hi: 'अटल पेंशन योजना (APY)',
    questions: [
      {
        id: 'age',
        question_en: 'Is your current age strictly between 18 and 40 years?',
        question_hi: 'क्या आपकी वर्तमान आयु 18 से 40 वर्ष के बीच है?',
        helpText_en: 'Statutory rule: APY entry is strictly capped at age 40 to allow minimum 20 years of contributions before pension begins at 60.',
        helpText_hi: 'सख्त नियम: 60 वर्ष की आयु में पेंशन पाने हेतु न्यूनतम 20 वर्ष का अंशदान आवश्यक है, अतः प्रवेश आयु 18-40 वर्ष है।',
        options: [
          { label_en: 'Yes (Age is between 18 and 40 years)', label_hi: 'हाँ (आयु 18 से 40 वर्ष के बीच है)', value: 'yes' },
          { label_en: 'No (Under 18 or above 40 years)', label_hi: 'नहीं (18 से कम अथवा 40 वर्ष से अधिक)', value: 'no' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'bank_account',
        question_en: 'Do you have an active savings bank or post office account with auto-debit facility?',
        question_hi: 'क्या आपके पास किसी बैंक अथवा डाकघर में सक्रिय बचत खाता है?',
        options: [
          { label_en: 'Yes (Active savings account)', label_hi: 'हाँ (सक्रिय बचत खाता है)', value: 'yes' },
          { label_en: 'No (Do not have a savings account)', label_hi: 'नहीं (बचत खाता नहीं है)', value: 'no' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'taxpayer',
        question_en: 'Have you ever been an income tax payer on or after 1st October 2022?',
        question_hi: 'क्या आपने 1 अक्टूबर 2022 को या उसके बाद कभी भी आयकर (Income Tax) दाखिल किया है?',
        isExclusionCheck: true,
        helpText_en: 'As per Ministry of Finance notification, any citizen who is or has been an income tax payer cannot join APY.',
        helpText_hi: 'वित्त मंत्रालय की अधिसूचना के अनुसार आयकरदाता नागरिक एपीवाई में शामिल नहीं हो सकते।',
        options: [
          { label_en: 'No (Never paid income tax)', label_hi: 'नहीं (कभी आयकर नहीं भरा)', value: 'no' },
          { label_en: 'Yes (I am / was an income tax payer)', label_hi: 'हाँ (आयकरदाता हैं/थे)', value: 'yes' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { age, bank_account, taxpayer } = answers;
      if (age === 'no' || taxpayer === 'yes') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: age === 'no'
            ? 'Atal Pension Yojana operational rules mandate that entry age must be between 18 and 40 years.'
            : 'Effective 1st October 2022, citizens who are or have been income tax payers are legally excluded from enrolling in APY.',
          explanation_hi: age === 'no'
            ? 'अटल पेंशन योजना में शामिल होने की उम्र अनिवार्य रूप से 18 से 40 वर्ष के बीच होनी चाहिए।'
            : '1 अक्टूबर 2022 से प्रभावी नियमों के अनुसार आयकरदाता नागरिक एपीवाई के लिए पात्र नहीं हैं।',
          whatThisMeans_en: 'You do not meet statutory entry parameters for the government-guaranteed APY pension.',
          whatThisMeans_hi: 'आप सरकारी गारंटी वाली एपीवाई पेंशन के वैधानिक मानदंडों को पूरा नहीं करते हैं।',
          nextSteps_en: [
            'If aged 18–70, explore the National Pension System (NPS All Citizen model).',
            'If above 60, explore the Pradhan Mantri Vaya Vandana Yojana or senior savings accounts.'
          ],
          nextSteps_hi: [
            '18-70 वर्ष के नागरिक राष्ट्रीय पेंशन प्रणाली (NPS) में निवेश कर सकते हैं।'
          ]
        };
      }
      if (age === 'not-sure' || bank_account === 'not-sure' || taxpayer === 'not-sure' || bank_account === 'no') {
        return {
          resultState: 'needs_verification',
          explanation_en: bank_account === 'no'
            ? 'An active savings bank or post office account is mandatory to enable auto-debit of monthly contributions.'
            : 'Your date of birth and tax filing status must be validated with your bank branch.',
          explanation_hi: bank_account === 'no'
            ? 'मासिक अंशदान कटने हेतु सक्रिय बचत बैंक खाता होना आवश्यक है।'
            : 'जन्म तिथि और गैर-आयकरदाता प्रमाण पत्र की जांच आवश्यक है।',
          whatThisMeans_en: 'Open a basic savings bank account or verify date of birth with your bank branch.',
          whatThisMeans_hi: 'बैंक खाते में जन्मतिथि की पुष्टि कराएं।',
          nextSteps_en: ['Visit your bank branch with Aadhaar to verify account auto-debit facility.'],
          nextSteps_hi: ['आधार के साथ अपनी बैंक शाखा में जाएं।']
        };
      }
      return {
        resultState: 'potentially_eligible',
        explanation_en: 'Based on your answers, you appear to meet all statutory criteria: aged 18–40, non-taxpayer, and savings account holder.',
        explanation_hi: 'आप सभी शर्तों को पूरा करते हैं: 18-40 वर्ष की आयु, गैर-आयकरदाता और बचत बैंक खाताधारक।',
        whatThisMeans_en: 'Guaranteed lifetime monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 after age 60, guaranteed by the Government of India.',
        whatThisMeans_hi: '60 वर्ष की आयु के बाद ₹1,000 से ₹5,000 तक की आजीवन निश्चित मासिक पेंशन की पात्रता (भारत सरकार द्वारा गारंटीकृत)।',
        nextSteps_en: [
          'Visit your bank branch or use your mobile banking app to register under APY.',
          'Select your preferred pension tier (e.g. ₹5,000/month) and nominee details.'
        ],
        nextSteps_hi: [
          'अपनी बैंक शाखा या नेट बैंकिंग ऐप के माध्यम से APY का फॉर्म भरें।',
          'पेंशन राशि (उदा. ₹5,000/माह) और नॉमिनी का नाम चुनें।'
        ]
      };
    }
  },

  // 9. BIHAR STUDENT CREDIT CARD
  'bihar-student-credit-card': {
    schemeId: 'bihar-student-credit-card',
    schemeSlug: 'bihar-student-credit-card-yojana',
    schemeTitle_en: 'Bihar Student Credit Card: ₹4 Lakh Interest-Free Loan',
    schemeTitle_hi: 'बिहार स्टूडेंट क्रेडिट कार्ड: ₹4 लाख ब्याज मुक्त लोन',
    questions: [
      {
        id: 'residency',
        question_en: 'Are you a resident of Bihar?',
        question_hi: 'क्या आप बिहार के निवासी हैं?',
        options: [
          { label_en: 'Yes (Resident of Bihar)', label_hi: 'हाँ (बिहार के निवासी)', value: 'yes' },
          { label_en: 'No (Other state resident)', label_hi: 'नहीं (अन्य राज्य के निवासी)', value: 'no' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'passed_qualifying',
        question_en: 'Have you passed Class 12 (or Class 10 for Polytechnic) from a recognised institution in Bihar, or from a bordering block of Jharkhand, UP or West Bengal?',
        question_hi: 'क्या आपने बिहार में मान्यता प्राप्त संस्थान से 12वीं (पॉलिटेक्निक के लिए 10वीं), या झारखंड, उत्तर प्रदेश या पश्चिम बंगाल के सीमावर्ती प्रखंड से पास की है?',
        options: [
          { label_en: 'Yes', label_hi: 'हाँ', value: 'yes' },
          { label_en: 'No', label_hi: 'नहीं', value: 'no' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'age',
        question_en: 'Are you 25 years old or younger on the date you apply (or 30 years or younger for a postgraduate course that needs a degree to enter)?',
        question_hi: 'क्या आवेदन की तारीख को आपकी उम्र 25 वर्ष से ज़्यादा नहीं है (या स्नातक प्रवेश योग्यता वाले स्नातकोत्तर कोर्स के लिए 30 वर्ष से ज़्यादा नहीं है)?',
        options: [
          { label_en: 'Yes', label_hi: 'हाँ', value: 'yes' },
          { label_en: 'No', label_hi: 'नहीं', value: 'no' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { residency, passed_qualifying, age } = answers;
      if (residency === 'no' || passed_qualifying === 'no' || age === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: residency === 'no'
            ? 'You must be a resident of Bihar.'
            : passed_qualifying === 'no'
            ? 'You must have passed Class 12 (or Class 10 for Polytechnic) from an institution recognised in Bihar, or a bordering block of Jharkhand, UP or West Bengal.'
            : 'You must not be more than 25 years old on the date you apply (30 years for postgraduate courses that need a degree to enter).',
          explanation_hi: residency === 'no'
            ? 'आपका बिहार का निवासी होना ज़रूरी है।'
            : passed_qualifying === 'no'
            ? 'बिहार में मान्यता प्राप्त संस्थान से 12वीं (पॉलिटेक्निक के लिए 10वीं), या झारखंड, उत्तर प्रदेश या पश्चिम बंगाल के सीमावर्ती प्रखंड से पास होना ज़रूरी है।'
            : 'आवेदन की तारीख को आपकी उम्र 25 वर्ष से ज़्यादा नहीं होनी चाहिए (स्नातक प्रवेश योग्यता वाले स्नातकोत्तर कोर्स के लिए 30 वर्ष)।',
          whatThisMeans_en: 'One or more eligibility criteria for the Bihar Student Credit Card were not met.',
          whatThisMeans_hi: 'बिहार स्टूडेंट क्रेडिट कार्ड की एक या अधिक पात्रता शर्तें पूरी नहीं होतीं।',
          nextSteps_en: ['Check the eligibility rules and approved courses list on the MNSSBY portal (7nishchay-yuvaupmission.bihar.gov.in).'],
          nextSteps_hi: ['MNSSBY पोर्टल (7nishchay-yuvaupmission.bihar.gov.in) पर पात्रता नियम और स्वीकृत पाठ्यक्रमों की सूची देखें।']
        };
      }
      if (residency === 'not-sure' || passed_qualifying === 'not-sure' || age === 'not-sure') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'Your institution must be recognised by the regulatory agency of Bihar, another state or the central government, and your course must be in the 42 approved courses.',
          explanation_hi: 'आपका संस्थान बिहार, किसी अन्य राज्य या केंद्र सरकार की संबंधित नियामक एजेंसी से मान्यता प्राप्त होना चाहिए और आपका कोर्स 42 स्वीकृत पाठ्यक्रमों में होना चाहिए।',
          whatThisMeans_en: 'Confirm your documents and institution eligibility at your District Registration and Counselling Centre (DRCC).',
          whatThisMeans_hi: 'अपने जिला निबंधन एवं परामर्श केंद्र (DRCC) पर दस्तावेज़ और संस्थान की पात्रता की पुष्टि करें।',
          nextSteps_en: ['Carry your papers to your DRCC or call 1800-345-6444.'],
          nextSteps_hi: ['अपने कागज़ लेकर DRCC जाएँ या 1800-345-6444 पर कॉल करें।']
        };
      }
      return {
        resultState: 'potentially_eligible',
        explanation_en: 'You appear to meet the primary residency, qualification and age criteria for the Bihar Student Credit Card.',
        explanation_hi: 'आप बिहार स्टूडेंट क्रेडिट कार्ड की मुख्य निवासी, शैक्षणिक और उम्र सीमा शर्तों को पूरा करते दिखते हैं।',
        whatThisMeans_en: 'Up to ₹4,00,000 interest-free education loan from BSEFC, with repayment starting one year after your course ends (provided you do not already hold a degree at the same level, except for technical or management courses).',
        whatThisMeans_hi: 'BSEFC से ₹4,00,000 तक का ब्याज मुक्त शिक्षा ऋण, जिसे लौटाना कोर्स खत्म होने के एक साल बाद शुरू होता है (बशर्ते आपके पास पहले से उसी स्तर की डिग्री न हो, सिवाय तकनीकी व प्रबंधकीय कोर्स के)।',
        nextSteps_en: [
          'Apply online on the MNSSBY portal (7nishchay-yuvaupmission.bihar.gov.in) without attaching documents.',
          'Visit your DRCC with originals and self-attested copies for verification.'
        ],
        nextSteps_hi: [
          'MNSSBY पोर्टल (7nishchay-yuvaupmission.bihar.gov.in) पर बिना कोई कागज़ अपलोड किए ऑनलाइन आवेदन करें।',
          'सत्यापन के लिए मूल प्रति और स्व-अभिप्रमाणित छायाप्रति लेकर DRCC जाएँ।'
        ]
      };
    }
  },

  // 10. MGNREGA Job Card
  'mgnrega-job-card': {
    schemeId: 'mgnrega-job-card',
    schemeSlug: 'mgnrega-job-card-list-online-apply',
    schemeTitle_en: 'MGNREGA Job Card',
    schemeTitle_hi: 'मनरेगा जॉब कार्ड (NREGA)',
    questions: [
      {
        id: 'rural_residence',
        question_en: 'Do you or your household permanently reside in a rural area under a Gram Panchayat jurisdiction?',
        question_hi: 'क्या आप या आपका परिवार किसी ग्राम पंचायत के अंतर्गत ग्रामीण क्षेत्र में स्थायी रूप से निवास करते हैं?',
        helpText_en: 'MGNREGA is a rural employment act. Urban municipal residents are not covered by this scheme.',
        helpText_hi: 'मनरेगा केवल ग्रामीण क्षेत्रों के लिए है। नगर निगम या नगर पालिका के शहरी निवासी इसके पात्र नहीं हैं।',
        options: [
          { label_en: 'Yes (We live in a rural Gram Panchayat village)', label_hi: 'हाँ (हम ग्रामीण ग्राम पंचायत में रहते हैं)', value: 'yes' },
          { label_en: 'No (We reside in an urban / municipal area)', label_hi: 'नहीं (हम नगर निगम/शहरी क्षेत्र में रहते हैं)', value: 'no' },
          { label_en: 'Not sure of municipal boundary status', label_hi: 'निश्चित नहीं (पंचायत या नगर परिषद सीमा की स्पष्ट जानकारी नहीं)', value: 'not-sure' }
        ]
      },
      {
        id: 'adult_age',
        question_en: 'Are the family members applying for the Job Card at least 18 years of age or older?',
        question_hi: 'क्या जॉब कार्ड में नाम दर्ज कराने वाले आवेदक परिवार के सदस्य 18 वर्ष या उससे अधिक आयु के हैं?',
        helpText_en: 'Under the MGNREGA Act, only adult members (18+) can be registered and assigned wage work.',
        helpText_hi: 'मनरेगा कानून के अनुसार केवल 18 वर्ष या उससे अधिक आयु के वयस्क सदस्यों का ही पंजीकरण हो सकता है।',
        options: [
          { label_en: 'Yes (Applying members are 18 years or older)', label_hi: 'हाँ (आवेदक सदस्यों की उम्र 18 वर्ष या अधिक है)', value: 'yes' },
          { label_en: 'No (Applicant is under 18 years of age)', label_hi: 'नहीं (आवेदक की आयु 18 वर्ष से कम है)', value: 'no' },
          { label_en: 'Not sure / Date of birth proof pending', label_hi: 'निश्चित नहीं / जन्म प्रमाण पत्र या आधार में उम्र सत्यापन बाकी', value: 'not-sure' }
        ]
      },
      {
        id: 'unskilled_work',
        question_en: 'Are adult household members willing to undertake unskilled manual physical work for rural development projects?',
        question_hi: 'क्या वयस्क सदस्य ग्रामीण सार्वजनिक निर्माण कार्यों में अकुशल शारीरिक श्रम (मैनुअल लेबर) करने के इच्छुक हैं?',
        helpText_en: 'The scheme provides legal guarantee exclusively for unskilled manual physical work (e.g. water conservation, earth digging, road works).',
        helpText_hi: 'मनरेगा में तालाब खुदाई, जल संरक्षण, सड़क निर्माण जैसे अकुशल शारीरिक श्रम की कानूनी गारंटी दी जाती है।',
        options: [
          { label_en: 'Yes (Willing to do manual physical labor)', label_hi: 'हाँ (शारीरिक श्रम/मैनुअल काम करने के लिए तैयार हैं)', value: 'yes' },
          { label_en: 'No (Looking only for clerical, office or skilled work)', label_hi: 'नहीं (केवल ऑफिस, क्लर्क या कुशल कार्य की तलाश है)', value: 'no' },
          { label_en: 'Not sure about the nature of work', label_hi: 'निश्चित नहीं (काम के प्रकार को लेकर संशय है)', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { rural_residence, adult_age, unskilled_work } = answers;

      if (rural_residence === 'no' || adult_age === 'no' || unskilled_work === 'no') {
        let reason_en = '';
        let reason_hi = '';

        if (rural_residence === 'no') {
          reason_en = 'You indicated that you reside in an urban or municipal area. The MGNREGA scheme legally covers only rural households under Gram Panchayat jurisdiction.';
          reason_hi = 'आपने संकेत दिया कि आप शहरी क्षेत्र में रहते हैं। मनरेगा कानून केवल ग्राम पंचायत के ग्रामीण परिवारों पर लागू होता है।';
        } else if (adult_age === 'no') {
          reason_en = 'You indicated that the applicant is under 18 years of age. Under the MGNREGA Act 2005, only adult individuals aged 18+ can be registered for wage labor.';
          reason_hi = 'आपने संकेत दिया कि आवेदक 18 वर्ष से कम आयु का है। मनरेगा कानून के तहत केवल 18 वर्ष या उससे अधिक आयु के वयस्क ही काम कर सकते हैं।';
        } else {
          reason_en = 'You indicated that household members are unwilling to do unskilled manual physical labor. MGNREGA is designed exclusively for unskilled manual public works.';
          reason_hi = 'आपने संकेत दिया कि आप अकुशल शारीरिक श्रम करने के इच्छुक नहीं हैं। मनरेगा केवल अकुशल मैनुअल शारीरिक कार्यों हेतु कानूनी गारंटी देता है।';
        }

        return {
          resultState: 'potentially_not_eligible',
          explanation_en: reason_en,
          explanation_hi: reason_hi,
          whatThisMeans_en: 'Statutory criteria under the MGNREGA Act 2005 require rural residency, adult age (18+), and willingness to perform unskilled manual physical labor.',
          whatThisMeans_hi: 'मनरेगा अधिनियम 2005 के अनुसार ग्रामीण निवास, 18+ वर्ष वयस्क आयु और अकुशल शारीरिक श्रम करने की तत्परता अनिवार्य कानूनी शर्तें हैं।',
          nextSteps_en: [
            'If you live in an urban municipality, explore urban employment guarantee schemes in your state or PM SVANidhi.',
            'If you seek skilled or office employment, explore PM Internship Scheme or Skill India Mission training programs.'
          ],
          nextSteps_hi: [
            'यदि आप शहरी क्षेत्र में हैं, तो अपने राज्य की शहरी रोजगार गारंटी योजना अथवा पीएम स्वनिधि का लाभ उठाएं।',
            'यदि आप कुशल कार्य या ऑफिस जॉब चाहते हैं, तो पीएम इंटर्नशिप स्कीम या स्किल इंडिया मिशन के प्रशिक्षण कार्यक्रमों का अन्वेषण करें।'
          ]
        };
      }

      if (rural_residence === 'not-sure' || adult_age === 'not-sure' || unskilled_work === 'not-sure') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'Some of your answers require local Gram Panchayat verification, especially your rural voter/ration card registration and age proof (Aadhaar).',
          explanation_hi: 'आपके कुछ उत्तरों के लिए ग्राम पंचायत स्तर पर सत्यापन आवश्यक है, विशेषकर ग्रामीण निवास प्रमाण और आधार कार्ड में दर्ज आयु।',
          whatThisMeans_en: 'You may meet basic requirements, but the Gram Panchayat must verify your rural residence and biometric Aadhaar status before issuing a Job Card.',
          whatThisMeans_hi: 'आप बुनियादी मानदंडों को पूरा कर सकते हैं, परंतु ग्राम पंचायत और ग्राम रोजगार सहायक द्वारा भौतिक व आधार सत्यापन आवश्यक है।',
          nextSteps_en: [
            'Visit your local Gram Panchayat office or meet your Gram Rozgar Sahayak (GRS).',
            'Take your Aadhaar Card, Ration Card, and bank account passbook for on-the-spot verification.'
          ],
          nextSteps_hi: [
            'अपनी ग्राम पंचायत कार्यालय जाएं अथवा ग्राम रोजगार सहायक (GRS) से संपर्क करें।',
            'आधार कार्ड, राशन कार्ड और बैंक पासबुक लेकर जाएं ताकि मौके पर सत्यापन हो सके।'
          ]
        };
      }

      return {
        resultState: 'potentially_eligible',
        explanation_en: 'You satisfy all primary statutory requirements for MGNREGA: adult rural resident (18+) willing to do manual physical work.',
        explanation_hi: 'आप मनरेगा के सभी प्राथमिक कानूनी मानदंडों को पूरा करते हैं: 18+ वयस्क, ग्रामीण पंचायत निवासी और शारीरिक श्रम करने के इच्छुक।',
        whatThisMeans_en: 'Your rural household is legally entitled to a Job Card within 15 days of Form 4 submission, and 100 days of guaranteed wage employment every financial year.',
        whatThisMeans_hi: 'आवेदन (फॉर्म 4) जमा करने के 15 दिनों के भीतर आपके परिवार को मनरेगा जॉब कार्ड पाने और प्रति वर्ष 100 दिनों के गारंटी रोजगार का कानूनी अधिकार है।',
        nextSteps_en: [
          'Submit Form 4 (free of cost) at your local Gram Panchayat office with Aadhaar and photos of all adult members.',
          'Once your Job Card is issued, submit Form 6 to demand work; if work is not given in 15 days, you are legally entitled to Unemployment Allowance.'
        ],
        nextSteps_hi: [
          'अपनी ग्राम पंचायत में सभी वयस्क सदस्यों के आधार व फोटो के साथ फॉर्म-4 (निःशुल्क) भरकर जमा करें।',
          'जॉब कार्ड जारी होने के बाद काम की मांग हेतु फॉर्म-6 जमा करें; 15 दिनों में काम न मिलने पर आप बेरोजगारी भत्ता पाने के हकदार होंगे।'
        ]
      };
    }
  },

  // 30. Gujarat Mukhyamantri Mahila Utkarsh Yojana (MMUY)
  'gujarat-mukhyamantri-mahila-utkarsh-yojana': {
    schemeId: 'gujarat-mukhyamantri-mahila-utkarsh-yojana',
    schemeSlug: 'gujarat-mukhyamantri-mahila-utkarsh-yojana',
    schemeTitle_en: 'Mukhyamantri Mahila Utkarsh Yojana (MMUY) Gujarat',
    schemeTitle_hi: 'मुख्यमंत्री महिला उत्कर्ष योजना (MMUY) गुजरात',
    questions: [
      {
        id: 'residence',
        question_en: 'Are you a permanent resident of Gujarat state?',
        question_hi: 'क्या आप गुजरात राज्य की स्थायी निवासी हैं?',
        helpText_en: 'MMUY is a 100% Gujarat state-funded welfare initiative open only to resident women.',
        helpText_hi: 'यह योजना केवल गुजरात की स्थायी निवासी महिलाओं के लिए है।',
        options: [
          { label_en: 'Yes (Permanent resident of Gujarat)', label_hi: 'हाँ (गुजरात की स्थायी निवासी)', value: 'yes' },
          { label_en: 'No (Resident of another state)', label_hi: 'नहीं (अन्य राज्य की निवासी)', value: 'no' }
        ]
      },
      {
        id: 'age_limit',
        question_en: 'Is your age between 18 and 59 years?',
        question_hi: 'क्या आपकी आयु 18 से 59 वर्ष के बीच है?',
        helpText_en: 'Group members must be between 18 and 59 years old at the time of application.',
        helpText_hi: 'आवेदन के समय समूह के सभी सदस्यों की आयु 18 से 59 वर्ष के मध्य होनी चाहिए।',
        options: [
          { label_en: 'Yes (Between 18 and 59 years)', label_hi: 'हाँ (18 से 59 वर्ष के बीच)', value: 'yes' },
          { label_en: 'No (Under 18 or 60 and above)', label_hi: 'नहीं (18 से कम या 60+ वर्ष)', value: 'no' }
        ]
      },
      {
        id: 'group_formation',
        question_en: 'Are you organized into an active 10-women Joint Liability Earning and Saving Group (JLESG / Sakhi Mandal / SHG) or ready to form one?',
        question_hi: 'क्या आप 10 महिलाओं के संयुक्त देयता समूह (सखी मंडल / स्वयं सहायता समूह / JLESG) से जुड़ी हैं अथवा नया समूह बनाने को तैयार हैं?',
        helpText_en: 'Under scheme rules, individual personal loans are not given; credit is provided strictly to 10-women groups.',
        helpText_hi: 'नियमों के अनुसार अकेले व्यक्ति को लोन नहीं मिलता; केवल 10 महिलाओं के संगठित समूह को ऋण दिया जाता है।',
        options: [
          { label_en: 'Yes (We have an active 10-woman group / Sakhi Mandal)', label_hi: 'हाँ (हमारा 10 महिलाओं का सक्रिय समूह/सखी मंडल है)', value: 'yes' },
          { label_en: 'Group is in process of being formed / Not yet organized', label_hi: 'समूह अभी बनने की प्रक्रिया में है', value: 'not-sure' },
          { label_en: 'No (Looking for an individual personal loan only)', label_hi: 'नहीं (मैं अकेले व्यक्तिगत लोन चाहती हूँ)', value: 'no' }
        ]
      },
      {
        id: 'bank_aadhaar',
        question_en: 'Do all group members possess valid Aadhaar cards and bank accounts for direct disbursement?',
        question_hi: 'क्या समूह के सभी सदस्यों के पास आधार कार्ड और सक्रिय बैंक खाता उपलब्ध है?',
        helpText_en: 'Bank account with Aadhaar linkage is mandatory for opening the JLESG joint account.',
        helpText_hi: 'समूह का संयुक्त खाता खोलने और ब्याज अनुदान के लिए आधार अनिवार्य है।',
        options: [
          { label_en: 'Yes (All members have Aadhaar & bank accounts)', label_hi: 'हाँ (सभी के पास आधार व बैंक खाता है)', value: 'yes' },
          { label_en: 'No / Pending (Some members lack account or Aadhaar)', label_hi: 'नहीं / लंबित (कुछ सदस्यों के खाते या आधार बाकी हैं)', value: 'no' },
          { label_en: 'Not sure of member bank/Aadhaar status', label_hi: 'निश्चित नहीं (बैंक या आधार स्थिति स्पष्ट नहीं)', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { residence, age_limit, group_formation, bank_aadhaar } = answers;

      if (residence === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: 'Mukhyamantri Mahila Utkarsh Yojana (MMUY) is exclusively funded by the Government of Gujarat for permanent resident women of Gujarat.',
          explanation_hi: 'मुख्यमंत्री महिला उत्कर्ष योजना केवल गुजरात की स्थायी निवासी महिलाओं के लिए है। अन्य राज्य की निवासी महिलाएं इसके लिए पात्र नहीं हैं।',
          whatThisMeans_en: 'You cannot receive MMUY credit if your permanent residence is outside Gujarat. However, you may explore central schemes like Lakhpati Didi or PM Mudra Yojana.',
          whatThisMeans_hi: 'गुजरात के बाहर के निवासी इसमें आवेदन नहीं कर सकते। आप लखपति दीदी या पीएम मुद्रा योजना जैसी केंद्रीय योजनाओं के लिए पात्रता जांच सकते हैं।',
          nextSteps_en: [
            'Explore central all-India women credit schemes such as PM Mudra Yojana or Lakhpati Didi on JanLabh.'
          ],
          nextSteps_hi: [
            'जनलाभ पर पूरे भारत के लिए उपलब्ध पीएम मुद्रा योजना या लखपति दीदी योजना की पात्रता देखें।'
          ]
        };
      }

      if (age_limit === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: 'Statutory guidelines mandate that all group members must be within the 18 to 59 age group at the time of loan application.',
          explanation_hi: 'योजना के नियमानुसार समूह की सभी महिला सदस्यों की आयु 18 से 59 वर्ष के बीच होना अनिवार्य है।',
          whatThisMeans_en: 'Members younger than 18 or aged 60 and above cannot be enrolled in the 10-member joint liability group.',
          whatThisMeans_hi: '18 से कम या 60 वर्ष से अधिक आयु की महिलाएं 10 सदस्यों वाले ऋण समूह में शामिल नहीं हो सकतीं।',
          nextSteps_en: [
            'Ensure all 10 members in your JLESG meet the 18–59 years age threshold before submission.'
          ],
          nextSteps_hi: [
            'आवेदन से पूर्व सुनिश्चित करें कि समूह के सभी 10 सदस्यों की उम्र 18 से 59 वर्ष के बीच हो।'
          ]
        };
      }

      if (group_formation === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: 'MMUY strictly does not offer individual personal loans. Financial assistance is exclusively sanctioned to 10-women Joint Liability Earning and Saving Groups (JLESGs).',
          explanation_hi: 'महिला उत्कर्ष योजना में अकेले (व्यक्तिगत रूप से) लोन नहीं मिलता। यह सहायता केवल 10 महिलाओं के संयुक्त देयता समूह (सखी मंडल / JLESG) को दी जाती है।',
          whatThisMeans_en: 'To benefit from the 0% interest ₹1 Lakh loan and ₹3,000 bonus, you must unite with 9 other eligible women in your neighborhood or village to form a group.',
          whatThisMeans_hi: '0% ब्याज पर ₹1 लाख का ऋण और ₹3,000 बोनस पाने के लिए आपको अपने पड़ोस या गाँव की 9 अन्य महिलाओं के साथ मिलकर 10 का समूह बनाना होगा।',
          nextSteps_en: [
            'Connect with 9 other women in your village or ward interested in small businesses (tailoring, dairy, food, retail).',
            'Meet your local Mission Mangalam (GLPC) coordinator or NULM supervisor to register your group.'
          ],
          nextSteps_hi: [
            'अपने गाँव या वार्ड में स्वरोजगार की इच्छुक 9 अन्य महिलाओं को जोड़कर 10 का सखी मंडल बनाएं।',
            'समूह पंजीकरण हेतु तालुका पंचायत में मिशन मंगलम (GLPC) अथवा नगर पालिका NULM सेल से संपर्क करें।'
          ]
        };
      }

      if (group_formation === 'not-sure' || bank_aadhaar === 'no' || bank_aadhaar === 'not-sure' || residence === 'not-sure' || age_limit === 'not-sure') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'You meet the fundamental residency and age requirements, but formal group registration and Aadhaar-linked bank accounts must be completed.',
          explanation_hi: 'आप निवास और आयु की बुनियादी शर्तें पूरी करती हैं, परंतु समूह का विधिवत गठन और बैंक खाता खुलवाना अभी बाकी है।',
          whatThisMeans_en: 'Your group is on track. Once the 10 members finalize the group resolution and open a joint savings account, your application can be formally sanctioned.',
          whatThisMeans_hi: 'आपकी पात्रता सही दिशा में है। जैसे ही 10 सदस्य मिलकर समूह का प्रस्ताव पारित कर बैंक खाता खुलवा लेंगे, ऋण की प्रक्रिया पूरी हो जाएगी।',
          nextSteps_en: [
            'Formalize the 10-woman group by conducting a meeting, electing a President and Secretary, and signing the resolution book.',
            'Visit the nearest public sector, rural (e.g. Baroda Gujarat Gramin Bank), or cooperative bank to open a joint account.',
            'Submit the complete dossier to your Taluka Mission Mangalam (GLPC) coordinator or Municipal NULM officer.'
          ],
          nextSteps_hi: [
            '10 महिलाओं की बैठक कर अध्यक्ष व सचिव चुनें और कार्यवाही पुस्तिका (Resolution Book) में प्रस्ताव दर्ज करें।',
            'नजदीकी बैंक (राष्ट्रीयकृत, बड़ौदा गुजरात ग्रामीण बैंक या सहकारी बैंक) में समूह का संयुक्त बचत खाता खुलवाएं।',
            'सभी आवश्यक दस्तावेज अपनी तालुका पंचायत के मिशन मंगलम समन्वयक या नगर पालिका NULM सेल में जमा करें।'
          ]
        };
      }

      return {
        resultState: 'potentially_eligible',
        explanation_en: 'You satisfy all core eligibility conditions for Gujarat Mukhyamantri Mahila Utkarsh Yojana (MMUY): Gujarat resident, eligible age (18–59), active 10-women group, and banking readiness.',
        explanation_hi: 'आप गुजरात मुख्यमंत्री महिला उत्कर्ष योजना की सभी मुख्य शर्तों को पूरा करती हैं: गुजरात की निवासी, 18-59 वर्ष आयु, 10 महिलाओं का सक्रिय समूह और आधार-लिंक्ड बैंक खाता।',
        whatThisMeans_en: 'Your group is eligible to apply for up to ₹1,00,000 at 0% interest (full interest borne by Gujarat Government), with 100% stamp duty waiver and ₹3,000 incentive bonus upon timely 12-month repayment.',
        whatThisMeans_hi: 'आपका समूह 0% ब्याज पर ₹1,00,000 तक के ऋण, 100% स्टाम्प शुल्क छूट और समय पर चुकाने पर ₹3,000 के अतिरिक्त सरकारी बोनस के लिए पूरी तरह पात्र है।',
        nextSteps_en: [
          'Collect the MMUY Application Form from your Taluka Panchayat (GLPC) in rural areas or Municipal Corporation / Municipality (NULM) in urban areas.',
          'Attach the JLESG Group Resolution, Aadhaar copies, bank passbook, and photos of all 10 members.',
          'Submit the dossier for immediate bank linkage and loan sanction.'
        ],
        nextSteps_hi: [
          'ग्रामीण क्षेत्र में अपनी तालुका पंचायत (GLPC मिशन मंगलम) अथवा शहरी क्षेत्र में नगर पालिका (NULM) से MMUY आवेदन फॉर्म प्राप्त करें।',
          'समूह का संकल्प पत्र, सभी 10 सदस्यों के आधार कार्ड, फोटो और समूह बैंक पासबुक की प्रति संलग्न करें।',
          'सत्यापन कराकर नजदीकी बैंक शाखा से बिना किसी गारंटी के ₹1 लाख का ब्याज-मुक्त ऋण स्वीकृत कराएं।'
        ]
      };
    }
  },
  // 31. Senior Citizen Ayushman Card (70+ Age)
  'senior-citizen-ayushman-card-70-plus': {
    schemeId: 'senior-citizen-ayushman-card-70-plus',
    schemeSlug: 'senior-citizen-ayushman-card-70-plus',
    schemeTitle_en: 'Senior Citizen Ayushman Card (70+ Age)',
    schemeTitle_hi: 'सीनियर सिटीजन आयुष्मान कार्ड (70+ आयु)',
    questions: [
      {
        id: 'age_70_plus',
        question_en: 'Is the senior citizen 70 years of age or older as per the birth date in their Aadhaar card (born in 1956 or earlier)?',
        question_hi: 'क्या वरिष्ठ नागरिक की आयु आधार कार्ड में दर्ज जन्मतिथि के अनुसार 70 वर्ष या उससे अधिक है (जन्म वर्ष 1956 या उससे पूर्व)?',
        helpText_en: 'Universal eligibility under Ayushman Vaya Vandana is strictly determined by Aadhaar date of birth without income or ration card barriers.',
        helpText_hi: 'आयुष्मान वय वंदना योजना में बिना किसी आय या राशन कार्ड की बाध्यता के केवल आधार जन्म वर्ष से 70+ आयु तय होती है।',
        options: [
          { label_en: 'Yes (Age 70 or older, born 1956 or earlier)', label_hi: 'हाँ (उम्र 70 वर्ष या अधिक, जन्म वर्ष 1956 या पूर्व)', value: 'yes' },
          { label_en: 'No (Age is below 70 years)', label_hi: 'नहीं (उम्र 70 वर्ष से कम है)', value: 'no' },
          { label_en: 'Not sure / Aadhaar date of birth needs verification', label_hi: 'निश्चित नहीं / आधार में जन्मतिथि जांचनी होगी', value: 'not-sure' }
        ]
      },
      {
        id: 'aadhaar_readiness',
        question_en: 'Do you have an active Aadhaar card and a mobile number for OTP (or a smartphone for Face Authentication)?',
        question_hi: 'क्या आपके पास सक्रिय आधार कार्ड और ओटीपी हेतु मोबाइल (अथवा फेस-स्कैन हेतु स्मार्टफोन) उपलब्ध है?',
        helpText_en: 'Paperless digital registration requires instant e-KYC through Aadhaar OTP, Biometric, or Face RD.',
        helpText_hi: 'कागजरहित डिजिटल रजिस्ट्रेशन के लिए आधार ओटीपी, बायोमेट्रिक अथवा फेस आरडी ई-केवाईसी आवश्यक है।',
        options: [
          { label_en: 'Yes (Aadhaar ready & mobile/face scan available)', label_hi: 'हाँ (आधार और मोबाइल ओटीपी/फेस-स्कैन उपलब्ध है)', value: 'yes' },
          { label_en: 'No (Mobile not linked with Aadhaar)', label_hi: 'नहीं (आधार से मोबाइल नंबर लिंक नहीं है)', value: 'no' },
          { label_en: 'Not sure / Need offline CSC or hospital assistance', label_hi: 'निश्चित नहीं / सीएससी या अस्पताल जाकर मदद लेंगे', value: 'not-sure' }
        ]
      },
      {
        id: 'cghs_echs_opt',
        question_en: 'Is the senior citizen currently benefiting from central contributory healthcare schemes like CGHS, ECHS (ex-servicemen), or CAPF?',
        question_hi: 'क्या वरिष्ठ नागरिक वर्तमान में केंद्र सरकार की CGHS, पूर्व सैनिकों की ECHS अथवा CAPF स्वास्थ्य योजना के लाभार्थी हैं?',
        isExclusionCheck: true,
        helpText_en: 'Senior citizens with CGHS/ECHS have a one-time choice to either retain their existing scheme or switch to Ayushman Vaya Vandana. Private insurance holders are fully eligible.',
        helpText_hi: 'CGHS/ECHS लाभार्थियों को अपनी पुरानी योजना रखने या आयुष्मान में आने का एक बार विकल्प मिलता है। प्राइवेट इंश्योरेंस वाले सीधे पात्र हैं।',
        options: [
          { label_en: 'No (Not enrolled in CGHS/ECHS/CAPF, or holds private insurance)', label_hi: 'नहीं (CGHS/ECHS नहीं है, या केवल प्राइवेट इंश्योरेंस है)', value: 'no' },
          { label_en: 'Yes (Currently enrolled in CGHS / ECHS / CAPF)', label_hi: 'हाँ (वर्तमान में CGHS / ECHS / CAPF के लाभार्थी हैं)', value: 'yes' },
          { label_en: 'Not sure about government health coverage status', label_hi: 'निश्चित नहीं (सरकारी स्वास्थ्य योजना के दर्जे की जानकारी नहीं)', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { age_70_plus, aadhaar_readiness, cghs_echs_opt } = answers;

      if (age_70_plus === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: 'The universal ₹5 Lakh Ayushman Vaya Vandana coverage is strictly reserved for senior citizens aged 70 years and above (born in 1956 or earlier).',
          explanation_hi: 'सार्वभौमिक ₹5 लाख की आयुष्मान वय वंदना योजना विशेष रूप से 70 वर्ष या उससे अधिक आयु के वरिष्ठ नागरिकों (जन्म वर्ष 1956 या पूर्व) के लिए है।',
          whatThisMeans_en: 'Individuals aged below 70 cannot apply under this universal scheme without income criteria. However, if your household meets general SECC / state ration card criteria, you may still be eligible for the standard family Ayushman Card.',
          whatThisMeans_hi: '70 वर्ष से कम उम्र के व्यक्ति बिना आय सीमा वाली इस विशेष योजना में पात्र नहीं हैं। हालांकि यदि आपका परिवार सामान्य राशन कार्ड या सामाजिक-आर्थिक सूची में आता है, तो आप सामान्य पारिवारिक आयुष्मान कार्ड के पात्र हो सकते हैं।',
          nextSteps_en: [
            'Check standard Ayushman Bharat PM-JAY eligibility based on family ration card / SECC status.',
            'Wait until reaching 70 years of age as recorded in Aadhaar to apply under this universal senior benefit.'
          ],
          nextSteps_hi: [
            'परिवार के राशन कार्ड अथवा सामाजिक-आर्थिक स्थिति के आधार पर सामान्य आयुष्मान भारत योजना की पात्रता जांचें।',
            'आधार कार्ड में 70 वर्ष की आयु पूर्ण होने पर इस सार्वभौमिक योजना में सीधे आवेदन करें।'
          ]
        };
      }

      if (cghs_echs_opt === 'yes') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'Beneficiaries of CGHS, ECHS (military veterans), or CAPF medical cover cannot claim dual cashless benefits simultaneously.',
          explanation_hi: 'केंद्र सरकार की CGHS, पूर्व सैनिकों की ECHS अथवा CAPF योजना के लाभार्थी दोनों योजनाओं से एक साथ दोहरा कैशलेस लाभ नहीं ले सकते।',
          whatThisMeans_en: 'You are eligible to enroll, but government rules require a one-time choice: you may either continue with your existing CGHS/ECHS coverage or opt out and switch over to Ayushman Vaya Vandana.',
          whatThisMeans_hi: 'आप आवेदन के पात्र हैं, परंतु सरकारी नियमानुसार आपको एक बार विकल्प चुनना होगा: या तो पुरानी CGHS/ECHS योजना चालू रखें या उसे छोड़कर आयुष्मान वय वंदना कार्ड अपनाएं।',
          nextSteps_en: [
            'Compare benefits of your existing CGHS/ECHS network versus Ayushman empanelled private/public hospitals.',
            'If opting for Ayushman Vaya Vandana, submit the migration/opt-in choice during registration on beneficiary.nha.gov.in.'
          ],
          nextSteps_hi: [
            'अपने मौजूदा CGHS/ECHS नेटवर्क और आयुष्मान के 29,000+ सूचीबद्ध अस्पतालों की सुविधाओं की तुलना करें।',
            'यदि आयुष्मान वय वंदना चुनना चाहते हैं, तो beneficiary.nha.gov.in पर आवेदन करते समय स्विचिंग विकल्प चुनें।'
          ]
        };
      }

      if (age_70_plus === 'not-sure' || aadhaar_readiness === 'no' || aadhaar_readiness === 'not-sure') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'You meet the fundamental criteria, but Aadhaar age verification or mobile/biometric authentication readiness is required.',
          explanation_hi: 'आप बुनियादी पात्रता के दायरे में हैं, परंतु आधार कार्ड में जन्मतिथि का सत्यापन और ओटीपी/फेस-स्कैन की तैयारी आवश्यक है।',
          whatThisMeans_en: 'Universal approval is instant once the Senior Citizen’s Aadhaar shows birth year 1956 or earlier and authentication succeeds.',
          whatThisMeans_hi: 'जैसे ही बुजुर्ग के आधार कार्ड में 1956 या उससे पहले का जन्म वर्ष सत्यापित होगा और ई-केवाईसी होगी, तुरंत कार्ड बन जाएगा।',
          nextSteps_en: [
            'Verify that the senior citizen’s Aadhaar card clearly shows birth year 1956 or earlier.',
            'If mobile is not linked, install the official "Ayushman App" along with "Aadhaar Face RD" for camera face scan, or visit the nearest CSC / Hospital Ayushman Mitra desk.'
          ],
          nextSteps_hi: [
            'जांचें कि बुजुर्ग के आधार कार्ड में जन्म वर्ष 1956 या उससे पहले का दर्ज है।',
            'यदि मोबाइल लिंक नहीं है, तो स्मार्टफोन में "Ayushman App" और "Aadhaar Face RD" से चेहरे का स्कैन करें, या नजदीकी सीएससी/अस्पताल के आयुष्मान मित्र से संपर्क करें।'
          ]
        };
      }

      return {
        resultState: 'potentially_eligible',
        explanation_en: 'You satisfy all conditions for the 70+ Universal Senior Citizen Ayushman Vaya Vandana Card: Age 70+, active Aadhaar, and no exclusion barriers.',
        explanation_hi: 'आप 70+ सार्वभौमिक सीनियर सिटीजन आयुष्मान वय वंदना कार्ड की सभी शर्तों को पूरा करते हैं: 70+ आयु, वैध आधार और कोई अपात्रता नहीं।',
        whatThisMeans_en: 'You are eligible to immediately generate the Golden Ayushman Vaya Vandana Card offering ₹5,00,000 annual free hospitalization across 29,000+ hospitals with zero income barrier.',
        whatThisMeans_hi: 'आप देश के 29,000+ अस्पतालों में ₹5,00,000 के वार्षिक मुफ्त कैशलेस इलाज हेतु तुरंत गोल्डन आयुष्मान वय वंदना कार्ड प्राप्त करने के पात्र हैं।',
        nextSteps_en: [
          'Visit beneficiary.nha.gov.in or open the "Ayushman App" on your phone.',
          'Select "Beneficiary" login via mobile OTP and click "Enrolment for Ayushman Vaya Vandana (70+)" banner.',
          'Input the Senior Citizen Aadhaar number, complete OTP/Face e-KYC, and instantly download the Card PDF.'
        ],
        nextSteps_hi: [
          'beneficiary.nha.gov.in पर जाएं या मोबाइल में "Ayushman App" खोलें।',
          'मोबाइल ओटीपी से "Beneficiary" लॉगिन करें और "70+ वरिष्ठ नागरिकों के लिए आयुष्मान वय वंदना कार्ड नामांकन" बैनर पर क्लिक करें।',
          'बुजुर्ग का आधार नंबर दर्ज करें, ओटीपी या फेस ई-केवाईसी पूरा करें और तुरंत कार्ड पीडीएफ डाउनलोड करें।'
        ]
      };
    }
  },
  'guruji-student-credit-card-jharkhand': {
    schemeId: 'guruji-student-credit-card-jharkhand',
    schemeSlug: 'guruji-student-credit-card-jharkhand',
    schemeTitle_en: 'Guruji Student Credit Card (GSCC): ₹15 Lakh Loan Limit, Eligibility & Apply Online',
    schemeTitle_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड (GSCC): ₹15 लाख लोन सीमा, पात्रता व ऑनलाइन आवेदन',
    questions: [
      {
        id: 'age_40',
        question_en: 'Are you 40 years old or younger on the date of application?',
        question_hi: 'क्या आवेदन की तारीख को आपकी आयु 40 वर्ष या उससे कम है?',
        helpText_en: 'Official rules state you must not be older than 40 years on the application date.',
        helpText_hi: 'आधिकारिक नियमों के अनुसार आवेदन के समय आपकी उम्र 40 वर्ष से अधिक नहीं होनी चाहिए।',
        options: [
          { label_en: 'Yes (40 years or younger)', label_hi: 'हाँ (40 वर्ष या उससे कम)', value: 'yes' },
          { label_en: 'No (Over 40 years)', label_hi: 'नहीं (40 वर्ष से अधिक)', value: 'no' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'jharkhand_residence_or_schooling',
        question_en: 'Do you hold a valid Jharkhand Local Residence Certificate, OR did you pass Class 10 (for Diploma) or Class 10 and Class 12/Diploma (for Degree and higher courses) from a recognised institution in Jharkhand?',
        question_hi: 'क्या आपके पास झारखंड का वैध स्थानीय निवास प्रमाण पत्र है, या आपने झारखंड के मान्यता प्राप्त संस्थान से 10वीं (डिप्लोमा के लिए) अथवा 10वीं और 12वीं/डिप्लोमा (डिग्री व उच्च शिक्षा के लिए) पास की है?',
        helpText_en: 'Meeting any one of these Jharkhand residence or education routes satisfies this requirement.',
        helpText_hi: 'इनमें से कोई भी एक शर्त (स्थानीय निवास प्रमाण पत्र या झारखंड से निर्धारित शिक्षा) पूरी होना आवश्यक है।',
        options: [
          { label_en: 'Yes (I meet the Jharkhand residence or schooling condition)', label_hi: 'हाँ (निवास या झारखंड से पढ़ाई की शर्त पूरी होती है)', value: 'yes' },
          { label_en: 'No (Neither residence certificate nor Jharkhand schooling)', label_hi: 'नहीं (न निवास प्रमाण पत्र है और न झारखंड से पढ़ाई)', value: 'no' },
          { label_en: 'Not sure / Need to verify certificate', label_hi: 'निश्चित नहीं / प्रमाण पत्र की पुष्टि करनी है', value: 'not-sure' }
        ]
      },
      {
        id: 'eligible_institution_admission',
        question_en: 'Have you secured admission to a Diploma, Undergraduate, Postgraduate, Integrated, PhD or Post-Doctoral course at an eligible institution listed on the GSCC portal?',
        question_hi: 'क्या आपका प्रवेश GSCC पोर्टल पर सूचीबद्ध पात्र संस्थान में डिप्लोमा, स्नातक, स्नातकोत्तर, इंटीग्रेटेड, PhD या पोस्ट-डॉक्टरल कोर्स में पक्का हो चुका है?',
        helpText_en: "Eligible categories include NAAC 'A'+, NIRF Top 200 Overall / Top 100 Domain, Institutes of National Importance, IHM/NIFT/NID, GoI-notified Central Universities, and listed Jharkhand institutions.",
        helpText_hi: "NAAC 'A'+, NIRF टॉप 200 ओवरऑल या टॉप 100 विषय, INI, IHM/NIFT/NID, केंद्रीय विश्वविद्यालय और झारखंड के नामित संस्थान पात्र हैं।",
        options: [
          { label_en: 'Yes (Admission secured at an eligible institution)', label_hi: 'हाँ (पात्र संस्थान में दाखिला पक्का है)', value: 'yes' },
          { label_en: 'No (Not yet admitted or institution outside eligible categories)', label_hi: 'नहीं (दाखिला नहीं हुआ या संस्थान पात्र श्रेणी में नहीं)', value: 'no' },
          { label_en: 'Not sure / College missing from portal list', label_hi: 'निश्चित नहीं / कॉलेज पोर्टल सूची में नहीं दिख रहा', value: 'not-sure' }
        ]
      },
      {
        id: 'no_prior_gscc_benefit',
        isExclusionCheck: true,
        question_en: 'Have you already received a loan under the Guruji Student Credit Card Scheme before?',
        question_hi: 'क्या आप पहले भी गुरुजी स्टूडेंट क्रेडिट कार्ड योजना के तहत लोन ले चुके हैं?',
        options: [
          { label_en: 'No (First-time GSCC applicant)', label_hi: 'नहीं (पहली बार आवेदन कर रहा/रही हूँ)', value: 'no' },
          { label_en: 'Yes (Already received GSCC benefit earlier)', label_hi: 'हाँ (पहले इस योजना का लाभ मिल चुका है)', value: 'yes' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'existing_course_loan_noc',
        isExclusionCheck: true,
        question_en: 'Do you already have an active education loan from any bank for this same course?',
        question_hi: 'क्या आपने इसी कोर्स के लिए किसी बैंक से पहले से कोई सक्रिय शिक्षा लोन ले रखा है?',
        helpText_en: 'If you had an earlier loan for this same course, official rules require a No Objection Certificate (NOC) proving foreclosure before applying under GSCC.',
        helpText_hi: 'यदि उसी कोर्स के लिए पहले से बैंक लोन है, तो GSCC के लिए पहले उसे बंद कर अनापत्ति प्रमाण पत्र (NOC) देना आवश्यक है।',
        options: [
          { label_en: 'No (No active loan for this course, or I already have a foreclosure NOC)', label_hi: 'नहीं (कोई सक्रिय लोन नहीं है, या मेरे पास बंद होने की NOC है)', value: 'no' },
          { label_en: 'Yes (I have an active bank loan for this course without a foreclosure NOC)', label_hi: 'हाँ (इसी कोर्स पर बैंक लोन चालू है और अभी NOC नहीं है)', value: 'yes' },
          { label_en: 'Not sure / Checking loan closure status and NOC', label_hi: 'निश्चित नहीं / लोन बंद होने व NOC की स्थिति देखनी है', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const {
        age_40,
        jharkhand_residence_or_schooling,
        eligible_institution_admission,
        no_prior_gscc_benefit,
        existing_course_loan_noc
      } = answers;

      if (no_prior_gscc_benefit === 'yes') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: 'Students who have already received a loan under the Guruji Student Credit Card Scheme cannot apply again.',
          explanation_hi: 'जो छात्र पहले ही गुरुजी स्टूडेंट क्रेडिट कार्ड योजना का लाभ ले चुके हैं, वे दोबारा आवेदन नहीं कर सकते।',
          whatThisMeans_en: 'Official guidelines limit GSCC benefit to first-time recipients.',
          whatThisMeans_hi: 'आधिकारिक नियमों के तहत यह योजना केवल पहली बार लाभ लेने वाले छात्रों के लिए है।',
          nextSteps_en: ['Review the official FAQ at gscc.jharkhand.gov.in/Home/FAQViewAll or call toll-free 1800-569-3311 for clarifications.'],
          nextSteps_hi: ['अधिक स्पष्टता के लिए gscc.jharkhand.gov.in/Home/FAQViewAll देखें या टोल-फ्री 1800-569-3311 पर कॉल करें।']
        };
      }

      if (age_40 === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: 'Applicants must not be more than 40 years old on the date of application.',
          explanation_hi: 'आवेदन की तारीख को आवेदक की आयु 40 वर्ष से अधिक नहीं होनी चाहिए।',
          whatThisMeans_en: 'If your age is above 40 on the application date, you do not meet the age rule.',
          whatThisMeans_hi: 'यदि आवेदन के समय आपकी उम्र 40 वर्ष से अधिक है, तो आयु सीमा पूरी नहीं होती।',
          nextSteps_en: ['Check central scholarship options on scholarships.gov.in if you are ineligible under GSCC.'],
          nextSteps_hi: ['GSCC के लिए अपात्र होने पर scholarships.gov.in पर अन्य विकल्प देखें।']
        };
      }

      if (jharkhand_residence_or_schooling === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: 'You need either a valid Jharkhand Local Residence Certificate OR Jharkhand schooling (Class 10 for Diploma; Class 10 and 12/Diploma for Degree and higher courses).',
          explanation_hi: 'पात्रता के लिए झारखंड का वैध स्थानीय निवास प्रमाण पत्र होना या निर्धारित कक्षाएँ झारखंड के मान्यता प्राप्त संस्थान से पास होना आवश्यक है।',
          whatThisMeans_en: 'Without either Jharkhand residence proof or qualifying Jharkhand schooling, this requirement is not met.',
          whatThisMeans_hi: 'झारखंड स्थानीय निवास प्रमाण पत्र या झारखंड से निर्धारित शिक्षा के बिना यह शर्त पूरी नहीं होती।',
          nextSteps_en: ['Verify whether you qualify for a Jharkhand Local Residence Certificate from the competent authority before applying.'],
          nextSteps_hi: ['आवेदन से पहले सक्षम प्राधिकारी से स्थानीय निवास प्रमाण पत्र की पात्रता जाँचें।']
        };
      }

      if (eligible_institution_admission === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: 'You must hold confirmed admission to an eligible course in a qualifying institution under the GSCC scheme.',
          explanation_hi: 'योजना के तहत पात्र श्रेणी के संस्थान में मान्यता प्राप्त कोर्स में पक्का प्रवेश आवश्यक है।',
          whatThisMeans_en: 'Applicants without admission or in institutions outside the scheme categories do not qualify until admission in a listed eligible institution is secured.',
          whatThisMeans_hi: 'पात्र संस्थान में प्रवेश पक्का हुए बिना या अयोग्य संस्थान होने पर आवेदन स्वीकृत नहीं होगा।',
          nextSteps_en: [
            'Check the Institution List on gscc.jharkhand.gov.in/Home/InstituteList.',
            'If your college meets NAAC A+, NIRF Top 200 Overall / Top 100 Domain, INI, IHM/NIFT/NID or Central University criteria but is missing, email its proof to highereducationjharkhand@gmail.com (CC: nepdhte.jharkhand@gmail.com).'
          ],
          nextSteps_hi: [
            'gscc.jharkhand.gov.in/Home/InstituteList पर पात्र संस्थानों की सूची देखें।',
            'यदि आपका कॉलेज पात्र मानदंड पूरे करता है पर सूची में नहीं है, तो मान्यता/रैंकिंग प्रमाण highereducationjharkhand@gmail.com (CC: nepdhte.jharkhand@gmail.com) पर भेजें।'
          ]
        };
      }

      if (existing_course_loan_noc === 'yes') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'You cannot take a GSCC loan while another active bank education loan exists for the same course — unless that earlier loan is closed and you hold a foreclosure No Objection Certificate (NOC).',
          explanation_hi: 'उसी कोर्स के लिए पहले से सक्रिय बैंक शिक्षा लोन रहते हुए GSCC लोन नहीं मिल सकता — जब तक आप पुराना लोन बंद करके उसकी अनापत्ति प्रमाण पत्र (NOC) न लगाएं।',
          whatThisMeans_en: 'You are only barred while the prior loan for the same course remains open without a foreclosure NOC.',
          whatThisMeans_hi: 'यदि आप पुराना शिक्षा लोन बंद करके बैंक से फोरक्लोज़र NOC प्राप्त कर लेते हैं, तो आप आवेदन कर सकते हैं।',
          nextSteps_en: [
            'Close the existing education loan for this course and collect a signed foreclosure NOC from that bank branch.',
            'Upload the foreclosure NOC in the banking/prior loan document section when applying at gscc.jharkhand.gov.in.'
          ],
          nextSteps_hi: [
            'उसी कोर्स का मौजूदा शिक्षा लोन बंद कराएं और संबंधित बैंक शाखा से हस्ताक्षरित फोरक्लोज़र NOC प्राप्त करें।',
            'gscc.jharkhand.gov.in पर आवेदन करते समय बैंक दस्तावेज़ वाले हिस्से में वह NOC अपलोड करें।'
          ]
        };
      }

      if (
        age_40 === 'not-sure' ||
        jharkhand_residence_or_schooling === 'not-sure' ||
        eligible_institution_admission === 'not-sure' ||
        no_prior_gscc_benefit === 'not-sure' ||
        existing_course_loan_noc === 'not-sure'
      ) {
        return {
          resultState: 'needs_verification',
          explanation_en: 'One or more details (residence/schooling document, institution listing, or prior loan NOC status) need confirmation before submitting on gscc.jharkhand.gov.in.',
          explanation_hi: 'आवेदन जमा करने से पहले कुछ विवरणों (निवास/स्कूलिंग दस्तावेज़, कॉलेज सूची या पुराने लोन की NOC) की पुष्टि करना ज़रूरी है।',
          whatThisMeans_en: 'Once you verify those items, you can complete registration online — note that forms cannot be edited after final submission.',
          whatThisMeans_hi: 'पुष्टि करने के बाद ही ऑनलाइन फॉर्म भरें, क्योंकि अंतिम सबमिट के बाद पोर्टल पर संशोधन नहीं होता।',
          nextSteps_en: [
            'Check the Institution List and District Bank List on gscc.jharkhand.gov.in.',
            'Call toll-free 1800-569-3311 (working days, 10:00 AM to 6:00 PM) if your college or eligibility case needs clarification.'
          ],
          nextSteps_hi: [
            'gscc.jharkhand.gov.in पर संस्थान सूची और अपने जिले की सूचीबद्ध बैंक शाखा की जाँच करें।',
            'किसी संशय के लिए कार्यदिवसों में सुबह 10 से शाम 6 बजे तक टोल-फ्री 1800-569-3311 पर संपर्क करें।'
          ]
        };
      }

      return {
        resultState: 'potentially_eligible',
        explanation_en: 'Based on your answers, you appear to meet all five published GSCC conditions: age 40 or under, Jharkhand residence or schooling qualification, admission in an eligible institution, no prior GSCC benefit, and no unclosed prior loan for the same course.',
        explanation_hi: 'आपके उत्तरों के अनुसार आप गुरुजी स्टूडेंट क्रेडिट कार्ड की सभी पाँच आधिकारिक शर्तें (आयु 40 वर्ष तक, झारखंड निवास/शिक्षा, पात्र संस्थान में प्रवेश, पूर्व GSCC लाभ न होना और उसी कोर्स का सक्रिय लोन न होना) पूरी करते हैं।',
        whatThisMeans_en: 'There is no family income limit or minimum marks percentage requirement. Final sanction and disbursement are completed only after bank branch scrutiny and Tripartite Agreement (TPA) execution — no processing timeline is fixed in official guidelines.',
        whatThisMeans_hi: 'इस योजना में कोई पारिवारिक आय सीमा या न्यूनतम अंक प्रतिशत शर्त नहीं है। अंतिम स्वीकृति बैंक शाखा द्वारा दस्तावेज़ सत्यापन और त्रिपक्षीय समझौते (TPA) के बाद ही होती है।',
        nextSteps_en: [
          'Use the official Loan & Interest Subsidy Calculator on gscc.jharkhand.gov.in/Home/Calculator before deciding your loan amount.',
          'Keep colour photos (20–50 KB), signatures (10–50 KB), and PDFs (50–400 KB) of Aadhaar, marksheets, admission receipt, fee structure, and passbooks ready.',
          'Register and apply online at gscc.jharkhand.gov.in with a parent or legal guardian as co-applicant (co-applicant income proof is not required).'
        ],
        nextSteps_hi: [
          'ऋण राशि तय करने से पहले gscc.jharkhand.gov.in/Home/Calculator पर आधिकारिक EMI व सब्सिडी कैलकुलेटर देखें।',
          'रंगीन फोटो (20–50 KB), हस्ताक्षर (10–50 KB), तथा Aadhaar, अंकतालिका, प्रवेश रसीद, शुल्क विवरण व पासबुक के PDF (50–400 KB) तैयार रखें।',
          'माता-पिता या कानूनी अभिभावक (सह-आवेदक, आय प्रमाण आवश्यक नहीं) के साथ gscc.jharkhand.gov.in पर ऑनलाइन आवेदन करें।'
        ]
      };
    }
  },

  // 28. JHARKHAND RATION CARD (AAHAR & JSFSS)
  'jharkhand-ration-card': {
    schemeId: 'jharkhand-ration-card',
    schemeSlug: 'jharkhand-ration-card',
    schemeTitle_en: 'Jharkhand Ration Card (Aahar NFSA & JSFSS Green Card)',
    schemeTitle_hi: 'झारखंड राशन कार्ड (आहार NFSA व ग्रीन कार्ड)',
    questions: [
      {
        id: 'jharkhand_resident',
        question_en: 'Is your household a permanent resident of Jharkhand?',
        question_hi: 'क्या आपका परिवार झारखंड राज्य का स्थायी निवासी है?',
        helpText_en: 'You will need local residence proof such as Voter ID, electricity/water bill, Khatiyan/holding receipt, or Residential Certificate.',
        helpText_hi: 'आवेदन के लिए वोटर ID, बिजली/पानी बिल, खतियान/होल्डिंग रसीद या आवासीय प्रमाण पत्र जरूरी होता है।',
        options: [
          { label_en: 'Yes (Permanent resident of Jharkhand)', label_hi: 'हाँ (झारखंड के स्थायी निवासी हैं)', value: 'yes' },
          { label_en: 'No (Resident of another state)', label_hi: 'नहीं (किसी अन्य राज्य के निवासी हैं)', value: 'no' },
          { label_en: 'Not sure / Recently shifted to Jharkhand', label_hi: 'निश्चित नहीं / हाल ही में झारखंड शिफ्ट हुए हैं', value: 'not-sure' }
        ]
      },
      {
        id: 'exclusion_criteria',
        question_en: 'Does any member of your household fall under Jharkhand’s Exclusion Criteria (Apvarjan Manak): regular/retired govt or PSU employee, Income Tax/GST payer, 4-wheeler vehicle owner, 5+ acres irrigated land, or 3+ room concrete pucca house (outside govt housing)?',
        question_hi: 'क्या परिवार का कोई सदस्य झारखंड के अपवर्जन मानक (Exclusion Criteria) में आता है: नियमित/सेवानिवृत्त सरकारी या PSU नौकरी, आयकर/GST दाता, 4-पहिया मोटर वाहन, 5+ एकड़ सिंचित भूमि, या 3+ कमरों का पक्का मकान (सरकारी आवास के बाहर)?',
        isExclusionCheck: true,
        helpText_en: 'Meeting any exclusion condition disqualifies a household from subsidised AAY (Yellow), PHH (Pink/Red), and Green (JSFSS) ration cards.',
        helpText_hi: 'इनमें से कोई भी शर्त लागू होने पर परिवार को सस्ता/मुफ्त अनाज देने वाला पीला, गुलाबी या हरा राशन कार्ड नहीं मिलता।',
        options: [
          { label_en: 'No (None of these exclusions apply to our household)', label_hi: 'नहीं (इनमें से कोई भी शर्त हमारे परिवार पर लागू नहीं है)', value: 'no' },
          { label_en: 'Yes (At least one exclusion applies)', label_hi: 'हाँ (परिवार में कम से कम एक शर्त लागू होती है)', value: 'yes' },
          { label_en: 'Not sure about land or house classification', label_hi: 'निश्चित नहीं / भूमि या मकान सीमा की स्पष्ट जानकारी नहीं है', value: 'not-sure' }
        ]
      },
      {
        id: 'household_need',
        question_en: 'Are you applying for subsidised foodgrain ration benefits (AAY Yellow, PHH Pink/Red, or JSFSS Green Card) rather than only a White non-subsidised ID card?',
        question_hi: 'क्या आप सस्ते/मुफ्त राशन लाभ (पीला AAY, गुलाबी/लाल PHH या हरा JSFSS कार्ड) के लिए आवेदन कर रहे हैं, न कि केवल सफेद पहचान कार्ड के लिए?',
        helpText_en: 'AAY covers poorest/PVTG/widow/destitute families (35 kg/family). PHH & Green Card cover low-income families (5 kg/member). White card gives no grain subsidy.',
        helpText_hi: 'AAY अत्यंत गरीब परिवारों (35 kg/परिवार), PHH व ग्रीन कार्ड पात्र गरीब परिवारों (5 kg/सदस्य) के लिए है; सफेद कार्ड पर अनाज नहीं मिलता।',
        options: [
          { label_en: 'Yes (Need subsidised foodgrain card — AAY/PHH/Green)', label_hi: 'हाँ (राशन लाभ वाला पीला/गुलाबी/हरा कार्ड चाहिए)', value: 'yes' },
          { label_en: 'No (Only need a White non-NFSA ID/address card)', label_hi: 'नहीं (केवल सफेद गैर-NFSA पहचान कार्ड चाहिए)', value: 'no' },
          { label_en: 'Not sure which card type fits our household', label_hi: 'निश्चित नहीं कि कौन सा कार्ड हमारे परिवार के लिए सही है', value: 'not-sure' }
        ]
      },
      {
        id: 'existing_nfsa_card',
        question_en: 'Is your household completely outside any existing active NFSA (Yellow AAY or Pink/Red PHH) ration card?',
        question_hi: 'क्या आपका परिवार अभी किसी सक्रिय NFSA (पीला AAY या गुलाबी/लाल PHH) राशन कार्ड में शामिल नहीं है?',
        helpText_en: 'If your Aadhaar is already active on a parental/other ration card, you must obtain a Deletion Slip before applying for a separate card.',
        helpText_hi: 'यदि आपका आधार पहले से किसी अन्य राशन कार्ड में जुड़ा है, तो अलग कार्ड के लिए पहले डिलीशन स्लिप लेना जरूरी है।',
        options: [
          { label_en: 'Yes (Not on any active NFSA ration card)', label_hi: 'हाँ (किसी सक्रिय NFSA राशन कार्ड में नाम नहीं है)', value: 'yes' },
          { label_en: 'No (Already on an active NFSA card — need add/delete/correction)', label_hi: 'नहीं (पहले से कार्ड है — केवल नाम जोड़ना/हटाना/सुधार करना है)', value: 'no' },
          { label_en: 'Not sure / Need to check Aahar Jharkhand portal', label_hi: 'निश्चित नहीं / आहार पोर्टल पर जांच करनी है', value: 'not-sure' }
        ]
      },
      {
        id: 'aadhaar_ekyc_ready',
        question_en: 'Do all family members have Aadhaar cards (with Deletion Slip if transferring) and can complete biometric or face e-KYC?',
        question_hi: 'क्या परिवार के सभी सदस्यों के पास आधार कार्ड हैं (ट्रांसफर पर डिलीशन स्लिप सहित) और वे डीलर e-PoS या Mera eKYC से e-KYC कर सकते हैं?',
        helpText_en: 'Without e-KYC, ERCMS shows "Not Completed (To complete Application Ekyc is Mandatory) / In Complete Application" and stalls at BSO.',
        helpText_hi: 'e-KYC के बिना पोर्टल पर आवेदन Incomplete दिखता है और BSO स्तर पर अटका रहता है।',
        options: [
          { label_en: 'Yes (All Aadhaar cards ready & e-KYC possible)', label_hi: 'हाँ (सभी आधार तैयार हैं व e-KYC करा सकते हैं)', value: 'yes' },
          { label_en: 'No (Missing Aadhaar or pending Deletion Slip)', label_hi: 'नहीं (आधार या डिलीशन स्लिप अधूरी है)', value: 'no' },
          { label_en: 'Not sure of e-KYC status', label_hi: 'निश्चित नहीं / e-KYC स्थिति स्पष्ट नहीं है', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const {
        jharkhand_resident,
        exclusion_criteria,
        household_need,
        existing_nfsa_card,
        aadhaar_ekyc_ready
      } = answers;

      if (jharkhand_resident === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: 'Jharkhand Ration Cards (NFSA AAY/PHH, JSFSS Green Card, and White Card) are issued only to households residing permanently in Jharkhand.',
          explanation_hi: 'झारखंड राशन कार्ड (AAY, PHH, ग्रीन कार्ड व सफेद कार्ड) केवल झारखंड के स्थायी निवासियों को जारी किए जाते हैं।',
          whatThisMeans_en: 'If you hold a valid NFSA card from another state, you can still draw subsidised ration in Jharkhand via One Nation One Ration Card (ONORC) portability without applying for a duplicate state card.',
          whatThisMeans_hi: 'यदि आपके पास किसी अन्य राज्य का सक्रिय NFSA राशन कार्ड है, तो आप One Nation One Ration Card (ONORC) के तहत झारखंड में भी राशन ले सकते हैं।',
          nextSteps_en: [
            'Use your home-state NFSA card at any Jharkhand e-PoS PDS shop via ONORC if migrating temporarily.',
            'If permanently relocated, obtain a Surrender/Deletion Certificate from your previous state before applying in Jharkhand.'
          ],
          nextSteps_hi: [
            'अस्थायी प्रवास पर अपने मूल राज्य के NFSA कार्ड से ONORC के जरिए झारखंड में राशन लें।',
            'स्थायी रूप से बसने पर पहले पुराने राज्य से सरेंडर/डिलीशन सर्टिफिकेट लें।'
          ]
        };
      }

      if (exclusion_criteria === 'yes' || household_need === 'no') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: exclusion_criteria === 'yes'
            ? 'You indicated that a household member meets one or more Jharkhand Exclusion Criteria (government/PSU job, Income Tax/GST, 4-wheeler, 5+ acres irrigated land, or 3+ room concrete pucca house), which excludes the household from subsidised AAY, PHH, and Green (JSFSS) ration cards.'
            : 'You selected a White (Non-NFSA) card, which does not provide free or subsidised foodgrains and serves only as identity/address proof.',
          explanation_hi: exclusion_criteria === 'yes'
            ? 'आपने बताया कि परिवार में अपवर्जन मानक (सरकारी/PSU नौकरी, आयकर/GST, 4-पहिया वाहन, 5+ एकड़ सिंचित भूमि या 3+ कमरों का पक्का मकान) लागू होता है, इसलिए परिवार सस्ते/मुफ्त अनाज वाले AAY, PHH व ग्रीन कार्ड के पात्र नहीं है।'
            : 'आपने केवल सफेद (Non-NFSA) कार्ड चुना है — इस कार्ड पर मुफ्त या सस्ता राशन नहीं मिलता, यह केवल पहचान और पता प्रमाण के रूप में उपयोग होता है।',
          whatThisMeans_en: 'While subsidised foodgrain cards (Yellow, Pink/Red, and Green) and Abua Swasthya Suraksha cover are not available under exclusion rules, non-excluded or general households may still request a White (Non-NFSA) card strictly for address/identity purposes on aahar.jharkhand.gov.in.',
          whatThisMeans_hi: 'अपवर्जन श्रेणी में आने पर पीला, गुलाबी या हरा कार्ड तथा अबुआ स्वास्थ्य सुरक्षा कवर नहीं मिलता; केवल पते व पहचान प्रमाण के लिए aahar.jharkhand.gov.in से सफेद (Non-NFSA) कार्ड हेतु आवेदन किया जा सकता है।',
          nextSteps_en: [
            'Verify whether your specific asset (e.g. govt-allotted PMAY/Abua house or non-irrigated land) falls under an exemption at your Block Supply Office (BSO).',
            'If you only need a household identity/address card, apply for a White Card via ERCMS on aahar.jharkhand.gov.in.'
          ],
          nextSteps_hi: [
            'यदि मकान सरकारी आवास योजना (PMAY/अबुआ आवास) से बना है या भूमि असिंचित है, तो BSO कार्यालय से नियम की पुष्टि करें।',
            'केवल पहचान/पता प्रमाण के लिए aahar.jharkhand.gov.in पर ERCMS से सफेद कार्ड के लिए आवेदन कर सकते हैं।'
          ]
        };
      }

      if (existing_nfsa_card === 'no') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'Because your household already holds an active NFSA (Yellow AAY or Pink/Red PHH) ration card, you should not submit a duplicate new-card application. Use ERCMS modification services instead.',
          explanation_hi: 'चूंकि आपका परिवार पहले से सक्रिय NFSA (पीला या गुलाबी) राशन कार्ड से जुड़ा है, इसलिए नया डुप्लीकेट कार्ड आवेदन न करें — ERCMS के माध्यम से सदस्य जोड़ने/हटाने या सुधार की सेवा चुनें।',
          whatThisMeans_en: 'If a member is splitting into a new household or moving after marriage, complete member deletion from the old card first to get a Deletion Slip, then apply or add the member.',
          whatThisMeans_hi: 'यदि अलग परिवार के लिए नया कार्ड बनवाना है या शादी के बाद नाम जोड़ना है, तो पहले पुराने कार्ड से नाम हटवाकर Deletion Slip प्राप्त करें।',
          nextSteps_en: [
            'Log into aahar.jharkhand.gov.in -> Online Services -> ERCMS using your Ration Card Number and last 8 digits of the head’s Aadhaar.',
            'Choose Add Member, Rationcard Delete, or Card Transfer, then complete e-KYC at your PDS dealer so the file does not stall at BSO.'
          ],
          nextSteps_hi: [
            'aahar.jharkhand.gov.in -> Online Services -> ERCMS में राशन कार्ड नंबर व मुखिया के आधार के अंतिम 8 अंकों से लॉगिन करें।',
            'Add Member, Rationcard Delete या सुधार चुनें और डीलर पर e-KYC पूरी कराएं ताकि आवेदन BSO स्तर पर न अटके।'
          ]
        };
      }

      if (
        jharkhand_resident === 'not-sure' ||
        exclusion_criteria === 'not-sure' ||
        household_need === 'not-sure' ||
        existing_nfsa_card === 'not-sure' ||
        aadhaar_ekyc_ready === 'no' ||
        aadhaar_ekyc_ready === 'not-sure'
      ) {
        return {
          resultState: 'needs_verification',
          explanation_en: 'Your basic eligibility looks positive, but Aadhaar seeding, Deletion Slip, e-KYC readiness, or exclusion details must be confirmed before submitting on aahar.jharkhand.gov.in.',
          explanation_hi: 'आपकी प्रारंभिक पात्रता सकारात्मक दिखती है, लेकिन आवेदन से पहले आधार सीडिंग, डिलीशन स्लिप, e-KYC या अपवर्जन विवरण की पुष्टि जरूरी है।',
          whatThisMeans_en: 'ERCMS rejects duplicate Aadhaar entries and marks applications incomplete at BSO if e-KYC is missing.',
          whatThisMeans_hi: 'यदि आधार पहले किसी कार्ड में जुड़ा है या e-KYC अधूरी है, तो ERCMS में आवेदन "In Complete Application" बनकर BSO स्तर पर रुक जाता है।',
          nextSteps_en: [
            'Check your Ration Card / Aadhaar status at aahar.jharkhand.gov.in/secc-cardholders/search-ration.',
            'Ensure every member has Aadhaar and a Deletion Slip (if previously on another card), then complete e-KYC at your PDS dealer or Mera eKYC app.'
          ],
          nextSteps_hi: [
            'aahar.jharkhand.gov.in/secc-cardholders/search-ration पर जाकर पुराने कार्ड या नाम की जांच करें।',
            'सभी सदस्यों के आधार कार्ड (और पुराने कार्ड से डिलीशन स्लिप) तैयार कर डीलर e-PoS या Mera eKYC ऐप से e-KYC कराएं।'
          ]
        };
      }

      return {
        resultState: 'potentially_eligible',
        explanation_en: 'Based on your answers, your household appears eligible for a Jharkhand Ration Card — either under NFSA (Yellow AAY or Pink/Red PHH, subject to district quota) or the state-funded Green Ration Card (JSFSS, 5 kg free rice per member). New AAY/PHH cards are not open at present, so a Green or White card is the practical option today.',
        explanation_hi: 'आपके उत्तरों के अनुसार आपका परिवार झारखंड के राशन कार्ड — जिला कोटे के अनुसार NFSA (पीला AAY या गुलाबी/लाल PHH) अथवा राज्य की ग्रीन राशन कार्ड योजना (JSFSS — प्रति सदस्य 5 kg चावल मुफ्त) — के लिए संभावित रूप से पात्र है। अभी नया AAY/PHH कार्ड नहीं बन रहा, इसलिए आज व्यवहार में हरा या सफेद कार्ड ही विकल्प है।',
        whatThisMeans_en: 'Once approved (AAY, PHH, or Green Card), your family also gets 1 kg free Chana Dal and 1 kg free salt every month, Sona Sobran ₹10 dhoti-saree twice a year, and up to ₹15 lakh health cover under Mukhyamantri Abua Swasthya Suraksha Yojana. Final approval rests with the BSO and DSO after verification and e-KYC.',
        whatThisMeans_hi: 'AAY, PHH या ग्रीन कार्ड स्वीकृत होने पर परिवार को हर महीने 1 kg चना दाल व 1 kg नमक मुफ्त, साल में दो बार ₹10 धोती-साड़ी और अबुआ स्वास्थ्य सुरक्षा योजना (₹15 लाख तक इलाज) का लाभ भी मिलता है। अंतिम स्वीकृति BSO व DSO के सत्यापन व e-KYC के बाद होती है।',
        nextSteps_en: [
          'Keep Aadhaar cards of all members, female head’s bank passbook, residence proof, photo, and self-declaration ready.',
          'Apply online at jsfss.jharkhand.gov.in (Green or White card) and save the Acknowledgement Number the portal gives.',
          'Submit the printed form + documents at your Block Supply Office (BSO) and complete biometric/face e-KYC at your PDS dealer so it does not stall as Pending at BSO.'
        ],
        nextSteps_hi: [
          'सभी सदस्यों के आधार, महिला मुखिया की बैंक पासबुक, निवास प्रमाण, फोटो और स्वघोषणा-पत्र तैयार रखें।',
          'jsfss.jharkhand.gov.in (हरा या सफेद कार्ड) पर ऑनलाइन आवेदन कर पोर्टल जो Acknowledgement Number दे उसे सुरक्षित रखें।',
          'प्रिंटेड फॉर्म व कागज़ात BSO कार्यालय में जमा करें और PDS डीलर से e-KYC पूरी कराएं ताकि आवेदन Pending at BSO पर न रुके।'
        ]
      };
    }
  },

  // BIHAR MUKHYAMANTRI UDYAMI YOJANA
  'bihar-mukhyamantri-udyami-yojana': {
    schemeId: 'bihar-mukhyamantri-udyami-yojana',
    schemeSlug: 'bihar-mukhyamantri-udyami-yojana',
    schemeTitle_en: 'Bihar Mukhyamantri Udyami Yojana',
    schemeTitle_hi: 'बिहार मुख्यमंत्री उद्यमी योजना',
    questions: [
      {
        id: 'residency',
        question_en: 'Are you a permanent resident of Bihar?',
        question_hi: 'क्या आप बिहार के स्थायी निवासी हैं?',
        options: [
          { label_en: 'Yes (Permanent resident of Bihar)', label_hi: 'हाँ (बिहार का स्थायी निवासी)', value: 'yes' },
          { label_en: 'No (Other state resident)', label_hi: 'नहीं (अन्य राज्य का निवासी)', value: 'no' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'age',
        question_en: 'Are you 18 to 50 years old on the date of application?',
        question_hi: 'क्या आवेदन की तारीख पर आपकी आयु 18 से 50 वर्ष के बीच है?',
        options: [
          { label_en: 'Yes', label_hi: 'हाँ', value: 'yes' },
          { label_en: 'No', label_hi: 'नहीं', value: 'no' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'qualification',
        question_en: 'Have you passed 10+2 (Intermediate), ITI, a polytechnic diploma or an equivalent qualification?',
        question_hi: 'क्या आपने 10+2 (इंटरमीडिएट), ITI, पॉलिटेक्निक डिप्लोमा या समकक्ष योग्यता पास की है?',
        options: [
          { label_en: 'Yes', label_hi: 'हाँ', value: 'yes' },
          { label_en: 'No', label_hi: 'नहीं', value: 'no' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      },
      {
        id: 'existing_benefit',
        question_en: 'Have you already taken benefit under Mukhyamantri Udyami Yojana or Laghu Udyami Yojana?',
        question_hi: 'क्या आप मुख्यमंत्री उद्यमी योजना या लघु उद्यमी योजना का लाभ पहले ही ले चुके हैं?',
        isExclusionCheck: true,
        helpText_en: 'A person can take benefit under only one of the two schemes.',
        helpText_hi: 'एक व्यक्ति दोनों में से केवल एक योजना का लाभ ले सकता है।',
        options: [
          { label_en: 'No (I have not taken either scheme)', label_hi: 'नहीं (मैंने दोनों में से कोई लाभ नहीं लिया)', value: 'no' },
          { label_en: 'Yes (I am already a beneficiary)', label_hi: 'हाँ (मैं पहले से लाभार्थी हूँ)', value: 'yes' },
          { label_en: 'Not sure', label_hi: 'निश्चित नहीं', value: 'not-sure' }
        ]
      }
    ],
    evaluate: (answers) => {
      const { residency, age, qualification, existing_benefit } = answers;
      if (residency === 'no' || age === 'no' || qualification === 'no' || existing_benefit === 'yes') {
        return {
          resultState: 'potentially_not_eligible',
          explanation_en: residency === 'no'
            ? 'You must be a permanent resident of Bihar.'
            : age === 'no'
            ? 'The age limit for Mukhyamantri Udyami Yojana is 18 to 50 years on the date of application.'
            : qualification === 'no'
            ? 'You need at least 10+2 (Intermediate), ITI, a polytechnic diploma or an equivalent qualification.'
            : 'A person who has already taken benefit under Mukhyamantri Udyami Yojana or Laghu Udyami Yojana cannot apply under either scheme again.',
          explanation_hi: residency === 'no'
            ? 'आपको बिहार का स्थायी निवासी होना जरूरी है।'
            : age === 'no'
            ? 'मुख्यमंत्री उद्यमी योजना की आयु सीमा आवेदन की तारीख पर 18 से 50 वर्ष है।'
            : qualification === 'no'
            ? 'कम से कम 10+2 (इंटरमीडिएट), ITI, पॉलिटेक्निक डिप्लोमा या समकक्ष योग्यता जरूरी है।'
            : 'मुख्यमंत्री उद्यमी योजना या लघु उद्यमी योजना का लाभ ले चुका व्यक्ति दोनों में से किसी में दोबारा आवेदन नहीं कर सकता।',
          whatThisMeans_en: 'One or more eligibility criteria for Bihar Mukhyamantri Udyami Yojana are not met.',
          whatThisMeans_hi: 'बिहार मुख्यमंत्री उद्यमी योजना की एक या अधिक पात्रता शर्तें पूरी नहीं होतीं।',
          nextSteps_en: [
            'Check the eligibility rules and approved project list on udyami.bihar.gov.in.',
            'Contact the General Manager of your District Industries Centre (DIC) or call 1800-345-6214.'
          ],
          nextSteps_hi: [
            'udyami.bihar.gov.in पर पात्रता नियम और स्वीकृत प्रोजेक्ट सूची देखें।',
            'अपने जिला उद्योग केंद्र (DIC) के महाप्रबंधक से मिलें या 1800-345-6214 पर कॉल करें।'
          ]
        };
      }
      if (residency === 'not-sure' || age === 'not-sure' || qualification === 'not-sure' || existing_benefit === 'not-sure') {
        return {
          resultState: 'needs_verification',
          explanation_en: 'You may qualify, but your residence, age, qualification or earlier scheme benefit must be verified before you apply.',
          explanation_hi: 'आप पात्र हो सकते हैं, लेकिन आवेदन से पहले निवास, आयु, योग्यता या पहले लिया गया लाभ सत्यापित करना जरूरी है।',
          whatThisMeans_en: 'Keep your matriculation certificate (date of birth), 10+2/ITI/diploma certificate and Bihar residence certificate ready for verification.',
          whatThisMeans_hi: 'सत्यापन के लिए मैट्रिक प्रमाण पत्र (जन्मतिथि), 10+2/ITI/डिप्लोमा प्रमाण पत्र और बिहार निवास प्रमाण पत्र तैयार रखें।',
          nextSteps_en: ['Confirm your details at your District Industries Centre (DIC) before the application window closes.'],
          nextSteps_hi: ['आवेदन विंडो बंद होने से पहले अपने जिला उद्योग केंद्र (DIC) पर विवरण की पुष्टि करें।']
        };
      }
      return {
        resultState: 'potentially_eligible',
        explanation_en: 'You appear to meet the residency, age and qualification criteria for Bihar Mukhyamantri Udyami Yojana.',
        explanation_hi: 'आप बिहार मुख्यमंत्री उद्यमी योजना की निवास, आयु और योग्यता शर्तें पूरी करते दिखते हैं।',
        whatThisMeans_en: 'You can apply online at udyami.bihar.gov.in when the annual window opens. Selection is by computerised lottery, then document scrutiny and training.',
        whatThisMeans_hi: 'सालाना विंडो खुलने पर आप udyami.bihar.gov.in पर ऑनलाइन आवेदन कर सकते हैं। चयन कंप्यूटराइज्ड लॉटरी से होता है, उसके बाद दस्तावेज़ जांच और प्रशिक्षण होता है।',
        nextSteps_en: [
          'Watch udyami.bihar.gov.in for the next application window (the FY 2026-27 window was not announced as of December 2026).',
          'Apply free at udyami.bihar.gov.in with your category component and an approved project.'
        ],
        nextSteps_hi: [
          'अगली आवेदन विंडो के लिए udyami.bihar.gov.in देखते रहें (दिसंबर 2026 तक FY 2026-27 विंडो घोषित नहीं थी)।',
          'udyami.bihar.gov.in पर अपने श्रेणी कंपोनेंट और स्वीकृत प्रोजेक्ट के साथ मुफ्त आवेदन करें।'
        ]
      };
    }
  }
};

export function getSchemeEligibilityConfig(schemeIdOrSlug: string): SchemeEligibilityConfig | undefined {
  if (SCHEME_ELIGIBILITY_CONFIGS[schemeIdOrSlug]) {
    return SCHEME_ELIGIBILITY_CONFIGS[schemeIdOrSlug];
  }
  return Object.values(SCHEME_ELIGIBILITY_CONFIGS).find(c => c.schemeSlug === schemeIdOrSlug);
}

export function evaluateSchemeEligibility(
  scheme: Scheme,
  answers: Record<string, EligibilityAnswerValue>
): EligibilityEvaluation {
  const config = getSchemeEligibilityConfig(scheme.id);
  const officialSource = scheme.officialSources[0] || {
    name: 'Official Government Portal',
    authority: 'Competent Authority',
    url: 'https://india.gov.in',
    verificationDate: scheme.lastVerified
  };

  if (!config) {
    // Generic fallback for any other scheme
    const hasUncertain = Object.values(answers).some(a => a === 'not-sure');
    const hasNo = Object.values(answers).some(a => a === 'no');

    if (hasNo) {
      return {
        schemeId: scheme.id,
        schemeTitle_en: scheme.title_en,
        schemeTitle_hi: scheme.title_hi,
        schemeSlug: scheme.slug,
        resultState: 'potentially_not_eligible',
        headline_en: 'You May Not Meet One or More Listed Criteria',
        headline_hi: 'संभवतः आप एक या अधिक सूचीबद्ध मानदंडों को पूरा नहीं करते हैं',
        explanation_en: 'Based on your answers, one or more evaluated conditions do not align with the published guidelines for this scheme.',
        explanation_hi: 'आपके उत्तरों के अनुसार इस योजना के लिए प्रकाशित कुछ आवश्यक शर्तें पूरी नहीं होती प्रतीत होती हैं।',
        whatThisMeans_en: 'Government authorities make the final binding decision upon reviewing official documents.',
        whatThisMeans_hi: 'अंतिम पात्रता का निर्णय संबंधित सरकारी विभाग द्वारा अभिलेखों के सत्यापन के पश्चात ही मान्य होता है।',
        nextSteps_en: [
          'Review the complete criteria on the official portal.',
          'Explore other welfare schemes in the same category.'
        ],
        nextSteps_hi: [
          'आधिकारिक पोर्टल पर संपूर्ण नियम पढ़ें।',
          'समान श्रेणी की अन्य योजनाओं का अन्वेषण करें।'
        ],
        officialSource
      };
    }

    if (hasUncertain) {
      return {
        schemeId: scheme.id,
        schemeTitle_en: scheme.title_en,
        schemeTitle_hi: scheme.title_hi,
        schemeSlug: scheme.slug,
        resultState: 'needs_verification',
        headline_en: 'More Information or Official Verification Is Needed',
        headline_hi: 'अधिक जानकारी या आधिकारिक सत्यापन आवश्यक है',
        explanation_en: 'One or more of your responses were uncertain. Official record verification is required.',
        explanation_hi: 'कुछ प्रश्नों के उत्तर में संशय होने के कारण आधिकारिक रिकॉर्ड की जांच आवश्यक है।',
        whatThisMeans_en: 'You may meet basic parameters, but statutory proof must be authenticated by competent officers.',
        whatThisMeans_hi: 'आप बुनियादी मानदंडों को पूरा कर सकते हैं, परंतु सरकारी अधिकारी द्वारा दस्तावेजों का सत्यापन आवश्यक है।',
        nextSteps_en: [
          'Prepare required identity and income/category documents.',
          'Contact the designated departmental helpline or nearest CSC.'
        ],
        nextSteps_hi: [
          'पहचान एवं आय/श्रेणी संबंधी प्रमाण पत्र तैयार रखें।',
          'संबंधित विभाग के हेल्पडेस्क या नजदीकी ग्राहक सेवा केंद्र से संपर्क करें।'
        ],
        officialSource
      };
    }

    return {
      schemeId: scheme.id,
      schemeTitle_en: scheme.title_en,
      schemeTitle_hi: scheme.title_hi,
      schemeSlug: scheme.slug,
      resultState: 'potentially_eligible',
      headline_en: 'You May Meet the Listed Eligibility Criteria',
      headline_hi: 'आप बुनियादी सूचीबद्ध मानदंडों को पूरा करते प्रतीत होते हैं',
      explanation_en: 'Based on your answers, you appear to satisfy the primary published criteria evaluated by this tool.',
      explanation_hi: 'आपके उत्तरों के अनुसार आप इस योजना के प्राथमिक प्रकाशित मानदंडों को पूरा करते हैं।',
      whatThisMeans_en: 'This evaluation provides general guidance and is not an official approval or enrollment guarantee.',
      whatThisMeans_hi: 'यह मूल्यांकन सामान्य मार्गदर्शन हेतु है। अंतिम स्वीकृति सक्षम सरकारी अधिकारी द्वारा दी जाती है।',
      nextSteps_en: [
        'Review the required documents checklist for this scheme.',
        'Proceed to the official government portal to apply.'
      ],
      nextSteps_hi: [
        'आवश्यक दस्तावेजों की सूची जांचें।',
        'आधिकारिक सरकारी पोर्टल पर जाकर ऑनलाइन आवेदन करें।'
      ],
      officialSource
    };
  }

  const evalResult = config.evaluate(answers);

  const headline_en = evalResult.resultState === 'potentially_eligible'
    ? 'You May Meet the Listed Eligibility Criteria'
    : evalResult.resultState === 'needs_verification'
    ? 'More Information or Official Verification Is Needed'
    : 'You May Not Meet One or More Listed Criteria';

  const headline_hi = evalResult.resultState === 'potentially_eligible'
    ? 'आप बुनियादी सूचीबद्ध मानदंडों को पूरा करते प्रतीत होते हैं'
    : evalResult.resultState === 'needs_verification'
    ? 'अधिक जानकारी या आधिकारिक सत्यापन आवश्यक है'
    : 'संभवतः आप एक या अधिक सूचीबद्ध मानदंडों को पूरा नहीं करते हैं';

  return {
    schemeId: scheme.id,
    schemeTitle_en: scheme.title_en,
    schemeTitle_hi: scheme.title_hi,
    schemeSlug: scheme.slug,
    resultState: evalResult.resultState,
    headline_en,
    headline_hi,
    explanation_en: evalResult.explanation_en,
    explanation_hi: evalResult.explanation_hi,
    whatThisMeans_en: evalResult.whatThisMeans_en,
    whatThisMeans_hi: evalResult.whatThisMeans_hi,
    nextSteps_en: evalResult.nextSteps_en,
    nextSteps_hi: evalResult.nextSteps_hi,
    officialSource
  };
}
