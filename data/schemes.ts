import { Scheme } from '@/types';
import { BIHAR_UDYAMI_SCHEME } from './biharUdyamiYojana';
import { CHHATTISGARH_MAHTARI_VANDAN_SCHEME } from './chhattisgarhMahtariVandan';
import { UP_CM_KAMAL_SCHEME } from './upCmKamalYojana';
import { UP_RLB_SCOOTY_SCHEME } from './upRaniLaxmiBaiScootyYojana';
import { ATAL_KRISHAK_SAMMAN_NIDHI_SCHEME } from './atalKrishakSammanNidhi';
import { JOY_BANGLA_PENSION_SCHEME } from './joyBanglaPension';
import { BHAGINI_NIVEDITA_BRITTI_SCHEME } from './bhaginiNiveditaBritti';
import { GOA_SEVA_GAURAV_SCHEME } from './goaSevaGauravYojana';
import { JHEEL_YOJANA_SCHEME } from './jheelYojana';

export const SCHEMES: Scheme[] = [
  {
    id: 'pm-kisan',
    slug: 'pm-kisan-samman-nidhi',
    title_en: 'PM Kisan: ₹2,000 Next Installment Status Check, Beneficiary List & eKYC',
    title_hi: 'पीएम किसान सम्मान निधि: ₹2,000 अगली किस्त स्टेटस, नई लाभार्थी लिस्ट व e-KYC',
    seoTitle_en: 'PM Kisan 2026: ₹2,000 Installment Date, Status Check, Beneficiary List & eKYC',
    seoTitle_hi: 'पीएम किसान सम्मान निधि: ₹2,000 किस्त स्टेटस, लिस्ट व e-KYC',
    shortTitle_en: 'PM-Kisan Samman Nidhi',
    shortTitle_hi: 'प्रधानमंत्री किसान सम्मान निधि',
    category: 'farmers',
    state: 'all-india',
    stateLabel_en: 'Central (All India)',
    stateLabel_hi: 'केंद्र सरकार (अखिल भारतीय)',
    status: 'Active',
    lastVerified: '9 Nov 2026',
    
    benefitSummary_en: '₹6,000 direct income support per year in 3 equal installments of ₹2,000 directly to Aadhaar-seeded bank accounts via DBT.',
    benefitSummary_hi: 'प्रति वर्ष ₹6,000 की प्रत्यक्ष आर्थिक सहायता, जो ₹2,000 की 3 समान किस्तों में सीधे आधार-सीडेड बैंक खाते में डीबीटी (DBT) द्वारा भेजी जाती है।',
    benefitAmount_en: '₹6,000 / year (₹2,000 every 4 months)',
    benefitAmount_hi: '₹6,000 प्रति वर्ष (₹2,000 की 3 किस्तें)',
    whoCanApply_en: 'Small and marginal landholding farmer families with cultivable land parcels in their name.',
    whoCanApply_hi: 'छोटे व सीमांत किसान परिवार जिनके नाम पर कृषि योग्य भूमि के वैध राजस्व दस्तावेज (खतियान/जमाबंदी) दर्ज हैं।',
    applicationMode: 'Online (pmkisan.gov.in) & Offline (CSC Center)',
    applicationMode_hi: 'ऑनलाइन (pmkisan.gov.in) और ऑफलाइन (CSC केंद्र)',
    bannerImage: '/images/schemes/pm-kisan-samman-nidhi.webp',
    
    whatIsThis_en: 'PM Kisan Samman Nidhi is a 100% Central Government funded flagship initiative providing ₹6,000 annual direct income support to landholding farmer families across India. The 24th installment was released on 30 October 2026 from Banaskantha, Gujarat, transferring over ₹18,690 crore directly to more than 9.34 crore eligible farmers. As of 9 November 2026, the 25th installment date has not been officially announced. Beneficiaries must maintain active e-KYC, Land Seeding (YES), and Aadhaar-Bank NPCI mapping. In participating states where digital registries are active, linking the unique AgriStack Farmer ID is being rolled out to streamline ongoing verifications.',
    whatIsThis_hi: 'प्रधानमंत्री किसान सम्मान निधि भारत सरकार की 100% केंद्र-पोषित फ्लैगशिप योजना है, जिसके तहत पात्र भूमिधारक किसान परिवारों को ₹6,000 प्रति वर्ष (₹2,000 की 3 किस्तों में) प्रत्यक्ष आर्थिक सहायता दी जाती है। योजना की 24वीं किस्त 30 अक्टूबर 2026 को बनासकांठा (गुजरात) से जारी की गई, जिसके तहत 9.34 करोड़ से अधिक किसानों को ₹18,690 करोड़ से ज्यादा सीधे डीबीटी द्वारा भेजे गए। 9 नवंबर 2026 की स्थिति के अनुसार 25वीं किस्त की आधिकारिक तारीख घोषित नहीं हुई है। योजना की निरंतरता हेतु ई-केवाईसी, लैंड सीडिंग (YES) और एनपीसीआई बैंक सीडिंग प्राथमिक अनिवार्य शर्तें हैं। जिन राज्यों में डिजिटल फार्मर रजिस्ट्री सक्रिय हो रही है, वहां सत्यापन को सुगम बनाने के लिए एग्रीस्टैक फार्मर आईडी को चरणबद्ध तरीके से जोड़ा जा रहा है।',
    
    benefitsList_en: [
      '₹2,000 sent directly to the bank account every 4 months (April-July, August-November, December-March).',
      'Total ₹6,000 annual direct cash assistance without middlemen or commission cuts.',
      'Direct Benefit Transfer (DBT) via Aadhaar-linked NPCI payment gateway to reduce leakage and middlemen intervention.',
      'Face Authentication feature in the official PM-KISAN mobile app for seamless biometric e-KYC without fingerprint scanner.',
      'Integration with Digital Agriculture Mission (AgriStack Farmer ID) and low-interest Kisan Credit Card (KCC) loans up to ₹3 Lakh.'
    ],
    benefitsList_hi: [
      'हर 4 महीने में ₹2,000 सीधे बैंक खाते में (अप्रैल-जुलाई, अगस्त-नवंबर, दिसंबर-मार्च)।',
      'सालाना ₹6,000 की सुनिश्चित आर्थिक सहायता, बिना किसी बिचौलिए या कमीशन कटौती के।',
      'प्रत्यक्ष लाभ अंतरण (DBT) और एनपीसीआई (NPCI) मैपिंग से पारदर्शी भुगतान, जिससे बिचौलियों और रिसाव (leakage) में भारी कमी आती है।',
      'आधिकारिक PM-KISAN मोबाइल ऐप में फेस ऑथेंटिकेशन (Face Auth) से बिना फिंगरप्रिंट घर बैठे ई-केवाईसी की सुविधा।',
      'डिजिटल कृषि मिशन (एग्रीस्टैक फार्मर आईडी) से जुड़ाव और रियायती ब्याज दर पर ₹3 लाख तक का किसान क्रेडिट कार्ड (KCC) ऋण।'
    ],
    
    eligibility: {
      eligibleIf_en: [
        'The applicant is a citizen of India residing in any State or Union Territory.',
        'The farmer family holds cultivable agricultural land registered in their name in state land records.',
        'Definition of family: Husband, wife, and minor children (single beneficiary unit; only one eligible landholder per family can receive benefits).',
        'Landholding transfer cut-off date: 1 February 2019 (land transferred after this date is eligible only via inheritance on the death of landowner).',
        'The applicant has an active Aadhaar card linked with their bank account (NPCI DBT mapped).',
        'e-KYC has been successfully completed via OTP on PM-Kisan portal, biometric at CSC center, or Face Auth on PM-KISAN app.',
        'Land seeding verification status shows "YES" in the revenue portal database.'
      ],
      eligibleIf_hi: [
        'आवेदक भारत का नागरिक हो और किसी भी राज्य या केंद्र शासित प्रदेश का निवासी हो।',
        'किसान परिवार के नाम पर कृषि योग्य भूमि के वैध राजस्व रिकॉर्ड (खतियान/जमाबंदी) दर्ज हों।',
        'परिवार की कानूनी परिभाषा: पति, पत्नी और उनके नाबालिग बच्चे एक एकल लाभार्थी इकाई हैं (परिवार से केवल एक ही भूमिधारक को ₹6,000 सालाना मिल सकता है)।',
        'कट-ऑफ डेट नियम: 1 फरवरी 2019 के बाद जमीन की रजिस्ट्री होने पर अपात्रता (केवल पारिवारिक उत्तराधिकार/विरासत के आधार पर छूट मान्य)।',
        'बैंक खाता आधार कार्ड से जुड़ा हो और एनपीसीआई (NPCI) डीबीटी के लिए सक्रिय रूप से मैप हो।',
        'पीएम किसान पोर्टल पर ओटीपी, सीएससी केंद्र पर बायोमेट्रिक, अथवा PM-KISAN ऐप पर फेस ऑथ द्वारा ई-केवाईसी पूर्ण हो।',
        'राजस्व पोर्टल डेटाबेस में लैंड सीडिंग (Land Seeding) स्टेटस "YES" सत्यापित हो।'
      ],
      notEligibleIf_en: [
        'Institutional landholders or persons holding only non-agricultural land.',
        'Present or retired constitutional post holders, Ministers, MPs, MLAs, MLCs, Mayors, or Zila Panchayat Chairpersons.',
        'Serving or retired officers and employees of Central/State Government departments and PSUs (excluding Class IV / Multi-Tasking Staff).',
        'All retired pensioners receiving a monthly pension of ₹10,000 or more (excluding Class IV employees).',
        'Any individual who paid income tax in the last assessment year.',
        'Professionals like Doctors, Engineers, Lawyers, Chartered Accountants (CA), and Registered Architects.'
      ],
      notEligibleIf_hi: [
        'संस्थागत भूमि धारक या केवल गैर-कृषि / आवासीय भूमि वाले व्यक्ति।',
        'संवैधानिक पदों के वर्तमान या पूर्व धारक, मंत्री, सांसद, विधायक, विधान पार्षद, मेयर या जिला पंचायत अध्यक्ष।',
        'केंद्र/राज्य सरकार और सार्वजनिक उपक्रमों के सेवारत या सेवानिवृत्त कर्मचारी (ग्रुप-डी/चतुर्थ श्रेणी/एमटीएस को छोड़कर)।',
        '₹10,000 या अधिक की मासिक पेंशन प्राप्त करने वाले सेवानिवृत्त पेंशनभोगी (चतुर्थ श्रेणी कर्मचारियों को छोड़कर)।',
        'गत वित्तीय वर्ष में आयकर (Income Tax) का भुगतान करने वाले व्यक्ति या परिवार।',
        'डॉक्टर, इंजीनियर, वकील, चार्टर्ड अकाउंटेंट (सीए) और आर्किटेक्ट जैसे पंजीकृत पेशेवर।'
      ]
    },
    
    requiredDocuments_en: [
      'Aadhaar Card of the applicant farmer (linked with active mobile number)',
      'Proof of cultivable land ownership (Khata, Khesra, Jamabandi / RoR document / Land Revenue Receipt)',
      'Bank Account Passbook (Bank account must be NPCI Aadhaar Seeded for DBT)',
      'Active Mobile Number linked to Aadhaar for OTP verification and FaceRD',
      'Digital Farmer ID (AgriStack) — where mandated by the respective State Agriculture Department',
      'Self-Declaration form confirming non-income-taxpayer status and eligible landholding'
    ],
    requiredDocuments_hi: [
      'आवेदक किसान का आधार कार्ड (सक्रिय मोबाइल नंबर से लिंक)',
      'कृषि योग्य भूमि स्वामित्व का आधिकारिक प्रमाण (खतियान, जमाबंदी पर्चा, लगान रसीद / RoR)',
      'बैंक पासबुक (खाता एनपीसीआई आधार सीडेड व डीबीटी सक्रिय होना अनिवार्य है)',
      'आधार से लिंक चालू मोबाइल नंबर (ओटीपी सत्यापन व फेस ऑथेंटिकेशन हेतु)',
      'डिजिटल फार्मर आईडी (AgriStack) — केवल उन राज्यों में जहाँ राज्य कृषि विभाग द्वारा अनिवार्य किया गया हो',
      'गैर-आयकरदाता एवं पात्रता का स्व-घोषणा पत्र'
    ],
    
    howToApply_en: [
      'Visit the official PM Kisan portal at pmkisan.gov.in.',
      'Under the "Farmers Corner" section, click on "New Farmer Registration".',
      'Select whether you are a "Rural Farmer Registration" or "Urban Farmer Registration".',
      'Enter your 12-digit Aadhaar Number, 10-digit Mobile Number, select your State, and submit the OTP.',
      'Fill in personal details, district, sub-district, block, village, and land record details (Survey/Khata No., Khasra No., Area in Hectare).',
      'Upload the scanned copy of your land revenue document (PDF) and submit the application.',
      'Save your Application Reference Number for tracking state revenue verification status.'
    ],
    howToApply_hi: [
      'आधिकारिक पोर्टल pmkisan.gov.in पर जाएं।',
      '"Farmers Corner" अनुभाग में "New Farmer Registration" (नया किसान पंजीकरण) पर क्लिक करें।',
      '"ग्रामीण किसान पंजीकरण" (Rural) या "शहरी किसान पंजीकरण" (Urban) में से सही विकल्प चुनें।',
      'अपना 12 अंकों का आधार नंबर, मोबाइल नंबर दर्ज करें, अपना राज्य चुनें और कैप्चा भरकर ओटीपी प्राप्त करें।',
      'व्यक्तिगत विवरण, जिला, ब्लॉक, गाँव और जमीन का ब्योरा (खाता संख्या, खसरा संख्या, रकबा) भरें।',
      'जमीन के दस्तावेज (खतियान/लगान रसीद) की प्रति अपलोड करें और फॉर्म सबमिट करें।',
      'पटवारी/अंचल अधिकारी द्वारा सत्यापन हेतु प्राप्त रजिस्ट्रेशन नंबर सुरक्षित रख लें।'
    ],
    
    statusCheckGuide_en: 'To check your payment and installment status: 1. Go to pmkisan.gov.in > Farmers Corner > "Know Your Status". 2. Enter your Registration Number (or click "Know Your Registration Number" using Aadhaar or Mobile). 3. Enter the Captcha and verify OTP to view your installment release date, FTO generation status, and bank credit details. Ensure e-KYC, Land Seeding, and Aadhaar-Bank Seeding all show green YES. Never share your OTP with unknown callers.',
    statusCheckGuide_hi: 'अपनी किस्त और आवेदन का स्टेटस देखने के लिए: 1. pmkisan.gov.in पर जाएं और "Know Your Status" विकल्प चुनें। 2. अपना रजिस्ट्रेशन नंबर दर्ज करें (रजिस्ट्रेशन नंबर नहीं पता तो आधार कार्ड या मोबाइल नंबर से सर्च करें)। 3. कैप्चा और ओटीपी सत्यापित करें। यहां आपको किस्त ट्रांसफर की तारीख, FTO जेनरेशन और बैंक क्रेडिट का पूरा ब्योरा दिखेगा। सुनिश्चित करें कि e-KYC, Land Seeding और Aadhaar-Bank Seeding तीनों हरे YES दिख रहे हैं। किसी भी अनजान व्यक्ति को अपना ओटीपी न दें।',
    officialStatusUrl: 'https://pmkisan.gov.in/BeneficiaryStatus_New.aspx',
    
    commonProblems_en: [
      {
        problem: 'Land Seeding status shows "NO"',
        solution: 'Visit your local Circle Office (Tehsil/Block) or Agriculture Coordinator with your original land records (Khata/Khesra/Jamabandi) to update and link your land verification in the revenue database.'
      },
      {
        problem: 'e-KYC Pending or Incomplete',
        solution: 'Complete e-KYC immediately on pmkisan.gov.in using Aadhaar OTP (free of cost), through Face Auth on PM-KISAN App, or visit your nearest CSC Center for biometric fingerprint e-KYC.'
      },
      {
        problem: 'Bank Account Not Aadhaar Seeded / DBT Inactive',
        solution: 'Visit your bank branch and submit the "NPCI Aadhaar Seeding / Mandate Form", or open a DBT-enabled Aadhaar-seeded account in India Post Payments Bank (IPPB).'
      },
      {
        problem: 'FTO is Generated and Payment confirmation is pending',
        solution: 'This indicates the Central Government has verified your eligibility and sent the fund release order to PFMS. The installment will reflect in your account within a few business days.'
      }
    ],
    commonProblems_hi: [
      {
        problem: 'लैंड सीडिंग (Land Seeding) स्टेटस "NO" दिखा रहा है',
        solution: 'अपनी जमीन के मूल कागजात (खतियान, जमाबंदी रसीद) लेकर अपने तहसील/ब्लॉक कार्यालय में अंचल अधिकारी या कृषि समन्वयक से मिलें और पोर्टल पर लैंड रिकॉर्ड सत्यापित करवाएं।'
      },
      {
        problem: 'ई-केवाईसी (e-KYC) लंबित या अधूरा है',
        solution: 'पोर्टल पर आधार ओटीपी के माध्यम से मुफ्त ई-केवाईसी तुरंत पूर्ण करें, PM-KISAN ऐप में फेस ऑथेंटिकेशन का उपयोग करें, या नजदीकी सीएससी केंद्र पर जाकर बायोमेट्रिक फिंगरप्रिंट द्वारा करवाएं।'
      },
      {
        problem: 'बैंक खाता आधार से सीडेड नहीं है या डीबीटी अमान्य है',
        solution: 'अपनी बैंक शाखा में जाकर एनपीसीआई आधार सीडिंग फॉर्म जमा करें अथवा इंडिया पोस्ट पेमेंट्स बैंक (IPPB) में नया डीबीटी सक्षम खाता खुलवाएं।'
      },
      {
        problem: 'FTO Generated दिखा रहा है पर पैसा नहीं आया',
        solution: 'FTO (Fund Transfer Order) का मतलब है कि सरकार ने आपकी पात्रता स्वीकार कर भुगतान आदेश जारी कर दिया है। 2 से 4 कार्यदिवसों में राशि सीधे आपके खाते में क्रेडिट हो जाएगी।'
      }
    ],
    
    faqs_en: [
      {
        q: 'What is the latest status of PM Kisan 24th and 25th installment in 2026?',
        a: 'The 24th installment was released on 30 October 2026 from Banaskantha, Gujarat, transferring over ₹18,690 crore directly to more than 9.34 crore eligible farmers via DBT. As of 9 November 2026, the 25th installment date has not been officially announced by the Ministry of Agriculture. Under the normal 4-month cycle (December–March), it is expected tentatively around February/March 2027.'
      },
      {
        q: 'How to check PM Kisan beneficiary status by Aadhaar Card or Mobile Number?',
        a: "Visit pmkisan.gov.in > Click \"Know Your Status\" > If you don't remember your Registration Number, click \"Know your Registration No.\", enter your Aadhaar Card number or registered mobile number to retrieve it, and submit the OTP to see full payment history."
      },
      {
        q: 'How to complete PM Kisan e-KYC online, offline and via Face Auth?',
        a: 'Online: Visit pmkisan.gov.in > click "e-KYC" > enter Aadhaar number > verify OTP. Offline: Visit any Common Service Center (CSC) for biometric fingerprint verification. Mobile App: Download official PM-KISAN mobile app along with UIDAI FaceRD to complete face-scanning e-KYC without fingerprint scanner.'
      },
      {
        q: 'Why is my PM Kisan ₹2,000 installment not credited? How to fix it?',
        a: 'The three most common reasons are: 1. Land Seeding marked as "NO" (fix by submitting land records at your Block/Tehsil), 2. e-KYC incomplete, and 3. Bank account not linked to NPCI Aadhaar DBT. Once these 3 indicators show green "YES" in your status, pending arrears are automatically released.'
      },
      {
        q: 'What is AgriStack and is Farmer ID mandatory for PM Kisan?',
        a: 'AgriStack is the Digital Public Infrastructure for Agriculture launched by the Government of India. Under this system, states are creating a unique 14-digit digital Farmer ID linked to land records. Where rolled out by state governments, linking Farmer ID with PM-KISAN automates land verification and simplifies access to Kisan Credit Card and crop insurance.'
      },
      {
        q: 'How to check your name in PM Kisan Village Wise Beneficiary List?',
        a: 'Go to pmkisan.gov.in > Farmers Corner > click "Beneficiary List" > select your State, District, Sub-District, Block, and Village > click "Get Report" to view the complete list of registered farmers receiving benefits in your village.'
      },
      {
        q: 'Can both husband and wife receive PM-Kisan payments?',
        a: 'No. The scheme definition specifies a "farmer family" (consisting of husband, wife, and minor children) as a single beneficiary unit. Only one adult cultivator per family unit can legally receive the ₹6,000 annual benefit.'
      },
      {
        q: 'What is the official PM Kisan toll-free helpline number?',
        a: 'The official Government of India PM Kisan Helpline numbers are 155261, 1800-115-526 (Toll-Free), and 011-24300606.'
      }
    ],
    faqs_hi: [
      {
        q: 'पीएम किसान की 24वीं और 25वीं किस्त की क्या आधिकारिक स्थिति है?',
        a: 'योजना की 24वीं किस्त 30 अक्टूबर 2026 को बनासकांठा (गुजरात) से 9.34 करोड़ से अधिक किसानों को ₹18,690 करोड़ से ज्यादा डीबीटी द्वारा अंतरित की जा चुकी है। 9 नवंबर 2026 की स्थिति के अनुसार 25वीं किस्त की आधिकारिक तारीख सरकार द्वारा घोषित नहीं की गई है। 4 महीने के नियमित चक्र (दिसंबर-मार्च) के आधार पर यह फरवरी या मार्च 2027 में अपेक्षित है।'
      },
      {
        q: 'आधार कार्ड और मोबाइल नंबर से पीएम किसान का स्टेटस कैसे चेक करें?',
        a: '1. आधिकारिक वेबसाइट pmkisan.gov.in पर जाएं। 2. Farmers Corner में "Know Your Status" पर क्लिक करें। 3. यदि रजिस्ट्रेशन नंबर नहीं पता तो "Know your Registration No." लिंक पर क्लिक करें और आधार नंबर या मोबाइल नंबर दर्ज कर अपना रजिस्ट्रेशन नंबर प्राप्त करें। 4. कैप्चा व ओटीपी दर्ज कर अपनी सभी किस्तों का विवरण देखें।'
      },
      {
        q: 'पीएम किसान e-KYC (ई-केवाईसी) फेस ऑथेंटिकेशन से कैसे पूरी करें?',
        a: 'पोर्टल पर आधार ओटीपी से मुफ्त ई-केवाईसी करें, या गूगल प्ले स्टोर से PM-KISAN ऐप और UIDAI FaceRD ऐप डाउनलोड करें। ऐप में फेस ऑथेंटिकेशन चुनकर चेहरा स्कैन करें—बिना फिंगरप्रिंट डिवाइस और बिना ओटीपी के ई-केवाईसी तुरंत पूर्ण हो जाती है।'
      },
      {
        q: 'अगर 24वीं किस्त के ₹2,000 खाते में नहीं आए तो क्या करें?',
        a: 'किस्त रुकने के मुख्य 3 कारण होते हैं: 1. लैंड सीडिंग (Land Seeding) "NO" होना (तहसील/ब्लॉक में जमीन के कागजात जमा करें), 2. ई-केवाईसी अधूरा होना, और 3. बैंक खाते में NPCI आधार सीडिंग न होना। जब स्टेटस में ये तीनों बिंदु हरे (YES) हो जाएंगे, तो रुकी हुई किस्तें सीधे खाते में ट्रांसफर हो जाएंगी।'
      },
      {
        q: 'एग्रीस्टैक (AgriStack) क्या है और क्या फार्मर आईडी पीएम किसान के लिए जरूरी है?',
        a: 'एग्रीस्टैक भारत सरकार का डिजिटल कृषि मिशन है, जिसके तहत प्रत्येक किसान की 14 अंकों की डिजिटल फार्मर आईडी बनाई जा रही है। जिन राज्यों में यह प्रणाली लागू हो रही है, वहां इससे जमीन का ब्योरा स्वतः सत्यापित हो जाता है और भविष्य में किसान क्रेडिट कार्ड और फसल बीमा का लाभ भी सुगम हो जाता है।'
      },
      {
        q: 'पीएम किसान की नई लाभार्थी सूची (Village Wise List) में अपना नाम कैसे देखें?',
        a: '1. pmkisan.gov.in पर "Beneficiary List" (लाभार्थी सूची) पर क्लिक करें। 2. अपना राज्य, जिला, उप-जिला (तहसील), ब्लॉक और गाँव चुनें। 3. "Get Report" पर क्लिक करें। आपके गाँव के सभी पंजीकृत किसानों की सूची स्क्रीन पर आ जाएगी।'
      },
      {
        q: 'क्या परिवार में पति और पत्नी दोनों को पीएम किसान का ₹6,000 सालाना मिल सकता है?',
        a: 'नहीं। योजना के नियमों के अनुसार पति, पत्नी और नाबालिग बच्चों को मिलाकर एक पारिवारिक इकाई माना जाता है। एक परिवार से केवल एक ही भूमिधारक वयस्क किसान को प्रति वर्ष ₹6,000 का लाभ मिल सकता है।'
      },
      {
        q: 'पीएम किसान का आधिकारिक हेल्पलाइन नंबर क्या है?',
        a: 'पीएम किसान की आधिकारिक राष्ट्रीय टोल-फ्री हेल्पलाइन 155261 एवं 1800-115-526 है। इसके अतिरिक्त केंद्रीय हेल्पडेस्क नंबर 011-24300606 पर भी संपर्क किया जा सकता है।'
      }
    ],
    
    officialSources: [
      {
        name: 'PM Kisan Official Portal',
        authority: 'Department of Agriculture & Farmers Welfare, Ministry of Agriculture, Govt. of India',
        url: 'https://pmkisan.gov.in',
        verificationDate: '9 Nov 2026'
      },
      {
        name: 'PIB Press Release: PM releases 24th instalment of PM-KISAN from Banaskantha, Gujarat (PRID 2330171)',
        authority: 'Press Information Bureau, Government of India',
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2330171',
        verificationDate: '30 October 2026'
      }
    ],
    keywords: [],
    metaDescription_en: '₹2,000 not in your account yet? Check PM Kisan installment status, beneficiary list, eKYC and the common mistakes that hold the payment — updated for 2026.',
    metaDescription_hi: 'पीएम किसान सम्मान निधि 2026: ₹2,000 अगली किस्त की स्थिति, नई लाभार्थी सूची, आधार e-KYC और pmkisan.gov.in पर ऑनलाइन आवेदन की पूरी जानकारी।'
  },
  {
    id: 'ayushman-bharat',
    slug: 'ayushman-bharat-pmjay-health-card',
    title_en: 'Ayushman Card for 70+: Free ₹5 Lakh Cover, How to Apply and Download',
    seoTitle_en: 'Ayushman Card for 70+: Free ₹5 Lakh Cover, Apply & Download PDF',
    title_hi: 'आयुष्मान भारत PM-JAY: ₹5 लाख मुफ्त इलाज व पात्रता नियम',
    shortTitle_en: 'Ayushman Card (PM-JAY)',
    shortTitle_hi: 'आयुष्मान भारत कार्ड (PM-JAY)',
    category: 'health',
    state: 'all-india',
    stateLabel_en: 'Central (All India)',
    stateLabel_hi: 'केंद्र सरकार (अखिल भारतीय)',
    status: 'Updated',
    lastVerified: 'November 18, 2026',
    
    benefitSummary_en: 'Cashless inpatient medical treatment up to ₹5,00,000 per family per year in empanelled private and public hospitals across India. Eligible families are identified based on SECC 2011 and active NFSA Ration Card criteria. Senior citizens aged 70+ receive a separate dedicated cover under the Ayushman Vay Vandana Card.',
    benefitSummary_hi: 'देश भर के सूचीबद्ध सरकारी व निजी अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक का मुफ्त कैशलेस इलाज। पात्र परिवारों का चयन एसईसीसी 2011 और राष्ट्रीय खाद्य सुरक्षा (NFSA) राशन कार्ड के आधार पर होता है। 70+ वरिष्ठ नागरिकों हेतु समर्पित आयुष्मान वय वंदना कार्ड अलग से उपलब्ध है।',
    benefitAmount_en: '₹5,00,000 / family / year (Cashless Inpatient Hospitalization)',
    benefitAmount_hi: '₹5,00,000 प्रति परिवार / वर्ष (कैशलेस अस्पताल इलाज)',
    whoCanApply_en: 'Families listed in SECC 2011 or holding an active NFSA Ration Card (Antyodaya AAY / Priority PHH). Senior citizens aged 70+ should apply under the dedicated Ayushman Vay Vandana Card.',
    whoCanApply_hi: 'एसईसीसी 2011 सूची में दर्ज अथवा सक्रिय एनएफएसए राशन कार्ड (अंत्योदय AAY / प्राथमिकता PHH) धारक परिवार। 70 वर्ष से अधिक उम्र के बुजुर्ग समर्पित आयुष्मान वय वंदना कार्ड के तहत आवेदन करें।',
    applicationMode: 'Online (beneficiary.nha.gov.in / Ayushman App) & Offline (CSC / Hospital)',
    applicationMode_hi: 'ऑनलाइन (beneficiary.nha.gov.in / आयुष्मान ऐप) और ऑफलाइन (CSC / अस्पताल)',
    bannerImage: '/images/schemes/ayushman-bharat-pmjay-health-card.webp',
    secondaryImage: '/images/schemes/ayushman-bharat-pmjay-en.webp',
    
    whatIsThis_en: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (PM-JAY) is the world’s largest government-financed health assurance scheme. It covers secondary and tertiary hospitalization costs, medicines, diagnostics, surgical packages, ICU charges, and pre/post-hospitalization expenses without any out-of-pocket costs at 28,000+ empanelled public and private hospitals across India.',
    whatIsThis_hi: 'आयुष्मान भारत प्रधानमंत्री जन आरोग्य योजना (PM-JAY) विश्व की सबसे बड़ी सरकारी स्वास्थ्य आश्वासन योजना है। इसके अंतर्गत गंभीर बीमारियों के ऑपरेशन, दवाएं, आईसीयू, जांच और अस्पताल में भर्ती के 3 दिन पहले तथा 15 दिन बाद तक का संपूर्ण खर्च देश के 28,000+ सूचीबद्ध सरकारी और निजी अस्पतालों में 100% कैशलेस कवर होता है।',
    
    benefitsList_en: [
      'Cashless hospital admission covering 1,950+ medical and surgical procedures (cardiac surgery, cancer chemotherapy/radiation, neurosurgery, knee replacement, etc.).',
      'All pre-existing medical conditions covered from Day 1 without any waiting periods or medical checkups.',
      'No cap on family size, gender, or age of family members.',
      '100% Nationwide Portability: an Ayushman card made in Bihar, Jharkhand, UP, or MP is fully honored in empanelled private & govt hospitals in Delhi, Mumbai, or Bengaluru.',
      'Dedicated Senior Citizen Expansion: Eligible seniors aged 70+ receive their own independent ₹5 Lakh Ayushman Vay Vandana Card top-up.'
    ],
    benefitsList_hi: [
      '1,950+ मेडिकल और सर्जिकल प्रक्रियाओं (हार्ट सर्जरी, कैंसर कीमो/रेडियोथेरेपी, न्यूरो, घुटना प्रत्यारोपण) का पूर्ण कैशलेस इलाज।',
      'पुरानी और गंभीर बीमारियां (Pre-existing diseases) पहले दिन से ही बिना किसी वेटिंग पीरियड के कवर होती हैं।',
      'परिवार के सदस्यों की संख्या, आयु या लिंग की कोई सीमा नहीं है।',
      'देशव्यापी 100% पोर्टेबिलिटी: बिहार, झारखंड, यूपी या एमपी का बना कार्ड दिल्ली, मुंबई या हैदराबाद के बड़े निजी व सरकारी अस्पतालों में भी मान्य है।',
      'वरिष्ठ नागरिक विशेष विस्तार: 70 वर्ष से अधिक उम्र के बुजुर्गों के लिए पारिवारिक सीमा से अलग समर्पित ₹5 लाख का आयुष्मान वय वंदना कार्ड उपलब्ध है।'
    ],
    
    eligibility: {
      eligibleIf_en: [
        'Family name is included in the Socio-Economic Caste Census (SECC 2011) database.',
        'Family holds an active Antyodaya Anna Yojana (AAY) or Priority Household (PHH) Ration Card in participating states.',
        'Family is enrolled under recognized state-sponsored health insurance convergence programs.',
        'Registered construction workers (BOCW) in state-specific linked implementations.'
      ],
      eligibleIf_hi: [
        'परिवार का नाम सामाजिक-आर्थिक जाति जनगणना (SECC 2011) की सूची में दर्ज हो।',
        'परिवार के पास अंत्योदय (AAY) या प्राथमिकता राशन कार्ड (PHH/लाल-पीला कार्ड) उपलब्ध हो।',
        'राज्य सरकार द्वारा संचालित स्वास्थ्य बीमा अभिसरण योजनाओं के तहत पंजीकृत परिवार।',
        'कई राज्यों में पंजीकृत निर्माण श्रमिक (BOCW कार्डधारक)।'
      ],
      notEligibleIf_en: [
        'Families paying income tax or holding government employee insurance (CGHS/ECHS) under general family quota.',
        'Households owning motorized 3/4-wheeler fishing boats or mechanized agricultural equipment (under general rural criteria).',
        'Citizens who already hold corporate health insurance and are not in SECC/Ration card database.'
      ],
      notEligibleIf_hi: [
        'सामान्य पारिवारिक कोटे में आयकरदाता या सरकारी स्वास्थ्य योजना (CGHS/ECHS) के लाभार्थी परिवार।',
        'सामान्य ग्रामीण मानकों में चार पहिया वाहन या बड़े यंत्रीकृत उपकरण वाले परिवार।',
        'जो परिवार एसईसीसी अथवा राज्य राशन कार्ड सूची में शामिल नहीं हैं।'
      ]
    },
    
    requiredDocuments_en: [
      'Aadhaar Card of each family member (mandatory for e-KYC and authentication)',
      'Ration Card / Family Samagra ID / SECC Family Reference Number',
      'Active Mobile number linked to Aadhaar for OTP verification',
      'Age proof for 70+ Senior Citizen Card (Aadhaar Card date of birth is sufficient)'
    ],
    requiredDocuments_hi: [
      'परिवार के सभी सदस्यों का आधार कार्ड (ई-केवाईसी व पहचान सत्यापन हेतु अनिवार्य)',
      'राशन कार्ड / परिवार समग्र आईडी / एसईसीसी संदर्भ विवरण',
      'आधार से लिंक चालू मोबाइल नंबर (ओटीपी सत्यापन हेतु)',
      '70+ बुजुर्ग कार्ड हेतु आयु प्रमाण के लिए आधार कार्ड'
    ],
    
    howToApply_en: [
      'Visit the official National Health Authority Beneficiary Portal at beneficiary.nha.gov.in or download the "Ayushman App" from Google Play Store.',
      'Select "Beneficiary" login mode, enter your 10-digit mobile number, and authenticate via OTP.',
      'Select your State, Scheme (PMJAY), District, and Search by (Aadhaar Number, Family ID, or Ration Card Number).',
      "If your family members appear in the list, click \"Action / e-KYC\" beside the person's name.",
      'Authenticate identity using Aadhaar OTP, Face Auth (in Ayushman App), or Fingerprint, and capture a live photograph.',
      'Once verified, your Ayushman Card will be approved instantly and available for PDF download on your smartphone.',
      'Alternatively, visit any empanelled Government/Private Hospital (Ayushman Mitra desk) or nearest CSC center for instant offline creation.'
    ],
    howToApply_hi: [
      'राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA) के आधिकारिक पोर्टल beneficiary.nha.gov.in पर जाएं या प्ले स्टोर से "Ayushman App" डाउनलोड करें।',
      '"Beneficiary" विकल्प चुनें, अपना मोबाइल नंबर दर्ज करें और प्राप्त ओटीपी से लॉगिन करें।',
      'अपना राज्य, योजना (PMJAY), जिला चुनें और सर्च में आधार नंबर या राशन कार्ड नंबर दर्ज करें।',
      'सूची में नाम आते ही सदस्य के नाम के आगे "e-KYC" बटन पर क्लिक करें।',
      'आधार ओटीपी या फेस ऑथेंटिकेशन से सत्यापन करें और कैमरे से लाइव फोटो खींचें।',
      'सत्यापन पूरा होते ही आयुष्मान कार्ड तुरंत अप्रूव हो जाएगा और आप इसका डिजिटल पीडीएफ कार्ड डाउनलोड कर सकते हैं।',
      'ऑफलाइन बनवाने के लिए किसी भी पैनलबद्ध अस्पताल के "आयुष्मान मित्र" काउंटर या सीएससी (CSC) केंद्र पर जाएं।'
    ],
    
    statusCheckGuide_en: 'To check your Ayushman Card status: 1. Visit beneficiary.nha.gov.in. 2. Login as Beneficiary with your mobile OTP. 3. Enter your Aadhaar Number to see card status (Approved, Pending, or e-KYC Required) for all family members. Empanelled hospital directory is available at hospitals.pmjay.gov.in.',
    statusCheckGuide_hi: 'अपना आयुष्मान कार्ड स्टेटस देखने के लिए: 1. beneficiary.nha.gov.in पर जाएं। 2. मोबाइल ओटीपी से "Beneficiary" मोड में लॉगिन करें। 3. अपना आधार नंबर दर्ज करें। यहां परिवार के सभी सदस्यों के कार्ड का लाइव स्टेटस (स्वीकृत, लंबित या ई-केवाईसी आवश्यक) दिखाई देगा। पैनलबद्ध अस्पतालों की सूची hospitals.pmjay.gov.in पर देखें।',
    officialStatusUrl: 'https://beneficiary.nha.gov.in',
    
    commonProblems_en: [
      {
        problem: 'Name found in list but e-KYC photo mismatch error',
        solution: 'Capture a clear live photo against a plain background in bright lighting, or update your photograph at the nearest Aadhaar Seva Kendra, then retry on the portal.'
      },
      {
        problem: 'Empanelled hospital refuses to admit patient or demands money',
        solution: 'Immediately call the National Health Authority 24x7 Toll-Free Grievance Helpline at 14555 or 1800-111-565, or report to the Ayushman Mitra desk at the hospital.'
      },
      {
        problem: 'Aadhaar OTP is not received during e-KYC',
        solution: 'Use the "Face Auth" feature in the official Ayushman App (requires Aadhaar FaceRD app) or visit a CSC Center for biometric fingerprint e-KYC.'
      }
    ],
    commonProblems_hi: [
      {
        problem: 'सूची में नाम है लेकिन ई-केवाईसी में फोटो मैच नहीं हो रहा',
        solution: 'अच्छी रोशनी में सादे बैकग्राउंड पर दोबारा साफ लाइव फोटो खींचें या नजदीकी आधार केंद्र पर फोटो अपडेट कराकर पोर्टल पर पुनः प्रयास करें।'
      },
      {
        problem: 'सूचीबद्ध अस्पताल आयुष्मान कार्ड पर इलाज देने से मना करे या पैसे मांगे',
        solution: 'तुरंत 24x7 राष्ट्रीय टोल-फ्री हेल्पलाइन 14555 या 1800-111-565 पर शिकायत दर्ज कराएं अथवा अस्पताल में तैनात "आयुष्मान मित्र" से संपर्क करें।'
      },
      {
        problem: 'ई-केवाईसी करते समय आधार ओटीपी नहीं आ रहा',
        solution: 'मोबाइल में "Ayushman App" और "Aadhaar FaceRD" ऐप डाउनलोड कर चेहरा स्कैन (Face Auth) से e-KYC करें, या सीएससी सेंटर पर फिंगरप्रिंट से कराएं।'
      }
    ],
    
    faqs_en: [
      {
        q: 'How to apply for an Ayushman Card online and download the PDF on mobile?',
        a: 'Visit beneficiary.nha.gov.in or download the "Ayushman App". Login as a Beneficiary using your mobile OTP. Search by Aadhaar number or Ration Card, complete the instant Aadhaar OTP or Face Auth e-KYC, and download your PVC-format Ayushman Card PDF immediately.'
      },
      {
        q: 'Is the Ayushman Card valid in private hospitals? Does it cover private care?',
        a: 'Yes! Ayushman Card is valid in over 28,000+ empanelled private and government hospitals across India. Treatments including heart surgery, cancer chemotherapy, neurosurgery, joint replacement, ICU stays, tests, and medicines are 100% cashless without any payment.'
      },
      {
        q: 'What is the Ayushman Vaya Vandana Card for senior citizens aged 70 and above?',
        a: 'The Government of India has extended universal Ayushman Bharat coverage to ALL citizens aged 70 years and above, irrespective of their income or economic status. Eligible seniors receive a distinct Ayushman Vaya Vandana Card with an exclusive ₹5 Lakh annual cashless hospital cover. Check our dedicated Senior Citizen Ayushman Card 70+ guide for step-by-step online application, portal links, and instructions on how to add a senior to an existing family card.'
      },
      {
        q: 'Is ABHA Card and Ayushman Card the same thing?',
        a: 'No, they are different. An ABHA Card (Ayushman Bharat Health Account) is a 14-digit digital health ID used as a digital locker for medical records and test reports. An Ayushman Card (PM-JAY) provides actual ₹5 Lakh free hospitalization insurance cover.'
      },
      {
        q: 'How to check Ayushman Card eligibility using Aadhaar Card or mobile number?',
        a: 'Go to beneficiary.nha.gov.in, log in with mobile OTP, and select Search by Aadhaar Number. If your name appears with your family details, you are eligible and can generate your card immediately.'
      },
      {
        q: 'How to find the list of empanelled hospitals accepting Ayushman Card near me?',
        a: 'Visit hospitals.pmjay.gov.in or open the Ayushman App. Select your State, District, Hospital Type (Private / Public), and Medical Specialty (Cardiology, Oncology, Orthopedics) to see nearby empaneled hospitals with contact numbers.'
      },
      {
        q: 'Is the Ayushman Card valid across all states in India (Portability)?',
        a: 'Yes, PM-JAY offers 100% nationwide portability. A card issued in any state (e.g., Bihar, Jharkhand, UP, MP, Rajasthan) is legally accepted in top empanelled hospitals across metro cities including Delhi, Mumbai, Kolkata, Chennai, and Bengaluru.'
      },
      {
        q: 'What is the official toll-free helpline number for Ayushman Bharat (PM-JAY)?',
        a: 'The official 24x7 National Health Authority toll-free helpline numbers are 14555 and 1800-111-565 for card generation help, hospital issues, or complaint lodging.'
      }
    ],
    faqs_hi: [
      {
        q: 'आयुष्मान कार्ड मोबाइल से ऑनलाइन कैसे बनाएं और PDF कार्ड कैसे डाउनलोड करें?',
        a: 'आधिकारिक पोर्टल beneficiary.nha.gov.in पर जाएं या "Ayushman App" डाउनलोड करें। मोबाइल ओटीपी से "Beneficiary" मोड में लॉगिन करें। आधार नंबर या राशन कार्ड से नाम खोजें, आधार ओटीपी या फेस ऑथ (Face Auth) से e-KYC पूरा करें और तुरंत अपना आयुष्मान डिजिटल कार्ड PDF डाउनलोड करें।'
      },
      {
        q: 'क्या आयुष्मान कार्ड प्राइवेट (निजी) अस्पतालों में भी मान्य है?',
        a: 'हाँ! आयुष्मान कार्ड देश भर के 28,000 से अधिक सूचीबद्ध प्राइवेट और सरकारी अस्पतालों में पूरी तरह मान्य है। हार्ट सर्जरी, कैंसर का इलाज, न्यूरोसर्जरी, डायलिसिस, घुटना प्रत्यारोपण, आईसीयू और दवाइयों सहित 1,950+ बीमारियों का पूरा इलाज 100% कैशलेस और मुफ्त होता है।'
      },
      {
        q: '70 वर्ष या उससे अधिक उम्र के बुजुर्गों के लिए आयुष्मान वय वंदना कार्ड क्या है?',
        a: 'केंद्र सरकार ने 70 वर्ष और उससे अधिक आयु के सभी भारतीय वरिष्ठ नागरिकों के लिए आय सीमा की कोई भी शर्त हटाकर ₹5 लाख का मुफ्त स्वास्थ्य कवर शुरू किया है। इसके तहत बुजुर्गों को एक अलग "आयुष्मान वय वंदना कार्ड" मिलता है, जिसमें ₹5 लाख का अलग टॉप-अप कवर होता है। ऑनलाइन अप्लाई करने और पुराने कार्ड में नाम जोड़ने की पूरी विधि के लिए हमारा समर्पित "सीनियर सिटीजन आयुष्मान कार्ड 70+" गाइड देखें।'
      },
      {
        q: 'क्या आभा कार्ड (ABHA Card) और आयुष्मान कार्ड (Ayushman Card) एक ही हैं?',
        a: 'नहीं, दोनों बिल्कुल अलग हैं। आभा कार्ड (ABHA) केवल 14 अंकों की डिजिटल हेल्थ आईडी है जिसमें आपके मेडिकल रिकॉर्ड और जांच रिपोर्ट सुरक्षित रहती हैं। जबकि आयुष्मान कार्ड (PM-JAY) एक स्वास्थ्य बीमा कार्ड है जिससे अस्पताल में ₹5 लाख तक का मुफ्त इलाज मिलता है।'
      },
      {
        q: 'आधार कार्ड या मोबाइल नंबर से आयुष्मान कार्ड की पात्रता कैसे चेक करें?',
        a: 'वेबसाइट beneficiary.nha.gov.in पर जाएं, मोबाइल नंबर से लॉगिन करें और "Search by Aadhaar Number" चुनें। यदि आपका और आपके परिवार का नाम लिस्ट में दिखता है, तो आप तुरंत e-KYC करके अपना कार्ड बना सकते हैं।'
      },
      {
        q: 'नजदीकी आयुष्मान पैनल वाले प्राइवेट और सरकारी अस्पतालों की सूची कैसे देखें?',
        a: 'hospitals.pmjay.gov.in पर जाएं या आयुष्मान ऐप खोलें। अपना राज्य, जिला, अस्पताल का प्रकार (प्राइवेट/सरकारी) और बीमारी की स्पेशलिटी चुनें। आपके शहर के सभी पैनलबद्ध अस्पतालों की सूची और उनके फोन नंबर स्क्रीन पर आ जाएंगे।'
      },
      {
        q: 'क्या आयुष्मान कार्ड देश के किसी भी राज्य में चल सकता है (पोर्टेबिलिटी)?',
        a: 'हाँ, आयुष्मान भारत योजना 100% देशव्यापी पोर्टेबल है। बिहार, झारखंड, यूपी, एमपी या राजस्थान का बना कार्ड दिल्ली, मुंबई, हैदराबाद, कोलकाता या बेंगलुरु के किसी भी पैनलबद्ध अस्पताल में पूरी तरह स्वीकार किया जाता है।'
      },
      {
        q: 'आयुष्मान भारत (PM-JAY) का आधिकारिक टोल-फ्री हेल्पलाइन नंबर क्या है?',
        a: 'आयुष्मान भारत की आधिकारिक 24x7 राष्ट्रीय टोल-फ्री हेल्पलाइन 14555 एवं 1800-111-565 है। कार्ड बनवाने में मदद, अस्पताल द्वारा मना किए जाने या किसी भी शिकायत हेतु इस नंबर पर संपर्क किया जा सकता है।'
      }
    ],
    
    officialSources: [
      {
        name: 'National Health Authority (NHA) Beneficiary Portal',
        authority: 'Ministry of Health and Family Welfare, Govt. of India',
        url: 'https://beneficiary.nha.gov.in',
        verificationDate: 'November 2026'
      },
      {
        name: 'PM-JAY Official Portal',
        authority: 'Government of India',
        url: 'https://pmjay.gov.in',
        verificationDate: 'November 2026'
      }
    ],
    keywords: [
      'ayushman card', 'pmjay', 'ayushman bharat', 'ayushman bharat yojana', 'ayushman card online',
      'ayushman card apply', 'ayushman card online apply', 'ayushman card apply online',
      'ayushman bharat health card', 'ayushman card login', 'ayushman bharat login',
      'pmjay website', 'pmjay portal', 'pmjay full form', 'ayushman bharat pradhan mantri jan arogya yojana',
      'ayushman card download', 'download ayushman card', 'ayushman card download pdf',
      'ayushman bharat health card download', 'ayushman card download pdf by mobile number',
      'how to download ayushman card', 'how to download ayushman card online', 'ayushman card kaise download karen',
      'how to apply for ayushman card', 'ayushman card kaise banaen', 'ayushman card kaise banaye',
      'ayushman card kaise banta hai', 'how to make ayushman card', 'how to make ayushman card online',
      'ayushman card kaise banvaen', 'ayushman card kaise banega', 'how to get ayushman card',
      'ayushman card apply online process', 'ayushman card online registration', 'register for ayushman card',
      'ayushman card eligibility', 'ayushman card eligibility check', 'ayushman card check',
      'who is eligible for ayushman card', 'who can make ayushman card', 'am i eligible for pmjay',
      'pmjay beneficiary list', 'ayushman card beneficiary', 'pmjay id search',
      'ayushman card hospital list', 'ayushman bharat hospital list near me', 'is ayushman card valid in private hospital',
      'can ayushman card be used in private hospital', 'which hospital accept ayushman card',
      'ayushman card benefits', 'free hospital treatment 5 lakh',
      'ayushman 70 plus senior citizen', 'vaya vandana card', 'ayushman vay vandana card online apply',
      'is abha card and ayushman card same', 'abha card vs ayushman card', 'golden card',
      'आयुष्मान कार्ड', 'आयुष्मान भारत', 'आयुष्मान कार्ड ऑनलाइन अप्लाई', 'आयुष्मान कार्ड डाउनलोड PDF',
      'आयुष्मान कार्ड कैसे बनाएं', 'आयुष्मान कार्ड पात्रता', 'आयुष्मान कार्ड लिस्ट', 'आयुष्मान भारत योजना 2026',
      'आयुष्मान वय वंदना कार्ड 70 प्लस', 'गोल्डन कार्ड डाउनलोड', 'फ्री ₹5 लाख इलाज'
    ],
    metaDescription_en: 'Every Indian aged 70 or above can now get Ayushman cover, whatever the income. See who qualifies, how to apply with Aadhaar, and how to download your card PDF.',
    metaDescription_hi: 'आयुष्मान भारत PM-JAY योजना की पात्रता, प्रति परिवार ₹5 लाख सालाना मुफ्त इलाज, जरूरी दस्तावेज और हेल्पलाइन 14555 की पूरी जानकारी। सत्यापित नवंबर 2026.'
  },
  {
    id: 'jharkhand-maiya-samman',
    slug: 'jharkhand-mukhyamantri-maiya-samman-yojana',
    title_en: "Jharkhand Maiya Samman Yojana 2026: ₹2,500 Payment, Status & Eligibility",
    seoTitle_en: "Maiya Samman Yojana: ₹2,500 Payment Status & Eligibility",
    title_hi: "मंईयां सम्मान योजना 2026: ₹2,500 भुगतान स्टेटस, पात्रता व बैंक सीडिंग",
    seoTitle_hi: "मंईयां सम्मान योजना 2026: ₹2,500 किस्त स्टेटस, लिस्ट व बैंक सीडिंग",
    shortTitle_en: 'Jharkhand Maiya Samman Yojana',
    shortTitle_hi: 'मुख्यमंत्री मंईयां सम्मान योजना (झारखंड)',
    category: 'women',
    state: 'jharkhand',
    stateLabel_en: 'Jharkhand State',
    stateLabel_hi: 'झारखंड राज्य',
    status: 'Updated',
    lastVerified: "December 17, 2026",
    
    benefitSummary_en: "Direct monthly financial assistance of ₹2,500 (₹30,000 a year) transferred by DBT to eligible women in Jharkhand who have completed 18 years and are below 50. The scheme is run by the Women, Child Development and Social Security Department.",
    benefitSummary_hi: "झारखंड की 18 वर्ष पूरी और 50 वर्ष से कम उम्र की पात्र महिलाओं के बैंक खाते में ₹2,500 प्रतिमाह (सालाना ₹30,000) सीधे DBT द्वारा भेजे जाते हैं।",
    benefitAmount_en: "₹2,500 per month (₹30,000 a year, DBT)",
    benefitAmount_hi: "₹2,500 प्रतिमाह (सालाना ₹30,000, सीधा DBT)",
    whoCanApply_en: "Women residents of Jharkhand who have completed 18 years and are below 50, with an Aadhaar card, their own single Aadhaar-linked bank account and a family ration card (Antyodaya yellow, priority pink, K-Oil white or green).",
    whoCanApply_hi: "झारखंड की 18 वर्ष पूरी और 50 वर्ष से कम उम्र की निवासी महिलाएं, जिनके पास आधार कार्ड, अपने नाम का आधार-लिंक्ड एकल बैंक खाता और परिवार का राशन कार्ड (अंत्योदय पीला/प्राथमिकता गुलाबी/के-ऑयल सफेद/हरा) हो।",
    applicationMode: "Offline — camps and Block/Circle offices (no public online application)",
    applicationMode_hi: "ऑफलाइन — शिविर व प्रखंड/अंचल कार्यालय (सार्वजनिक ऑनलाइन आवेदन नहीं)",
    bannerImage: '/images/schemes/jharkhand-maiya-samman.webp',
    
    whatIsThis_en: "Mukhyamantri Maiya Samman Yojana (JMMSY) is a flagship women empowerment scheme of the Government of Jharkhand. It pays ₹2,500 per month (₹30,000 a year) by Direct Benefit Transfer (DBT) to eligible women who have completed 18 years and are below 50. Applications are taken free of cost through camps held by the district and block administration and at block/circle offices. The payment goes only into the woman’s own single Aadhaar-linked bank account.",
    whatIsThis_hi: "मुख्यमंत्री मंईयां सम्मान योजना (JMMSY) झारखंड सरकार की प्रमुख महिला सशक्तिकरण योजना है। इसके तहत 18 वर्ष पूरी और 50 वर्ष से कम उम्र की पात्र महिलाओं को प्रति माह ₹2,500 (सालाना ₹30,000) सीधे DBT द्वारा मिलते हैं। आवेदन जिला व प्रखंड प्रशासन द्वारा लगाए जाने वाले शिविरों और प्रखंड/अंचल कार्यालयों में निःशुल्क लिए जाते हैं। भुगतान केवल महिला के अपने आधार-लिंक्ड एकल बैंक खाते में आता है।",
    
    benefitsList_en: [
  "₹2,500 per month (₹30,000 a year) credited by Aadhaar DBT to the woman’s own single bank account.",
  "100% Direct Benefit Transfer (DBT), with no middleman deduction.",
  "Applications are taken free of cost through camps held across Jharkhand and at block/circle offices.",
  "Payment is credited in phases; the 27th installment (November 2026) was released from around 17 November 2026.",
  "Bank seeding helps: once the single account is Aadhaar-linked and NPCI-mapped, monthly credits continue without re-applying."
],
    benefitsList_hi: [
  "महिला के अपने एकल बैंक खाते में आधार DBT से ₹2,500 प्रतिमाह (सालाना ₹30,000) सीधे जमा।",
  "100% प्रत्यक्ष लाभ अंतरण (DBT), कोई बिचौलिया या कटौती नहीं।",
  "झारखंड भर में लगाए जाने वाले शिविरों तथा प्रखंड/अंचल कार्यालयों में आवेदन निःशुल्क लिए जाते हैं।",
  "भुगतान चरणबद्ध रूप से जमा होता है; 27वीं किस्त (नवंबर 2026) 17 नवंबर 2026 के आसपास से जारी हुई।",
  "बैंक सीडिंग से फायदा: एकल खाता आधार से लिंक और NPCI-सीडेड होने पर हर महीने बिना दोबारा आवेदन के राशि आती रहती है।"
],
    
    eligibility: {
      eligibleIf_en: [
  "Woman who is a resident of Jharkhand.",
  "Age: 18 years completed and below 50 years.",
  "Aadhaar card of the applicant woman.",
  "Her own single bank account linked with Aadhaar and enabled for DBT.",
  "Family holds an Antyodaya (yellow), priority household (pink), K-Oil (white) or green ration card.",
  "Applicant’s name appears in the eligible ration card and details match Aadhaar and bank records."
],
      eligibleIf_hi: [
  "महिला झारखंड की निवासी हो।",
  "आयु: 18 वर्ष पूरी और 50 वर्ष से कम।",
  "आवेदिका महिला का आधार कार्ड।",
  "महिला का अपने नाम का एकल बैंक खाता, आधार से लिंक और DBT के लिए सक्षम।",
  "परिवार के पास अंत्योदय (पीला), प्राथमिकता (गुलाबी), के-ऑयल (सफेद) या हरा राशन कार्ड हो।",
  "आवेदिका का नाम पात्र राशन कार्ड में दर्ज हो और विवरण आधार व बैंक से मेल खाता हो।"
],
      notEligibleIf_en: [
  "Applicant, her husband, or her father (if unmarried) is a regular, permanent, contractual or honorarium employee, or a pensioner/family pensioner, of central or state government, a PSU, statutory body, local or urban body, or a government-aided institution.",
  "A family member is a current or former MP or MLA.",
  "The family is an income-tax payer.",
  "The applicant holds an EPF account.",
  "The applicant already receives another social security pension from the department.",
  "Age below 18 years or 50 years and above."
],
      notEligibleIf_hi: [
  "आवेदिका, उसका पति, या अविवाहित होने पर पिता केंद्र/राज्य सरकार, PSU, सांविधिक निकाय, स्थानीय या नगर निकाय, या सरकारी सहायता प्राप्त संस्थान में नियमित, स्थायी, संविदा या मानदेय कर्मचारी, या पेंशनर/पारिवारिक पेंशनर हो।",
  "परिवार का कोई सदस्य वर्तमान या पूर्व सांसद/विधायक हो।",
  "परिवार आयकरदाता हो।",
  "आवेदिका EPF धारक हो।",
  "आवेदिका विभाग से पहले से दूसरी सामाजिक सुरक्षा पेंशन ले रही हो।",
  "उम्र 18 वर्ष से कम या 50 वर्ष या अधिक हो।"
]
    },
    
    requiredDocuments_en: [
  "Aadhaar card of the applicant woman.",
  "Eligible ration card (Antyodaya yellow, priority pink, K-Oil white or green) with the woman’s name.",
  "Passbook of her own single bank account linked with Aadhaar (DBT enabled).",
  "Active mobile number.",
  "Acknowledgement receipt with the application number (collect at the camp)."
],
    requiredDocuments_hi: [
  "आवेदिका महिला का आधार कार्ड।",
  "पात्र राशन कार्ड (अंत्योदय पीला, प्राथमिकता गुलाबी, के-ऑयल सफेद या हरा) जिसमें महिला का नाम हो।",
  "अपने नाम के आधार-लिंक्ड एकल बैंक खाते की पासबुक (DBT सक्षम)।",
  "सक्रिय मोबाइल नंबर।",
  "आवेदन नंबर वाली पावती रसीद (शिविर में लें)।"
],
    
    howToApply_en: [
  "Step 1: When a camp is announced by your district/block administration, go to the camp or the Block/Circle office with Aadhaar, the eligible ration card and your Aadhaar-linked bank passbook.",
  "Step 2: Check that you are 18 or above and below 50, the ration card is in your family’s name, and your single bank account is Aadhaar-linked and DBT-enabled.",
  "Step 3: The camp operator enters your form online free of cost. No fee is charged for the form or for entering it.",
  "Step 4: Give your Aadhaar and ration card for verification. If your name or details differ, correct them at the block supply office or camp first.",
  "Step 5: Collect the acknowledgement receipt with the application number. Keep it safe; you need it to ask about status at the block/CDPO office. There is no fixed last date for applying."
],
    howToApply_hi: [
  "चरण 1: आपके जिला/प्रखंड प्रशासन द्वारा शिविर की घोषणा होने पर आधार, पात्र राशन कार्ड और आधार-लिंक्ड बैंक पासबुक लेकर शिविर या प्रखंड/अंचल कार्यालय जाएं।",
  "चरण 2: जांचें कि आपकी उम्र 18 वर्ष पूरी और 50 वर्ष से कम है, राशन कार्ड परिवार के नाम पर है, और आपका एकल बैंक खाता आधार से लिंक व DBT-सक्षम है।",
  "चरण 3: शिविर ऑपरेटर आपका फॉर्म ऑनलाइन निःशुल्क भरता है। फॉर्म या उसकी प्रविष्टि के लिए कोई शुल्क नहीं लगता।",
  "चरण 4: सत्यापन के लिए आधार और राशन कार्ड दें। नाम या विवरण में अंतर हो तो पहले प्रखंड आपूर्ति कार्यालय या शिविर में सुधार कराएं।",
  "चरण 5: आवेदन नंबर वाली पावती रसीद जरूर लें। इसे संभालकर रखें; प्रखंड/CDPO कार्यालय में स्टेटस पूछने के लिए इसकी जरूरत होती है। आवेदन की कोई स्थायी अंतिम तिथि नहीं है।"
],
    
    statusCheckGuide_en: "How to check your Jharkhand Mukhyamantri Maiya Samman Yojana (JMMSY) payment and DBT status:\n\n1. No public online status check: The official portal mmmsy.jharkhand.gov.in has only Operator Login and Official Login. There is no public payment-status page for beneficiaries.\n\n2. Acknowledgement receipt at the Block/Circle office: Take the acknowledgement receipt with the application number and your Aadhaar to the Block Development Office (BDO) or Circle Office that accepted your form, or to the CDPO office. Officials can check the beneficiary record there.\n\n3. Bank passbook and SMS: Payments are made by Aadhaar DBT into your single bank account. Check your passbook, mini statement or bank SMS for the ₹2,500 credit.\n\n4. Bank Aadhaar-NPCI seeding: Most pending or returned payments are because the account is not Aadhaar-seeded in NPCI, is a joint account, or the name differs. Visit your bank branch with Aadhaar and submit the seeding / DBT consent form.\n\n5. Helpline: Toll-free 1800-890-0215.",
    statusCheckGuide_hi: "मंईयां सम्मान योजना (JMMSY) का पेमेंट और DBT स्टेटस कैसे जांचें:\n\n1. सार्वजनिक ऑनलाइन स्टेटस नहीं: आधिकारिक पोर्टल mmmsy.jharkhand.gov.in पर केवल Operator Login और Official Login हैं। लाभार्थियों के लिए सार्वजनिक पेमेंट स्टेटस पेज नहीं है।\n\n2. प्रखंड/अंचल कार्यालय में पावती रसीद: आवेदन नंबर वाली पावती रसीद और आधार लेकर उस प्रखंड विकास कार्यालय (BDO) या अंचल कार्यालय जाएं जहां फॉर्म जमा हुआ था, अथवा CDPO कार्यालय जाएं। अधिकारी वहां लाभार्थी रिकॉर्ड देख सकते हैं।\n\n3. बैंक पासबुक और SMS: राशि आधार DBT से आपके एकल बैंक खाते में आती है। पासबुक, मिनी स्टेटमेंट या बैंक SMS में ₹2,500 का क्रेडिट देखें।\n\n4. बैंक आधार-NPCI सीडिंग: ज्यादातर पेंडिंग या वापस हुए भुगतानों का कारण खाता NPCI में आधार-सीडेड न होना, संयुक्त खाता होना, या नाम में अंतर है। आधार लेकर बैंक शाखा जाएं और सीडिंग / DBT सहमति फॉर्म जमा करें।\n\n5. हेल्पलाइन: टोल-फ्री 1800-890-0215।",
    officialStatusUrl: "https://mmmsy.jharkhand.gov.in",
    
    commonProblems_en: [
  {
    "problem": "Form submitted but monthly DBT payment not credited to bank account",
    "solution": "Most payment failures happen because the bank account is not Aadhaar-seeded in NPCI, is a joint account, or the name differs from Aadhaar. Visit your bank branch with Aadhaar and submit the seeding / DBT mandate form, or open a single DBT-enabled account at a bank or India Post Payments Bank (IPPB)."
  },
  {
    "problem": "Name in Ration Card differs from Aadhaar Card spelling",
    "solution": "Get the name corrected at your Block Supply Office (BSO) or camp with a supporting document or affidavit, so that Aadhaar, ration card and bank records match."
  },
  {
    "problem": "Application rejected during verification",
    "solution": "Visit your Block CDPO office and ask for the exact reason (age, bank seeding, document mismatch, or an exclusion rule such as government job or income tax). Fix it and request re-verification at the next camp or at the block office. Call 1800-890-0215 for help."
  }
],
    commonProblems_hi: [
  {
    "problem": "फॉर्म जमा हो चुका है पर खाते में ₹2,500 नहीं आए",
    "solution": "ज्यादातर मामलों में बैंक खाता NPCI में आधार-सीडेड न होना, संयुक्त खाता होना, या नाम में अंतर होना कारण है। आधार लेकर बैंक शाखा जाएं और सीडिंग / DBT मैंडेट फॉर्म जमा करें, या किसी बैंक या डाकघर (IPPB) में एकल DBT खाता खुलवाएं।"
  },
  {
    "problem": "राशन कार्ड और आधार कार्ड में नाम की स्पेलिंग में अंतर है",
    "solution": "प्रखंड आपूर्ति कार्यालय (BSO) या शिविर में सहायक दस्तावेज या शपथ पत्र देकर नाम सुधार कराएं, ताकि आधार, राशन कार्ड और बैंक रिकॉर्ड मेल खाएं।"
  },
  {
    "problem": "आवेदन सत्यापन के दौरान रिजेक्ट हो गया है",
    "solution": "अपने प्रखंड CDPO कार्यालय जाकर अस्वीकृति का सही कारण पूछें (उम्र, बैंक सीडिंग, दस्तावेज में अंतर, या सरकारी नौकरी/आयकर जैसा अपात्रता नियम)। उसे ठीक कराकर अगले शिविर या प्रखंड कार्यालय में दोबारा सत्यापन कराएं। सहायता के लिए 1800-890-0215 पर कॉल करें।"
  }
],
    
    faqs_en: [
  {
    "q": "When will the next installment of Maiya Samman Yojana be credited?",
    "a": "The 27th installment (November 2026) was credited in phases from around 17 November 2026. The 28th installment (December 2026) had no official date as of 17 December 2026. Reports about payment before Christmas are not an official announcement. Check your bank passbook/SMS or call the helpline 1800-890-0215."
  },
  {
    "q": "How to check Maiya Samman Yojana payment and DBT status?",
    "a": "There is no public online status portal. mmmsy.jharkhand.gov.in has only Operator Login and Official Login. Check your bank passbook or SMS, or take your acknowledgement receipt and Aadhaar to the Block Development Office / Circle Office that accepted your form, or to the CDPO office. Helpline: 1800-890-0215."
  },
  {
    "q": "How much does Maiya Samman Yojana pay now?",
    "a": "Eligible women get ₹2,500 per month (₹30,000 a year) by DBT. The scheme started at ₹1,000 and was later raised to ₹2,500; the enhanced amount is now being paid in the monthly installments."
  },
  {
    "q": "What should you do if your Acknowledgement Slip is lost?",
    "a": "Carry your original Aadhaar card and ration card to your Block Development Office (BDO) or CDPO office. Officials can find your record in the beneficiary list using your Aadhaar number or name."
  },
  {
    "q": "How do I get the form and apply for Maiya Samman Yojana?",
    "a": "Applications are taken free of cost through camps held by the district/block administration and at block and circle offices. Carry Aadhaar, the eligible ration card and your Aadhaar-linked bank passbook. The camp operator enters the form online and you should collect the acknowledgement receipt with the application number. There is no fixed last date."
  },
  {
    "q": "Who is eligible to receive benefits under Maiya Samman Yojana?",
    "a": "A woman resident of Jharkhand who has completed 18 years and is below 50, has an Aadhaar card and her own single Aadhaar-linked bank account, and whose family holds an Antyodaya (yellow), priority household (pink), K-Oil (white) or green ration card. Families with a government employee or pensioner (self, husband, or father if unmarried), an MP/MLA, an income-tax payer, an EPF holder, or a woman already drawing another social security pension from the department are not eligible."
  },
  {
    "q": "Why was my Maiya Samman application rejected or payment stopped?",
    "a": "Common reasons are an unseeded or joint bank account, name mismatch between Aadhaar and the ration card, age below 18 or 50 and above, or an exclusion rule such as a government job or pension in the family, income tax, MP/MLA in the family, EPF, or another social security pension. Fix the bank seeding, get the name corrected at the block supply office or camp, and ask at the CDPO desk."
  },
  {
    "q": "What is the official helpline number for Maiya Samman Yojana?",
    "a": "Toll-free helpline: 1800-890-0215. You can also visit your Block Development Office (BDO) or CDPO office for a pending payment or rejected form."
  }
],
    faqs_hi: [
  {
    "q": "मंईयां सम्मान योजना की अगली किस्त कब आएगी?",
    "a": "27वीं किस्त (नवंबर 2026) 17 नवंबर 2026 के आसपास से चरणबद्ध रूप से जमा हुई। 28वीं किस्त (दिसंबर 2026) की 17 दिसंबर 2026 तक कोई आधिकारिक तारीख घोषित नहीं थी। क्रिसमस से पहले भुगतान की रिपोर्टें आधिकारिक घोषणा नहीं हैं। अपनी बैंक पासबुक/SMS देखें या हेल्पलाइन 1800-890-0215 पर कॉल करें।"
  },
  {
    "q": "मंईयां सम्मान योजना का पेमेंट और DBT स्टेटस कैसे चेक करें?",
    "a": "सार्वजनिक ऑनलाइन स्टेटस पोर्टल नहीं है। mmmsy.jharkhand.gov.in पर केवल Operator Login और Official Login हैं। बैंक पासबुक या SMS देखें, या पावती रसीद व आधार लेकर उस प्रखंड/अंचल कार्यालय जाएं जहां फॉर्म जमा हुआ था, अथवा CDPO कार्यालय जाएं। हेल्पलाइन: 1800-890-0215।"
  },
  {
    "q": "मंईयां सम्मान योजना में अब कितने पैसे मिलते हैं?",
    "a": "पात्र महिलाओं को DBT से हर महीने ₹2,500 (सालाना ₹30,000) मिलते हैं। योजना ₹1,000 से शुरू हुई थी और बाद में राशि ₹2,500 की गई; बढ़ी हुई राशि अब मासिक किस्तों में दी जा रही है।"
  },
  {
    "q": "पावती रसीद (Acknowledgement Slip) खो जाने पर क्या करें?",
    "a": "मूल आधार कार्ड और राशन कार्ड लेकर अपने प्रखंड विकास कार्यालय (BDO) या CDPO कार्यालय जाएं। अधिकारी आपके आधार नंबर या नाम से लाभार्थी सूची में आपका रिकॉर्ड देख सकते हैं।"
  },
  {
    "q": "मंईयां सम्मान योजना का फॉर्म कैसे मिलेगा और आवेदन कैसे करें?",
    "a": "आवेदन जिला/प्रखंड प्रशासन द्वारा लगाए जाने वाले शिविरों और प्रखंड व अंचल कार्यालयों में निःशुल्क लिए जाते हैं। आधार, पात्र राशन कार्ड और आधार-लिंक्ड बैंक पासबुक लेकर जाएं। शिविर ऑपरेटर फॉर्म ऑनलाइन भरता है और आवेदन नंबर वाली पावती रसीद जरूर लें। कोई स्थायी अंतिम तिथि नहीं है।"
  },
  {
    "q": "मंईयां सम्मान योजना के लिए कौन पात्र है?",
    "a": "झारखंड की निवासी महिला जिसकी उम्र 18 वर्ष पूरी और 50 वर्ष से कम हो, आधार कार्ड और अपने नाम का आधार-लिंक्ड एकल बैंक खाता हो, और परिवार के पास अंत्योदय (पीली), प्राथमिकता (गुलाबी), के-ऑयल (सफेद) या हरी राशन कार्ड हो। जिस परिवार में सरकारी कर्मचारी या पेंशनर (स्वयं, पति, या अविवाहित होने पर पिता), सांसद/विधायक, आयकरदाता, EPF धारक, या विभाग से पहले से दूसरी सामाजिक सुरक्षा पेंशन लेने वाली महिला हो, वह पात्र नहीं है।"
  },
  {
    "q": "आवेदन रिजेक्ट होने या पेमेंट रुकने का क्या कारण हो सकता है?",
    "a": "आम कारण हैं: बैंक खाता आधार/NPCI से सीडेड न होना या संयुक्त खाता होना, आधार और राशन कार्ड में नाम का अंतर, उम्र 18 से कम या 50 या अधिक, या अपात्रता का नियम (परिवार में सरकारी नौकरी/पेंशन, आयकर, सांसद/विधायक, EPF, या दूसरी पेंशन)। बैंक सीडिंग सुधरवाएं, प्रखंड आपूर्ति कार्यालय या शिविर में नाम सुधरवाएं, और CDPO कार्यालय में पूछें।"
  },
  {
    "q": "मंईयां सम्मान योजना का आधिकारिक हेल्पलाइन नंबर क्या है?",
    "a": "टोल-फ्री हेल्पलाइन: 1800-890-0215। पेंडिंग पेमेंट या रिजेक्टेड फॉर्म के लिए अपने प्रखंड विकास कार्यालय (BDO) या CDPO कार्यालय भी जा सकते हैं।"
  }
],
    
    officialSources: [
  {
    "name": "Jharkhand Mukhyamantri Maiya Samman Yojana — official portal",
    "authority": "Women, Child Development and Social Security Department, Government of Jharkhand",
    "url": "https://mmmsy.jharkhand.gov.in",
    "verificationDate": "December 17, 2026"
  }
],
    keywords: [
      'maiya samman yojana',
      'jharkhand maiya samman yojana',
      'mukhyamantri maiya samman yojana',
      'मंईयां सम्मान योजना',
      'मैया सम्मान योजना झारखंड ऑनलाइन अप्लाई',
      'मंईयां सम्मान योजना झारखंड',
      'jmmsy',
      'maiya samman yojana ka paisa kab milega',
      'maiya samman yojana kab milega',
      'maiya samman yojana ka paisa kab aaega',
      'maiya samman yojana paisa kab milega',
      'maiya samman yojana 2500 kab milega',
      'maiya samman yojana next installment date',
      'maiya samman yojana kist kab aayegi',
      'maiya samman yojana 18 kist kab aayegi',
      'maiya samman yojana 16 kist kab aayegi',
      'maiya samman yojana 6th installment date',
      'maiya samman yojana 6 kist kab aayegi',
      'maiya samman yojana 17 kist kab aayegi',
      'maiya samman yojana 19 kist kab aayegi',
      'maiya samman yojana 20 kist kab aayegi',
      'maiya samman yojana 21 kist kab aayegi',
      'मंईयां सम्मान योजना का पैसा कब मिलेगा',
      'मंईयां सम्मान योजना की अगली किस्त कब आएगी',
      'maiya samman yojana status check',
      'maiya samman yojana jharkhand status check',
      'how to check maiya samman yojana status',
      'how to check maiya samman yojana status online',
      'how to check maiya samman yojana payment status',
      'how to check maiya samman yojana dbt status',
      'maiya samman yojana payment status',
      'मंईयां सम्मान योजना स्टेटस चेक',
      'maiya samman yojana online apply',
      'maiya samman yojana online apply 2026',
      'maiya samman yojana online apply last date 2026',
      'maiya samman yojana jharkhand online apply',
      'maiya samman yojana form pdf',
      'maiya samman yojana form pdf download',
      'maiya samman yojana satyapan form pdf download',
      'maiya samman yojana satyapan form 2026',
      'मंईयां सम्मान योजना फॉर्म pdf',
      'maiya samman yojana list',
      'maiya samman yojana list pdf',
      'maiya samman yojana beneficiary list pdf',
      'how to check maiya samman yojana list',
      'maiya samman yojana list check',
      'maiya samman yojana kisko milega',
      'eligibility for maiya samman yojana',
      'documents required for maiya samman yojana',
      'is maiya samman yojana closed',
      'maiya samman yojana helpline number',
      'maiya samman yojana toll free number',
      'what is maiya samman yojana',
      'maiya samman yojana update',
      'maiya samman yojana news',
      'maiya samman yojana news today',
      'maiya samman yojana today news',
      'is maiya samman yojana closed',
      'क्या मंईयां सम्मान योजना बंद हो गई है'
    ],
    metaDescription_en: "Jharkhand Maiya Samman Yojana 2026: ₹2,500 monthly payment, 28th installment status, eligibility, documents, camps, bank seeding and helpline 1800-890-0215.",
    metaDescription_hi: "₹2,500 की किस्त खाते में नहीं आई? कारण बैंक सीडिंग या लिस्ट में नाम हो सकता है। किस्त स्टेटस, पात्रता व हेल्पलाइन 1800-890-0215 की जानकारी।"
  },
  {
    id: 'pm-awas-yojana',
    slug: 'pm-awas-yojana-pmay-housing',
    title_en: 'PM Awas Yojana: Who Gets a Pucca House, How to Apply and Check the List',
    seoTitle_en: 'PM Awas Yojana: Who Gets a Pucca House, Apply & Check List',
    title_hi: 'पीएम आवास योजना: नई ग्रामीण/शहरी लिस्ट में नाम देखें, ₹1.20-₹2.50 लाख व स्टेटस',
    seoTitle_hi: 'पीएम आवास योजना: नई लिस्ट में नाम देखें, ₹2.50 लाख व स्टेटस',
    shortTitle_en: 'PM Awas Yojana (PMAY 2.0)',
    shortTitle_hi: 'प्रधानमंत्री आवास योजना (PMAY)',
    category: 'housing',
    state: 'all-india',
    stateLabel_en: 'Central (All India)',
    stateLabel_hi: 'केंद्र सरकार (अखिल भारतीय)',
    status: 'Updated',
    lastVerified: 'November 18, 2026',
    
    benefitSummary_en: 'Financial grant of ₹1,20,000 (plain areas) to ₹1,30,000 (hilly/NE states) for rural pucca house construction + 90-95 days of MGNREGA wages (₹25,000+) and ₹12,000 toilet grant. PMAY-Urban 2.0 provides interest subsidies and construction grants up to ₹2.5 Lakh.',
    benefitSummary_hi: 'ग्रामीण क्षेत्रों में पक्का मकान बनाने हेतु ₹1,20,000 (मैदानी) से ₹1,30,000 (पहाड़ी/पूर्वोत्तर) की सीधी आर्थिक सहायता, 90-95 दिनों की मनरेगा मजदूरी (₹25,000+) और ₹12,000 शौचालय सहायता। शहरी 2.0 में ₹2.5 लाख तक की ब्याज सब्सिडी व अनुदान।',
    benefitAmount_en: '₹1.2 Lakh to ₹2.5 Lakh grant/subsidy',
    benefitAmount_hi: '₹1.20 लाख से ₹2.50 लाख तक का अनुदान/सब्सिडी',
    whoCanApply_en: 'Homeless households or families living in kutcha, dilapidated houses with no family member in government service.',
    whoCanApply_hi: 'बेघर परिवार या कच्चे/जीर्ण-शीर्ण मकानों में रहने वाले नागरिक जिनके पूरे परिवार में कोई सरकारी नौकरी या पक्का मकान न हो।',
    applicationMode: 'Offline (Gram Panchayat Awaas+ Survey) & Online (pmaymis.gov.in)',
    applicationMode_hi: 'ऑफलाइन (ग्राम पंचायत आवास+ सर्वे) और ऑनलाइन (pmaymis.gov.in)',
    bannerImage: '/images/schemes/pm-awas-yojana.webp',
    
    whatIsThis_en: 'Pradhan Mantri Awas Yojana (PMAY-G & PMAY-U 2.0) is India’s flagship affordable housing mission ensuring that every homeless and kutcha-dwelling family receives a durable, hygienic pucca house equipped with clean tap water, sanitary toilet, electricity connection, and LPG cylinder under central convergent schemes.',
    whatIsThis_hi: 'प्रधानमंत्री आवास योजना (ग्रामीण व शहरी 2.0) भारत सरकार का राष्ट्रीय आवास मिशन है, जिसका उद्देश्य देश के सभी बेघर और कच्चे/टूटे-फूटे मकानों में रहने वाले जरूरतमंद परिवारों को बुनियादी सुविधाओं (शौचालय, नल से जल, बिजली और उज्ज्वला गैस) से युक्त सुरक्षित पक्का मकान उपलब्ध कराना है।',
    
    benefitsList_en: [
      'Direct stage-wise DBT bank transfers pegged to verified geo-tagged physical construction milestones (Plinth, Lintel, Roof level).',
      'Additional 90 to 95 days of unskilled wage employment under MGNREGA credited directly to the beneficiary (approx. ₹20,000–₹25,000).',
      '₹12,000 dedicated financial grant for toilet construction under Swachh Bharat Mission (Grameen).',
      'Free LPG connection under PM Ujjwala Yojana and priority electricity connection under Saubhagya.',
      'PMAY-U 2.0: Up to ₹2.5 Lakh interest subsidy on affordable home loans for EWS/LIG families in urban municipal jurisdictions.'
    ],
    benefitsList_hi: [
      'मकान निर्माण के विभिन्न चरणों (नींव, लिंटेल, छत ढलाई) के पारदर्शी जियो-टैग सत्यापन के बाद सीधे बैंक खाते में DBT किस्तों का भुगतान।',
      'मनरेगा के अंतर्गत 90 से 95 दिनों की अकुशल मजदूरी का अतिरिक्त आर्थिक लाभ (लगभग ₹20,000 से ₹25,000 सीधे खाते में)।',
      'स्वच्छ भारत मिशन के तहत शौचालय निर्माण हेतु ₹12,000 की अलग निःशुल्क सरकारी सहायता।',
      'उज्ज्वला योजना के तहत मुफ्त गैस कनेक्शन और सौभाग्य योजना से निःशुल्क बिजली कनेक्शन।',
      'पीएम आवास शहरी 2.0: मध्यम और निम्न आय वर्ग (EWS/LIG) के परिवारों हेतु होम लोन पर ₹2.50 लाख तक की ब्याज सब्सिडी।'
    ],
    
    eligibility: {
      eligibleIf_en: [
        'Family does not own a pucca house anywhere in India in the name of any family member.',
        'Household living in houses with zero, one, or two rooms with kutcha walls and kutcha roof.',
        'Identified through Awaas+ priority survey database or SECC deprivation criteria.',
        'Landless households deriving a major part of their income from manual casual labor.',
        'Female-headed households, SC/ST, minority, and differently-abled (PwD) families receive special priority.'
      ],
      eligibleIf_hi: [
        'पूरे देश में परिवार के किसी भी सदस्य के नाम पर कोई पक्का मकान पंजीकृत न हो।',
        'परिवार कच्चे छप्पर, मिट्टी या घास-फूस की दीवारों वाले एक या दो कमरों के मकान में रहता हो।',
        'आवास प्लस (Awaas+) आधिकारिक सर्वे या एसईसीसी प्राथमिकता सूची में नाम दर्ज हो।',
        'भूमिहीन परिवार जिनकी आजीविका का मुख्य साधन दिहाड़ी मजदूरी हो।',
        'महिला मुखिया वाले परिवार, अनुसूचित जाति/जनजाति (SC/ST), अल्पसंख्यक और दिव्यांगजन परिवारों को प्राथमिकता।'
      ],
      notEligibleIf_en: [
        'Households owning motorized two/three/four wheelers, motorized fishing boats, or mechanized agricultural equipment like tractors.',
        'Families with any member who is a regular government employee or pays income/professional tax.',
        'Households holding a Kisan Credit Card (KCC) with credit limit of ₹50,000 or above.',
        'Households with any member earning more than ₹15,000 per month.',
        'Families who have previously received housing assistance under Indira Awaas Yojana or PMAY.'
      ],
      notEligibleIf_hi: [
        'जिनके पास मोटरयुक्त दो/तीन/चार पहिया वाहन, नाव या ट्रैक्टर/हार्वेस्टर जैसे कृषि उपकरण हों।',
        'परिवार में कोई भी सदस्य नियमित सरकारी/पीएसयू कर्मचारी हो या आयकर/प्रोफेशनल टैक्स देता हो।',
        '₹50,000 या अधिक की क्रेडिट सीमा वाला किसान क्रेडिट कार्ड (KCC) धारक परिवार।',
        'परिवार का कोई सदस्य ₹15,000 से अधिक मासिक कमाता हो या व्यापार में पंजीकृत हो।',
        'जिन परिवारों को पहले कभी इंदिरा आवास योजना अथवा पीएम आवास योजना का लाभ मिल चुका हो।'
      ]
    },
    
    requiredDocuments_en: [
      'Aadhaar Card of all family members (mandatory for biometric & DBT linkage)',
      'Bank Account Passbook (Account must be Aadhaar-seeded / NPCI active for DBT fund transfer)',
      'Job Card number (MGNREGA) to claim 90-95 days of unskilled construction wages',
      'Proof of land ownership, Pattadar passbook, or local Gram Panchayat possession certificate',
      'Clear photograph of existing kutcha house before commencement of construction',
      'Active Mobile number for status updates and OTP verification'
    ],
    requiredDocuments_hi: [
      'परिवार के सभी सदस्यों का आधार कार्ड (पहचान व डीबीटी सत्यापन हेतु अनिवार्य)',
      'बैंक खाता पासबुक (खाता एनपीसीआई आधार सीडेड होना चाहिए ताकि किस्त सीधे क्रेडिट हो)',
      'मनरेगा जॉब कार्ड (90-95 दिनों की मजदूरी का भुगतान पाने हेतु)',
      'जमीन का स्वामित्व प्रमाण पत्र, खतियान, पर्चा या ग्राम पंचायत द्वारा निर्गत दखल प्रमाण पत्र',
      'वर्तमान कच्चे मकान की स्पष्ट तस्वीर (जियो-टैगिंग से पहले की)',
      'सक्रिय मोबाइल नंबर (एसएमएस अलर्ट व ओटीपी हेतु)'
    ],
    
    howToApply_en: [
      'For PMAY-G (Rural): Beneficiary identification is done through the official Awaas+ 2024-2026 mobile app survey conducted by your local Panchayat Secretary and Gram Rozgar Sahayak.',
      'Check your name in the Gram Panchayat Permanent Waiting List (PWL) published at your Block / Panchayat office.',
      'Submit your Aadhaar, bank passbook, and land ownership document to the Panchayat Secretary for registration on the AwaasSoft portal.',
      'For PMAY-U 2.0 (Urban): Visit the official portal pmaymis.gov.in and click on "Citizen Assessment" or apply at your local Municipal Corporation / Nagar Palika office.',
      'Municipal and block officials conduct physical verification and geo-tag your kutcha house before sanctioning the financial grant.'
    ],
    howToApply_hi: [
      'पीएम आवास ग्रामीण (PMAY-G): चयन पंचायत सचिव और ग्राम रोजगार सेवक द्वारा आवास प्लस (Awaas+ 2024-2026) ऐप पर किए गए सर्वे द्वारा होता है।',
      'अपनी ग्राम पंचायत या प्रखंड कार्यालय में प्रकाशित स्थायी प्रतीक्षा सूची (Waiting List) में अपना नाम देखें।',
      'अपना आधार कार्ड, बैंक पासबुक और जमीन के कागजात पंचायत सचिव को सौंपें ताकि आवास-सॉफ्ट (AwaasSoft) पोर्टल पर आपका रजिस्ट्रेशन हो सके।',
      'पीएम आवास शहरी (PMAY-U 2.0): आधिकारिक पोर्टल pmaymis.gov.in पर जाएं और "Citizen Assessment" विकल्प से ऑनलाइन फॉर्म भरें अथवा नजदीकी नगर निगम/नगर पालिका कार्यालय जाएं।',
      'ब्लॉक या नगर पालिका के अधिकारी मौके पर जाकर कच्चे मकान की पहली जियो-टैगिंग करेंगे, जिसके बाद स्वीकृति आदेश जारी होता है।'
    ],
    
    statusCheckGuide_en: 'To check your PMAY application status: 1. For Rural: Visit rhreporting.nic.in > Stakeholders > click "IAY/PMAYG Beneficiary". Enter your Registration Number (or click "Advanced Search" by State, District, Block, and Name) to view installment credit dates and FTO status. 2. For Urban: Visit pmaymis.gov.in > Search Beneficiary.',
    statusCheckGuide_hi: 'पीएम आवास का स्टेटस देखने के लिए: 1. ग्रामीण: आधिकारिक पोर्टल rhreporting.nic.in पर जाएं > Stakeholders मेनू में "IAY/PMAYG Beneficiary" पर क्लिक करें। अपना रजिस्ट्रेशन नंबर दर्ज करें (रजिस्ट्रेशन नंबर न पता हो तो "Advanced Search" से राज्य, जिला, ब्लॉक और नाम चुनकर खोजें)। यहाँ आपको किस्तों का भुगतान और FTO स्टेटस दिखाई देगा। 2. शहरी: pmaymis.gov.in पर जाकर Search Beneficiary पर क्लिक करें।',
    officialStatusUrl: 'https://rhreporting.nic.in',
    
    commonProblems_en: [
      {
        problem: 'Second or Third installment delayed after construction milestone',
        solution: 'Immediately contact your Panchayat Secretary or Block Housing Coordinator to schedule the physical geo-tag photo upload on the AwaasSoft mobile app. The next fund transfer order (FTO) is generated within 7 days of geo-tag approval.'
      },
      {
        problem: 'FTO generated but installment money not received in bank account',
        solution: 'Ensure your bank account is active and mapped to NPCI Aadhaar DBT. If the account is dormant or has an old IFSC code after bank mergers, visit your bank to re-seed Aadhaar.'
      },
      {
        problem: 'Name missing from Awaas+ 2026 rural waiting list',
        solution: 'Submit a representation during the special Gram Sabha meeting or appeal to the Block Development Officer (BDO) with photographic proof of your kutcha dwelling.'
      }
    ],
    commonProblems_hi: [
      {
        problem: 'नींव या लिंटेल बनने के बाद दूसरी/तीसरी किस्त खाते में नहीं आई',
        solution: 'तुरंत अपने पंचायत सचिव या आवास समन्वयक से मिलें और आवास-सॉफ्ट (AwaasSoft) ऐप पर निर्माण की अगली जियो-टैग फोटो अपलोड करवाएं। फोटो स्वीकृत होने के 7 से 15 दिनों में अगली किस्त जारी हो जाती है।'
      },
      {
        problem: 'FTO बन गया है लेकिन बैंक खाते में पैसा क्रेडिट नहीं हुआ',
        solution: 'जांचें कि आपका बैंक खाता आधार से एनपीसीआई (NPCI DBT) मैप है या नहीं। यदि खाता इनएक्टिव है, तो बैंक शाखा जाकर नया आधार सीडिंग फॉर्म जमा करें।'
      },
      {
        problem: 'आवास प्लस की नई सूची में नाम नहीं दिख रहा',
        solution: 'विशेष ग्राम सभा बैठक में अपनी आपत्ति दर्ज कराएं या कच्चे मकान की फोटो व पहचान पत्र के साथ प्रखंड विकास पदाधिकारी (BDO) को आवेदन दें।'
      }
    ],
    
    faqs_en: [
      {
        q: 'How to check your name in the PM Awas Yojana 2026 Gramin & Urban list online?',
        a: 'For Rural (PMAY-G): Visit rhreporting.nic.in > click "High Level Physical Progress Report" or "Category-wise SECC data verification summary" > select your State, District, Block, and Gram Panchayat to view the complete list with sanctioned amounts. For Urban (PMAY-U): Visit pmaymis.gov.in > Search Beneficiary by Aadhaar.'
      },
      {
        q: 'How much total financial assistance is provided under PM Awas Yojana in 2026?',
        a: 'In rural areas (PMAY-G), plain areas receive ₹1,20,000 and hilly/difficult/North-Eastern states receive ₹1,30,000. Additionally, beneficiaries receive 90–95 days of MGNREGA wages (approx. ₹20,000–₹25,000) and ₹12,000 for toilet construction, taking total assistance to over ₹1.50 Lakh. Urban PMAY 2.0 provides grants and interest subsidies up to ₹2.50 Lakh.'
      },
      {
        q: 'When will the PM Awas Yojana 2nd and 3rd installments be released?',
        a: 'The 1st installment is released immediately upon sanction for foundation excavation. The 2nd installment is released within 7–15 days after plinth-level completion and official geo-tagged photo verification on AwaasSoft. The 3rd and final installment is credited upon reaching the roof lintel level.'
      },
      {
        q: 'How to check PM Awas payment status using Aadhaar Card or Mobile Number?',
        a: 'Go to rhreporting.nic.in > Stakeholders > IAY/PMAYG Beneficiary. If you do not have your registration number, click "Advanced Search", choose your State, District, Block, Panchayat, and search by Aadhaar Number or Applicant Name to see all FTOs and account credit details.'
      },
      {
        q: 'What is PM Awas Yojana 2.0 and who will benefit from the 3 Crore new houses?',
        a: 'The Union Cabinet has approved PMAY 2.0 to construct 3 Crore additional pucca houses across India (2 Crore in rural areas and 1 Crore in urban areas). PMAY 2.0 expands coverage to neo-middle class families, eligible tenants, and urban poor with interest subsidies on home loans.'
      },
      {
        q: 'How to apply for PM Awas Yojana online and offline in 2026?',
        a: 'Rural: Eligible families are enrolled via the Awaas+ door-to-door survey by Panchayat officials. Urban: Eligible individuals can apply online directly at pmaymis.gov.in under "Citizen Assessment" or submit forms at local CSC centers or municipal offices.'
      },
      {
        q: 'Can a family who previously received Indira Awaas Yojana benefit from PMAY?',
        a: 'No. Government housing rules strictly exclude any family that has previously received assistance under Indira Awaas Yojana, PM Awas Yojana, or any state government housing scheme.'
      },
      {
        q: 'What is the official toll-free helpline number for PM Awas Yojana?',
        a: 'For PMAY Gramin: Toll-free numbers are 1800-11-6446 and 1800-11-3444 (Email: support-pmayg@gov.in). For PMAY Urban: Toll-free number is 1800-11-6163.'
      }
    ],
    faqs_hi: [
      {
        q: 'पीएम आवास योजना 2026 की नई ग्रामीण व शहरी लिस्ट में अपना नाम कैसे देखें?',
        a: 'ग्रामीण आवास लिस्ट देखने के लिए rhreporting.nic.in पर जाएं > "Physical Progress Reports" में Category-wise लिस्ट पर क्लिक करें > अपना राज्य, जिला, ब्लॉक और ग्राम पंचायत चुनें। आपके गाँव के सभी चयनित लाभार्थियों के नाम और स्वीकृत राशि की सूची आ जाएगी। शहरी आवास हेतु pmaymis.gov.in पर "Search Beneficiary" पर जाएं।'
      },
      {
        q: 'पीएम आवास योजना में कुल कितना पैसा मिलता है 2026 में?',
        a: 'ग्रामीण क्षेत्रों में मैदानी इलाकों के लिए ₹1,20,000 और पहाड़ी/दुर्गम राज्यों में ₹1,30,000 की नकद सहायता मिलती है। इसके अलावा 90-95 दिनों की मनरेगा मजदूरी (₹20,000 से ₹25,000) और स्वच्छ भारत मिशन से ₹12,000 शौचालय अनुदान मिलता है, जिससे कुल लाभ ₹1.50 लाख से अधिक हो जाता है। शहरी 2.0 में ₹2.50 लाख तक की सहायता/सब्सिडी मिलती है।'
      },
      {
        q: 'पीएम आवास योजना की दूसरी और तीसरी किस्त कब आएगी?',
        a: 'पहली किस्त स्वीकृति के तुरंत बाद नींव खुदाई हेतु जारी होती है। दूसरी किस्त नींव (Plinth level) पूरी होने और आवास-सॉफ्ट (AwaasSoft) पर अधिकारी द्वारा जियो-टैग फोटो अपलोड करने के 7 से 15 दिनों के भीतर खाते में भेजी जाती है। तीसरी किस्त छत ढलाई (Roof level) पूरा होने पर जारी की जाती है।'
      },
      {
        q: 'आधार कार्ड और मोबाइल नंबर से पीएम आवास का स्टेटस कैसे चेक करें?',
        a: 'rhreporting.nic.in पर जाएं > Stakeholders मेनू में "IAY/PMAYG Beneficiary" चुनें। यदि रजिस्ट्रेशन नंबर नहीं है, तो "Advanced Search" पर क्लिक करें। अपना राज्य, जिला, ब्लॉक, पंचायत चुनें और आधार नंबर या नाम से सर्च करें। यहाँ आपको किस्तों का भुगतान और FTO स्टेटस दिखाई देगा।'
      },
      {
        q: 'पीएम आवास योजना 2.0 क्या है और 3 करोड़ नए मकान किन्हें मिलेंगे?',
        a: 'केंद्रीय मंत्रिमंडल ने 3 करोड़ अतिरिक्त परिवारों (2 करोड़ ग्रामीण और 1 करोड़ शहरी) को पक्का मकान देने हेतु PMAY 2.0 को मंजूरी दी है। इसके तहत आवास प्लस 2024-2026 के नए पात्र परिवारों तथा शहरी किराएदारों और मध्यम वर्ग (MIG) को किफायती होम लोन ब्याज सब्सिडी का लाभ दिया जा रहा है।'
      },
      {
        q: 'पीएम आवास योजना में नया आवेदन कैसे करें (ऑनलाइन व ऑफलाइन)?',
        a: 'ग्रामीण: पंचायत स्तर पर आवास प्लस (Awaas+) सर्वे के तहत पंचायत सचिव/मुखिया के माध्यम से नाम दर्ज कराया जाता है। शहरी: pmaymis.gov.in पोर्टल पर "Citizen Assessment" में जाकर ऑनलाइन फॉर्म भर सकते हैं या नजदीकी नगर पालिका/सीएससी केंद्र में आवेदन जमा कर सकते हैं।'
      },
      {
        q: 'जिन्हें पहले इंदिरा आवास या सरकारी मकान मिला था, क्या वे दोबारा आवेदन कर सकते हैं?',
        a: 'नहीं। सरकारी नियमों के अनुसार यदि परिवार के किसी भी सदस्य को पहले इंदिरा आवास, पीएम आवास या किसी राज्यीय आवास योजना का लाभ मिल चुका है, तो वह परिवार दोबारा पात्र नहीं होगा।'
      },
      {
        q: 'पीएम आवास योजना का आधिकारिक हेल्पलाइन और शिकायत नंबर क्या है?',
        a: 'पीएम आवास ग्रामीण की आधिकारिक टोल-फ्री हेल्पलाइन 1800-11-6446 एवं 1800-11-3444 है (ईमेल: support-pmayg@gov.in)। शहरी आवास योजना हेतु टोल-फ्री हेल्पलाइन 1800-11-6163 है।'
      }
    ],
    
    officialSources: [
      {
        name: 'Ministry of Rural Development Official Portal (PMAY-G)',
        authority: 'Ministry of Rural Development, Govt. of India',
        url: 'https://pmayg.nic.in',
        verificationDate: 'November 2026'
      },
      {
        name: 'Ministry of Housing and Urban Affairs (PMAY-U)',
        authority: 'Government of India',
        url: 'https://pmaymis.gov.in',
        verificationDate: 'November 2026'
      }
    ],
    keywords: [
      'pm awas yojana', 'pmay', 'pm awas yojana gramin', 'pmay gramin', 'pm awas yojana urban',
      'pmay urban', 'pm awas yojana 2.0', 'pmay 2.0', 'pm awas yojana 2026', 'pm awas yojana 2025',
      'pmay scheme', 'pm awas yojana portal', 'pmayg nic in', 'pmaymis gov in', 'pmay urban gov in',
      'pmayg dord gov in', 'awaassoft rhreporting', 'rhreporting nic in',
      'pm awas yojana list', 'pm awas yojana gramin list', 'pm awas yojana 2026 list',
      'pm awas yojana 2026 new list', 'pm awas yojana gramin list 2026', 'pm awas yojana 2026 list pdf download',
      'pmay list', 'pmay gramin list', 'pmay beneficiary list check 2026', 'pmayg nic in list 2026',
      'pm awas yojana 2026 list kaise check kare', 'pm awas yojana bihar list 2026', 'pm awas yojana up list',
      'pmay apply online', 'pm awas yojana apply online', 'pm awas yojana online apply',
      'pm awas yojana online apply 2026', 'pmay 2.0 apply online', 'pm awas yojana 2.0 apply online',
      'how to apply for pm awas yojana', 'how to apply pm awas yojana gramin', 'pm awas yojana ka form kaise bharen',
      'pmay applicant login', 'apply for pmay 2.0',
      'pm awas yojana status', 'pm awas yojana status check', 'pmay status by application id',
      'pmay status check with mobile number', 'how to check pm awas yojana status',
      'pm awas yojana 2 kist kab aayegi 2026', 'pm awas yojana 2 kist kab aayegi 2026 last date',
      'pm awas yojana kitna paisa milta hai 2026', 'pm awas yojana subsidy amount',
      'पीएम आवास योजना', 'पीएम आवास योजना ग्रामीण', 'प्रधानमंत्री आवास योजना 2026',
      'पीएम आवास योजना लिस्ट', 'पीएम आवास योजना 2026 की नई लिस्ट', 'पीएम आवास योजना में कितना पैसा मिलता है',
      'पीएम आवास योजना ऑनलाइन आवेदन', 'पीएम आवास योजना स्टेटस', 'पीएम आवास 2 किस्त कब आएगी',
      'पीएम आवास योजना 2.0', 'आवास प्लस नई लिस्ट 2026', 'प्रधानमंत्री ग्रामीण आवास योजना'
    ],
    metaDescription_en: 'Living in a kutcha house or paying rent in a city? See if your family qualifies for PM Awas Yojana, how to apply online, and how to find your name in the list.',
    metaDescription_hi: '✅ पीएम आवास योजना 2026: ग्रामीण व शहरी नई लिस्ट में अपना नाम कैसे देखें? जानिए ₹1.20 लाख से ₹2.50 लाख सहायता, दूसरी किस्त की तारीख, आधार स्टेटस व ऑनलाइन आवेदन।'
  },
  {
    id: 'pm-vishwakarma',
    slug: 'pm-vishwakarma-yojana-artisan-support',
    title_en: 'PM Vishwakarma Yojana: Online Apply, ₹15,000 Toolkit & ₹3 Lakh Loan',
    title_hi: 'पीएम विश्वकर्मा योजना: ऑनलाइन रजिस्ट्रेशन, ₹15,000 टूलकिट व ₹3 लाख लोन',
    seoTitle_en: 'PM Vishwakarma Yojana: Apply, ₹15,000 Toolkit & ₹3L Loan',
    seoTitle_hi: 'पीएम विश्वकर्मा योजना: आवेदन, ₹15,000 टूलकिट व ₹3 लाख लोन',
    shortTitle_en: 'PM Vishwakarma Scheme',
    shortTitle_hi: 'पीएम विश्वकर्मा योजना',
    category: 'employment',
    state: 'all-india',
    stateLabel_en: 'Central (All India)',
    stateLabel_hi: 'केंद्र सरकार (अखिल भारतीय)',
    status: 'Active',
    lastVerified: 'November 2026',
    
    benefitSummary_en: 'Collateral-free business loans up to ₹3,00,000 at a subsidized 5% interest rate (₹1 Lakh in 1st tranche, ₹2 Lakh in 2nd tranche), ₹15,000 e-RUPI voucher for advanced modern toolkit, 5–7 days free basic skill training with ₹500/day daily stipend, and official PM Vishwakarma Certificate & Digital ID Card.',
    benefitSummary_hi: '5% की रियायती ब्याज दर पर बिना किसी गारंटी (कोलैटरल-फ्री) के ₹3,00,000 तक का लोन (पहली बार ₹1 लाख, दूसरी बार ₹2 लाख), आधुनिक टूलकिट हेतु ₹15,000 का ई-वाउचर, 5-7 दिन का मुफ्त प्रशिक्षण व ₹500 प्रतिदिन का दैनिक भत्ता।',
    benefitAmount_en: 'Up to ₹3 Lakh loan (5% interest) + ₹15,000 toolkit voucher',
    benefitAmount_hi: '₹3 लाख तक का सस्ता लोन (5% ब्याज) + ₹15,000 टूलकिट वाउचर',
    whoCanApply_en: 'Traditional artisans and craftspeople working with their hands and tools across 18 designated family trades (Carpenters, Blacksmiths, Masons, Tailors, Barbers, Potters, Cobblers, etc.).',
    whoCanApply_hi: 'हाथ और पारंपरिक औजारों से कार्य करने वाले 18 चिन्हित व्यवसायों के कारीगर व दस्तकार (बढ़ई, लोहार, कुम्हार, राजमिस्त्री, दर्जी, नाई, मोची, धोबी आदि)।',
    applicationMode: 'Online (via CSC Centers / pmvishwakarma.gov.in)',
    applicationMode_hi: 'ऑनलाइन (CSC केंद्रों के माध्यम से / pmvishwakarma.gov.in)',
    bannerImage: '/images/schemes/pm-vishwakarma.webp',
    
    whatIsThis_en: 'PM Vishwakarma is an ambitious Central Sector scheme spearheaded by the Ministry of Micro, Small and Medium Enterprises (MSME) to formally recognize and empower traditional craftspeople and artisans across India. The scheme provides holistic end-to-end support including national identity recognition, free advanced skill upgradation, ₹15,000 modern toolkits, low-interest collateral-free loans, and digital marketing linkages.',
    whatIsThis_hi: 'पीएम विश्वकर्मा योजना सूक्ष्म, लघु एवं मध्यम उद्यम मंत्रालय (MSME) द्वारा पारंपरिक शिल्पकारों व दस्तकारों को औपचारिक पहचान, कौशल उन्नयन, आधुनिक टूलकिट और सस्ती वित्तीय पूंजी प्रदान करने के लिए शुरू की गई राष्ट्रीय योजना है, ताकि वे अपने हुनर को आधुनिक बाजार से जोड़कर आत्मनिर्भर बन सकें।',
    
    benefitsList_en: [
      'Official PM Vishwakarma Certificate and Digital ID Card recognizing the artisan across India.',
      'Free 5–7 days Basic Skill Training (and optional 15+ days Advanced Training) with ₹500 daily stipend deposited directly to bank.',
      '₹15,000 Digital Incentive grant (e-RUPI voucher) for purchasing modern specialized trade toolkits.',
      'Subsidized enterprise loan: First tranche of ₹1,00,000 (repayable in 18 months), followed by second tranche of ₹2,00,000 (repayable in 30 months) at just 5% interest with zero collateral.',
      'Digital transaction incentive of ₹1 per transaction for up to 100 eligible digital transactions every month.'
    ],
    benefitsList_hi: [
      'आधिकारिक पीएम विश्वकर्मा प्रमाण पत्र और डिजिटल आईडी कार्ड, जिससे देश भर में मान्यता मिलती है।',
      '5 से 7 दिनों का मुफ्त बुनियादी कौशल प्रशिक्षण और प्रतिदिन ₹500 का स्टाइपेंड सीधे बैंक खाते में।',
      'उन्नत आधुनिक औजार खरीदने के लिए ₹15,000 का निःशुल्क टूलकिट ई-वाउचर (e-RUPI)।',
      'बिना किसी गारंटी (कोलैटरल-फ्री) लोन: प्रथम चरण में ₹1,00,000 (18 महीने) और समय पर भुगतान के बाद दूसरे चरण में ₹2,00,000 (30 महीने) मात्र 5% ब्याज पर।',
      'डिजिटल लेन-देन करने पर प्रति ट्रांजेक्शन ₹1 का प्रोत्साहन (अधिकतम 100 ट्रांजेक्शन प्रतिमाह)।'
    ],
    
    eligibility: {
      eligibleIf_en: [
        'Applicant must be an artisan or craftsperson engaged in one of the 18 designated traditional family trades on a self-employment basis.',
        'Minimum age of 18 years on the date of online registration.',
        'The applicant must not have availed similar central credit schemes like PMEGP, PM SVANidhi, or Mudra loans in the past 5 years (except where existing loans are fully cleared).',
        'Benefit is restricted to only one adult member per family unit (husband, wife, and unmarried children).'
      ],
      eligibleIf_hi: [
        'आवेदक स्वरोजगार के आधार पर 18 निर्दिष्ट पारंपरिक शिल्पों/व्यवसायों में से किसी एक में कार्यरत कारीगर हो।',
        'पंजीकरण की तिथि पर न्यूनतम आयु 18 वर्ष पूर्ण हो चुकी हो।',
        'आवेदक ने पिछले 5 वर्षों में पीएमईजीपी, स्वनिधि या मुद्रा जैसी सरकारी योजनाओं से कोई बकाया लोन न लिया हो (पूरी तरह चुकता लोन वाले पात्र हैं)।',
        'परिवार में से केवल एक ही सदस्य (पति, पत्नी और अविवाहित संतान) इस योजना का लाभ ले सकता है।'
      ],
      notEligibleIf_en: [
        'Persons in regular government service (Central/State/PSU) and their immediate family members.',
        'Individuals working on fixed salaried employment in private factories or commercial companies without self-employed traditional craftsmanship.',
        'Individuals engaged outside the 18 officially designated traditional trades.'
      ],
      notEligibleIf_hi: [
        'सरकारी सेवा (केंद्र/राज्य/पीएसयू) में कार्यरत नियमित कर्मचारी और उनके परिवार के सदस्य।',
        'कंपनियों या कारखानों में नियमित वेतन पर कार्य करने वाले गैर-हस्तशिल्पी।',
        'योजना में शामिल 18 आधिकारिक पारंपरिक व्यवसायों से बाहर के कार्य।'
      ]
    },
    
    requiredDocuments_en: [
      'Aadhaar Card of the artisan (mandatory for biometric authentication)',
      'Active Mobile number linked to Aadhaar for OTP and e-RUPI voucher delivery',
      'Bank Account Passbook details (account must be Aadhaar-seeded / NPCI active for stipend and loan)',
      'Ration Card / Family Samagra ID / Family Identity Proof',
      'Trade skill self-declaration during CSC biometric registration'
    ],
    requiredDocuments_hi: [
      'आवेदक कारीगर का आधार कार्ड (बायोमेट्रिक फिंगरप्रिंट सत्यापन हेतु अनिवार्य)',
      'आधार से लिंक चालू मोबाइल नंबर (ओटीपी और ₹15,000 ई-वाउचर एसएमएस प्राप्त करने हेतु)',
      'बैंक खाता पासबुक विवरण (खाता एनपीसीआई आधार सीडेड होना चाहिए ताकि स्टाइपेंड व लोन क्रेडिट हो)',
      'राशन कार्ड / परिवार का पहचान प्रमाण',
      'व्यवसाय और हुनर का स्व-प्रमाणीकरण'
    ],
    
    howToApply_en: [
      'Visit your nearest Common Service Centre (CSC) with your Aadhaar Card, linked mobile, and bank passbook.',
      'The CSC VLE operator logs into pmvishwakarma.gov.in using their verified credentials.',
      'Undergo biometric Aadhaar fingerprint authentication to create and verify your digital artisan profile.',
      'Select your trade from the 18 eligible traditional categories (e.g., Carpenter, Tailor, Barber, Mason, Potter).',
      'Submit the application for three-stage official verification: Gram Panchayat / Urban Local Body level, District Implementation Committee, and National Screening Committee.',
      'Once verified, complete the 5-7 days basic skill training, receive your ₹15,000 toolkit voucher, and apply for the 5% collateral-free loan.'
    ],
    howToApply_hi: [
      'अपने नजदीकी सीएससी (CSC) प्रज्ञा केंद्र पर अपने आधार कार्ड, लिंक मोबाइल नंबर और बैंक पासबुक के साथ जाएं।',
      'सीएससी संचालक आधिकारिक पोर्टल pmvishwakarma.gov.in पर आपका ऑनलाइन पंजीकरण शुरू करेगा।',
      'बायोमेट्रिक फिंगरप्रिंट से आधार सत्यापन करवाएं और अपने परिवार व हुनर का विवरण दर्ज करें।',
      '18 श्रेणियों में से अपने काम (जैसे बढ़ई, दर्जी, राजमिस्त्री, धोबी, मोची आदि) का सही चुनाव करें।',
      'आवेदन जमा होने पर ग्राम पंचायत/शहरी निकाय, जिला कार्यान्वयन समिति तथा स्क्रीनिंग समिति द्वारा तीन-स्तरीय सत्यापन होगा।',
      'सत्यापन पूरा होते ही 5-7 दिन की ट्रेनिंग में भाग लें, ₹15,000 का टूलकिट वाउचर प्राप्त करें और 5% ब्याज पर लोन के लिए आवेदन करें।'
    ],
    
    statusCheckGuide_en: 'To check your PM Vishwakarma application status: 1. Visit pmvishwakarma.gov.in > click "Login > Applicant / Beneficiary Login". 2. Enter your registered mobile number and verify via OTP. 3. Your dashboard will display real-time verification stages (Panchayat, District, Screening), training schedule, and loan disbursement status.',
    statusCheckGuide_hi: 'पीएम विश्वकर्मा आवेदन का स्टेटस देखने के लिए: 1. pmvishwakarma.gov.in पर जाएं और "Login > Applicant / Beneficiary Login" पर क्लिक करें। 2. अपना पंजीकृत मोबाइल नंबर और प्राप्त ओटीपी दर्ज करें। 3. डैशबोर्ड पर आपको ग्राम पंचायत, जिला समिति के सत्यापन का स्तर, ट्रेनिंग की तारीख और लोन स्वीकृति का लाइव स्टेटस दिखेगा।',
    officialStatusUrl: 'https://pmvishwakarma.gov.in',
    
    commonProblems_en: [
      {
        problem: 'Application status shows "Pending at Gram Panchayat / ULB Level"',
        solution: 'Contact your Village Mukhiya, Gram Panchayat Secretary, or Ward Councillor to approve your trade verification in their official PM Vishwakarma portal dashboard queue.'
      },
      {
        problem: 'How to redeem the ₹15,000 toolkit e-RUPI voucher',
        solution: 'The e-RUPI voucher code and QR link is delivered via SMS upon completing basic training. Present this SMS/QR code at authorized hardware vendors and registered tool supply stores to purchase your trade toolkit.'
      },
      {
        problem: 'Aadhaar biometric fingerprint mismatch at CSC',
        solution: 'Clean fingers thoroughly, update your biometric data at the nearest Aadhaar Seva Kendra, or use IRIS eye-scan authentication at the CSC center.'
      }
    ],
    commonProblems_hi: [
      {
        problem: 'स्टेटस में "Pending at Gram Panchayat / ULB Level" दिख रहा है',
        solution: 'अपने ग्राम प्रधान/मुखिया या वार्ड पार्षद से संपर्क करें और उन्हें आधिकारिक पोर्टल पर अपने लॉगिन से आपका सत्यापन स्वीकृत (Approve) करने का अनुरोध करें।'
      },
      {
        problem: '₹15,000 का टूलकिट ई-वाउचर कैसे भुनाएं (Redeem करें)',
        solution: 'ट्रेनिंग पूरी होने पर मोबाइल पर एसएमएस के जरिए e-RUPI वाउचर कोड प्राप्त होता है। इसे अधिकृत टूलकिट दुकानों या हार्डवेयर स्टोर पर दिखाकर अपने काम के औजार खरीदें।'
      },
      {
        problem: 'सीएससी केंद्र पर बायोमेट्रिक फिंगरप्रिंट मैच नहीं हो रहा',
        solution: 'नजदीकी आधार सेवा केंद्र पर जाकर अपना बायोमेट्रिक अपडेट करवाएं अथवा सीएससी सेंटर पर आईरिस (आंखों की पुतली) स्कैन से सत्यापन करवाएं।'
      }
    ],
    
    faqs_en: [
      {
        q: 'What is PM Vishwakarma Yojana and what are the main benefits in 2026?',
        a: 'PM Vishwakarma is a flagship Central Government scheme supporting traditional artisans with: 1. Official National Certificate & ID Card, 2. Free 5-7 days basic skill training with ₹500/day stipend, 3. ₹15,000 digital e-RUPI voucher for modern toolkits, 4. Up to ₹3 Lakh collateral-free loan at just 5% interest (₹1 Lakh in 1st stage, ₹2 Lakh in 2nd stage), and 5. Digital transaction cashback.'
      },
      {
        q: 'Which 18 traditional artisan trades are eligible for PM Vishwakarma Scheme?',
        a: 'The 18 covered trades are: 1. Carpenter (Suthar), 2. Boat Maker, 3. Armourer, 4. Blacksmith (Lohar), 5. Hammer & Tool Kit Maker, 6. Locksmith, 7. Sculptor (Moortikar/Stone Carver), 8. Goldsmith (Sonar), 9. Potter (Kumhaar), 10. Cobbler (Charmakar/Footwear artisan), 11. Mason (Rajmistri), 12. Basket/Mat/Broom Maker/Coir Weaver, 13. Doll & Toy Maker (Traditional), 14. Barber (Naai), 15. Garland Maker (Malakaar), 16. Washerman (Dhobi), 17. Tailor (Darzi), and 18. Fishing Net Maker.'
      },
      {
        q: 'How to get and redeem the ₹15,000 modern toolkit e-voucher?',
        a: 'After completing 5–7 days of basic skill training with satisfactory evaluation, an e-RUPI digital voucher worth ₹15,000 is issued by the government directly to your registered mobile number via SMS. You can redeem this voucher at empaneled tool suppliers and hardware stores to purchase certified trade equipment.'
      },
      {
        q: 'How to get a ₹3 Lakh collateral-free loan at 5% interest under PM Vishwakarma?',
        a: 'Eligible artisans who complete basic skill training are eligible for an enterprise loan: Stage 1 provides up to ₹1,00,000 repayable in 18 months. Upon successful timely repayment, Stage 2 offers an additional ₹2,00,000 repayable in 30 months. The effective interest rate for the artisan is just 5% per annum, with the remaining interest subsidized by the Central Government.'
      },
      {
        q: 'How to apply for PM Vishwakarma Yojana online through CSC?',
        a: "Artisans can register through any local Common Service Center (CSC). The CSC operator enters the applicant's Aadhaar, conducts biometric fingerprint e-KYC, captures trade proof, and submits the application to the Gram Panchayat / Urban local body for official verification."
      },
      {
        q: 'How to download the PM Vishwakarma Certificate and Digital ID Card?',
        a: 'Visit pmvishwakarma.gov.in > click "Login > Applicant Login" > log in using your registered mobile number and Aadhaar OTP. Once your application is officially approved by the committee, you can view and download your high-resolution PM Vishwakarma Certificate and ID card PDF.'
      },
      {
        q: 'How to check PM Vishwakarma application and loan status online?',
        a: 'Go to pmvishwakarma.gov.in and log in to the Applicant/Beneficiary portal with mobile OTP. The dashboard displays the live stage of your application (Stage 1 Gram Panchayat, Stage 2 District Committee, Stage 3 Screening Committee) and bank loan sanction status.'
      },
      {
        q: 'What is the official toll-free helpline number for PM Vishwakarma Yojana?',
        a: 'The official Government of India PM Vishwakarma toll-free helpline numbers are 1800-267-7777 and 17923. The MSME Champions desk can be reached at 011-23061500 or by email at champions@gov.in.'
      }
    ],
    faqs_hi: [
      {
        q: 'पीएम विश्वकर्मा योजना क्या है और इसमें क्या-क्या बड़े लाभ मिलते हैं?',
        a: 'पीएम विश्वकर्मा केंद्र सरकार की फ्लैगशिप योजना है जिसमें पारंपरिक कारीगरों को: 1. राष्ट्रीय विश्वकर्मा प्रमाण पत्र व आईडी कार्ड, 2. ₹500 प्रतिदिन भत्ते के साथ 5-7 दिन की मुफ्त ट्रेनिंग, 3. आधुनिक औजारों के लिए ₹15,000 का फ्री ई-वाउचर (e-RUPI), 4. 5% ब्याज पर ₹3 लाख तक का बिना गारंटी लोन (पहले ₹1 लाख, फिर ₹2 लाख), और 5. डिजिटल ट्रांजेक्शन पर कैशबैक मिलता है।'
      },
      {
        q: 'पीएम विश्वकर्मा योजना में कौन-कौन से 18 पारंपरिक काम (Trades) शामिल हैं?',
        a: 'शामिल 18 व्यवसाय: 1. बढ़ई (सुथार), 2. नाव निर्माता, 3. अस्त्रकार, 4. लोहार, 5. हथौड़ा व टूलकिट निर्माता, 6. ताला बनाने वाले, 7. मूर्तिकार (पत्थर तराशने वाले), 8. सुनार, 9. कुम्हार, 10. मोची (जूता बनाने वाले), 11. राजमिस्त्री, 12. टोकरी/चटाई/झाड़ू निर्माता, 13. पारंपरिक गुड़िया व खिलौना निर्माता, 14. नाई, 15. मालाकार (फूल विक्रेता), 16. धोबी, 17. दर्जी, और 18. मछली का जाल बनाने वाले।'
      },
      {
        q: '₹15,000 का फ्री टूलकिट ई-वाउचर कैसे मिलता है और इसे कैसे भुनाएं?',
        a: '5 से 7 दिनों का बेसिक कौशल प्रशिक्षण पूरा होने पर सरकार द्वारा आपके रजिस्टर्ड मोबाइल नंबर पर ₹15,000 का e-RUPI डिजिटल वाउचर भेजा जाता है। इस वाउचर/क्यूआर कोड को अधिकृत हार्डवेयर स्टोर्स पर दिखाकर आप अपने काम के उन्नत आधुनिक औजार बिल्कुल मुफ्त खरीद सकते हैं।'
      },
      {
        q: 'पीएम विश्वकर्मा में 5% ब्याज पर ₹3 लाख का लोन कैसे मिलता है?',
        a: 'ट्रेनिंग पूरी करने वाले कारीगरों को प्रथम चरण में ₹1,00,000 का लोन (18 महीने की अवधि) बिना किसी गारंटी के मात्र 5% ब्याज पर मिलता है। इस लोन को समय पर चुकाने के बाद द्वितीय चरण में व्यवसाय विस्तार हेतु ₹2,00,000 का अतिरिक्त लोन (30 महीने की अवधि) दिया जाता है।'
      },
      {
        q: 'पीएम विश्वकर्मा योजना में ऑनलाइन आवेदन (Registration) कैसे करें?',
        a: 'कारीगर नजदीकी सीएससी (CSC) प्रज्ञा केंद्र पर जाकर आवेदन कर सकते हैं। सीएससी संचालक आपके आधार नंबर से बायोमेट्रिक फिंगरप्रिंट ई-केवाईसी करेगा, आपके हुनर का विवरण भरेगा और फॉर्म को ग्राम पंचायत/शहरी निकाय सत्यापन हेतु सबमिट करेगा।'
      },
      {
        q: 'पीएम विश्वकर्मा का सर्टिफिकेट और डिजिटल आईडी कार्ड कैसे डाउनलोड करें?',
        a: 'pmvishwakarma.gov.in पोर्टल पर जाएं > "Login > Applicant Login" पर क्लिक करें > अपने मोबाइल नंबर और ओटीपी से लॉगिन करें। सत्यापन पूरा होते ही डैशबोर्ड पर "Download Certificate" और "Download ID Card" का विकल्प मिल जाएगा।'
      },
      {
        q: 'पीएम विश्वकर्मा एप्लीकेशन का स्टेटस (Status Check) ऑनलाइन कैसे देखें?',
        a: 'आधिकारिक पोर्टल pmvishwakarma.gov.in पर जाकर "Applicant Login" करें। यहाँ आपको तीनों चरणों के सत्यापन (ग्राम पंचायत, जिला समिति, स्क्रीनिंग समिति) और बैंक लोन की स्वीकृति का लाइव स्टेटस दिखाई देगा।'
      },
      {
        q: 'पीएम विश्वकर्मा योजना का आधिकारिक हेल्पलाइन और टोल-फ्री नंबर क्या है?',
        a: 'पीएम विश्वकर्मा की आधिकारिक राष्ट्रीय टोल-फ्री हेल्पलाइन 1800-267-7777 एवं 17923 है। इसके अलावा एमएसएमई हेल्पडेस्क नंबर 011-23061500 और ईमेल champions@gov.in पर भी सहायता प्राप्त की जा सकती है।'
      }
    ],
    
    officialSources: [
      {
        name: 'PM Vishwakarma Official Portal',
        authority: 'Ministry of Micro, Small and Medium Enterprises (MSME), Govt. of India',
        url: 'https://pmvishwakarma.gov.in',
        verificationDate: 'November 2026'
      },
      {
        name: 'Ministry of Skill Development and Entrepreneurship',
        authority: 'Government of India',
        url: 'https://msde.gov.in',
        verificationDate: 'November 2026'
      }
    ],
    keywords: [
      'pm vishwakarma', 'pm vishwakarma yojana', 'vishwakarma yojana', 'pm vishwakarma scheme',
      'pm vishwakarma portal', 'pmvishwakarma gov in', 'pm vishwakarma gov in registration online login',
      'pm vishwakarma login', 'pm vishwakarma yojana login', 'pm vishwakarma beneficiary login',
      'pm vishwakarma csc login', 'pm vishwakarma app', 'pm vishwakarma gov in login',
      'pm vishwakarma yojana online apply', 'pm vishwakarma online apply', 'pm vishwakarma registration',
      'vishwakarma yojana online apply', 'pm vishwakarma yojana online apply 2026', 'pm vishwakarma online apply 2026',
      'pm vishwakarma yojana online apply last date', 'how to apply pm vishwakarma yojana',
      'pm vishwakarma yojana registration', 'vishwakarma yojana online form', 'how to register pm vishwakarma',
      'pm vishwakarma loan apply', 'pm vishwakarma loan', 'pm vishwakarma loan apply online',
      'vishwakarma yojana loan apply', 'how to apply pm vishwakarma loan', 'vishwakarma scheme 3 lakh loan',
      'pm vishwakarma loan interest rate', 'collateral free loan 5 percent',
      'pm vishwakarma tool kit', 'pm vishwakarma toolkit voucher', 'pm vishwakarma tool kit apply online',
      'how to get pm vishwakarma toolkit', 'how to redeem pm vishwakarma voucher', 'pm vishwakarma toolkit pdf',
      'pm vishwakarma status', 'pm vishwakarma yojana status', 'pm vishwakarma application status',
      'pm vishwakarma certificate download', 'pm vishwakarma id card download',
      'pm vishwakarma yojana kya hai', 'pm vishwakarma yojana kiske liye hai', 'pm vishwakarma 18 trades list',
      'pm vishwakarma yojana benefits', 'pm vishwakarma helpline number', 'pm vishwakarma toll free number',
      'पीएम विश्वकर्मा योजना', 'पीएम विश्वकर्मा योजना 2026', 'विश्वकर्मा योजना ऑनलाइन आवेदन',
      'पीएम विश्वकर्मा लोन', 'विश्वकर्मा टूलकिट ₹15000', 'पीएम विश्वकर्मा स्टेटस चेक',
      'पीएम विश्वकर्मा सर्टिफिकेट डाउनलोड', 'विश्वकर्मा योजना क्या है', 'विश्वकर्मा 18 ट्रेड लिस्ट',
      'पीएम विश्वकर्मा सीएससी लॉगिन', 'पीएम विश्वकर्मा हेल्पलाइन नंबर'
    ],
    metaDescription_en: '✅ PM Vishwakarma Yojana 2026: Apply online for ₹15,000 free toolkit voucher, ₹3 Lakh collateral-free loan at 5%, ₹500/day skill stipend & certificate download.',
    metaDescription_hi: '✅ पीएम विश्वकर्मा योजना 2026: 18 पारंपरिक कारीगरों को ₹15,000 फ्री टूलकिट, 5% ब्याज पर ₹3 लाख का बिना गारंटी लोन, ₹500 दैनिक भत्ता व ऑनलाइन रजिस्ट्रेशन की पूरी गाइड।'
  },
  {
    id: 'jharkhand-abua-awas',
    slug: 'jharkhand-abua-awas-yojana-housing',
    title_en: 'Jharkhand Abua Awas Yojana: List Check Online, Installment Dates & Status',
    seoTitle_en: 'Jharkhand Abua Awas Yojana: List Check, Installment & Status',
    title_hi: 'अबुआ आवास योजना लिस्ट: नाम कैसे देखें और किस्त का पैसा कब आएगा',
    shortTitle_en: 'Jharkhand Abua Awas',
    shortTitle_hi: 'अबुआ आवास योजना (झारखंड)',
    category: 'housing',
    state: 'jharkhand',
    stateLabel_en: 'Jharkhand State',
    stateLabel_hi: 'झारखंड राज्य',
    status: 'Active',
    lastVerified: 'November 21, 2026',
    
    benefitSummary_en: 'State-funded grant of ₹2,00,000 disbursed in 4 DBT installments to build a modern 3-room pucca house with kitchen (31 sq. m) for low-income rural families left out of central housing schemes, plus MGNREGA wages.',
    benefitSummary_hi: 'केंद्र की आवास योजना से वंचित गरीब परिवारों के लिए 3 कमरों और पक्की रसोई युक्त मकान (31 वर्ग मीटर) हेतु 4 किस्तों में ₹2,00,000 की शत-प्रतिशत राज्य सरकार द्वारा आर्थिक सहायता, साथ में मनरेगा मजदूरी।',
    benefitAmount_en: '₹2,00,000 (in 4 installments) + MGNREGA wages',
    benefitAmount_hi: '₹2,00,000 (4 किस्तों में) + मनरेगा मजदूरी',
    whoCanApply_en: 'Permanent residents of Jharkhand living in kutcha/dilapidated homes who did not receive PMAY or Baba Saheb Ambedkar housing grants.',
    whoCanApply_hi: 'झारखंड के स्थायी निवासी जो कच्चे/जीर्ण घरों में रहते हैं और जिन्हें पूर्व में पीएम आवास या आंबेडकर आवास का लाभ नहीं मिला है।',
    applicationMode: 'Offline (Aapki Sarkar Aapke Dwar Camps & Block BDO Office)',
    applicationMode_hi: 'ऑफलाइन (आपकी सरकार आपके द्वार शिविर और प्रखंड BDO कार्यालय)',
    bannerImage: '/images/schemes/jharkhand-abua-awas.webp',
    
    whatIsThis_en: 'Abua Awas Yojana (AAY) is a 100% Jharkhand State funded housing initiative launched to ensure that vulnerable, tribal, and rural families deprived of Central PMAY housing build spacious 3-room pucca homes with permanent concrete roofing.',
    whatIsThis_hi: 'अबुआ आवास योजना झारखंड सरकार द्वारा शुरू की गई 100% राज्य-पोषित योजना है। इसका मुख्य उद्देश्य केंद्र सरकार की प्रधानमंत्री आवास योजना (PMAY-G) से वंचित जरूरतमंद, गरीब और ग्रामीण परिवारों को 3 कमरों का पक्का मकान और रसोईघर उपलब्ध कराना है।',
    
    benefitsList_en: [
      'Substantial ₹2,00,000 financial support (significantly higher than typical rural housing schemes like PMAY-G ₹1.20L).',
      'Mandates a spacious 3-room layout with an integrated kitchen for comfortable family living (minimum 31 sq. meters built-up area).',
      'Direct Benefit Transfer (DBT) into 4 milestone installments: 15% (₹30,000) on plinth, 25% (₹50,000) on lintel, 50% (₹1,00,000) on roof casting, and 10% (₹20,000) on completion.',
      'Additional wage assistance under MGNREGS (approx. 95 persondays unskilled labor = ~₹26,000+ directly to job card holder).',
      'Additional incentive for individual household latrine (IHHL) under Swachh Bharat Mission (approx. ₹12,000).',
      '100% state government funded with zero bank loan liability or interest burden on the beneficiary family.'
    ],
    benefitsList_hi: [
      '₹2,00,000 की बड़ी सरकारी वित्तीय सहायता जो सामान्य ग्रामीण आवास योजनाओं (जैसे पीएम आवास ₹1.20 लाख) से काफी अधिक है।',
      'परिवार के गरिमापूर्ण जीवन हेतु 3 पक्के कमरे तथा स्वच्छ रसोईघर का अनिवार्य प्रावधान (न्यूनतम 31 वर्ग मीटर यानी लगभग 334 वर्ग फीट)।',
      'पारदर्शी डीबीटी भुगतान 4 किस्तों में: पहली किस्त (15% - ₹30,000) प्लिंथ पर, दूसरी किस्त (25% - ₹50,000) लिंटेल स्तर पर, तीसरी किस्त (50% - ₹1,00,000) छत ढलाई पर, और चौथी किस्त (10% - ₹20,000) प्लास्टर/पूर्णता पर।',
      'मकान निर्माण में श्रम करने वाले परिवार को मनरेगा (MGNREGA) के तहत लगभग 95 मानव दिवस की मजदूरी (लगभग ₹26,000+) का अतिरिक्त सीधा लाभ।',
      'स्वच्छ भारत मिशन ग्रामीण (SBM-G) के अंतर्गत पक्के शौचालय निर्माण हेतु ₹12,000 की अतिरिक्त प्रोत्साहन राशि।',
      'शत-प्रतिशत झारखंड राज्य सरकार द्वारा वित्तपोषित — लाभार्थी परिवार पर किसी भी प्रकार के बैंक ऋण या ब्याज का कोई बोझ नहीं।'
    ],
    
    eligibility: {
      eligibleIf_en: [
        'Applicant must be a permanent resident of Jharkhand state.',
        'Household living in kutcha houses or temporary huts without a permanent concrete roof.',
        'Families not having benefited from PMAY-G, PMAY-U, or Dr. Bhimrao Ambedkar Awas Yojana.',
        'Priority given to Particularly Vulnerable Tribal Groups (PVTG), destitute households, widows, and disaster-affected families.'
      ],
      eligibleIf_hi: [
        'आवेदक झारखंड राज्य का स्थायी निवासी होना चाहिए।',
        'परिवार कच्चे मकान, मिट्टी की दीवारों या छप्पर की झोपड़ी में निवास कर रहा हो।',
        'परिवार के किसी भी सदस्य को पूर्व में पीएम आवास (PMAY) या बाबा साहेब आंबेडकर आवास का लाभ न मिला हो।',
        'आदिम जनजाति (PVTG), विधवा, प्राकृतिक आपदा प्रभावित और बेसहारा परिवारों को चयन में सर्वोच्च प्राथमिकता दी जाती है।'
      ],
      notEligibleIf_en: [
        'Households owning a pucca house anywhere in the country.',
        'Families with any member paying income tax or employed in regular government/public sector service.',
        'Owners of motorized four-wheeler vehicles or agricultural mechanized equipment (tractors).'
      ],
      notEligibleIf_hi: [
        'परिवार के पास देश में कहीं भी पक्का मकान पहले से मौजूद हो।',
        'परिवार का कोई भी सदस्य आयकरदाता (Income Tax Payer) या नियमित सरकारी सेवा में पदस्थ हो।',
        'चार पहिया मोटर वाहन या ट्रैक्टर धारक परिवार।'
      ]
    },
    
    requiredDocuments_en: [
      'Aadhaar Card of the applicant and adult family members',
      'Jharkhand Residential Certificate (Niwas Praman Patra) or Voter ID',
      'Ration Card copy (Yellow / Pink / White)',
      'Aadhaar-seeded personal bank account passbook copy',
      'MGNREGA Job Card (for daily wage labor benefit)',
      'Photographs of existing kutcha house (with family in front)',
      'Self-declaration of not owning any pucca house'
    ],
    requiredDocuments_hi: [
      'आवेदक व परिवार के वयस्क सदस्यों का आधार कार्ड',
      'झारखंड का स्थानीय निवास प्रमाण पत्र अथवा मतदाता पहचान पत्र',
      'झारखंड राशन कार्ड (जिसमें परिवार का नाम दर्ज हो)',
      'आधार से लिंक बैंक खाते की पासबुक प्रति',
      'मनरेगा जॉब कार्ड (दैनिक मजदूरी लाभ प्राप्त करने हेतु)',
      'वर्तमान कच्चे मकान की स्पष्ट तस्वीर (परिवार के सदस्यों के साथ)',
      'पूर्व में पक्का मकान न होने का स्व-घोषणा पत्र'
    ],
    
    howToApply_en: [
      'Obtain the official Abua Awas Yojana application form free of cost from your Gram Panchayat Bhawan or special "Aapki Yojana, Aapki Sarkar, Aapke Dwar" camp.',
      'Fill in personal details, Aadhaar number, existing housing condition, and bank account information.',
      'Attach photocopies of Aadhaar, Ration Card, Bank Passbook, MGNREGA Job Card, and photo of the kutcha house.',
      'Submit the physical application at your Panchayat camp or Block Development Office (BDO) and collect the stamped acknowledgement receipt.',
      'The Gram Sabha conducts field verification, calculates deprivation priority points, and publishes the provisional beneficiary waiting list for approval.'
    ],
    howToApply_hi: [
      'अपनी ग्राम पंचायत भवन अथवा विशेष "आपकी योजना, आपकी सरकार, आपके द्वार" शिविर से अबुआ आवास का फॉर्म निःशुल्क प्राप्त करें।',
      'फॉर्म में अपना नाम, आधार नंबर, परिवार के सदस्यों का विवरण, वर्तमान कच्चे घर की स्थिति और बैंक खाता संख्या सावधानीपूर्वक भरें।',
      'आधार कार्ड, राशन कार्ड, बैंक पासबुक, मनरेगा जॉब कार्ड और कच्चे घर के फोटो की स्व-हस्ताक्षरित प्रति संलग्न करें।',
      'अपने पंचायत शिविर या प्रखंड कार्यालय (BDO) में फॉर्म जमा कर पावती रसीद (Acknowledgement Receipt) प्राप्त करें।',
      'ग्राम सभा द्वारा भौतिक सत्यापन कर अभाव अंकों के आधार पर वरीयता सूची (Waiting List) तैयार कर स्वीकृति दी जाती है।'
    ],
    
    statusCheckGuide_en: `Step 1: Check Published Gram Sabha Priority Waiting List at Panchayat Bhawan\nVisit your local Gram Panchayat Bhawan or Block Development Office (BDO). The Rural Development Department publishes the verified Gram Sabha Priority Waiting List (वरीयता सूची) categorizing households by deprivation points (0 to 8 points). Families at the top of the waiting list are sanctioned houses in the current financial phase.\n\nStep 2: Track District & Block Sanction Register Online & Offline\nCheck the sanction register at your Block Development Office (BDO) housing counter by providing your 12-digit Aadhaar number or Application Acknowledgement Slip issued during "Aapki Sarkar Aapke Dwar" camp. Upon selection, the BDO issues an official Sanction Letter (Swikriti Patra) containing your unique Abua Awas Beneficiary ID.\n\nStep 3: Site Geotagging & Verification by Panchayat Secretary / JE\nBefore any installment is released, the Panchayat Secretary (पंचायत सेवक) and Junior Engineer (JE) conduct mandatory site inspection and upload geotagged photographs of your construction stage (Initial site -> Plinth -> Lintel -> Roof casting) on the state rural housing portal.\n\nStep 4: DBT Installment Tracking & Bank Aadhaar-NPCI Seeding\nInstallments are credited directly to your bank account via Direct Benefit Transfer (DBT). Ensure your bank account has active NPCI Aadhaar mapping. If you received SMS confirmation of disbursement but funds are not showing in your primary account, check all accounts linked to your Aadhaar or verify your DBT status via PFMS/bank branch.`,
    statusCheckGuide_hi: `चरण 1: पंचायत भवन में ग्राम सभा द्वारा अनुमोदित वरीयता सूची (Waiting List) देखें\nअपने ग्राम पंचायत भवन या प्रखंड विकास पदाधिकारी (BDO) कार्यालय के सूचना पट्ट पर चस्पा की गई अनुमोदित ग्राम सभा प्रतीक्षा सूची देखें। इस सूची में अभाव अंकों (0 से 8 अंक) के आधार पर नाम प्राथमिकता क्रम में दर्ज होते हैं। उच्च प्राथमिकता वाले परिवारों को चालू वित्तीय वर्ष में आवास स्वीकृत किए जाते हैं।\n\nचरण 2: प्रखंड कार्यालय (BDO) में स्वीकृति रजिस्टर व स्टेटस जांचें\nअपने प्रखंड कार्यालय के आवास पटल पर जाकर "आपकी योजना, आपकी सरकार, आपके द्वार" शिविर में मिली पावती रसीद (Acknowledgement Slip) या अपना 12 अंकों का आधार कार्ड नंबर दिखाकर स्वीकृति रजिस्टर (Sanction Register) में अपनी स्थिति जांचें। स्वीकृति होने पर BDO कार्यालय द्वारा आधिकारिक स्वीकृति पत्र जारी किया जाता है।\n\nचरण 3: पंचायत सेवक व कनीय अभियंता (JE) द्वारा जियो-टैगिंग (Geotagging)\nप्रत्येक किस्त जारी होने से पहले पंचायत सेवक और कनीय अभियंता द्वारा निर्माण स्थल का भौतिक निरीक्षण कर जियो-टैग युक्त फोटो पोर्टल पर अपलोड की जाती है (पुराना कच्चा घर -> प्लिंथ स्तर -> लिंटेल स्तर -> छत ढलाई)। जियो-टैगिंग की पुष्टि होते ही अगली किस्त का भुगतान प्रोसेस होता है।\n\nचरण 4: डीबीटी बैंक खाता व आधार-NPCI लिंक स्टेटस की पुष्टि करें\nअबुआ आवास का पैसा सीधे डीबीटी (DBT) के माध्यम से बैंक खाते में भेजा जाता है। यदि पहली या अगली किस्त जारी होने का सरकारी आदेश आ चुका है लेकिन आपके खाते में पैसा नहीं आया, तो तुरंत अपने बैंक जाकर जांचें कि आपका खाता आधार से NPCI डीबीटी के लिए मैप (Active Seeding) है या नहीं।`,
    officialStatusUrl: 'https://jharkhand.gov.in',
    
    commonProblems_en: [
      {
        problem: 'Name approved in Gram Sabha list but 1st installment not credited',
        solution: 'First installment requires mandatory Geotagging of the existing kutcha site by the Panchayat Sewak. Also ensure your bank account has active NPCI Aadhaar mapping for DBT.'
      },
      {
        problem: 'Construction reached roof level but next installment delayed',
        solution: 'Each installment requires milestone geotagged photographic verification (Plinth, Lintel, Roof). Contact your Panchayat Secretary / Junior Engineer to upload construction stage photos on the portal.'
      },
      {
        problem: 'Name omitted from priority waiting list despite living in kutcha house',
        solution: 'Submit an objection/appeal during the Gram Sabha social audit meeting or submit a rectification petition directly to the BDO / Sub-Divisional Officer (SDO).'
      }
    ],
    commonProblems_hi: [
      {
        problem: 'ग्राम सभा सूची में नाम स्वीकृत है पर पहली किस्त नहीं आई',
        solution: 'पहली किस्त जारी होने से पहले पंचायत सेवक द्वारा पुराने कच्चे घर की जियो-टैगिंग (Geotagging) अनिवार्य है। साथ ही बैंक में आधार NPCI डीबीटी मैपिंग सक्रिय होना जरूरी है।'
      },
      {
        problem: 'मकान का लिंटेल या छत ढलाई हो चुकी है पर अगली किस्त रुकी हुई है',
        solution: 'हर चरण (प्लिंथ, लिंटेल, छत) के पूरा होने पर भौतिक फोटो अपलोड होती है। अपने पंचायत सचिव या कनीय अभियंता (JE) से मिलकर कार्यस्थल का जियो-टैग फोटो पोर्टल पर दर्ज कराएं।'
      },
      {
        problem: 'कच्चे मकान में रहने के बावजूद प्राथमिकता सूची में नाम नहीं आया',
        solution: 'ग्राम सभा की सामाजिक अंकेक्षण (Social Audit) बैठक में आपत्ति दर्ज कराएं अथवा सीधे प्रखंड विकास पदाधिकारी (BDO) को पुनः भौतिक सत्यापन हेतु आवेदन दें।'
      }
    ],
    
    faqs_en: [
      {
        q: 'How to check your name in the new Abua Awas Yojana List 2026 online?',
        a: 'You can check your name by inspecting the published Gram Sabha Priority Waiting List at your local Gram Panchayat Bhawan or Block Development Office (BDO). District-wise approved beneficiary registers are published by the state rural development department following Gram Sabha social audit verifications.'
      },
      {
        q: 'When will the next installment money be credited in 2026 (paisa kab aayega)?',
        a: 'Installment disbursement follows your construction milestone geotagging. 1st installment (₹30,000) arrives within 15-30 days of sanction and initial geotagging. 2nd installment (₹50,000) arrives upon verified plinth foundation completion. 3rd installment (₹1,00,000) is released when walls reach lintel height and shuttering is ready. 4th installment (₹20,000) is transferred upon final roof and plaster inspection.'
      },
      {
        q: 'How much total money is provided under Abua Awas Yojana and what are the installments?',
        a: 'The scheme provides a total direct financial grant of ₹2,00,000 in 4 milestone-based DBT installments: 1st installment (15% - ₹30,000 at plinth level), 2nd installment (25% - ₹50,000 at lintel level), 3rd installment (50% - ₹1,00,000 for roof casting), and 4th installment (10% - ₹20,000 upon finishing and plaster), plus additional MGNREGA wages (~₹26,000) and toilet incentive (₹12,000).'
      },
      {
        q: 'How to track Abua Awas Yojana application status by Aadhaar number?',
        a: 'You can track your status by presenting your 12-digit Aadhaar Card number or your Application Acknowledgment Slip at your Block Development Office (BDO) housing cell or by consulting your Gram Panchayat Secretary, who accesses the administrative beneficiary monitoring portal.'
      },
      {
        q: 'Where to download Abua Awas Yojana Form PDF and how to submit it?',
        a: 'The official physical application and field verification form is distributed free of cost at Gram Panchayat offices and special "Aapki Yojana, Aapki Sarkar, Aapke Dwar" camps. Fill in personal details, Aadhaar numbers of family members, land/house condition, attach required documents, and submit it to collect an official acknowledgement receipt.'
      },
      {
        q: 'What is the required layout, naksha, and room size under Abua Awas Yojana?',
        a: 'Unlike central housing schemes with smaller carpet areas, Abua Awas mandates a spacious 3-room pucca house with an attached permanent kitchen, requiring a minimum plinth area of 31 square meters (approx. 334 sq. ft).'
      },
      {
        q: 'What should you do if your name is omitted from the waiting list despite living in a kutcha house?',
        a: 'If your family was wrongfully marked ineligible or missed in the priority waiting list, submit an objection during the Gram Sabha social audit meeting or submit a written petition along with kutcha house photographs to the Block Development Officer (BDO) or Sub-Divisional Officer (SDO) for re-verification.'
      },
      {
        q: 'Do beneficiaries receive extra MGNREGA wages and toilet construction assistance?',
        a: 'Yes. Beneficiaries are entitled to approximately 95 persondays of unskilled wage employment under MGNREGS (worth ~₹26,000+) deposited directly into their job card bank accounts, plus an additional ₹12,000 grant for toilet construction under the Swachh Bharat Mission (Grameen).'
      }
    ],
    faqs_hi: [
      {
        q: 'अबुआ आवास योजना की नई लिस्ट 2026 में अपना नाम ऑनलाइन कैसे चेक करें?',
        a: 'आप अपनी ग्राम पंचायत भवन या प्रखंड विकास पदाधिकारी (BDO) कार्यालय के सूचना पट्ट पर चस्पा की गई अनुमोदित ग्राम सभा प्रतीक्षा सूची (Waiting List) में अपना नाम देख सकते हैं। इसके अलावा ग्रामीण विकास विभाग द्वारा स्वीकृत लाभार्थियों का रजिस्टर पंचायत स्तर पर उपलब्ध कराया जाता है।'
      },
      {
        q: 'अबुआ आवास योजना का पैसा (अगली किस्त) कब तक आएगा 2026 में?',
        a: 'किस्त का भुगतान निर्माण प्रगति की जियो-टैगिंग पर निर्भर करता है। पहली किस्त (₹30,000) स्वीकृति व प्रारंभिक जियो-टैगिंग के 15-30 दिन में आती है। दूसरी किस्त (₹50,000) प्लिंथ (नींव) का सत्यापन होने पर, तीसरी किस्त (₹1,00,000) लिंटेल स्तर पूरा होने पर, और चौथी किस्त (₹20,000) छत ढलाई व प्लास्टर पूर्ण होने पर डीबीटी द्वारा खाते में भेजी जाती है।'
      },
      {
        q: 'अबुआ आवास योजना में कुल कितना पैसा मिलता है और 4 किस्तें कैसे आती हैं?',
        a: 'योजना के तहत 3 कमरों के पक्के मकान के लिए कुल ₹2,00,000 की सरकारी सहायता 4 किस्तों में सीधे बैंक खाते में मिलती है: पहली किस्त 15% (₹30,000 प्लिंथ पर), दूसरी किस्त 25% (₹50,000 लिंटेल पर), तीसरी किस्त 50% (₹1,00,000 छत ढलाई पर), और चौथी किस्त 10% (₹20,000 प्लास्टर व पूर्णता पर), साथ में मनरेगा मजदूरी (~₹26,000) और शौचालय प्रोत्साहन (₹12,000) अतिरिक्त मिलता है।'
      },
      {
        q: 'अबुआ आवास योजना का स्टेटस आधार कार्ड नंबर से कैसे चेक करें?',
        a: 'अपने प्रखंड विकास पदाधिकारी (BDO) कार्यालय के आवास पटल अथवा पंचायत सचिव के पास जाकर अपना 12 अंकों का आधार नंबर और आवेदन पावती रसीद दिखाकर अपनी स्वीकृति, जियो-टैगिंग और डीबीटी भुगतान का लाइव स्टेटस चेक कर सकते हैं।'
      },
      {
        q: 'अबुआ आवास योजना का आवेदन फॉर्म PDF कैसे डाउनलोड करें और कैसे भरें?',
        a: 'अबुआ आवास योजना का फॉर्म अपनी ग्राम पंचायत अथवा "आपकी योजना आपकी सरकार आपके द्वार" शिविर से पूरी तरह निःशुल्क प्राप्त किया जा सकता है। फॉर्म में अपना नाम, आधार नंबर, परिवार के सदस्यों का विवरण, जमीन का ब्योरा और बैंक खाता भरकर कच्चे घर के फोटो के साथ जमा कर पावती रसीद जरूर लें।'
      },
      {
        q: 'अबुआ आवास योजना के मकान का नक्शा (Naksha) और कमरे का आकार क्या है?',
        a: 'इस योजना में 3 पक्के कमरे और एक अलग पक्की रसोई का निर्माण अनिवार्य है, जिसका न्यूनतम कारपेट एरिया 31 वर्ग मीटर (लगभग 334 वर्ग फीट) होना जरूरी है।'
      },
      {
        q: 'कच्चे मकान में रहने के बावजूद लिस्ट में नाम न आने पर शिकायत कहाँ करें?',
        a: 'यदि जरूरतमंद होने के बाद भी नाम सूची में नहीं आया है, तो ग्राम सभा की सामाजिक अंकेक्षण (Social Audit) बैठक में आपत्ति दर्ज कराएं अथवा सीधे प्रखंड विकास पदाधिकारी (BDO) या अनुमंडल पदाधिकारी (SDO) को पुनः भौतिक सत्यापन हेतु लिखित आवेदन दें।'
      },
      {
        q: 'क्या अबुआ आवास के साथ मनरेगा मजदूरी और शौचालय का पैसा भी अलग से मिलता है?',
        a: 'हाँ, अबुआ आवास योजना के लाभार्थी को मकान निर्माण में श्रम करने हेतु मनरेगा के तहत लगभग 95 मानव दिवस की अकुशल मजदूरी (~₹26,000+) सीधे जॉब कार्ड खाते में मिलती है, और स्वच्छ भारत मिशन ग्रामीण के तहत ₹12,000 शौचालय निर्माण हेतु अतिरिक्त दिया जाता है।'
      }
    ],
    
    officialSources: [
      {
        name: 'Rural Development Department, Govt. of Jharkhand',
        authority: 'Government of Jharkhand',
        url: 'https://jharkhand.gov.in',
        verificationDate: 'November 21, 2026'
      }
    ],
    keywords: [
      'abua awas yojana',
      'jharkhand abua awas yojana',
      'अबुआ आवास योजना',
      'अबुआ आवास योजना झारखंड लिस्ट pdf download',
      'abua awas yojana list 2026',
      'abua awas yojana jharkhand list check online 2026',
      'abua awas yojana jharkhand list check online',
      'abua awas yojana list 2026 jharkhand',
      'abua awas yojana list 2026 jharkhand online',
      'abua awas yojana jharkhand list kaise check kare',
      'अबुआ आवास योजना झारखंड लिस्ट',
      'अबुआ आवास योजना झारखंड',
      'अबुआ आवास योजना झारखंड लिस्ट चेक ऑनलाइन 2026',
      'अबुआ आवास योजना झारखंड लिस्ट चेक ऑनलाइन',
      'अबुआ आवास लिस्ट 2026',
      'abuwa awas list',
      'abuwa awas yojana',
      'abua awas yojana ranchi',
      'abua awas yojana list pdf',
      'abua awas yojana status check',
      'abua awas yojana status check by aadhaar number',
      'abua awas yojana track status',
      'abua awas yojana payment status',
      'abua awas yojana official website',
      'abua आवास योजना का पैसा कब तक आएगा 2026',
      'abua awas yojana jharkhand paisa kab milega',
      'abua awas ka paisa kab milega 2026',
      'अबुआ आवास का पैसा कब तक आएगा',
      'abua awas yojana me kitna paisa milta hai',
      'abua awas yojana kitna paisa milta hai',
      'abua awas yojana amount',
      'abua awas yojana total amount',
      'abua awas yojana 2 lakh',
      'abua awas yojana 2nd installment',
      'abua awas yojana 3 kist kab aayegi',
      'abua awas yojana form pdf',
      'abua awas yojana form pdf download',
      'abua awas yojana form kaise bhare',
      'how to fill abua awas yojana form',
      'abua awas yojana jharkhand online apply',
      'abua awas yojana gramin list',
      'abua awas yojana naksha',
      'abua awas yojana kisko milega',
      'abua awas yojana who is eligible',
      'eligibility for abua awas yojana',
      'how to check abua awas yojana list',
      'how to check abua awas yojana status',
      'how to check abua awas yojana status online',
      'abua awas yojana online list jharkhand',
      'abua awas yojana kya hai',
      'what is abua awas yojana',
      'abua awas yojana benefits',
      'abua awas yojana me kya kya document chahiye',
      'abua awas yojana 2026',
      'abua awas yojana - ग्रामीण list'
    ],
    seoTitle_hi: 'अबुआ आवास योजना लिस्ट 2026: नाम कैसे देखें, किस्त कब आएगी व स्टेटस',
    metaDescription_en: 'Check your name in Jharkhand Abua Awas Yojana 2026 new list online, 4 installment payment release dates (paisa kab aayega), Aadhaar status check, and PDF form download.',
    metaDescription_hi: 'अबुआ आवास की नई लिस्ट में आपका नाम है या नहीं? मोबाइल से नाम देखने का तरीका, किस्त कहां अटकी है और नाम न हो तो आगे क्या करें — सब खुद जांचें।'
  },
{
    id: 'national-scholarship-portal',
    slug: 'national-scholarship-portal-nsp-guide',
    title_en: 'National Scholarship Portal (NSP): OTR, Scheme-Wise Last Dates, Documents and Payment Status',
    title_hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP): OTR, योजना-वार अंतिम तिथि, दस्तावेज़ और भुगतान स्थिति',
    seoTitle_en: 'NSP Scholarship: OTR, Last Date & Payment Status',
    seoTitle_hi: 'NSP छात्रवृत्ति: OTR, अंतिम तिथि व भुगतान स्थिति',
    shortTitle_en: 'National Scholarship Portal (NSP)',
    shortTitle_hi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP)',
    category: 'scholarships',
    state: 'all-india',
    stateLabel_en: 'Central (All India)',
    stateLabel_hi: 'केंद्र सरकार (अखिल भारतीय)',
    status: 'Updated',
    lastVerified: 'December 2026',
    benefitSummary_en: 'One portal for 160 central, centrally sponsored and state scholarship schemes — a free 14-digit OTR for the whole academic career, two levels of verification, and payment by DBT into an Aadhaar-seeded account.',
    benefitSummary_hi: '160 केंद्रीय, केंद्र-प्रायोजित और राज्य छात्रवृत्ति योजनाओं के लिए एक पोर्टल — पूरे शैक्षणिक जीवन के लिए मुफ़्त 14 अंकों का OTR, दो स्तरों का सत्यापन, और आधार-सीडेड खाते में DBT भुगतान।',
    benefitAmount_en: '₹3,500 to ₹20,000+ a year, depending on the scheme',
    benefitAmount_hi: 'योजना के अनुसार ₹3,500 से ₹20,000+ प्रति वर्ष',
    whoCanApply_en: 'Students in a recognised school, college or institute with a UDISE+ or AISHE code, within the scheme’s category and income ceiling — ₹2.5 lakh for most pre- and post-matric schemes, ₹3.5 lakh for NMMSS and ₹4.5 lakh for CSSS.',
    whoCanApply_hi: 'UDISE+ या AISHE कोड वाले मान्यता प्राप्त स्कूल, कॉलेज या संस्थान के छात्र, योजना की श्रेणी और आय सीमा के भीतर — अधिकांश प्री- व पोस्ट-मैट्रिक योजनाओं में ₹2.5 लाख, NMMSS में ₹3.5 लाख और CSSS में ₹4.5 लाख।',
    applicationMode: 'Online only, on scholarships.gov.in; OTR is free and can also be made at a CSC for ₹30',
    applicationMode_hi: 'केवल ऑनलाइन, scholarships.gov.in पर; OTR मुफ़्त है और CSC पर ₹30 में भी बन सकता है',
    bannerImage: '/images/schemes/national-scholarship-portal.webp',
    whatIsThis_en: 'NSP is a Mission Mode Project under the National e-Governance Plan, run by NIC under the Ministry of Electronics and IT, which carries a scholarship from application to sanction and payment on one platform. In AY 2025-26 it hosted 160 schemes from 16 central ministries and departments, with 23 states and union territories onboard and 2.95 lakh KYC-approved institutes. [Source 1] [Source 4]',
    whatIsThis_hi: 'NSP राष्ट्रीय ई-गवर्नेंस योजना के तहत एक मिशन मोड प्रोजेक्ट है, जिसे इलेक्ट्रॉनिक्स एवं सूचना प्रौद्योगिकी मंत्रालय के अधीन NIC चलाता है और जो आवेदन से मंज़ूरी व भुगतान तक पूरी छात्रवृत्ति एक ही प्लेटफॉर्म पर लाता है। सत्र 2025-26 में इस पर 16 केंद्रीय मंत्रालयों व विभागों की 160 योजनाएँ थीं, 23 राज्य व केंद्रशासित प्रदेश जुड़े थे और 2.95 लाख संस्थान KYC-स्वीकृत थे। [Source 1] [Source 4]',
    benefitsList_en: [
      'One application window for central, centrally sponsored and state schemes — 160 schemes from 16 ministries and departments were onboarded for AY 2025-26. [Source 4]',
      'A single 14-digit OTR number, generated free, that stays valid for the whole academic career and ends the yearly re-registration and document upload. [Source 1] [Source 3]',
      'Two-level verification — the institute first, then the district, state or ministry nodal officer — with the stage visible in your login. [Source 5]',
      'Payment by DBT into your Aadhaar-seeded bank account through PFMS, trackable with your Aadhaar number, account number or application ID. [Source 5]',
      'Scheme-wise rates rather than one common amount: ₹12,000 a year under NMMSS, ₹12,000 at graduation and ₹20,000 at post-graduation under CSSS, and course fees plus an academic allowance under post-matric SC. [Source 5] [Source 6] [Source 7]',
      'No fee on the portal for OTR or the application; a CSC may charge ₹30 for the whole job, including biometric authentication and form filling. [Source 3]',
      'Renewal is online each year from the same OTR login, without registering again. [Source 1]'
    ],
    benefitsList_hi: [
      'केंद्रीय, केंद्र-प्रायोजित और राज्य योजनाओं के लिए एक ही आवेदन खिड़की — सत्र 2025-26 में 16 मंत्रालयों व विभागों की 160 योजनाएँ जोड़ी गईं। [Source 4]',
      'एक ही 14 अंकों का OTR, मुफ़्त, पूरे शैक्षणिक जीवन तक मान्य, जिससे हर साल दोबारा पंजीकरण और दस्तावेज़ अपलोड करने की झंझट खत्म। [Source 1] [Source 3]',
      'दो स्तरों का सत्यापन — पहले संस्थान, फिर जिला, राज्य या मंत्रालय का नोडल अधिकारी — और हर स्तर आपके लॉगिन में दिखता है। [Source 5]',
      'PFMS से DBT द्वारा आधार-सीडेड बैंक खाते में भुगतान, जिसे आधार नंबर, खाता संख्या या आवेदन आईडी से ट्रैक किया जा सकता है। [Source 5]',
      'एक तय रकम नहीं, योजना-वार दरें: NMMSS में ₹12,000 प्रति वर्ष, CSSS में स्नातक पर ₹12,000 और परास्नातक पर ₹20,000, और पोस्ट-मैट्रिक SC में पाठ्यक्रम शुल्क के साथ शैक्षणिक भत्ता। [Source 5] [Source 6] [Source 7]',
      'OTR या आवेदन का पोर्टल पर कोई शुल्क नहीं; CSC पूरे काम का ₹30 ले सकता है, जिसमें बायोमेट्रिक प्रमाणीकरण और फॉर्म भरना शामिल है। [Source 3]',
      'नवीनीकरण हर साल उसी OTR लॉगिन से ऑनलाइन होता है, दोबारा पंजीकरण की ज़रूरत नहीं। [Source 1]'
    ],
    eligibility: {
      eligibleIf_en: [
        'Studying in a recognised school, college, ITI, polytechnic or university whose institute is registered on NSP with a UDISE+ or AISHE code. [Source 1]',
        'Meeting the chosen scheme’s own conditions — category, income ceiling, minimum marks and course type; NSP itself only hosts the schemes. [Source 2]',
        'Family income within the ceiling: ₹2.5 lakh for most pre-matric and post-matric schemes, ₹3.5 lakh for NMMSS and ₹4.5 lakh for CSSS. [Source 5] [Source 6] [Source 7]',
        'An Aadhaar number, or an Aadhaar enrolment ID where none has been issued, and an active mobile number linked to it. [Source 3]',
        'A bank account in the student’s own name, active and seeded with Aadhaar, for the DBT payment. [Source 5]',
        'For CSSS, above the 80th percentile of successful Class XII candidates in the relevant stream, and a regular degree course — not distance, correspondence or diploma. [Source 5]',
        'For renewal, a pass in the previous year and, under CSSS, at least 50% marks and 75% attendance. [Source 5]'
      ],
      eligibleIf_hi: [
        'मान्यता प्राप्त स्कूल, कॉलेज, आईटीआई, पॉलिटेक्निक या यूनिवर्सिटी में पढ़ाई, जिसका संस्थान NSP पर UDISE+ या AISHE कोड के साथ पंजीकृत हो। [Source 1]',
        'चुनी गई योजना की अपनी शर्तें पूरी हों — श्रेणी, आय सीमा, न्यूनतम अंक और पाठ्यक्रम का प्रकार; NSP केवल योजनाओं को होस्ट करता है। [Source 2]',
        'पारिवारिक आय सीमा के भीतर: अधिकांश प्री-मैट्रिक व पोस्ट-मैट्रिक योजनाओं में ₹2.5 लाख, NMMSS में ₹3.5 लाख और CSSS में ₹4.5 लाख। [Source 5] [Source 6] [Source 7]',
        'आधार नंबर, या न मिला हो तो आधार नामांकन आईडी, और उससे जुड़ा सक्रिय मोबाइल नंबर। [Source 3]',
        'DBT भुगतान के लिए छात्र के अपने नाम का बैंक खाता, जो सक्रिय और आधार से सीडेड हो। [Source 5]',
        'CSSS के लिए संबंधित स्ट्रीम में कक्षा XII के उत्तीर्ण छात्रों के 80वें पर्सेंटाइल से ऊपर, और नियमित डिग्री पाठ्यक्रम — दूरस्थ, पत्राचार या डिप्लोमा नहीं। [Source 5]',
        'नवीनीकरण के लिए पिछला वर्ष पास, और CSSS में कम से कम 50% अंक तथा 75% उपस्थिति। [Source 5]'
      ],
      notEligibleIf_en: [
        'No OTR number — the portal does not accept a scholarship application without one. [Source 1]',
        'Two merit-based scholarships in the same academic year; from AY 2026-27 one merit-based scheme plus one or more welfare-based schemes is allowed. [Source 1]',
        'Distance, correspondence or diploma study under CSSS, and students who took a drop after Class XII. [Source 5]',
        'Family income above the scheme’s ceiling, or no income certificate from the competent authority. [Source 5] [Source 6]',
        'Already holding another merit scholarship, state scholarship, fee waiver or fee reimbursement, where the scheme bars it. [Source 5]',
        'An application filed after the scheme’s closing date, or left unverified by the institute within its window. [Source 2]'
      ],
      notEligibleIf_hi: [
        'OTR नंबर नहीं — पोर्टल उसके बिना छात्रवृत्ति आवेदन स्वीकार नहीं करता। [Source 1]',
        'एक ही सत्र में दो मेरिट-आधारित छात्रवृत्तियाँ; 2026-27 से एक मेरिट-आधारित और एक या अधिक कल्याणकारी योजनाएँ मान्य हैं। [Source 1]',
        'CSSS में दूरस्थ, पत्राचार या डिप्लोमा पढ़ाई, और कक्षा XII के बाद ड्रॉप लेने वाले छात्र। [Source 5]',
        'योजना की सीमा से अधिक पारिवारिक आय, या सक्षम अधिकारी से आय प्रमाण पत्र नहीं। [Source 5] [Source 6]',
        'पहले से कोई अन्य मेरिट छात्रवृत्ति, राज्य छात्रवृत्ति, फीस माफी या फीस प्रतिपूर्ति, जहाँ योजना उसे मना करती है। [Source 5]',
        'योजना की अंतिम तिथि के बाद भरा गया आवेदन, या जिसे संस्थान ने अपनी अवधि में सत्यापित नहीं किया। [Source 2]'
      ]
    },
    requiredDocuments_en: [
      'An active mobile number, linked to your Aadhaar, for the OTP and for the face-authentication reference number.',
      'Your Aadhaar number; where none has been issued, the Aadhaar enrolment ID, or a parent’s or guardian’s Aadhaar if the student is a minor.',
      'An Android phone with the NSP OTR app and the AadhaarFaceRD app installed, or a visit to a CSC for biometric authentication.',
      'Bank passbook or statement showing the account number and IFSC, to check the Aadhaar seeding status in the OTR profile.',
      'Income certificate from the competent authority — Tehsildar, SDM or revenue officer — for the ceiling that applies: ₹2.5 lakh for most schemes, ₹3.5 lakh for NMMSS, ₹4.5 lakh for CSSS.',
      'Caste or category certificate for SC, ST, OBC, EBC or DNT, where you are applying in that category.',
      'Previous examination marksheet — the Class X or Class XII result for a fresh application, and the last annual result for renewal.',
      'Bonafide certificate and current fee receipt from the institute, whose UDISE+ or AISHE code must be registered on NSP.',
      'Passbook or cancelled cheque in the student’s own name, with the account active, not dormant, and seeded with Aadhaar for DBT.',
      'UDID card or disability certificate for the disability-specific schemes, and AICTE or institute proof where the scheme asks for it.'
    ],
    requiredDocuments_hi: [
      'सक्रिय मोबाइल नंबर, जो आधार से जुड़ा हो — OTP और फेस ऑथेंटिकेशन के संदर्भ नंबर के लिए।',
      'आपका आधार नंबर; न मिला हो तो आधार नामांकन आईडी (EID) या, नाबालिग छात्र के लिए, माता-पिता/अभिभावक का आधार।',
      'NSP OTR ऐप और AadhaarFaceRD ऐप वाला एंड्रॉयड फोन, या बायोमेट्रिक प्रमाणीकरण के लिए CSC पर जाना।',
      'बैंक पासबुक या स्टेटमेंट, जिसमें खाता संख्या और IFSC हो — OTR प्रोफाइल में आधार सीडिंग स्थिति देखने के लिए।',
      'सक्षम अधिकारी — तहसीलदार, SDM या राजस्व अधिकारी — से आय प्रमाण पत्र, उस सीमा के लिए जो लागू है: अधिकांश योजनाओं में ₹2.5 लाख, NMMSS में ₹3.5 लाख, CSSS में ₹4.5 लाख।',
      'जाति या श्रेणी प्रमाण पत्र — SC, ST, OBC, EBC या DNT — अगर उसी श्रेणी में आवेदन कर रहे हैं।',
      'पिछली परीक्षा की अंकतालिका — नए आवेदन में कक्षा X या XII का परिणाम, नवीनीकरण में पिछले वर्ष का परिणाम।',
      'संस्थान से बोनाफाइड प्रमाण पत्र और वर्तमान फीस रसीद, जिसका UDISE+ या AISHE कोड NSP पर पंजीकृत होना चाहिए।',
      'छात्र के अपने नाम की पासबुक या कैंसिल चेक, खाता सक्रिय, डॉर्मेंट नहीं, और DBT के लिए आधार से सीडेड।',
      'दिव्यांगता से जुड़ी योजनाओं के लिए UDID कार्ड या दिव्यांगता प्रमाण पत्र, और जहाँ योजना माँगे वहाँ AICTE या संस्थान का प्रमाण।'
    ],
    howToApply_en: [
      'Generate the OTR number on the NSP OTR page or app with an active mobile number, Aadhaar e-KYC and face authentication in the NSP OTR app with AadhaarFaceRD.',
      'Log in with the OTR ID, check the scheme card for its own dates, and pick the scheme you are eligible for; name, date of birth and photograph come from the OTR.',
      'Upload the category, income and previous-result documents, confirm the bank details are the student’s own Aadhaar-seeded account, and final submit.',
      'The Institute Nodal Officer verifies at L1 inside the institute window, and marks the form defective if something has to be corrected.',
      'The district, state or ministry nodal officer verifies at L2, after which the scheme sanctions the scholarship.',
      'The amount is credited by DBT through PFMS into the Aadhaar-seeded account, and can be tracked on the PFMS Know Your Payment page.'
    ],
    howToApply_hi: [
      'NSP OTR पेज या ऐप पर सक्रिय मोबाइल नंबर, आधार ई-केवाईसी और NSP OTR ऐप में AadhaarFaceRD से फेस ऑथेंटिकेशन के साथ OTR नंबर बनाएँ।',
      'OTR आईडी से लॉगिन करें, योजना के कार्ड पर उसकी अपनी तिथियाँ देखें और वह योजना चुनें जिसके आप पात्र हैं; नाम, जन्मतिथि व फोटो OTR से आते हैं।',
      'श्रेणी, आय और पिछले परिणाम के दस्तावेज़ अपलोड करें, बैंक विवरण छात्र के अपने आधार-सीडेड खाते का हो यह जाँचें, और फाइनल सबमिट करें।',
      'संस्थान नोडल अधिकारी तय अवधि में L1 पर सत्यापन करता है, और सुधार की ज़रूरत होने पर फॉर्म डिफेक्टिव चिह्नित करता है।',
      'जिला, राज्य या मंत्रालय का नोडल अधिकारी L2 पर सत्यापन करता है, उसके बाद योजना छात्रवृत्ति मंज़ूर करती है।',
      'राशि PFMS के जरिए DBT से आधार-सीडेड खाते में आती है और PFMS के Know Your Payment पेज पर ट्रैक की जा सकती है।'
    ],
    statusCheckGuide_en: 'Log in on scholarships.gov.in with the OTR number and password, open My Applications and see whether the file is pending with the institute (L1), has moved to the district or state nodal officer (L2), is sanctioned, or has been sent for payment. For the payment itself, use Know Your Payment on PFMS with the Aadhaar number, bank account number or NSP application ID.',
    statusCheckGuide_hi: 'scholarships.gov.in पर OTR नंबर व पासवर्ड से लॉगिन करें, My Applications खोलें और देखें कि फाइल संस्थान (L1) पर लंबित है, जिला या राज्य नोडल अधिकारी (L2) के पास गई है, मंज़ूर हुई है या भुगतान के लिए भेजी गई है। भुगतान के लिए PFMS के Know Your Payment पर आधार नंबर, बैंक खाता संख्या या NSP आवेदन आईडी डालें।',
    officialStatusUrl: 'https://scholarships.gov.in',
    commonProblems_en: [
      {
        problem: 'Face authentication fails and OTR is not generated',
        solution: 'Check whether the biometrics are locked in your Aadhaar. Unlock them in mAadhaar or the My Aadhaar portal and retry only when the status shows Unlocked; keep the AadhaarFaceRD app updated and use good light.'
      },
      {
        problem: 'The institute has marked the application defective',
        solution: 'Open the application, read the defect remark, correct the upload or the entry, and resubmit inside the defective-application window. A form that is not corrected in that window is not carried forward.'
      },
      {
        problem: 'OTR shows the bank account as not Aadhaar-seeded',
        solution: 'In the OTR login open Profile Details and use the Aadhaar Seeding option to check it again. If it still shows not seeded, the branch has to seed the account for DBT; a dormant account or a name that differs from Aadhaar will also stop payment.'
      },
      {
        problem: 'Payment is sanctioned but the money has not arrived',
        solution: 'Check the stage in My Applications, then use Know Your Payment on PFMS with the Aadhaar number, account number or application ID. Aadhaar-based payment is routed to the Aadhaar-linked account even if another account was entered in the form.'
      },
      {
        problem: 'The college or school is not in the institute dropdown',
        solution: 'The institute must be registered and KYC-approved on NSP with its UDISE+ or AISHE code. Ask the institute to contact the state nodal officer for the scheme; a student cannot add an institute from the login.'
      }
    ],
    commonProblems_hi: [
      {
        problem: 'फेस ऑथेंटिकेशन विफल हो रहा है और OTR नहीं बन रहा',
        solution: 'देखें कि आधार में बायोमेट्रिक लॉक है या नहीं। mAadhaar या My Aadhaar पोर्टल से उसे अनलॉक करें और स्थिति Unlocked दिखने पर ही दोबारा कोशिश करें; AadhaarFaceRD ऐप अपडेट रखें और अच्छी रोशनी में प्रयास करें।'
      },
      {
        problem: 'संस्थान ने आवेदन डिफेक्टिव चिह्नित कर दिया',
        solution: 'आवेदन खोलकर रिमार्क पढ़ें, अपलोड या जानकारी ठीक करें और डिफेक्टिव आवेदन की अवधि के भीतर दोबारा सबमिट करें। उस अवधि में सुधार न होने पर आवेदन आगे नहीं बढ़ता।'
      },
      {
        problem: 'OTR पर बैंक खाता आधार-सीडेड नहीं दिख रहा',
        solution: 'OTR लॉगिन में Profile Details खोलकर Aadhaar Seeding विकल्प से दोबारा जाँचें। फिर भी न दिखे तो शाखा को DBT के लिए खाता सीड करना होगा; डॉर्मेंट खाता या आधार से अलग नाम भी भुगतान रोक देता है।'
      },
      {
        problem: 'भुगतान मंज़ूर है पर पैसा नहीं आया',
        solution: 'My Applications में स्तर देखें, फिर PFMS के Know Your Payment पर आधार नंबर, खाता संख्या या आवेदन आईडी डालें। आधार-आधारित भुगतान उसी खाते में जाता है जो आधार से जुड़ा है, भले फॉर्म में कोई दूसरा खाता लिखा हो।'
      },
      {
        problem: 'कॉलेज या स्कूल संस्थान की सूची में नहीं है',
        solution: 'संस्थान का NSP पर UDISE+ या AISHE कोड के साथ पंजीकृत और KYC-स्वीकृत होना ज़रूरी है। संस्थान से कहें कि योजना के राज्य नोडल अधिकारी से संपर्क करे; छात्र लॉगिन से संस्थान नहीं जोड़ सकता।'
      }
    ],
    faqs_en: [
      {
        q: 'Is OTR compulsory for every scholarship on NSP?',
        a: 'Yes. OTR is mandatory for all services on the portal, not only for scholarships. It is a 14-digit number issued on your Aadhaar or Aadhaar enrolment ID, it is free, and it stays valid for your whole academic career. Without it you cannot log in or file an application.'
      },
      {
        q: 'Can I apply for more than one scholarship in the same year?',
        a: 'From AY 2026-27 a student may apply for one merit-based scholarship and one or more welfare-based schemes, subject to each scheme’s eligibility. Two merit-based scholarships in the same year are not allowed, and some schemes such as CSSS also bar any other scholarship, fee waiver or reimbursement.'
      },
      {
        q: 'What is the last date for NSP this year?',
        a: 'Most schemes accept student applications until 31 December 2026, with defective applications and institute verification up to 15 January 2027 and district, state or ministry verification up to 31 January 2027. Some schemes closed earlier: Top Class Education for SC students and PM YASASVI Top Class Education in College closed on 11 December 2026. NMMS lists 31 December 2026 for students but its institute verification closed on 30 November 2026. Check your scheme’s card on the portal.'
      },
      {
        q: 'My face authentication keeps failing. What should I do?',
        a: 'First check whether the biometrics are locked in your Aadhaar. Face authentication fails while the lock is on, so unlock it in mAadhaar or the My Aadhaar portal and confirm the status shows Unlocked. Keep the AadhaarFaceRD app updated, use good light, and remember that a minor can authenticate on a parent’s or guardian’s Aadhaar.'
      },
      {
        q: 'Do I have to pay anything for OTR or the application?',
        a: 'No. There is no fee for OTR or for filing the application on the portal. A Common Service Centre may charge ₹30 for the whole job — reference number, biometric authentication, OTR and the complete application form — and anything more than that is not the prescribed charge.'
      },
      {
        q: 'OTR says my bank account is not Aadhaar-seeded, but the bank says it is.',
        a: 'Open the OTR login, go to Profile Details and use the Aadhaar Seeding option to check again. If it still shows not seeded, the branch has to seed the account for DBT. A dormant account or a name that does not match the Aadhaar also stops the payment.'
      },
      {
        q: 'My college is not in the institute dropdown.',
        a: 'The institute has to be registered and KYC-approved on NSP with its UDISE+ or AISHE code. Ask the college or school to contact the state nodal officer for the scheme and complete registration; you cannot add an institute from the student login.'
      },
      {
        q: 'How much does the Central Sector Scheme of Scholarship pay?',
        a: '₹12,000 a year at graduation level for the first three years and ₹20,000 a year at post-graduation. Students in a five-year or integrated professional course get ₹20,000 in the fourth and fifth year, while B.Tech and B.E. students get ₹12,000 for three years and ₹20,000 in the fourth.'
      },
      {
        q: 'What marks do I need to keep the scholarship?',
        a: 'Under CSSS you must pass the annual examination with at least 50% marks and keep at least 75% attendance to renew each year. NMMSS requires clear promotion each year, and 60% in Class X, relaxable by 5% for SC and ST students, to continue at the higher secondary stage.'
      },
      {
        q: 'Is NMMSS for Classes IX to XII?',
        a: 'Yes. NMMSS pays ₹12,000 a year for Classes IX to XII to students of government, government-aided and local body schools whose parental income is up to ₹3.5 lakh. Selection is through the state-level MAT and SAT test taken in Class VIII, for which you need 55% in Class VII, relaxable by 5% for SC and ST students.'
      },
      {
        q: 'My college has verified the application. Does that mean the money is cleared?',
        a: 'No. Institute verification is only the first level. The district, state or ministry nodal officer verifies at the second level, and the scholarship is sanctioned and paid only after that. Your login shows which stage the file has reached.'
      },
      {
        q: 'Can I correct my application after final submit?',
        a: 'Not directly. After final submit the form moves to the institute and cannot be edited. If the institute marks it defective, correct it inside the defective-application window. Otherwise withdraw the application before it is approved at the second level or paid, fix your OTR details, and apply again.'
      },
      {
        q: 'Are the minority pre-matric and post-matric scholarships still available on NSP?',
        a: 'The Ministry of Minority Affairs ran its pre-matric, post-matric and merit-cum-means schemes up to AY 2021-22, and they were not approved for implementation beyond that year. Treat any agent promising them for a later session with suspicion and check the scheme list on NSP.'
      },
      {
        q: 'Whom do I contact when the portal or the payment fails?',
        a: 'For portal, OTR or login problems the NSP helpdesk is 0120-6619540 from 8 am to 8 pm and helpdesk@nsp.gov.in. For a payment that is stuck or returned, use the PFMS helpline 1800 118 111 or helpdesk-pfms@gov.in, and quote the NSP application ID.'
      }
    ],
    faqs_hi: [
      {
        q: 'क्या NSP की हर छात्रवृत्ति के लिए OTR अनिवार्य है?',
        a: 'हाँ। OTR पोर्टल की सभी सेवाओं के लिए अनिवार्य है, केवल छात्रवृत्तियों के लिए नहीं। यह आधार या आधार नामांकन आईडी पर जारी 14 अंकों का नंबर है, मुफ़्त है, और पूरे शैक्षणिक जीवन तक मान्य रहता है। इसके बिना न लॉगिन होता है न आवेदन।'
      },
      {
        q: 'क्या एक ही वर्ष में एक से अधिक छात्रवृत्तियों के लिए आवेदन कर सकते हैं?',
        a: 'सत्र 2026-27 से एक छात्र एक मेरिट-आधारित छात्रवृत्ति और एक या अधिक कल्याणकारी योजनाओं के लिए आवेदन कर सकता है, बशर्ते हर योजना की पात्रता पूरी हो। एक ही वर्ष में दो मेरिट-आधारित छात्रवृत्तियाँ मान्य नहीं हैं, और CSSS जैसी कुछ योजनाएँ किसी अन्य छात्रवृत्ति, फीस माफी या प्रतिपूर्ति को भी मना करती हैं।'
      },
      {
        q: 'इस वर्ष NSP की अंतिम तिथि क्या है?',
        a: 'अधिकांश योजनाओं में छात्र आवेदन 31 दिसंबर 2026 तक हैं, डिफेक्टिव आवेदन व संस्थान सत्यापन 15 जनवरी 2027 तक और जिला, राज्य या मंत्रालय सत्यापन 31 जनवरी 2027 तक। कुछ योजनाएं पहले बंद हुईं: Top Class Education for SC students और PM YASASVI Top Class Education in College 11 दिसंबर 2026 को बंद हुए। NMMS में छात्र आवेदन 31 दिसंबर 2026 तक लिखा है, लेकिन संस्थान सत्यापन 30 नवंबर 2026 को बंद हो गया है। पोर्टल पर अपनी योजना का कार्ड देखें।'
      },
      {
        q: 'मेरा फेस ऑथेंटिकेशन बार-बार विफल हो रहा है, क्या करें?',
        a: 'पहले देखें कि आधार में बायोमेट्रिक लॉक है या नहीं। लॉक रहने पर फेस ऑथेंटिकेशन विफल होता है, इसलिए mAadhaar या My Aadhaar पोर्टल से उसे अनलॉक करें और स्थिति Unlocked दिखने पर ही आगे बढ़ें। AadhaarFaceRD ऐप अपडेट रखें, अच्छी रोशनी में प्रयास करें, और याद रखें कि नाबालिग माता-पिता या अभिभावक के आधार पर प्रमाणीकरण कर सकता है।'
      },
      {
        q: 'क्या OTR या आवेदन के लिए कुछ देना पड़ता है?',
        a: 'नहीं। पोर्टल पर OTR और आवेदन भरने का कोई शुल्क नहीं है। कॉमन सर्विस सेंटर पूरे काम का ₹30 ले सकता है — संदर्भ नंबर, बायोमेट्रिक प्रमाणीकरण, OTR और पूरा आवेदन फॉर्म — और इससे अधिक निर्धारित शुल्क नहीं है।'
      },
      {
        q: 'OTR पर बैंक खाता आधार-सीडेड नहीं दिख रहा, जबकि बैंक कहता है कि है।',
        a: 'OTR लॉगिन में Profile Details खोलकर Aadhaar Seeding विकल्प से दोबारा जाँचें। फिर भी न दिखे तो शाखा को DBT के लिए खाता सीड करना होगा। डॉर्मेंट खाता या आधार से अलग नाम भी भुगतान रोक देता है।'
      },
      {
        q: 'मेरा कॉलेज संस्थान की सूची में नहीं है।',
        a: 'संस्थान का NSP पर UDISE+ या AISHE कोड के साथ पंजीकृत और KYC-स्वीकृत होना ज़रूरी है। कॉलेज या स्कूल से कहें कि योजना के राज्य नोडल अधिकारी से संपर्क कर पंजीकरण पूरा करे; छात्र लॉगिन से संस्थान नहीं जोड़ा जा सकता।'
      },
      {
        q: 'सेंट्रल सेक्टर स्कॉलरशिप में कितना मिलता है?',
        a: 'स्नातक स्तर पर पहले तीन वर्ष ₹12,000 प्रति वर्ष और परास्नातक में ₹20,000 प्रति वर्ष। पाँच वर्षीय या इंटीग्रेटेड व्यावसायिक पाठ्यक्रम में चौथे व पाँचवें वर्ष ₹20,000 मिलते हैं, जबकि B.Tech और B.E. में तीन वर्ष ₹12,000 और चौथे वर्ष ₹20,000।'
      },
      {
        q: 'छात्रवृत्ति बनी रहे, इसके लिए कितने अंक चाहिए?',
        a: 'CSSS में हर वर्ष नवीनीकरण के लिए वार्षिक परीक्षा में कम से कम 50% अंक और 75% उपस्थिति ज़रूरी है। NMMSS में हर वर्ष स्पष्ट प्रोन्नति, और उच्चतर माध्यमिक स्तर पर जारी रखने के लिए कक्षा X में 60% अंक चाहिए, जिसमें SC व ST छात्रों को 5% की छूट है।'
      },
      {
        q: 'क्या NMMSS कक्षा IX से XII के लिए है?',
        a: 'हाँ। NMMSS सरकारी, सहायता प्राप्त और स्थानीय निकाय स्कूलों के कक्षा IX से XII के छात्रों को ₹12,000 प्रति वर्ष देता है, जिनकी पारिवारिक आय ₹3.5 लाख तक हो। चयन कक्षा VIII में राज्य स्तर की MAT व SAT परीक्षा से होता है, जिसके लिए कक्षा VII में 55% अंक चाहिए, SC व ST को 5% छूट के साथ।'
      },
      {
        q: 'कॉलेज ने आवेदन सत्यापित कर दिया, तो पैसा पक्का है?',
        a: 'नहीं। संस्थान सत्यापन केवल पहला स्तर है। दूसरे स्तर पर जिला, राज्य या मंत्रालय का नोडल अधिकारी सत्यापन करता है, और उसके बाद ही छात्रवृत्ति मंज़ूर व भुगतान होता है। आपका लॉगिन दिखाता है कि फाइल किस स्तर तक पहुँची है।'
      },
      {
        q: 'फाइनल सबमिट के बाद आवेदन में सुधार हो सकता है?',
        a: 'सीधे नहीं। फाइनल सबमिट के बाद फॉर्म संस्थान के पास चला जाता है और उसमें बदलाव नहीं होता। संस्थान डिफेक्टिव चिह्नित करे तो डिफेक्टिव अवधि में सुधार करें। वरना दूसरे स्तर पर मंज़ूरी या भुगतान से पहले आवेदन वापस लें, OTR विवरण ठीक करें और दोबारा आवेदन करें।'
      },
      {
        q: 'क्या अल्पसंख्यक प्री-मैट्रिक व पोस्ट-मैट्रिक छात्रवृत्तियाँ NSP पर अब भी हैं?',
        a: 'अल्पसंख्यक कार्य मंत्रालय ने अपनी प्री-मैट्रिक, पोस्ट-मैट्रिक और मेरिट-कम-मीन्स योजनाएँ सत्र 2021-22 तक चलाईं और उसके आगे लागू करने की स्वीकृति नहीं मिली। जो एजेंट बाद के सत्र के लिए इनका वादा करे, उससे सावधान रहें और NSP पर योजना सूची देखें।'
      },
      {
        q: 'पोर्टल या भुगतान में समस्या हो तो किससे संपर्क करें?',
        a: 'पोर्टल, OTR या लॉगिन की समस्या के लिए NSP हेल्पडेस्क 0120-6619540 (सुबह 8 से रात 8 बजे) और helpdesk@nsp.gov.in है। अटके या लौटे भुगतान के लिए PFMS हेल्पलाइन 1800 118 111 या helpdesk-pfms@gov.in पर संपर्क करें और NSP आवेदन आईडी बताएँ।'
      }
    ],
    officialSources: [
      {
        name: 'National Scholarship Portal — students page',
        authority: 'Ministry of Electronics & IT and Ministry of Education, Govt. of India',
        url: 'https://scholarships.gov.in/Students',
        verificationDate: 'December 2026'
      },
      {
        name: 'Schemes on NSP — scheme-wise dates',
        authority: 'National Scholarship Portal, NIC',
        url: 'https://scholarships.gov.in/All-Scholarships',
        verificationDate: 'December 2026'
      },
      {
        name: 'Frequently asked questions on One-Time Registration',
        authority: 'National Scholarship Portal, NIC',
        url: 'https://scholarships.gov.in/public/FAQ/OTR%20FAQ%20v1.4.pdf',
        verificationDate: 'December 2026'
      },
      {
        name: 'NSP dashboard, AY 2025-26',
        authority: 'National Scholarship Portal, NIC',
        url: 'https://nsp.gov.in/dashboard',
        verificationDate: 'December 2026'
      },
      {
        name: 'PM-USP CSSS guidelines',
        authority: 'Department of Higher Education, Ministry of Education',
        url: 'https://scholarships.gov.in/public/schemeGuidelines/CSSS_GUIDLINES_07022024_updated.pdf',
        verificationDate: 'December 2026'
      },
      {
        name: 'NMMSS frequently asked questions',
        authority: 'Department of School Education & Literacy, Ministry of Education',
        url: 'https://scholarships.gov.in/public/FAQ/NMSSS_FAQ.pdf',
        verificationDate: 'December 2026'
      },
      {
        name: 'Post-Matric Scholarship for SC students — guidelines',
        authority: 'Department of Social Justice and Empowerment',
        url: 'https://socialjustice.gov.in/writereaddata/UploadFile/PMS_for_SCs_Scheme_Guidelines.pdf',
        verificationDate: 'December 2026'
      },
      {
        name: 'Pre-Matric Scholarship for SCs and Others — guidelines',
        authority: 'Department of Social Justice and Empowerment',
        url: 'https://socialjustice.gov.in/public/ckeditor/upload/90101653029266.pdf',
        verificationDate: 'December 2026'
      },
      {
        name: 'NSP helpdesk',
        authority: 'National Scholarship Portal, NIC',
        url: 'https://scholarships.gov.in/nsphelpdesk',
        verificationDate: 'December 2026'
      },
      {
        name: 'Lok Sabha unstarred question 1787 on minority scholarships',
        authority: 'Ministry of Minority Affairs',
        url: 'https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU1787_ILuZEf.pdf?source=lsapps',
        verificationDate: 'December 2026'
      }
    ],
    keywords: [
      'nsp otr', 'national scholarship portal otr', 'nsp last date', 'nsp scholarship status',
      'scholarship status check', 'nsp renewal', 'nsp login', 'post matric scholarship',
      'pre matric scholarship', 'central sector scholarship', 'nmmss scholarship',
      'nsp face authentication', 'nsp bank account seeding', 'scholarship payment pfms',
      'राष्ट्रीय छात्रवृत्ति पोर्टल', 'एनएसपी ओटीआर', 'छात्रवृत्ति अंतिम तिथि', 'स्कॉलरशिप स्टेटस'
    ],
    metaDescription_en: 'NSP OTR is free and compulsory. See scheme-wise last dates, income limits, documents, the two verification levels and how to trace a stuck scholarship payment.',
    metaDescription_hi: 'NSP OTR मुफ़्त और अनिवार्य है। योजना-वार अंतिम तिथियाँ, आय सीमा, दस्तावेज़, दो स्तरों का सत्यापन और अटके छात्रवृत्ति भुगतान को ट्रैक करने का तरीका।'
  },
  {
    id: 'atal-pension-yojana',
    slug: 'atal-pension-yojana-apy-retirement',
    title_en: 'Atal Pension Yojana (APY): Calculator, Chart, Statement & ₹5,000 Rules',
    title_hi: 'अटल पेंशन योजना (APY): कैलकुलेटर, चार्ट, स्टेटमेंट व ₹5000 नियम',
    seoTitle_en: 'Atal Pension Yojana: Calculator, Chart, Statement & Rules',
    seoTitle_hi: 'अटल पेंशन योजना: कैलकुलेटर, चार्ट, स्टेटमेंट व नियम',
    shortTitle_en: 'Atal Pension Yojana (APY)',
    shortTitle_hi: 'अटल पेंशन योजना (APY)',
    category: 'pension',
    state: 'all-india',
    stateLabel_en: 'Central (All India)',
    stateLabel_hi: 'केंद्र सरकार (अखिल भारतीय)',
    status: 'Active',
    lastVerified: 'November 21, 2026',
    
    benefitSummary_en: 'Guaranteed lifetime monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 from age 60 based on modest monthly contributions starting between ages 18 and 40. Continued pension to spouse upon subscriber death and return of entire corpus to nominee.',
    benefitSummary_hi: '18 से 40 वर्ष की आयु में मामूली मासिक अंशदान जमा करने पर 60 वर्ष की आयु के बाद आजीवन ₹1,000 से ₹5,000 की पक्की मासिक पेंशन। सब्सक्राइबर के बाद जीवनसाथी को पेंशन व नॉमिनी को पूरा फंड वापस।',
    benefitAmount_en: '₹1,000 to ₹5,000 guaranteed monthly pension',
    benefitAmount_hi: '₹1,000 से ₹5,000 प्रति माह गारंटीड पेंशन',
    whoCanApply_en: 'All Indian citizens aged between 18 and 40 years holding a savings bank account who are not income-tax payers.',
    whoCanApply_hi: '18 से 40 वर्ष की आयु के सभी भारतीय नागरिक जिनका किसी बैंक या डाकघर में बचत खाता है और जो आयकरदाता नहीं हैं।',
    applicationMode: 'Online via Netbanking & Bank Branches',
    applicationMode_hi: 'ऑनलाइन (नेटबैंकिंग) और बैंक शाखा से',
    bannerImage: '/images/schemes/atal-pension-yojana.webp',
    
    whatIsThis_en: 'Atal Pension Yojana (APY) is a flagship social security initiative launched by the Government of India, administered by the Pension Fund Regulatory and Development Authority (PFRDA), focused on providing unorganized sector workers with guaranteed old-age financial independence.',
    whatIsThis_hi: 'अटल पेंशन योजना (APY) भारत सरकार द्वारा संचालित प्रमुख सामाजिक सुरक्षा योजना है, जिसका नियमन पीएफआरडीए (PFRDA) द्वारा किया जाता है। इसका उद्देश्य असंगठित क्षेत्र के कामगारों और युवाओं को वृद्धावस्था में सुरक्षित मासिक आय की गारंटी देना है।',
    
    benefitsList_en: [
      '100% Government Guaranteed Pension: Lifelong fixed monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 from age 60, backed by sovereign guarantee irrespective of market fluctuations.',
      'Lifelong Spousal Pension: Upon subscriber’s demise, the exact same monthly pension continues to the spouse for life without reduction.',
      'Return of Full Pension Corpus to Nominee: Upon the demise of both subscriber and spouse, the total accumulated pension wealth (up to ₹8.5 Lakh for ₹5,000 pension) is handed over to the nominee.',
      'Tax Deduction under Section 80CCD(1B): Eligible subscribers enjoy tax deductions up to ₹50,000, over and above the standard Section 80C limit of ₹1.5 Lakh.',
      'Affordable Entry from ₹42/Month: Start saving as low as ₹42/month (at age 18) with hassle-free auto-debit directly from your savings bank account.',
      'Instant e-PRAN & Online Statement: Download your official e-PRAN card and monitor transaction statements anytime on the Protean APY portal (apy.nps-proteantech.in) without login password.'
    ],
    benefitsList_hi: [
      '100% सरकारी गारंटीड मासिक पेंशन: बाजार के उतार-चढ़ाव से पूरी तरह सुरक्षित, 60 वर्ष की आयु से आजीवन ₹1,000 से ₹5,000 प्रति माह की पक्की पेंशन।',
      'जीवनसाथी को आजीवन समान पेंशन: सब्सक्राइबर के निधन के बाद पति/पत्नी को आजीवन बिना किसी कटौती के समान पेंशन का भुगतान।',
      'नॉमिनी को ₹8.5 लाख का संपूर्ण संचित कोष वापस: दोनों के निधन के बाद जमा संपूर्ण पेंशन कॉर्पस (₹1.7 लाख से ₹8.5 लाख) कानूनी उत्तराधिकारी/नॉमिनी को वापस।',
      'Section 80CCD(1B) के तहत ₹50,000 तक की अतिरिक्त टैक्स छूट: 80C की ₹1.5 लाख की सीमा से अलग ₹50,000 तक की आयकर छूट का लाभ।',
      'मात्र ₹42 प्रति माह से शुरुआत: 18 वर्ष की आयु में मामूली अंशदान और बैंक बचत खाते से ऑटो-डेबिट (Auto-Debit) की आसान सुविधा।',
      'डिजिटल ई-प्रान व ऑनलाइन स्टेटमेंट: Protean APY पोर्टल (apy.nps-proteantech.in) पर बिना पासवर्ड केवल प्रान नंबर या बैंक खाते से ई-कार्ड और पासबुक डाउनलोड।'
    ],
    
    eligibility: {
      eligibleIf_en: [
        'Citizen of India aged between 18 and 40 years.',
        'Holder of a savings bank account or post office savings account.',
        'Aadhaar card and active mobile number for communication.',
        'Non-taxpayer on the date of joining.'
      ],
      eligibleIf_hi: [
        'भारत का नागरिक जिसकी उम्र 18 से 40 वर्ष के बीच हो।',
        'किसी बैंक या डाकघर में सक्रिय बचत बैंक खाता होना आवश्यक।',
        'आधार कार्ड और पंजीकृत मोबाइल नंबर।',
        'जुड़ने की तिथि को आयकरदाता (Taxpayer) न हो।'
      ],
      notEligibleIf_en: [
        'Anyone who is or has been an income tax payer as per Income Tax Act rules (amended from Oct 1, 2022).',
        'Persons below 18 years or above 40 years.'
      ],
      notEligibleIf_hi: [
        'जो व्यक्ति आयकर का भुगतान करते हैं (1 अक्टूबर 2022 से आयकरदाताओं के लिए यह योजना बंद कर दी गई है)।',
        '18 वर्ष से कम या 40 वर्ष से अधिक आयु के व्यक्ति।'
      ]
    },
    
    requiredDocuments_en: [
      'Aadhaar Card of subscriber',
      'Savings Bank / Post Office account number and IFSC code',
      'Nominee details and spouse Aadhaar',
      'Active mobile number'
    ],
    requiredDocuments_hi: [
      'ग्राहक का आधार कार्ड',
      'बैंक अथवा डाकघर का बचत खाता नंबर व आईएफएससी कोड',
      'नॉमिनी और जीवनसाथी का विवरण व आधार',
      'सक्रिय मोबाइल नंबर'
    ],
    
    howToApply_en: [
      'Log into your Internet Banking or Mobile Banking app (available in SBI, PNB, BoB, Canara, HDFC, ICICI, etc.).',
      'Navigate to "Social Security Schemes / Government Schemes" > "Atal Pension Yojana".',
      'Choose your desired monthly pension amount (₹1,000 to ₹5,000) and premium debit frequency (Monthly/Quarterly).',
      'Verify nominee details and submit. Your PRAN (Permanent Retirement Account Number) is generated immediately.',
      'Alternatively, visit your bank branch and submit the physical APY Registration Form.'
    ],
    howToApply_hi: [
      'अपनी बैंक की नेट बैंकिंग या मोबाइल बैंकिंग ऐप में लॉगिन करें।',
      '"Government Schemes" या "Social Security" में "Atal Pension Yojana" पर क्लिक करें।',
      'अपनी इच्छित मासिक पेंशन (₹1,000 से ₹5,000) और प्रीमियम आवृत्ति (मासिक/त्रैमासिक) चुनें।',
      'नॉमिनी का विवरण भरकर सबमिट करें; आपका प्रान (PRAN) नंबर तुरंत जारी हो जाएगा।',
      'आप अपनी बैंक शाखा में जाकर भी सरल APY फॉर्म जमा कर सकते हैं।'
    ],
    
    statusCheckGuide_en: 'How to check your Atal Pension Yojana (APY) status, balance and e-PRAN card online:\n\n1. Open the official Protean APY portal at apy.nps-proteantech.in and choose "Search with PRAN" (12-digit PRAN and bank account number) or "Search without PRAN" (name, bank account number and date of birth).\n\n2. Under "Views for Subscriber", select "APY ePRAN and Master details view" to see your PRAN, status, monthly contribution and balance.\n\n3. Select "APY/Swavalamban Statement View" to see the contribution statement for each financial year.\n\n4. Enter the captcha and submit. Save or print the e-PRAN card or statement as a PDF.\n\nYou can also see each APY debit in your bank passbook and net banking.',
    statusCheckGuide_hi: 'अटल पेंशन योजना (APY) का स्टेटस, बैलेंस और ई-प्रान कार्ड ऑनलाइन कैसे चेक करें:\n\n1. आधिकारिक Protean APY पोर्टल apy.nps-proteantech.in खोलें और "Search with PRAN" (12 अंकों का प्रान नंबर व बैंक खाता संख्या) या "Search without PRAN" (नाम, बैंक खाता संख्या व जन्मतिथि) चुनें।\n\n2. "Views for Subscriber" में "APY ePRAN and Master details view" चुनें, जहां आपका प्रान नंबर, स्टेटस, मासिक अंशदान और बैलेंस दिखता है।\n\n3. हर वित्तीय वर्ष का अंशदान स्टेटमेंट देखने के लिए "APY/Swavalamban Statement View" चुनें।\n\n4. कैप्चा भरकर सबमिट करें। ई-प्रान कार्ड या स्टेटमेंट को PDF में सेव या प्रिंट करें।\n\nआपकी बैंक पासबुक और नेट बैंकिंग में भी हर APY कटौती दिखती है।',
    officialStatusUrl: 'https://www.npscra.nsdl.co.in',
    
    commonProblems_en: [
      {
        problem: 'Overdue penalty charged due to low balance',
        solution: 'Ensure sufficient balance in your bank on the designated monthly debit date. Overdue interest is minimal (₹1 per ₹100 per month).'
      },
      {
        problem: 'Unable to trace PRAN (Permanent Retirement Account Number)',
        solution: 'Visit npscra.nsdl.co.in > APY e-PRAN search > choose "Search without PRAN", enter your registered bank account number and date of birth to instantly retrieve your PRAN.'
      }
    ],
    commonProblems_hi: [
      {
        problem: 'खाते में बैलेंस न होने से किस्त छूट गई',
        solution: 'खाते में पर्याप्त राशि रखें। छूटी हुई किस्त पर मामूली ब्याज (₹1 प्रति ₹100 प्रति माह) काटकर अगली तारीख पर खाता पुनः नियमित हो जाता है।'
      },
      {
        problem: 'प्रान (PRAN) नंबर खो गया है या नहीं मिला',
        solution: 'npscra.nsdl.co.in पर जाएं > "Search without PRAN" चुनें > अपना बैंक खाता नंबर और जन्मतिथि दर्ज करके तुरंत अपना मूल प्रान नंबर प्राप्त करें।'
      }
    ],
    
    faqs_en: [
      {
        q: 'What are the main benefits of Atal Pension Yojana (APY)?',
        a: 'The key benefits of Atal Pension Yojana include: 1) Guaranteed minimum monthly pension of ₹1,000 to ₹5,000 for life starting at age 60, backed 100% by the Central Government. 2) In the event of the subscriber’s demise, the spouse continues to receive the exact same pension for life. 3) Upon demise of both subscriber and spouse, the entire accumulated pension corpus (up to ₹8.5 Lakh) is returned to the nominee. 4) Eligible for additional income tax deduction up to ₹50,000 under Section 80CCD(1B).'
      },
      {
        q: 'How much is the monthly contribution in the APY chart for ₹5,000 pension?',
        a: 'The monthly contribution depends entirely on your entry age. At age 18, it is just ₹210 per month; at age 25, it is ₹376 per month; at age 30, it is ₹577 per month; at age 35, it is ₹902 per month; and at age 40 (maximum entry age), it is ₹1,454 per month until you turn 60.'
      },
      {
        q: 'Can income tax payers join Atal Pension Yojana?',
        a: 'No. Effective 1 October 2022, the Ministry of Finance amended the APY guidelines: any citizen who is or has been an income tax payer is not eligible to open a new APY account. Existing accounts opened before 1 October 2022 remain active and continue to receive full benefits.'
      },
      {
        q: 'How to download APY e-PRAN card without login using bank account?',
        a: 'Go to the official Protean CRA portal (npscra.nsdl.co.in) > APY e-PRAN Search > select "Search without PRAN" > enter your subscriber name, registered bank account number, and date of birth > select "e-PRAN View" > submit to download the verified digital card PDF.'
      },
      {
        q: 'What happens to the APY pension corpus after the death of both subscriber and spouse?',
        a: 'Under APY rules, if both the subscriber and spouse pass away, the entire pension wealth accumulated in the account (₹1.7 Lakh for ₹1,000 pension, up to ₹8.5 Lakh for ₹5,000 pension) is handed over directly to the registered nominee without tax deductions or legal delays.'
      },
      {
        q: 'What tax deduction is available under Section 80CCD for APY contributions?',
        a: 'Subscribers can claim tax deductions for their APY contributions under Section 80CCD(1) within the overall ₹1.5 Lakh limit of Section 80C. Additionally, subscribers can claim an exclusive deduction of up to ₹50,000 under Section 80CCD(1B), enabling total annual deductions up to ₹2.0 Lakh.'
      },
      {
        q: 'Is there an Atal Pension Yojana calculator to find my monthly contribution?',
        a: 'Yes. Use the Atal Pension Yojana calculator on this page: pick your entry age (18 to 40) and the pension you want (₹1,000 to ₹5,000). The table follows the PFRDA contribution chart. For example, for a ₹5,000 monthly pension you pay ₹292 at age 22, ₹577 at age 30, ₹902 at age 35 and ₹1,454 at age 40. Contributions stop at age 60.'
      },
      {
        q: 'How can I download my Atal Pension Yojana statement?',
        a: 'Open the official Protean APY portal (apy.nps-proteantech.in) and choose Search with PRAN or Search without PRAN. Enter your PRAN and bank account, or your name, bank account and date of birth. Select APY/Swavalamban Statement View, choose the financial year, fill the captcha and submit. The statement shows every contribution and can be saved as a PDF.'
      },
      {
        q: 'How can I close or exit Atal Pension Yojana before 60?',
        a: 'You can exit before age 60. Submit the account-closure request at the bank or post office branch linked to your APY account. You get back your own contributions plus the income earned on them, after account-maintenance charges. Government co-contribution (for accounts opened before 31 March 2016) and its income are not refunded.'
      },
      {
        q: 'What happens to the APY account if the subscriber dies before 60?',
        a: 'The spouse can continue the account, pay the remaining contributions till the subscriber would have turned 60, and then get the same pension for life. The spouse can also choose to take the accumulated corpus. If the subscriber is unmarried, the corpus goes to the nominee.'
      },
      {
        q: 'What is the age limit for Atal Pension Yojana?',
        a: 'You can join Atal Pension Yojana only between 18 and 40 years of age. You also need a savings bank or post office account and you must not be an income tax payer. There is no new APY account after age 40.'
      },
      {
        q: 'What is the Atal Pension Yojana customer care number?',
        a: 'The new toll-free number of Protean CRA (the APY record keeper) is 1800-210-0080. The older CRA number 1800-889-1030 is being phased out. PFRDA toll-free number for new applicants is 1800-110-069. For auto-debit or account issues, contact your bank branch.'
      }
    ],
    faqs_hi: [
      {
        q: 'अटल पेंशन योजना (APY) के मुख्य फायदे (Benefits) क्या हैं?',
        a: 'अटल पेंशन योजना के 4 सबसे बड़े फायदे हैं: 1) 60 वर्ष की आयु से आजीवन ₹1,000 से ₹5,000 प्रति माह की 100% सरकारी गारंटीड पेंशन। 2) सब्सक्राइबर के निधन के बाद जीवनसाथी (पति/पत्नी) को आजीवन समान मासिक पेंशन। 3) दोनों के निधन के बाद संपूर्ण संचित फंड (₹5,000 पेंशन पर लगभग ₹8.5 लाख) नॉमिनी को वापस। 4) आयकर अधिनियम की धारा 80CCD(1B) के तहत ₹50,000 तक की अतिरिक्त टैक्स छूट।'
      },
      {
        q: 'अटल पेंशन योजना चार्ट के अनुसार ₹5,000 पेंशन पाने के लिए हर महीने कितना जमा करना होगा?',
        a: 'मासिक अंशदान आपकी जुड़ने की उम्र पर निर्भर करता है: यदि आप 18 वर्ष की उम्र में जुड़ते हैं तो मात्र ₹210 प्रति माह; 25 वर्ष की उम्र में ₹376 प्रति माह; 30 वर्ष की उम्र में ₹577 प्रति माह; 35 वर्ष की उम्र में ₹902 प्रति माह; और 40 वर्ष की अधिकतम उम्र में ₹1,454 प्रति माह 60 वर्ष की आयु तक जमा करना होता है।'
      },
      {
        q: 'क्या इनकम टैक्स भरने वाले (Taxpayers) अटल पेंशन योजना का खाता खुलवा सकते हैं?',
        a: 'नहीं। वित्त मंत्रालय के 1 अक्टूबर 2022 के नए नियम के अनुसार, जो नागरिक आयकर (Income Tax) भरते हैं, वे अटल पेंशन योजना में नया खाता नहीं खोल सकते। यदि 1 अक्टूबर 2022 से पहले खाता खुल चुका है, तो वह पूरी तरह सुरक्षित और चालू रहेगा।'
      },
      {
        q: 'प्रान (PRAN) नंबर से ई-प्रान कार्ड और स्टेटमेंट ऑनलाइन कैसे डाउनलोड करें?',
        a: 'Protean CRA की आधिकारिक वेबसाइट (npscra.nsdl.co.in) पर जाएं > "APY e-PRAN / Master View" पर क्लिक करें > अपना 12 अंकों का प्रान नंबर और बैंक खाता संख्या दर्ज करें (या नाम, बैंक खाता और जन्मतिथि से सर्च करें) > ई-प्रान कार्ड व्यू चुनें और पीडीएफ डाउनलोड करें।'
      },
      {
        q: 'सब्सक्राइबर और जीवनसाथी दोनों के निधन के बाद पेंशन फंड का क्या होता है?',
        a: 'अटल पेंशन योजना के नियमों के अनुसार, यदि सब्सक्राइबर और उसके जीवनसाथी दोनों का निधन हो जाता है, तो बैंक में जमा पूरा संचित कोष (₹5,000 मासिक पेंशन के मामले में ₹8,50,000) बिना किसी कानूनी उलझन के सीधे पंजीकृत नॉमिनी के बैंक खाते में ट्रांसफर कर दिया जाता है।'
      },
      {
        q: 'अटल पेंशन योजना में टैक्स छूट (Section 80CCD) का क्या नियम है?',
        a: 'APY में जमा किए गए अंशदान पर आयकर की धारा 80CCD(1) के तहत 80C की ₹1.5 लाख की सीमा में छूट मिलती है। इसके अलावा, धारा 80CCD(1B) के तहत ₹50,000 की विशेष अतिरिक्त टैक्स छूट भी ली जा सकती है, जिससे कुल ₹2 लाख तक की आय पर टैक्स बचाया जा सकता है।'
      },
      {
        q: 'अटल पेंशन योजना कैलकुलेटर से अपनी मासिक किस्त कैसे पता करें?',
        a: 'इस पेज पर दिए अटल पेंशन योजना कैलकुलेटर में अपनी प्रवेश आयु (18 से 40 वर्ष) और इच्छित पेंशन (₹1,000 से ₹5,000) चुनें। तालिका PFRDA अंशदान चार्ट पर आधारित है। उदाहरण: ₹5,000 मासिक पेंशन के लिए 22 वर्ष में ₹292, 30 वर्ष में ₹577, 35 वर्ष में ₹902 और 40 वर्ष में ₹1,454 प्रति माह जमा करना होता है। 60 वर्ष पर अंशदान बंद हो जाता है।'
      },
      {
        q: 'अटल पेंशन योजना स्टेटमेंट कैसे डाउनलोड करें?',
        a: 'आधिकारिक Protean APY पोर्टल (apy.nps-proteantech.in) खोलें और Search with PRAN या Search without PRAN चुनें। प्रान नंबर व बैंक खाता, या नाम, खाता संख्या और जन्मतिथि भरें। APY/Swavalamban Statement View चुनें, वित्तीय वर्ष चुनें, कैप्चा भरकर सबमिट करें। स्टेटमेंट में हर अंशदान दिखता है और इसे PDF में सेव किया जा सकता है।'
      },
      {
        q: '60 वर्ष से पहले अटल पेंशन योजना का खाता कैसे बंद करें?',
        a: 'आप 60 वर्ष से पहले योजना से बाहर निकल सकते हैं। खाता बंद करने का अनुरोध उसी बैंक या डाकघर शाखा में दें जहां आपका APY खाता जुड़ा है। अपने जमा किए अंशदान और उन पर मिली आय मिलती है, जिसमें से खाता रखरखाव शुल्क कटता है। सरकारी सह-अंशदान (31 मार्च 2016 से पहले खुले खातों के लिए) और उसकी आय वापस नहीं मिलती।'
      },
      {
        q: 'यदि ग्राहक की मृत्यु 60 वर्ष से पहले हो जाए तो APY खाते का क्या होता है?',
        a: 'जीवनसाथी उसी खाते को आगे बढ़ा सकता है, ग्राहक के 60 वर्ष पूरे होने तक बाकी अंशदान जमा कर सकता है और फिर आजीवन वही पेंशन पा सकता है। जीवनसाथी संचित कॉर्पस लेने का विकल्प भी चुन सकता है। अविवाहित ग्राहक के मामले में कॉर्पस नॉमिनी को मिलता है।'
      },
      {
        q: 'अटल पेंशन योजना में जुड़ने की अधिकतम आयु क्या है?',
        a: 'अटल पेंशन योजना में केवल 18 से 40 वर्ष की आयु में जुड़ा जा सकता है। बचत बैंक या डाकघर खाता होना चाहिए और आप आयकरदाता नहीं होने चाहिए। 40 वर्ष के बाद नया APY खाता नहीं खुलता।'
      },
      {
        q: 'अटल पेंशन योजना का कस्टमर केयर नंबर क्या है?',
        a: 'Protean CRA (APY रिकॉर्ड कीपर) का नया टोल-फ्री नंबर 1800-210-0080 है। पुराना CRA नंबर 1800-889-1030 बंद किया जा रहा है। नए आवेदकों के लिए PFRDA का टोल-फ्री नंबर 1800-110-069 है। ऑटो-डेबिट या खाते की समस्या के लिए अपनी बैंक शाखा से संपर्क करें।'
      }
    ],
    
    officialSources: [
      {
        name: 'Pension Fund Regulatory and Development Authority (PFRDA)',
        authority: 'Government of India',
        url: 'https://www.pfrda.org.in',
        verificationDate: 'November 21, 2026'
      }
    ],
    keywords: [
      'atal pension yojana',
      'atal pension yojana calculator',
      'atal pension yojana chart 2026',
      'atal pension yojana statement',
      'atal pension yojana statement download',
      'atal pension yojana status check',
      'atal pension yojana balance check',
      'atal pension yojana age limit',
      'atal pension yojana online apply',
      'atal pension yojana form pdf',
      'atal pension yojana account closure form',
      'how to close atal pension yojana',
      'atal pension yojana customer care number',
      'atal pension yojana death benefits',
      'atal pension yojana kya hai',
      'atal pension yojana scheme details',
      'atal pension yojana benefits',
      'atal pension yojana chart',
      'atal pension yojana premium chart',
      'atal pension yojana details',
      'atal pension yojana login with pran',
      'atal pension yojana pran number',
      'atal pension yojana status',
      'अटल पेंशन योजना',
      'अटल पेंशन योजना कैलकुलेटर',
      'अटल पेंशन योजना चार्ट 2026',
      'अटल पेंशन योजना स्टेटमेंट डाउनलोड',
      'अटल पेंशन योजना स्टेटस चेक',
      'अटल पेंशन योजना फॉर्म',
      'अटल पेंशन योजना आयु सीमा',
      'अटल पेंशन योजना बंद कैसे करें',
      'अटल पेंशन योजना फायदे',
      'अटल पेंशन योजना चार्ट',
      'apy chart',
      'apy calculator',
      'guaranteed pension',
      'pfrda pension scheme'
    ],
    metaDescription_en: 'Use the Atal Pension Yojana calculator and age-wise chart for ₹1,000–₹5,000 pension. Download your APY statement, check status, form, age limit and closure rules.',
    metaDescription_hi: 'अटल पेंशन योजना कैलकुलेटर व उम्र-अनुसार चार्ट से ₹1,000–₹5,000 पेंशन जानें। APY स्टेटमेंट डाउनलोड, स्टेटस चेक, फॉर्म, आयु सीमा व बंद करने के नियम।'
  },
  {
    id: 'bihar-student-credit-card',
    slug: 'bihar-student-credit-card-yojana',
    title_en: 'Bihar Student Credit Card: ₹4 Lakh Interest-Free Education Loan',
    title_hi: 'बिहार स्टूडेंट क्रेडिट कार्ड: ₹4 लाख का ब्याज मुक्त शिक्षा ऋण',
    seoTitle_en: 'Bihar Student Credit Card: ₹4 Lakh Interest-Free Loan',
    seoTitle_hi: 'बिहार स्टूडेंट क्रेडिट कार्ड: ₹4 लाख ब्याज मुक्त लोन',
    shortTitle_en: 'Bihar Student Credit Card',
    shortTitle_hi: 'बिहार छात्र क्रेडिट कार्ड',
    category: 'students',
    state: 'bihar',
    stateLabel_en: 'Bihar State',
    stateLabel_hi: 'बिहार राज्य',
    status: 'Active',
    lastVerified: 'December 02, 2026',

    benefitSummary_en: 'Bihar Student Credit Card gives students from Bihar up to ₹4,00,000 to pay for higher studies. Under the revised scheme, the loan is interest-free for every student. You repay only what you borrowed, and repayment starts one year after your course ends.',
    benefitSummary_hi: 'बिहार स्टूडेंट क्रेडिट कार्ड से बिहार के छात्रों को उच्च शिक्षा के लिए ₹4,00,000 तक मिलते हैं। संशोधित योजना में यह ऋण हर छात्र के लिए ब्याज मुक्त है। आपने जितना लिया, उतना ही लौटाना है, और लौटाना कोर्स खत्म होने के एक साल बाद शुरू होता है।',
    benefitAmount_en: '₹4,00,000 in total for the whole course',
    benefitAmount_hi: 'पूरे कोर्स के लिए कुल ₹4,00,000',
    whoCanApply_en: 'Residents of Bihar who passed Class 12 (or Class 10 for Polytechnic), up to 25 years old (30 years for postgraduate courses needing a degree to enter), enrolled in one of 42 approved courses.',
    whoCanApply_hi: 'बिहार के निवासी जिन्होंने 12वीं (पॉलिटेक्निक के लिए 10वीं) पास की है, उम्र 25 वर्ष तक (स्नातक प्रवेश योग्यता वाले स्नातकोत्तर कोर्स हेतु 30 वर्ष), और 42 स्वीकृत पाठ्यक्रमों में नामांकित हैं।',
    applicationMode: 'Online (7nishchay-yuvaupmission.bihar.gov.in) + DRCC',
    applicationMode_hi: 'ऑनलाइन (7nishchay-yuvaupmission.bihar.gov.in) + DRCC',
    bannerImage: '/images/schemes/bihar-student-credit-card.webp',

    whatIsThis_en: 'It is an education loan scheme run by the Education Department, Government of Bihar, under the Saat Nischay programme. The state set it up because only about 14.3 per cent of young people in Bihar go on to higher education, against roughly 24 per cent nationally, and money is the most common reason students stop after Class 12.',
    whatIsThis_hi: 'यह बिहार सरकार के शिक्षा विभाग की शिक्षा ऋण योजना है, जो सात निश्चय कार्यक्रम के तहत चलती है। बिहार में उच्च शिक्षा में नामांकन का अनुपात (GER) करीब 14.3 प्रतिशत है, जबकि राष्ट्रीय स्तर पर यह लगभग 24 प्रतिशत है। 12वीं के बाद पढ़ाई छूटने की सबसे आम वजह पैसा ही है, और इसी को दूर करने के लिए यह योजना बनी।',

    benefitsList_en: [
      'Your course fee and other fees charged by the institution, sent straight to the institution by RTGS or NEFT.',
      "Your living costs, if you do not stay in the institution's hostel. This money comes to your own bank account."
    ],
    benefitsList_hi: [
      'आपकी कोर्स फीस और संस्थान का अन्य शुल्क, जो RTGS या NEFT से सीधे संस्थान को जाता है।',
      'रहने का खर्च, अगर आप संस्थान के हॉस्टल में नहीं रहते। यह पैसा आपके अपने बैंक खाते में आता है।'
    ],

    eligibility: {
      eligibleIf_en: [
        'You are a resident of Bihar.',
        'You passed Class 12 (or Class 10 for Polytechnic) from an institution recognised in Bihar. Students from Bihar who passed from a school or board in the bordering blocks of Jharkhand, Uttar Pradesh or West Bengal also qualify.',
        'You have taken admission, or been selected for admission, in an institution recognised by the regulatory agency of Bihar, another state or the central government.',
        'Your course is in the list of 42 approved courses.',
        'You are not more than 25 years old on the date you apply. For postgraduate courses that need a degree to enter, the limit is 30 years.'
      ],
      eligibleIf_hi: [
        'आप बिहार के निवासी हैं।',
        'आपने बिहार में मान्यता प्राप्त संस्थान से 12वीं (पॉलिटेक्निक के लिए 10वीं) पास की है। झारखंड, उत्तर प्रदेश या पश्चिम बंगाल के सीमावर्ती प्रखंडों के विद्यालय या बोर्ड से पास बिहार के मूल निवासी छात्र भी पात्र हैं।',
        'आपने बिहार, किसी अन्य राज्य या केंद्र सरकार की संबंधित नियामक एजेंसी से मान्यता प्राप्त संस्थान में नामांकन ले लिया है, या नामांकन के लिए चयनित हैं।',
        'आपका कोर्स 42 स्वीकृत पाठ्यक्रमों की सूची में है।',
        'आवेदन की तारीख को आपकी उम्र 25 वर्ष से ज़्यादा नहीं है। जिन स्नातकोत्तर कोर्स में दाखिले के लिए स्नातक होना ज़रूरी है, उनके लिए यह सीमा 30 वर्ष है।'
      ],
      notEligibleIf_en: [
        'You already hold a degree at the same level. Someone with a B.Sc. cannot use the scheme for a B.A. or B.Com. This restriction does not apply to technical or management courses, so a B.Sc., B.A. or B.Com. graduate can still use it for an MBA or MCA.',
        'You stop attending your course. The remaining instalments are not released once you leave.'
      ],
      notEligibleIf_hi: [
        'आपके पास पहले से उसी स्तर की डिग्री है। बी.एससी. वाला छात्र बी.ए. या बी.कॉम. के लिए इस योजना का लाभ नहीं ले सकता। यह रोक तकनीकी और प्रबंधकीय कोर्स पर लागू नहीं होती, यानी बी.एससी., बी.ए. या बी.कॉम. के बाद एमबीए या एमसीए के लिए लाभ मिलेगा।',
        'आप पढ़ाई बीच में छोड़ देते हैं। छोड़ने के बाद बची हुई किस्तें जारी नहीं होतीं।'
      ]
    },

    requiredDocuments_en: [
      'Aadhaar card of the student and the co-applicant.',
      'Matric and +2 marksheets and certificates (Class 10 for Polytechnic), plus the marksheet of your last passed exam.',
      'Certificate of any scholarship or free education you receive, if that applies to you.',
      'Photocopy of your bank passbook showing the branch name, account number and IFSC code.',
      'Proof of admission from the institution showing the course duration. For an institution outside Bihar, the course prospectus.',
      'The fee structure issued by the institution.',
      'Two passport-size photographs each of the student and the co-applicant. The co-applicant is your mother, father, husband or a blood-relation guardian.',
      'Address proof: a residential certificate, or the first page of your bank passbook with a clear address, or an electricity bill, telephone bill, passport, driving licence or voter ID card.'
    ],
    requiredDocuments_hi: [
      'छात्र और सह-आवेदक का आधार कार्ड।',
      'मैट्रिक और +2 का अंक-पत्र व प्रमाण-पत्र (पॉलिटेक्निक के लिए 10वीं), और अंतिम उत्तीर्ण परीक्षा का अंक-पत्र।',
      'मिल रही छात्रवृत्ति या नि:शुल्क शिक्षा का प्रमाण-पत्र, अगर लागू हो।',
      'बैंक पासबुक की छायाप्रति, जिसमें शाखा का नाम, खाता संख्या और IFSC कोड दिखे।',
      'संस्थान में नामांकन का प्रमाण-पत्र, जिसमें पाठ्यक्रम की अवधि लिखी हो। बिहार से बाहर के संस्थान के लिए पाठ्यक्रम विवरणिका।',
      'संस्थान से मिली पाठ्यक्रम शुल्क की विवरणी।',
      'छात्र और सह-आवेदक के दो-दो पासपोर्ट साइज फोटो। सह-आवेदक माता, पिता, पति या रक्त संबंधी अभिभावक होते हैं।',
      'पते का प्रमाण: आवासीय प्रमाण पत्र, या बैंक पासबुक का पहला पन्ना जिसमें पता साफ लिखा हो, या बिजली बिल, टेलीफोन बिल, पासपोर्ट, ड्राइविंग लाइसेंस या वोटर आई.डी. कार्ड।'
    ],

    howToApply_en: [
      'Step 1. Apply online. Go to the MNSSBY portal or the mobile app and fill in your basic details. You get an OTP on your mobile and email. Enter the OTP, fill in your personal details, then choose the Bihar Student Credit Card form and complete it.',
      'Step 2. Save your registration number. After you submit, a unique registration number comes to you by SMS and email. A PDF of your application is created, and it lists the documents you have to bring.',
      'Step 3. Do not upload documents online. Nothing is attached at the online stage. You carry the papers to the centre.',
      'Step 4. Go to your DRCC. The centre sends you a date and time by SMS and email. You may also go on a working day that suits you and submit the hard copy. Sign the PDF of your application, paste passport-size photographs of yourself and your co-applicant, and attach self-attested copies of the documents. Carry the originals too.',
      'Step 5. Get your token. At the entrance you get a token number. Your number appears on the display board. When it is called, go to the counter with the originals, the copies and your signed application.',
      'Step 6. Verification at the counter. Your Aadhaar is authenticated. Originals are scanned and handed back to you. The copies are kept. You get a receipt. If something is wrong in the application, the Multi Purpose Assistant corrects it right there.',
      'Step 7. Verification and sanction. The Assistant Manager checks the file and sends it to the Third Party Verification Agency (TPVA). After the TPVA report, the nodal officer recommends sanction and BSEFC issues the sanction letter.',
      "Step 8. Agreement and payment. BSEFC's district office calls you back to the DRCC by SMS and email to sign the agreement. After that, the fee goes to your institution and the living expenses to your account."
    ],
    howToApply_hi: [
      'चरण 1. ऑनलाइन आवेदन करें। MNSSBY पोर्टल या मोबाइल ऐप पर अपनी सामान्य जानकारी भरें। आपके मोबाइल और ई-मेल पर OTP आएगा। OTP डालने के बाद व्यक्तिगत विवरण भरें, फिर बिहार स्टूडेंट क्रेडिट कार्ड का फॉर्म चुनकर पूरा भरें।',
      'चरण 2. रजिस्ट्रेशन नंबर संभालकर रखें। फॉर्म जमा करते ही यूनिक रजिस्ट्रेशन नंबर SMS और ई-मेल से आ जाता है। साथ ही आवेदन की एक PDF बनती है, जिसमें लिखा होता है कि केंद्र पर कौन-कौन से कागज़ लाने हैं।',
      'चरण 3. ऑनलाइन कोई कागज़ अपलोड नहीं करना है। ऑनलाइन चरण में कुछ भी संलग्न नहीं करना होता। कागज़ केंद्र पर ले जाने हैं।',
      'चरण 4. DRCC जाएँ। केंद्र आपको SMS और ई-मेल से तारीख और समय भेजता है। आप अपनी सुविधा के अनुसार किसी कार्यदिवस पर जाकर भी हार्ड कॉपी जमा कर सकते हैं। आवेदन की PDF पर खुद हस्ताक्षर करें, अपना और सह-आवेदक का पासपोर्ट साइज फोटो लगाएँ, और कागज़ों की स्व-अभिप्रमाणित छायाप्रति साथ लगाएँ। मूल कागज़ भी साथ रखें।',
      'चरण 5. टोकन लें। प्रवेश द्वार पर आपको टोकन नंबर मिलेगा। आपका नंबर इलेक्ट्रॉनिक डिस्प्ले बोर्ड पर दिखेगा। नंबर आने पर मूल प्रमाण पत्र, छायाप्रति और हस्ताक्षरित आवेदन लेकर काउंटर पर जाएँ।',
      'चरण 6. काउंटर पर सत्यापन। आपके आधार का प्रमाणीकरण होगा। मूल प्रमाण पत्र स्कैन करके आपको वापस कर दिए जाएँगे, छायाप्रति जमा हो जाएगी, और आपको प्राप्ति रसीद मिलेगी। आवेदन में कोई गलत प्रविष्टि हो तो मल्टी पर्पज असिस्टेंट (MPA) उसी समय सुधार देता है।',
      'चरण 7. जाँच और स्वीकृति। सहायक प्रबंधक फाइल देखकर उसे थर्ड पार्टी वेरिफिकेशन एजेंसी (TPVA) को भेजते हैं। TPVA की रिपोर्ट के बाद नोडल पदाधिकारी ऋण स्वीकृति की अनुशंसा करते हैं और BSEFC स्वीकृति पत्र जारी करता है।',
      'चरण 8. एकरारनामा और भुगतान। BSEFC का जिला कार्यालय SMS और ई-मेल से आपको एकरारनामे पर हस्ताक्षर के लिए DRCC बुलाता है। उसके बाद फीस संस्थान को और रहने का खर्च आपके खाते में भेज दिया जाता है।'
    ],

    statusCheckGuide_en: `Open the MNSSBY portal and go to the status page. Enter your registration number or Aadhaar number with your date of birth, then the captcha. You will see which stage your file is at: counter verification, TPVA verification, nodal officer recommendation, BSEFC sanction, agreement, or release of funds. Every stage also reaches you by SMS and email. If your file is stuck at TPVA, the agency is usually waiting for your institution to confirm your admission. Meet the office or scholarship section of your college and ask them to reply. For anything else, call the state call centre on 1800-345-6444, or ask at the "May I Help You" counter at your DRCC.`,
    statusCheckGuide_hi: `MNSSBY पोर्टल पर स्टेटस वाले पेज पर जाएँ। अपना रजिस्ट्रेशन नंबर या आधार नंबर, जन्मतिथि और कैप्चा डालें। आपको दिखेगा कि फाइल किस चरण पर है: काउंटर सत्यापन, TPVA जाँच, नोडल पदाधिकारी की अनुशंसा, BSEFC की स्वीकृति, एकरारनामा, या राशि का भुगतान। हर चरण की सूचना SMS और ई-मेल से भी मिलती है। अगर फाइल TPVA पर अटकी है, तो आम तौर पर एजेंसी आपके संस्थान से नामांकन की पुष्टि का इंतज़ार कर रही होती है। कॉलेज के कार्यालय या स्कॉलरशिप सेक्शन से मिलकर जवाब भिजवाएँ। बाकी किसी भी दिक्कत के लिए राज्य स्तरीय कॉल सेंटर के टोल-फ्री नंबर 1800-345-6444 पर बात करें, या DRCC के "May I Help You" काउंटर पर पूछें।`,
    officialStatusUrl: 'https://www.7nishchay-yuvaupmission.bihar.gov.in',

    commonProblems_en: [],
    commonProblems_hi: [],

    faqs_en: [
      {
        q: 'Does the Bihar Student Credit Card charge interest?',
        a: 'No. The guideline says the loan is given interest-free to all applicants. Students who took the loan under the older rules also repay only the outstanding principal, without interest.'
      },
      {
        q: 'How much loan can I get?',
        a: "Up to ₹4,00,000 for the whole course. It covers your institution's fees, and if you do not stay in the institution hostel, your living expenses and ₹10,000 a year for books."
      },
      {
        q: 'Is there a ₹35,000 laptop allowance?',
        a: 'The guideline does not provide a laptop allowance. What it provides is ₹10,000 a year for textbooks and study material. If you have seen a laptop figure elsewhere, confirm it at your DRCC before you count on it.'
      },
      {
        q: 'What is the age limit?',
        a: 'Not more than 25 years on the date you apply. For postgraduate courses that need a degree to enter, the limit is 30 years.'
      },
      {
        q: 'Can I use it for a college outside Bihar?',
        a: 'Yes. The institution has to be recognised by the regulatory agency of Bihar, another state or the central government. For an institution outside Bihar, carry the course prospectus along with your admission proof.'
      },
      {
        q: 'I already have a B.A. Can I get the loan for a B.Com.?',
        a: 'No, not for another degree at the same level. But you can use it for a technical or management course, such as an MBA or MCA.'
      },
      {
        q: 'When do I start repaying, and over how long?',
        a: 'One year after your course ends. Up to ₹2,00,000, you get up to 84 monthly instalments. Above ₹2,00,000, up to 120 monthly instalments.'
      },
      {
        q: 'What if I do not get a job?',
        a: 'Recovery is held back, but you must file an affidavit at your DRCC in the last fortnight of every June and December saying you have no income from employment, self-employment or any other source.'
      },
      {
        q: 'Do I need a PAN card?',
        a: "PAN is not in the guideline's list of documents. Carry the documents listed above. If your DRCC asks for anything extra, ask them to show you the provision."
      },
      {
        q: 'What if I leave the course in the middle?',
        a: 'The remaining instalments are not released. The loan continues only while you are studying in that institution and course.'
      }
    ],
    faqs_hi: [
      {
        q: 'क्या बिहार स्टूडेंट क्रेडिट कार्ड पर ब्याज लगता है?',
        a: 'नहीं। दिशा-निर्देश के अनुसार यह ऋण सभी आवेदकों को ब्याज मुक्त मिलता है। जिन छात्रों ने पुराने नियमों में ऋण लिया था, उन्हें भी सिर्फ बची हुई मूल राशि लौटानी है, उस पर ब्याज नहीं।'
      },
      {
        q: 'कितना लोन मिल सकता है?',
        a: 'पूरे कोर्स के लिए ₹4,00,000 तक। इसमें संस्थान की फीस शामिल है, और अगर आप संस्थान के हॉस्टल में नहीं रहते तो रहने का खर्च और किताबों के लिए ₹10,000 सालाना भी।'
      },
      {
        q: 'क्या ₹35,000 का लैपटॉप भत्ता मिलता है?',
        a: 'दिशा-निर्देश में लैपटॉप भत्ते का कोई प्रावधान नहीं है। इसमें पाठ्य पुस्तक और पढ़ाई-लिखाई की सामग्री के लिए ₹10,000 प्रति वर्ष मिलते हैं। कहीं और लैपटॉप की राशि देखी हो तो उस पर भरोसा करने से पहले DRCC पर पुष्टि कर लें।'
      },
      {
        q: 'उम्र सीमा क्या है?',
        a: 'आवेदन की तारीख को 25 वर्ष से ज़्यादा नहीं। जिन स्नातकोत्तर कोर्स में प्रवेश के लिए स्नातक होना ज़रूरी है, उनके लिए 30 वर्ष।'
      },
      {
        q: 'क्या बिहार से बाहर के कॉलेज के लिए मिलेगा?',
        a: 'हाँ। संस्थान का बिहार, किसी अन्य राज्य या केंद्र सरकार की नियामक एजेंसी से मान्यता प्राप्त होना ज़रूरी है। बिहार से बाहर के संस्थान के लिए नामांकन प्रमाण के साथ पाठ्यक्रम विवरणिका भी ले जाएँ।'
      },
      {
        q: 'मेरे पास बी.ए. है, क्या बी.कॉम. के लिए मिलेगा?',
        a: 'नहीं, उसी स्तर की दूसरी डिग्री के लिए नहीं। लेकिन तकनीकी या प्रबंधकीय कोर्स जैसे एमबीए या एमसीए के लिए मिल सकता है।'
      },
      {
        q: 'लौटाना कब से शुरू होता है और कितने साल में?',
        a: 'कोर्स खत्म होने के एक साल बाद। ₹2,00,000 तक के ऋण के लिए अधिकतम 84 मासिक किस्तें, और ₹2,00,000 से ऊपर के लिए अधिकतम 120 मासिक किस्तें।'
      },
      {
        q: 'नौकरी नहीं लगी तो क्या होगा?',
        a: 'वसूली स्थगित रहती है, लेकिन हर जून और दिसंबर के आखिरी पखवाड़े में DRCC पर शपथ पत्र देना होगा कि आपको नियोजन, स्वरोजगार या किसी अन्य साधन से आय नहीं हो रही।'
      },
      {
        q: 'क्या पैन कार्ड ज़रूरी है?',
        a: 'दिशा-निर्देश की दस्तावेज़ सूची में पैन कार्ड नहीं है। ऊपर दी गई सूची के कागज़ ले जाएँ। DRCC कुछ अतिरिक्त माँगे तो उनसे प्रावधान दिखाने को कहें।'
      },
      {
        q: 'पढ़ाई बीच में छोड़ दी तो?',
        a: 'बची हुई किस्तें जारी नहीं होंगी। ऋण तभी तक मिलता है जब तक आप उसी संस्थान और पाठ्यक्रम में पढ़ रहे हों।'
      }
    ],

    officialSources: [
      {
        name: 'Bihar State Education Finance Corporation (BSEFC) & MNSSBY',
        authority: 'Education Department, Government of Bihar',
        url: 'https://www.7nishchay-yuvaupmission.bihar.gov.in',
        verificationDate: 'December 02, 2026'
      },
      {
        name: 'MNSSBY Guideline (New_Guideline_Final_Update1.pdf)',
        authority: 'Education Department, Government of Bihar',
        url: 'https://7nishchay-yuvaupmission.bihar.gov.in/resources/New_Guideline_Final_Update1.pdf',
        verificationDate: 'December 02, 2026'
      }
    ],
    keywords: [
      'bihar student credit card',
      'bihar student credit card yojana',
      'bihar student credit card interest free loan',
      'bihar student credit card eligibility',
      'bihar student credit card courses',
      'bihar student credit card documents drcc',
      'bihar student credit card status check',
      'mnssby bihar student credit card',
      '7nishchay yuvaupmission bihar gov in',
      'बिहार स्टूडेंट क्रेडिट कार्ड',
      'बिहार स्टूडेंट क्रेडिट कार्ड ब्याज मुक्त ऋण',
      'बिहार स्टूडेंट क्रेडिट कार्ड पात्रता',
      'डीआरसीसी बिहार स्टूडेंट क्रेडिट कार्ड'
    ],
    metaDescription_en: 'Bihar Student Credit Card gives up to ₹4 lakh for higher studies, now interest-free for all students. Check eligibility, courses, documents and how to apply at DRCC.',
    metaDescription_hi: 'बिहार स्टूडेंट क्रेडिट कार्ड से उच्च शिक्षा के लिए ₹4 लाख तक, अब सभी छात्रों के लिए ब्याज मुक्त। पात्रता, कोर्स, दस्तावेज और DRCC में आवेदन की पूरी जानकारी।'
  },

{
  "id": "sukanya-samriddhi-yojana",
  "slug": "sukanya-samriddhi-yojana-girl-child",
  "title_en": "Sukanya Samriddhi Yojana (SSY) – Small Savings Scheme for Girl Child",
    "seoTitle_en": "Sukanya Samriddhi Yojana (SSY): Girl Child Savings Scheme",
  "title_hi": "सुकन्या समृद्धि योजना (SSY) – बालिकाओं के लिए उच्च ब्याज बचत योजना",
    "seoTitle_hi": "सुकन्या समृद्धि योजना (SSY): बालिका उच्च ब्याज बचत योजना",
  "shortTitle_en": "Sukanya Samriddhi Yojana",
  "shortTitle_hi": "सुकन्या समृद्धि योजना",
  "category": "women",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "November 2, 2026",
  "benefitSummary_en": "Government-backed small savings scheme for girl children offering 8.2% annual compounded interest, triple tax exemption under Section 80C, and guaranteed maturity returns.",
  "benefitSummary_hi": "बालिकाओं के उज्ज्वल भविष्य के लिए 8.2% वार्षिक चक्रवृद्धि ब्याज, 80C के तहत पूर्ण आयकर छूट और परिपक्वता पर गारंटीड एकमुश्त राशि।",
  "benefitAmount_en": "8.2% compounding interest, up to ₹1.5 Lakh yearly deposit",
  "benefitAmount_hi": "8.2% वार्षिक चक्रवृद्धि ब्याज, ₹1.5 लाख प्रति वर्ष तक निवेश पर छूट",
  "whoCanApply_en": "Parents or legal guardians of a girl child aged between 0 to 10 years (maximum 2 girls per family).",
  "whoCanApply_hi": "0 से 10 वर्ष तक की बालिकाओं के माता-पिता या कानूनी अभिभावक (प्रति परिवार अधिकतम 2 बेटियां)।",
  "applicationMode": "Offline at Post Office or Designated Bank Branches",
  "applicationMode_hi": "ऑफलाइन, डाकघर या अधिकृत बैंक शाखा में",
    "bannerImage": "/images/schemes/sukanya-samriddhi-yojana.webp",
  "whatIsThis_en": "Sukanya Samriddhi Yojana is a flagship savings scheme under the \"Beti Bachao Beti Padhao\" mission. It empowers families to build a substantial education and marriage fund for their daughters with guaranteed high sovereign returns.",
  "whatIsThis_hi": "सुकन्या समृद्धि योजना केंद्र सरकार के \"बेटी बचाओ बेटी पढ़ाओ\" अभियान का प्रमुख हिस्सा है। यह बालिकाओं की उच्च शिक्षा और विवाह हेतु वित्तीय सुरक्षा सुनिश्चित करती है।",
  "benefitsList_en": [
    "High sovereign guaranteed interest rate of 8.2% compounded annually.",
    "Triple Tax Exemption (EEE) under Section 80C on deposit, interest earned, and final maturity.",
    "Low initial deposit threshold starting from just ₹250 per financial year.",
    "Partial withdrawal allowed up to 50% of balance once the girl turns 18 for higher education."
  ],
  "benefitsList_hi": [
    "8.2% की उच्चतम सुरक्षित वार्षिक चक्रवृद्धि ब्याज दर।",
    "आयकर अधिनियम की धारा 80C के तहत जमा, ब्याज और परिपक्वता पर शून्य कर (EEE श्रेणी)।",
    "सालाना मात्र ₹250 की न्यूनतम राशि से खाता खोलने की सुविधा।",
    "बेटी की आयु 18 वर्ष पूरी होने पर उच्च शिक्षा हेतु 50% तक आंशिक निकासी की अनुमति।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Girl child is an Indian citizen and resident.",
      "Age of the girl child is strictly below 10 years at account opening.",
      "Maximum 2 accounts per family (triplets/twins exception allowed)."
    ],
    "eligibleIf_hi": [
      "बालिका भारत की स्थायी नागरिक हो।",
      "खाता खोलते समय बालिका की आयु 10 वर्ष से कम हो।",
      "एक परिवार से अधिकतम 2 बालिकाओं के खाते अनुमत (जुड़वां बहनों के मामले में छूट)।"
    ],
    "notEligibleIf_en": [
      "Girl child has crossed 10 years of age.",
      "Non-Resident Indian (NRI) status."
    ],
    "notEligibleIf_hi": [
      "बालिका की उम्र 10 वर्ष से अधिक हो चुकी हो।",
      "अनिवासी भारतीय (NRI) नागरिक।"
    ]
  },
  "requiredDocuments_en": [
    "Birth Certificate of the girl child (mandatory)",
    "Aadhaar card of parent or legal guardian",
    "PAN card of parent/guardian",
    "Proof of residence (Electricity bill, Passport, Ration Card)",
    "Passport size photographs of guardian and child"
  ],
  "requiredDocuments_hi": [
    "बालिका का जन्म प्रमाण पत्र (Birth Certificate)",
    "अभिभावक/माता-पिता का आधार कार्ड",
    "अभिभावक का पैन कार्ड",
    "स्थानीय निवास प्रमाण पत्र",
    "अभिभावक व बालिका की पासपोर्ट साइज फोटो"
  ],
  "howToApply_en": [
    "Visit your nearest India Post Office or empanelled commercial bank (SBI, PNB, BoB, etc.).",
    "Collect and fill the Sukanya Samriddhi Account Opening Form (Form-1).",
    "Attach copy of girl's birth certificate and guardian KYC documents.",
    "Deposit the opening amount (minimum ₹250 in cash or cheque).",
    "Receive the official SSY passbook with account number and interest credits recorded."
  ],
  "howToApply_hi": [
    "अपने निकटतम डाकघर (Post Office) या अधिकृत बैंक (SBI, PNB, आदि) शाखा में जाएं।",
    "सुकन्या समृद्धि खाता खोलने का फॉर्म (फॉर्म-1) भरें।",
    "बालिका के जन्म प्रमाण पत्र व अभिभावक के केवाईसी दस्तावेजों की प्रति संलग्न करें।",
    "न्यूनतम ₹250 की आरंभिक राशि जमा करें।",
    "खाता खुलने पर पासबुक प्राप्त करें जिसमें जमा व ब्याज का विवरण दर्ज होता है।"
  ],
  "statusCheckGuide_en": "Check your SSY account balance and interest credits directly through Post Office IPPB mobile banking or your linked net banking portal.",
  "statusCheckGuide_hi": "डाकघर आईपीपीबी मोबाइल बैंकिंग या अपने संबंधित बैंक के इंटरनेट बैंकिंग पोर्टल से सीधे बैलेंस और ब्याज जांचें।",
  "officialStatusUrl": "https://www.indiapost.gov.in",
  "commonProblems_en": [
    {
      "problem": "Account marked default due to missed annual payment",
      "solution": "Pay ₹50 penalty along with the minimum ₹250 deposit for each missed year at your post office branch."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "सालाना ₹250 जमा न करने पर खाता डिफॉल्ट होना",
      "solution": "संबंधित डाकघर या बैंक में प्रति वर्ष ₹50 का जुर्माना और ₹250 न्यूनतम जमा करके खाता पुनः सक्रिय कराएं।"
    }
  ],
  "faqs_en": [
    {
      "q": "For how many years do I need to deposit money in SSY?",
      "a": "Deposits are required for 15 years from account opening. The account continues to earn interest until maturity at 21 years."
    }
  ],
  "faqs_hi": [
    {
      "q": "सुकन्या खाते में कितने साल तक पैसे जमा करने होते हैं?",
      "a": "खाता खुलने की तिथि से केवल 15 वर्षों तक राशि जमा करनी होती है। इसके बाद 21 वर्ष की परिपक्वता तक ब्याज जुड़ता रहता है।"
    }
  ],
  "officialSources": [
    {
      "name": "Ministry of Finance & Department of Posts",
      "authority": "Government of India",
      "url": "https://www.indiapost.gov.in",
      "verificationDate": "November 2, 2026"
    }
  ],
  "keywords": [
    "sukanya samriddhi yojana",
    "ssy interest rate",
    "post office scheme for girls",
    "sukanya account opening",
    "सुकन्या समृद्धि योजना",
    "सुकन्या ब्याज दर"
  ],
  "metaDescription_en": "Sukanya Samriddhi Yojana: 8.2% interest rate, eligibility criteria, tax exemptions under 80C, required documents, and post office account guide.",
  "metaDescription_hi": "सुकन्या समृद्धि योजना: 8.2% ब्याज, खाता खोलने के नियम, आवश्यक दस्तावेज, आयकर छूट और पोस्ट ऑफिस फॉर्म गाइड।"
},

{
  "id": "pm-surya-ghar",
  "slug": "pm-surya-ghar-muft-bijli-yojana",
  "title_en": "PM Surya Ghar: Muft Bijli Yojana – Rooftop Solar Subsidy Scheme",
    "seoTitle_en": "PM Surya Ghar: Muft Bijli Yojana – Solar Subsidy Scheme",
  "title_hi": "पीएम सूर्य घर: मुफ्त बिजली योजना – रूफटॉप सोलर सब्सिडी योजना",
    "seoTitle_hi": "पीएम सूर्य घर: मुफ्त बिजली योजना – रूफटॉप सोलर सब्सिडी योजना",
  "shortTitle_en": "PM Surya Ghar Yojana",
  "shortTitle_hi": "पीएम सूर्य घर योजना",
  "category": "housing",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "November 1, 2026",
  "benefitSummary_en": "Direct central subsidy of up to ₹78,000 for installing residential rooftop solar panels, providing up to 300 units of free electricity every month and grid export earnings.",
  "benefitSummary_hi": "घरों की छत पर सोलर पैनल लगाने हेतु ₹78,000 तक की प्रत्यक्ष सरकारी सब्सिडी, प्रति माह 300 यूनिट तक मुफ्त बिजली और अतिरिक्त बिजली बेचने की सुविधा।",
  "benefitAmount_en": "Up to ₹78,000 direct subsidy & 300 free monthly units",
  "benefitAmount_hi": "₹78,000 तक सीधी बैंक सब्सिडी और 300 यूनिट मुफ्त बिजली",
  "whoCanApply_en": "Indian households with a valid residential electricity connection and suitable rooftop space.",
  "whoCanApply_hi": "घरेलू बिजली कनेक्शन और उपयुक्त छत (Rooftop) वाले सभी भारतीय परिवार।",
  "applicationMode": "Online via pmsuryaghar.gov.in national portal",
  "applicationMode_hi": "ऑनलाइन, pmsuryaghar.gov.in राष्ट्रीय पोर्टल से",
    "bannerImage": "/images/schemes/pm-surya-ghar.webp",
  "whatIsThis_en": "PM Surya Ghar: Muft Bijli Yojana is a national clean energy initiative aimed at solarizing 1 crore households across India with up to ₹78,000 direct DBT subsidy.",
  "whatIsThis_hi": "पीएम सूर्य घर मुफ्त बिजली योजना देश के 1 करोड़ घरों को सौर ऊर्जा से जोड़कर बिजली बिल शून्य करने की महत्वाकांक्षी राष्ट्रीय योजना है।",
  "benefitsList_en": [
    "₹30,000 subsidy for 1 kW systems, ₹60,000 for 2 kW, and maximum ₹78,000 for 3 kW or higher systems.",
    "Save ₹15,000 to ₹25,000 annually on domestic electricity bills.",
    "Low-interest collateral-free loans at ~7% from designated public sector banks.",
    "Sell excess generated electricity back to DISCOM via net metering."
  ],
  "benefitsList_hi": [
    "1 किलोवाट पर ₹30,000, 2 किलोवाट पर ₹60,000 तथा 3 किलोवाट या अधिक पर ₹78,000 की सीधी सब्सिडी।",
    "सालाना ₹15,000 से ₹25,000 तक बिजली बिल की स्थायी बचत।",
    "राष्ट्रीयकृत बैंकों से 7% की रियायती ब्याज दर पर बिना गारंटी सोलर लोन।",
    "नेट मीटरिंग के जरिए अतिरिक्त उत्पादित बिजली ग्रिड को बेचकर अतिरिक्त कमाई।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Applicant must be an Indian citizen holding a residential power connection.",
      "Adequate shadow-free rooftop space available.",
      "Electricity consumer connection must be in the applicant's or family's name."
    ],
    "eligibleIf_hi": [
      "आवेदक के नाम से वैध घरेलू बिजली कनेक्शन होना चाहिए।",
      "छत पर पर्याप्त छाया-मुक्त स्थान उपलब्ध हो।",
      "बिजली बिल पर कोई पुराना कानूनी बकाया न हो।"
    ],
    "notEligibleIf_en": [
      "Commercial and industrial electricity connections.",
      "Already availed full central capital subsidy for rooftop solar earlier."
    ],
    "notEligibleIf_hi": [
      "व्यावसायिक अथवा औद्योगिक बिजली कनेक्शन धारक।",
      "पूर्व में उसी छत हेतु केंद्रीय सोलर सब्सिडी प्राप्त कर चुके उपभोक्ता।"
    ]
  },
  "requiredDocuments_en": [
    "Latest residential electricity bill (Consumer CA/Account Number)",
    "Aadhaar card of consumer",
    "Bank account passbook/cancelled cheque for DBT subsidy credit",
    "Rooftop ownership/possession proof"
  ],
  "requiredDocuments_hi": [
    "नवीनतम घरेलू बिजली बिल (उपभोक्ता संख्या / CA Number)",
    "बिजली कनेक्शन धारक का आधार कार्ड",
    "सब्सिडी ट्रांसफर हेतु बैंक पासबुक/कैंसिल्ड चेक",
    "मकान/छत स्वामित्व का प्रमाण पत्र"
  ],
  "howToApply_en": [
    "Register on the national portal pmsuryaghar.gov.in with your state, DISCOM name, and electricity consumer number.",
    "Apply online for Rooftop Solar installation and wait for technical feasibility approval from your DISCOM.",
    "Install the solar plant through any registered/empanelled vendor in your district.",
    "Submit installation details and apply for Net Metering inspection.",
    "Following commissioning certificate, upload bank details to receive subsidy directly in bank account within 30 days."
  ],
  "howToApply_hi": [
    "आधिकारिक पोर्टल pmsuryaghar.gov.in पर राज्य, बिजली कंपनी और कंज्यूमर नंबर दर्ज कर पंजीकरण करें।",
    "रूफटॉप सोलर के लिए आवेदन करें और डिस्कॉम से तकनीकी स्वीकृति (Feasibility) प्राप्त करें।",
    "अपने जिले के किसी भी पंजीकृत वेंडर से सोलर सिस्टम इंस्टॉल कराएं।",
    "नेट मीटरिंग निरीक्षण के बाद कमीशनिंग सर्टिफिकेट प्राप्त करें।",
    "पोर्टल पर बैंक विवरण सबमिट करें; 30 दिनों के भीतर सीधी सब्सिडी खाते में प्राप्त होगी।"
  ],
  "statusCheckGuide_en": "Log in to your dashboard on pmsuryaghar.gov.in using your mobile number and consumer ID to track application, inspection, and subsidy release status.",
  "statusCheckGuide_hi": "pmsuryaghar.gov.in पर मोबाइल नंबर से लॉगिन कर आवेदन, नेट मीटर अप्रूवल और सब्सिडी ट्रांसफर का स्टेटस ट्रैक करें।",
  "officialStatusUrl": "https://pmsuryaghar.gov.in",
  "commonProblems_en": [
    {
      "problem": "Delay in DISCOM net meter installation",
      "solution": "Raise an automated grievance on the PM Surya Ghar grievance portal with your consumer ID."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "डिस्कॉम द्वारा नेट मीटर लगाने में देरी",
      "solution": "पीएम सूर्य घर पोर्टल के Grievance सेक्शन में सीधे कंज्यूमर नंबर के साथ शिकायत दर्ज करें।"
    }
  ],
  "faqs_en": [
    {
      "q": "How much roof area is needed for a 2 kW solar setup?",
      "a": "Approximately 200 square feet of shadow-free roof area is required for a 2 kW solar plant."
    }
  ],
  "faqs_hi": [
    {
      "q": "2 किलोवाट सोलर पैनल लगाने के लिए कितनी छत की जरूरत होती है?",
      "a": "2 किलोवाट सिस्टम के लिए लगभग 180 से 200 वर्ग फुट छाया-रहित छत की आवश्यकता होती है।"
    }
  ],
  "officialSources": [
    {
      "name": "Ministry of New and Renewable Energy (MNRE)",
      "authority": "Government of India",
      "url": "https://pmsuryaghar.gov.in",
      "verificationDate": "November 1, 2026"
    }
  ],
  "keywords": [
    "pm surya ghar",
    "rooftop solar subsidy",
    "free electricity scheme",
    "solar panel subsidy 78000",
    "पीएम सूर्य घर",
    "रूफटॉप सोलर योजना"
  ],
  "metaDescription_en": "PM Surya Ghar Muft Bijli Yojana: Get up to ₹78,000 rooftop solar subsidy, 300 free electricity units, eligibility criteria, and online application steps.",
  "metaDescription_hi": "पीएम सूर्य घर योजना: छत पर सोलर पैनल लगाने पर ₹78,000 तक सब्सिडी, 300 यूनिट मुफ्त बिजली, ऑनलाइन आवेदन और स्टेटस।"
},

{
  "id": "pm-mudra-yojana",
  "slug": "pm-mudra-yojana-business-loan",
  "title_en": "Pradhan Mantri MUDRA Yojana (PMMY) – Collateral-Free Micro Business Loans",
    "seoTitle_en": "PM MUDRA Yojana (PMMY): Collateral-Free Business Loans",
  "title_hi": "प्रधानमंत्री मुद्रा योजना (PMMY) – बिना गारंटी सूक्ष्म व्यापार ऋण",
    "seoTitle_hi": "प्रधानमंत्री मुद्रा योजना (PMMY) – बिना गारंटी सूक्ष्म व्यापार ऋण",
  "shortTitle_en": "PM MUDRA Yojana",
  "shortTitle_hi": "पीएम मुद्रा योजना",
  "category": "employment",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "October 30, 2026",
  "benefitSummary_en": "Institutional bank credit up to ₹20 Lakh without collateral for micro, small, and nano enterprises across Shishu, Kishore, Tarun, and Tarun Plus categories.",
  "benefitSummary_hi": "छोटे उद्यमियों, व्यापारियों और दुकानदारों को बिना किसी गारंटी के ₹20 लाख तक का रियायती बैंक ऋण (शिशु, किशोर, तरुण व तरुण प्लस श्रेणियां)।",
  "benefitAmount_en": "Collateral-free loans up to ₹20 Lakh",
  "benefitAmount_hi": "बिना गारंटी ₹50,000 से ₹20 लाख तक का व्यवसाय ऋण",
  "whoCanApply_en": "Non-farm micro and small entrepreneurs in manufacturing, trading, retail, transport, and service sectors.",
  "whoCanApply_hi": "गैर-कृषि सूक्ष्म उद्यम, छोटे दुकानदार, कारीगर, सर्विस प्रोवाइडर और नए स्टार्टअप उद्यमी।",
  "applicationMode": "Online via udyamimitra.in or offline at commercial/Gramin banks",
  "applicationMode_hi": "ऑनलाइन (udyamimitra.in) या ऑफलाइन (कमर्शियल / ग्रामीण बैंक)",
    "bannerImage": "/images/schemes/pm-mudra-yojana.webp",
  "whatIsThis_en": "PMMY funds the unfunded by providing seamless bank finance up to ₹20 Lakh to informal micro-enterprises to generate grassroots employment without requiring property collateral.",
  "whatIsThis_hi": "प्रधानमंत्री मुद्रा योजना देश के छोटे व्यापारियों और स्वरोजगार करने वाले नागरिकों को बिना किसी संपत्ति गारंटी के आसान व्यापार ऋण उपलब्ध कराती है।",
  "benefitsList_en": [
    "Shishu loan category: Up to ₹50,000 for starting new micro ventures.",
    "Kishore loan category: ₹50,000 to ₹5 Lakh for expanding existing businesses.",
    "Tarun & Tarun Plus: ₹5 Lakh to ₹20 Lakh for established micro enterprises.",
    "Zero collateral or third-party guarantor required for eligible enterprises."
  ],
  "benefitsList_hi": [
    "शिशु ऋण: नया व्यापार शुरू करने के लिए ₹50,000 तक का लोन।",
    "किशोर ऋण: स्थापित व्यवसाय के विस्तार हेतु ₹50,000 से ₹5 लाख तक का लोन।",
    "तरुण व तरुण प्लस: कारोबार को बढ़ाने हेतु ₹5 लाख से ₹20 लाख तक का ऋण।",
    "ऋण के लिए किसी जमीन, संपत्ति या थर्ड-पार्टी गारंटर की जरूरत नहीं।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Indian citizen with a viable business plan for a non-farm income-generating activity.",
      "Applicant must not be a defaulter with any financial institution.",
      "Age 18 years and above."
    ],
    "eligibleIf_hi": [
      "भारतीय नागरिक जिसकी गैर-कृषि व्यावसायिक योजना व्यावहारिक हो।",
      "आवेदक किसी भी बैंक अथवा वित्तीय संस्थान का डिफॉल्टर न हो।",
      "आयु 18 वर्ष या उससे अधिक।"
    ],
    "notEligibleIf_en": [
      "Agricultural land purchase or direct crop production activities (covered under KCC).",
      "Large corporate entities."
    ],
    "notEligibleIf_hi": [
      "सीधे फसल उत्पादन या कृषि भूमि खरीद (यह किसान क्रेडिट कार्ड के अंतर्गत आता है)।",
      "बड़े कॉरपोरेट संस्थान।"
    ]
  },
  "requiredDocuments_en": [
    "Proof of identity (Aadhaar / Voter ID / PAN)",
    "Proof of residence (Electricity bill, Ration card, Aadhaar)",
    "Business address proof & Udyam Registration (for existing units)",
    "Last 6 months bank statement",
    "Quotation of machinery/items to be purchased"
  ],
  "requiredDocuments_hi": [
    "पहचान प्रमाण (आधार कार्ड / पैन कार्ड / वोटर कार्ड)",
    "निवास प्रमाण पत्र",
    "व्यवसाय स्थल का प्रमाण व उद्यम पंजीकरण (Udyam Registration)",
    "पिछले 6 महीने का बैंक खाता विवरण (Bank Statement)",
    "खरीदे जाने वाले सामान/मशीनरी का कोटेशन"
  ],
  "howToApply_en": [
    "Prepare a business project summary with projected revenue and machinery/stock costs.",
    "Apply online on the official portal udyamimitra.in or visit any scheduled commercial bank or RRB branch.",
    "Fill the PMMY application form and submit KYC and business quotations.",
    "Upon sanction, receive the MUDRA Card (RuPay Debit Card) to withdraw working capital as needed."
  ],
  "howToApply_hi": [
    "अपने व्यवसाय का प्रोजेक्ट विवरण व आवश्यक सामान/स्टॉक का खर्च तैयार करें।",
    "udyamimitra.in पोर्टल पर ऑनलाइन आवेदन करें अथवा किसी भी बैंक शाखा में जाएं।",
    "मुद्रा लोन फॉर्म भरकर आवश्यक दस्तावेज व कोटेशन संलग्न करें।",
    "मंजूरी मिलने पर मुद्रा रुपे कार्ड (MUDRA Card) प्राप्त करें जिससे कार्यशील पूंजी कभी भी निकाली जा सके।"
  ],
  "statusCheckGuide_en": "Track your application status online on udyamimitra.in using your Application Reference Number.",
  "statusCheckGuide_hi": "udyamimitra.in पोर्टल पर अपने एप्लीकेशन रेफरेंस नंबर के जरिए लोन प्रोसेसिंग स्टेटस ट्रैक करें।",
  "officialStatusUrl": "https://udyamimitra.in",
  "commonProblems_en": [
    {
      "problem": "Branch demanding collateral despite official guidelines",
      "solution": "Lodge a complaint on the DFS portal or National MUDRA Toll-Free Helpline: 1800-180-1111."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "बैंक शाखा द्वारा गारंटी या गिरवी संपत्ति की मांग करना",
      "solution": "मुद्रा योजना के राष्ट्रीय टोल-फ्री नंबर 1800-180-1111 अथवा वित्तीय सेवा विभाग (DFS) पोर्टल पर शिकायत दर्ज कराएं।"
    }
  ],
  "faqs_en": [
    {
      "q": "Is a collateral or guarantor needed for a Mudra loan?",
      "a": "No collateral is required for loans up to ₹20 Lakh under PMMY as credit guarantee is provided by CGFMU."
    }
  ],
  "faqs_hi": [
    {
      "q": "क्या मुद्रा लोन के लिए किसी गारंटी या गिरवी की आवश्यकता होती है?",
      "a": "नहीं। भारत सरकार के CGFMU ट्रस्ट द्वारा क्रेडिट गारंटी प्रदान की जाती है, इसलिए किसी संपत्ति को गिरवी रखने की आवश्यकता नहीं है।"
    }
  ],
  "officialSources": [
    {
      "name": "Ministry of Finance & MUDRA Ltd.",
      "authority": "Government of India",
      "url": "https://www.mudra.org.in",
      "verificationDate": "October 30, 2026"
    }
  ],
  "keywords": [
    "pm mudra yojana",
    "mudra loan eligibility",
    "shishu kishore tarun loan",
    "collateral free business loan",
    "मुद्रा लोन",
    "पीएम मुद्रा योजना"
  ],
  "metaDescription_en": "PM MUDRA Yojana: Apply for collateral-free business loans up to ₹20 Lakh under Shishu, Kishore, and Tarun categories. Eligibility rules and online portal.",
  "metaDescription_hi": "पीएम मुद्रा योजना: ₹20 लाख तक का बिना गारंटी व्यापार ऋण, शिशु, किशोर व तरुण लोन की पात्रता, दस्तावेज और ऑनलाइन आवेदन।"
},

{
  "id": "pm-fasal-bima-yojana",
  "slug": "pm-fasal-bima-yojana-crop-insurance",
  "title_en": "Pradhan Mantri Fasal Bima Yojana (PMFBY) – Comprehensive Crop Insurance",
    "seoTitle_en": "PM Fasal Bima Yojana (PMFBY): Crop Insurance & Apply",
  "title_hi": "प्रधानमंत्री फसल बीमा योजना (PMFBY) – व्यापक फसल सुरक्षा व क्षतिपूर्ति",
    "seoTitle_hi": "प्रधानमंत्री फसल बीमा योजना (PMFBY): फसल सुरक्षा व आवेदन",
  "shortTitle_en": "PM Fasal Bima Yojana",
  "shortTitle_hi": "पीएम फसल बीमा योजना",
  "category": "farmers",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "October 29, 2026",
  "benefitSummary_en": "Comprehensive financial protection for farmers against non-preventable natural risks (drought, flood, hailstorm, pests) with low farmer premium of 1.5% to 2%.",
  "benefitSummary_hi": "बाढ़, सूखा, ओलावृष्टि और कीट प्रकोप से फसल क्षति पर पूर्ण बीमा सुरक्षा; किसानों हेतु मात्र 1.5% से 2% की रियायती प्रीमियम दर।",
  "benefitAmount_en": "Full sum insured compensation for crop loss",
  "benefitAmount_hi": "फसल क्षति पर बीमित राशि का 100% तक प्रत्यक्ष बैंक भुगतान",
  "whoCanApply_en": "All farmers cultivating notified crops in notified areas (both loanee and non-loanee farmers).",
  "whoCanApply_hi": "अधिसूचित क्षेत्रों में अधिसूचित फसल उगाने वाले सभी किसान (बटाईदार व गैर-ऋणी किसान भी शामिल)।",
  "applicationMode": "Online via pmfby.gov.in, CSC centers, or banks",
  "applicationMode_hi": "ऑनलाइन (pmfby.gov.in) और ऑफलाइन (बैंक शाखा / CSC केंद्र)",
    "bannerImage": "/images/schemes/pm-fasal-bima-yojana.webp",
  "whatIsThis_en": "PMFBY provides uniform, affordable crop insurance cover to insulate Indian cultivators against catastrophic yield losses arising from unpredictable natural disasters.",
  "whatIsThis_hi": "प्रधानमंत्री फसल बीमा योजना प्राकृतिक आपदाओं से किसानों की फसलों के नुकसान की भरपाई करने वाली देश की सबसे बड़ी फसल सुरक्षा योजना है।",
  "benefitsList_en": [
    "Ultra-low premium: only 2% for Kharif crops, 1.5% for Rabi crops, and 5% for annual horticultural crops.",
    "Balance premium shared equally between Central and State Governments.",
    "Covers prevented sowing, mid-season adversity, localized calamities, and post-harvest losses.",
    "Claim amounts directly credited to farmer's Aadhaar-linked bank accounts."
  ],
  "benefitsList_hi": [
    "न्यूनतम प्रीमियम दर: खरीफ हेतु 2%, रबी हेतु 1.5% तथा बागवानी फसलों हेतु 5%।",
    "शेष प्रीमियम का 100% भुगतान केंद्र व राज्य सरकार द्वारा वहन किया जाता है।",
    "बुवाई न होने, खड़ी फसल के नुकसान तथा कटाई उपरांत 14 दिनों तक के नुकसान की भरपाई।",
    "क्षतिपूर्ति राशि सीधे किसान के आधार-लिंक बैंक खाते में डीबीटी द्वारा अंतरित।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Cultivating notified crops in the notified district/tehsil for the season.",
      "Holding valid land records (RoR) or registered sharecropper agreement."
    ],
    "eligibleIf_hi": [
      "अधिसूचित क्षेत्र में सीजन की अधिसूचित फसल की खेती कर रहे हों।",
      "वैध भू-स्वामित्व रिकॉर्ड (खतौनी/जमाबंदी) अथवा बटाईदार अनुबंध धारक।"
    ],
    "notEligibleIf_en": [
      "Non-notified crops or applications submitted after the cutoff date."
    ],
    "notEligibleIf_hi": [
      "गैर-अधिसूचित फसलें अथवा अंतिम कट-ऑफ तिथि के बाद प्रस्तुत आवेदन।"
    ]
  },
  "requiredDocuments_en": [
    "Landholding documents (Khasra/Khata/RoR)",
    "Sowing certificate / self-declaration of crop sown",
    "Aadhaar card copy",
    "Bank passbook copy",
    "KCC loan book (for loanee farmers)"
  ],
  "requiredDocuments_hi": [
    "भूमि स्वामित्व दस्तावेज (खसरा/खतौनी/भू-अभिलेख)",
    "फसल बुवाई प्रमाण पत्र (पटवारी/कृषि अधिकारी या स्व-घोषणा)",
    "आधार कार्ड",
    "बैंक खाता पासबुक",
    "केसीसी ऋण पुस्तिका (ऋणी किसानों हेतु)"
  ],
  "howToApply_en": [
    "Visit the national crop portal pmfby.gov.in or nearest Common Service Centre (CSC).",
    "Select season (Kharif/Rabi), enter Aadhaar number, and link land khasra numbers.",
    "Upload sowing certificate and pay the nominal farmer share premium.",
    "Keep the policy receipt number safe for claim intimations."
  ],
  "howToApply_hi": [
    "आधिकारिक पोर्टल pmfby.gov.in पर जाएं या नजदीकी सीएससी (CSC) केंद्र पर संपर्क करें।",
    "सीजन व फसल का चयन कर जमीन का खसरा नंबर व आधार दर्ज करें।",
    "बुवाई प्रमाण पत्र अपलोड करें और रियायती प्रीमियम का ऑनलाइन भुगतान करें।",
    "बीमा पॉलिसी रसीद प्राप्त करें और क्लेम की स्थिति में इसका उपयोग करें।"
  ],
  "statusCheckGuide_en": "Check your crop insurance application and claim status on pmfby.gov.in using your Application ID or Policy Number.",
  "statusCheckGuide_hi": "pmfby.gov.in पोर्टल पर \"Application Status\" पर क्लिक करके अपनी पॉलिसी संख्या से क्लेम स्टेटस जांचें।",
  "officialStatusUrl": "https://pmfby.gov.in",
  "commonProblems_en": [
    {
      "problem": "Crop loss due to localized calamity not reported within 72 hours",
      "solution": "Immediately call PMFBY Crop Insurance App or toll-free number 14447 within 72 hours of damage."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "स्थानीय आपदा (ओलावृष्टि/जलभराव) की 72 घंटे में सूचना न देना",
      "solution": "फसल क्षति के 72 घंटे के भीतर \"Crop Insurance App\" या टोल-फ्री 14447 पर तुरंत सूचना दर्ज कराना अनिवार्य है।"
    }
  ],
  "faqs_en": [
    {
      "q": "How within what time should a crop loss intimation be filed?",
      "a": "Localized crop loss must be intimated within 72 hours via the Crop Insurance mobile app or toll-free helpline 14447."
    }
  ],
  "faqs_hi": [
    {
      "q": "फसल खराब होने पर कितने समय में सूचना देनी होती है?",
      "a": "प्राकृतिक आपदा के 72 घंटे के भीतर Crop Insurance ऐप अथवा टोल-फ्री नंबर 14447 पर सूचना दर्ज कराना अनिवार्य है।"
    }
  ],
  "officialSources": [
    {
      "name": "Ministry of Agriculture and Farmers Welfare",
      "authority": "Government of India",
      "url": "https://pmfby.gov.in",
      "verificationDate": "October 29, 2026"
    }
  ],
  "keywords": [
    "pm fasal bima yojana",
    "pmfby claim status",
    "crop insurance online apply",
    "fasal bima premium",
    "प्रधानमंत्री फसल बीमा योजना",
    "फसल बीमा क्लेम"
  ],
  "metaDescription_en": "PM Fasal Bima Yojana (PMFBY): Crop insurance coverage, premium rates for Kharif and Rabi, 72-hour claim reporting, and policy status portal.",
  "metaDescription_hi": "प्रधानमंत्री फसल बीमा योजना: फसलों के नुकसान पर बीमा क्लेम, 1.5% प्रीमियम दर, 72 घंटे में सूचना नियम और स्टेटस जांच।"
},

{
  "id": "pm-ujjwala-yojana",
  "slug": "pm-ujjwala-yojana-free-gas-connection",
  "title_en": "PM Ujjwala Yojana: Deposit-Free Connection, First Refill and the ₹300 Subsidy",
  "title_hi": "पीएम उज्ज्वला योजना: क्या मुफ्त है, क्या पैसे देकर लेना है",
  "seoTitle_en": "PM Ujjwala Yojana: Free Connection, ₹300 Subsidy, Eligibility",
  "seoTitle_hi": "पीएम उज्ज्वला योजना: मुफ्त कनेक्शन, ₹300 सब्सिडी और पात्रता",
  "lastChecked_en": "December 2026",
  "lastChecked_hi": "दिसंबर 2026",
  "shortTitle_en": "PM Ujjwala Yojana",
  "shortTitle_hi": "पीएम उज्ज्वला योजना",
  "category": "women",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "December 2026",
  "benefitSummary_en": "Deposit-free LPG connection with a free first refill and two-burner stove, plus ₹300 on the first four 14.2 kg refills each year.",
  "benefitSummary_hi": "बिना डिपॉजिट गैस कनेक्शन, पहली रिफिल और दो-बर्नर चूल्हा मुफ्त। साल की पहली चार रिफिल पर ₹300 सब्सिडी।",
  "benefitAmount_en": "Connection free; ₹300 per cylinder on the first 4 refills a year",
  "benefitAmount_hi": "कनेक्शन मुफ्त; साल की पहली 4 रिफिल पर ₹300 प्रति सिलेंडर",
  "whoCanApply_en": "Adult women aged 18 or above from poor households that have no existing LPG connection.",
  "whoCanApply_hi": "गरीब परिवारों की 18 वर्ष या उससे अधिक उम्र की महिलाएँ, जिनके घर में पहले से LPG कनेक्शन न हो।",
  "applicationMode": "Online through the oil company portal, at a CSC centre (₹20 fee), or offline at an LPG distributor",
  "applicationMode_hi": "ऑयल कंपनी के पोर्टल से ऑनलाइन, CSC केंद्र (₹20 शुल्क) से, या LPG वितरक के पास जाकर",
  "bannerImage": "/images/schemes/pm-ujjwala-yojana.webp",
  "whatIsThis_en": "PMUY gives adult women from poor households a deposit-free LPG connection, with the first refill and a two-burner stove free, and a ₹300 subsidy on the first four refills of each year. Refills after the first are paid for.",
  "whatIsThis_hi": "उज्ज्वला योजना गरीब परिवारों की वयस्क महिलाओं को बिना डिपॉजिट LPG कनेक्शन देती है। पहली रिफिल और दो-बर्नर चूल्हा मुफ्त मिलता है, और साल की पहली चार रिफिल पर ₹300 सब्सिडी मिलती है। पहली रिफिल के बाद के सिलेंडर के पैसे देने होते हैं।",
  "benefitsList_en": [
    "Deposit-free connection: cylinder security deposit, pressure regulator, Suraksha hose, consumer card and installation, worth ₹2,050 on a 14.2 kg connection.",
    "First LPG refill free of cost, for all beneficiaries.",
    "Free two-burner stove, for all beneficiaries.",
    "₹300 subsidy per 14.2 kg cylinder on the first four refills a year, credited to the bank account.",
    "Refills after the first are paid at the retail price. A deposit-free connection does not make refills free."
  ],
  "benefitsList_hi": [
    "बिना डिपॉजिट कनेक्शन: सिलेंडर का सिक्योरिटी डिपॉजिट, प्रेशर रेगुलेटर, सुरक्षा होज़, उपभोक्ता कार्ड और इंस्टॉलेशन, 14.2 किग्रा कनेक्शन पर ₹2,050 का।",
    "पहली LPG रिफिल सभी लाभार्थियों को मुफ्त।",
    "दो-बर्नर चूल्हा सभी लाभार्थियों को मुफ्त।",
    "साल की पहली चार रिफिल पर ₹300 प्रति 14.2 किग्रा सिलेंडर, सीधे बैंक खाते में।",
    "पहली रिफिल के बाद के सिलेंडर पूरी कीमत पर मिलते हैं। बिना डिपॉजिट कनेक्शन का मतलब मुफ्त रिफिल नहीं है।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "The applicant is a woman aged 18 or above. [Source 1]",
      "No LPG connection from any oil company exists in the same household, including in the name of any family member listed in the family document. [Source 1] [Source 2]",
      "She belongs to a poor household, established by a signed deprivation declaration in the prescribed format. [Source 1]"
    ],
    "eligibleIf_hi": [
      "आवेदक महिला हो और उसकी उम्र 18 वर्ष या अधिक हो। [Source 1]",
      "उसी घर में किसी भी ऑयल कंपनी का LPG कनेक्शन न हो, चाहे वह परिवार दस्तावेज़ में दर्ज किसी भी सदस्य के नाम हो। [Source 1] [Source 2]",
      "वह गरीब परिवार से हो, और तय फॉर्मैट में गरीबी की घोषणा (Deprivation Declaration) पर हस्ताक्षर करे। [Source 1]"
    ],
    "notEligibleIf_en": [
      "The household already has an LPG connection from any oil company. [Source 1]",
      "The applicant is male; the connection is released only in the name of an adult woman. [Source 2]",
      "There is no adult woman in the household, or the only female member is a minor. [Source 2]",
      "The woman whose name is on the documents has died. [Source 2]"
    ],
    "notEligibleIf_hi": [
      "घर में पहले से किसी भी कंपनी का LPG कनेक्शन है। [Source 1]",
      "आवेदक पुरुष है; कनेक्शन सिर्फ वयस्क महिला के नाम पर मिलता है। [Source 2]",
      "घर में कोई वयस्क महिला नहीं है, या सिर्फ नाबालिग लड़की है। [Source 2]",
      "जिस महिला का नाम दस्तावेज़ों में है, उनकी मृत्यु हो चुकी है। [Source 2]"
    ]
  },
  "requiredDocuments_en": [
    "KYC application form with photograph and signature",
    "Aadhaar card of the applicant, as proof of identity",
    "Aadhaar of every adult family member named in the family composition document",
    "Proof of address, if the Aadhaar address is different from where the connection is wanted",
    "Bank account details with passbook copy or cancelled cheque",
    "Latest ration card, for family composition",
    "Family composition document from a State or Central Government office, if the ration card does not show it",
    "Signed deprivation declaration in the prescribed format",
    "Self-declaration in Annexure I, for migrant applicants only"
  ],
  "requiredDocuments_hi": [
    "KYC आवेदन फॉर्म, फोटो और हस्ताक्षर के साथ",
    "पहचान के लिए आवेदक का आधार कार्ड",
    "परिवार दस्तावेज़ में दर्ज हर वयस्क सदस्य का आधार",
    "पते का प्रमाण, अगर आधार का पता उस जगह से अलग है जहाँ कनेक्शन चाहिए",
    "बैंक खाते का विवरण, पासबुक कॉपी या कैंसिल चेक के साथ",
    "परिवार की जानकारी के लिए नया राशन कार्ड",
    "अगर राशन कार्ड में परिवार के सदस्य नहीं हैं, तो राज्य या केंद्र सरकार के दफ्तर से परिवार संरचना का दस्तावेज़",
    "तय फॉर्मैट में हस्ताक्षर की हुई गरीबी की घोषणा",
    "सिर्फ प्रवासी आवेदकों के लिए Annexure I की स्व-घोषणा"
  ],
  "howToApply_en": [
    "Apply through the oil company portal or app, at a CSC centre for a ₹20 fee, or at an LPG distributor.",
    "Fill the KYC form and sign the deprivation declaration.",
    "Submit Aadhaar of the applicant and all adult family members, family composition proof and bank account details.",
    "The distributor completes the de-duplication check and a pre-installation inspection at your home.",
    "Complete biometric Aadhaar authentication with the distributor, which is mandatory.",
    "Collect the connection, first refill and stove without paying the distributor."
  ],
  "howToApply_hi": [
    "ऑयल कंपनी के पोर्टल या ऐप से, CSC केंद्र पर ₹20 शुल्क देकर, या LPG वितरक के पास जाकर आवेदन करें।",
    "KYC फॉर्म भरें और गरीबी की घोषणा पर हस्ताक्षर करें।",
    "आवेदक और परिवार के सभी वयस्क सदस्यों का आधार, परिवार का प्रमाण और बैंक विवरण जमा करें।",
    "वितरक डुप्लीकेट कनेक्शन की जाँच करता है और आपके घर पर इंस्टॉलेशन से पहले निरीक्षण होता है।",
    "वितरक के साथ बायोमेट्रिक आधार प्रमाणीकरण पूरा करें, जो अनिवार्य है।",
    "वितरक को कोई पैसा दिए बिना कनेक्शन, पहली रिफिल और चूल्हा लें।"
  ],
  "statusCheckGuide_en": "Check with your LPG distributor, or call the Ujjwala helpline on 14438 (1800 266 6696). For general LPG complaints call 14428 or 1800 2333 555, and for a gas leak call 1906. The PMUY portal has no online application tracker.",
  "statusCheckGuide_hi": "अपने LPG वितरक से पूछें, या उज्ज्वला हेल्पलाइन 14438 (1800 266 6696) पर कॉल करें। आम LPG शिकायतों के लिए 14428 या 1800 2333 555, और गैस लीक के लिए 1906 पर कॉल करें। PMUY पोर्टल पर आवेदन ट्रैक करने की सुविधा नहीं है।",
  "officialStatusUrl": "https://pmuy.gov.in",
  "commonProblems_en": [
    {
      "problem": "Subsidy not credited after a refill",
      "solution": "Check that your Aadhaar is seeded with your bank and that the NPCI mapper points to the correct active account. If not, submit the Aadhaar seeding form at your bank."
    },
    {
      "problem": "Distributor asks for money for the connection",
      "solution": "No payment is due for the connection, first refill or stove. A CSC centre may charge ₹20, and e-KYC is free. Ask for the subscription voucher and raise it on 14438."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "रिफिल के बाद सब्सिडी खाते में नहीं आई",
      "solution": "देखें कि आपका आधार बैंक से जुड़ा है और NPCI मैपर में सही चालू खाता है। अगर नहीं, तो बैंक में आधार सीडिंग फॉर्म जमा करें।"
    },
    {
      "problem": "वितरक कनेक्शन के पैसे माँगता है",
      "solution": "कनेक्शन, पहली रिफिल या चूल्हे के लिए कोई पैसा नहीं देना है। CSC केंद्र ₹20 ले सकता है, और e-KYC मुफ्त है। सब्सक्रिप्शन वाउचर माँगें और 14438 पर शिकायत करें।"
    }
  ],
  "faqs_en": [
    {
      "q": "Is the Ujjwala connection completely free?",
      "a": "The connection is free: cylinder, pressure regulator, Suraksha hose, consumer card, installation, the first refill and a two-burner stove. Refills after the first are paid. [Source 1]"
    },
    {
      "q": "Is the first refill free?",
      "a": "Yes. All PMUY beneficiaries get the first LPG refill free, along with the stove. This has applied since Ujjwala 2.0 began in August 2021. [Source 1] [Source 5]"
    },
    {
      "q": "Is the stove given to everyone?",
      "a": "Yes. A free two-burner stove is given to all PMUY beneficiaries, not to selected households. [Source 5]"
    },
    {
      "q": "How much subsidy do I get on a cylinder?",
      "a": "₹300 on a 14.2 kg cylinder, and proportionately on a 5 kg cylinder. It is a fixed amount, not a share of the price. [Source 3]"
    },
    {
      "q": "How many subsidised refills can I take in a year?",
      "a": "Four 14.2 kg refills, so the most you can get is ₹1,200 a year. In FY 2025-26 the limit was nine. [Source 3] [Source 5]"
    },
    {
      "q": "Do I get cash under this scheme?",
      "a": "No. ₹1,600 was the support per connection for the first 9.60 crore connections, paid to the oil companies; the figure was later revised. The current figure is ₹2,050 for a 14.2 kg connection. No part of PMUY pays that amount to the applicant. [Source 1] [Source 4]"
    },
    {
      "q": "Can I apply if my family already has a gas connection?",
      "a": "No. A second connection in the same household is not allowed, even if the existing one is in another family member's name. [Source 1]"
    },
    {
      "q": "Is Aadhaar mandatory?",
      "a": "Yes. The applicant's Aadhaar is the proof of identity, and the Aadhaar of every adult family member in the family document is required. Biometric authentication is mandatory as well. [Source 2]"
    },
    {
      "q": "Is a ration card compulsory?",
      "a": "A ration card is asked for to show family composition. If it is unavailable or incomplete, a family composition document from a State or Central Government office is accepted. [Source 2]"
    },
    {
      "q": "Can a migrant apply without a local address proof?",
      "a": "Yes. A self-declaration in Annexure I covers both address and family composition for migrant applicants. [Source 1]"
    },
    {
      "q": "How long does it take to get the connection?",
      "a": "The citizen charter aims to release a new connection within seven working days, subject to verification. It is a target, not a fixed-day promise. [Source 7]"
    }
  ],
  "faqs_hi": [
    {
      "q": "क्या उज्ज्वला का कनेक्शन पूरी तरह मुफ्त है?",
      "a": "कनेक्शन मुफ्त है: सिलेंडर, प्रेशर रेगुलेटर, सुरक्षा होज़, उपभोक्ता कार्ड, इंस्टॉलेशन, पहली रिफिल और दो-बर्नर चूल्हा। पहली रिफिल के बाद के सिलेंडर के पैसे देने होते हैं। [Source 1]"
    },
    {
      "q": "क्या पहली रिफिल मुफ्त मिलती है?",
      "a": "हाँ। सभी उज्ज्वला लाभार्थियों को पहली रिफिल और चूल्हा मुफ्त मिलता है। अगस्त 2021 में उज्ज्वला 2.0 शुरू होने के बाद से यह नियम है। [Source 1] [Source 5]"
    },
    {
      "q": "क्या चूल्हा सबको मिलता है?",
      "a": "हाँ। दो-बर्नर चूल्हा सभी उज्ज्वला लाभार्थियों को मुफ्त मिलता है, कुछ चुने हुए परिवारों को ही नहीं। [Source 5]"
    },
    {
      "q": "एक सिलेंडर पर कितनी सब्सिडी मिलती है?",
      "a": "14.2 किग्रा सिलेंडर पर ₹300, और 5 किग्रा सिलेंडर पर उसी अनुपात में। यह तय रकम है, कीमत का हिस्सा नहीं। [Source 3]"
    },
    {
      "q": "साल में कितनी सब्सिडी वाली रिफिल ले सकते हैं?",
      "a": "चार 14.2 किग्रा रिफिल, यानी साल में ज़्यादा से ज़्यादा ₹1,200। वित्त वर्ष 2025-26 में नौ रिफिल थीं। [Source 3] [Source 5]"
    },
    {
      "q": "क्या इस योजना में नकद पैसे मिलते हैं?",
      "a": "नहीं। ₹1,600 पहले 9.60 करोड़ कनेक्शनों पर प्रति कनेक्शन सरकारी सहायता थी, जो ऑयल कंपनियों को दी जाती थी; बाद में दर बदली गई। अब 14.2 किग्रा कनेक्शन पर यह ₹2,050 है। उज्ज्वला में यह रकम आवेदक को नहीं मिलती। [Source 1] [Source 4]"
    },
    {
      "q": "अगर परिवार के पास पहले से गैस कनेक्शन है तो आवेदन कर सकते हैं?",
      "a": "नहीं। एक ही घर में दूसरा कनेक्शन नहीं मिल सकता, चाहे मौजूदा कनेक्शन परिवार के किसी और सदस्य के नाम हो। [Source 1]"
    },
    {
      "q": "क्या आधार ज़रूरी है?",
      "a": "हाँ। आवेदक का आधार पहचान का प्रमाण है, और परिवार दस्तावेज़ में दर्ज हर वयस्क सदस्य का आधार भी चाहिए। बायोमेट्रिक प्रमाणीकरण भी अनिवार्य है। [Source 2]"
    },
    {
      "q": "क्या राशन कार्ड ज़रूरी है?",
      "a": "राशन कार्ड परिवार के सदस्य दिखाने के लिए माँगा जाता है। अगर वह नहीं है या अधूरा है, तो राज्य या केंद्र सरकार के दफ्तर से परिवार संरचना का दस्तावेज़ चलेगा। [Source 2]"
    },
    {
      "q": "क्या प्रवासी बिना स्थानीय पते के प्रमाण आवेदन कर सकते हैं?",
      "a": "हाँ। प्रवासी आवेदकों के लिए Annexure I की स्व-घोषणा पते और परिवार, दोनों की जगह ले लेती है। [Source 1]"
    },
    {
      "q": "कनेक्शन मिलने में कितना समय लगता है?",
      "a": "नागरिक चार्टर नया कनेक्शन सात कार्यदिवसों के भीतर देने की कोशिश करता है, बशर्ते जाँच पूरी हो जाए। यह लक्ष्य है, तय दिन का वादा नहीं। [Source 7]"
    }
  ],
  "officialSources": [
    {
      "name": "Pradhan Mantri Ujjwala Yojana portal (Ministry of Petroleum and Natural Gas)",
      "authority": "Government of India",
      "url": "https://pmuy.gov.in",
      "verificationDate": "December 2026"
    },
    {
      "name": "Ministry of Petroleum and Natural Gas",
      "authority": "Government of India",
      "url": "https://mopng.gov.in",
      "verificationDate": "December 2026"
    },
    {
      "name": "Press Information Bureau",
      "authority": "Government of India",
      "url": "https://pib.gov.in",
      "verificationDate": "December 2026"
    },
    {
      "name": "Indian Oil Corporation Limited — Citizen Charter for LPG",
      "authority": "Indian Oil Corporation Limited",
      "url": "https://iocl.com",
      "verificationDate": "December 2026"
    }
  ],
  "keywords": [
    "pm ujjwala yojana",
    "ujjwala yojana subsidy",
    "pmuy eligibility",
    "free gas connection",
    "lpg subsidy 300",
    "ujjwala first refill free",
    "प्रधानमंत्री उज्ज्वला योजना",
    "उज्ज्वला सब्सिडी",
    "मुफ्त गैस कनेक्शन"
  ],
  "metaDescription_en": "PM Ujjwala Yojana gives a deposit-free LPG connection, free first refill and stove, plus ₹300 on the first four refills a year. Who qualifies and how to apply.",
  "metaDescription_hi": "उज्ज्वला योजना में बिना डिपॉजिट गैस कनेक्शन, पहली रिफिल और चूल्हा मुफ्त मिलता है। साल की पहली चार रिफिल पर ₹300 सब्सिडी, पात्रता और आवेदन का तरीका जानें।"
},

{
  "id": "ladli-behna-yojana",
  "slug": "ladli-behna-yojana-madhya-pradesh",
  "title_en": "MP Mukhyamantri Ladli Behna Yojana 2026 – ₹1,500 Installment, Status Check & Samagra e-KYC",
    "seoTitle_en": "MP Ladli Behna Yojana: ₹1,500 Installment, Status & e-KYC",
  "title_hi": "मुख्यमंत्री लाड़ली बहना योजना मध्य प्रदेश 2026 – ₹1,500 किस्त, स्टेटस चेक व समग्र e-KYC",
    "seoTitle_hi": "लाड़ली बहना योजना MP: ₹1,500 किस्त, स्टेटस व e-KYC",
  "shortTitle_en": "Ladli Behna Yojana (MP ₹1,500)",
  "shortTitle_hi": "लाड़ली बहना योजना (MP ₹1,500)",
  "category": "women",
  "state": "madhya-pradesh",
  "stateLabel_en": "Madhya Pradesh State Scheme",
  "stateLabel_hi": "मध्य प्रदेश राज्य योजना",
  "status": "Active",
  "lastVerified": "December 17, 2026",
  "benefitSummary_en": "Direct monthly grant of ₹1,500 (₹18,000 a year) transferred by Aadhaar DBT into the bank accounts of eligible women in Madhya Pradesh under Mukhyamantri Ladli Behna Yojana. The amount was raised from ₹1,250 to ₹1,500 from November 2025. The 43rd installment was released on 13 December 2026.",
  "benefitSummary_hi": "मध्य प्रदेश की पात्र महिलाओं को आधार DBT से हर महीने ₹1,500 (सालाना ₹18,000) की आर्थिक सहायता। नवंबर 2025 से राशि ₹1,250 से बढ़ाकर ₹1,500 की गई है। 43वीं किस्त 13 दिसंबर 2026 को जारी हुई।",
  "benefitAmount_en": "₹1,500 per month (₹18,000 a year)",
  "benefitAmount_hi": "₹1,500 प्रति माह (सालाना ₹18,000)",
  "whoCanApply_en": "Permanent resident women of Madhya Pradesh who are married, widowed, divorced or abandoned, whose family combined annual income is up to ₹2.5 lakh, subject to the age and exclusion rules in the official guidelines.",
  "whoCanApply_hi": "मध्य प्रदेश की स्थायी निवासी विवाहित, विधवा, तलाकशुदा या परित्यक्ता महिलाएं, जिनके परिवार की वार्षिक आय ₹2.5 लाख तक हो और जो दिशानिर्देश की आयु व अपात्रता शर्तें पूरी करती हों।",
  "applicationMode": "Camps at Gram Panchayat / Ward level; no fresh online round open as of December 2026",
  "applicationMode_hi": "ग्राम पंचायत / वार्ड स्तर के शिविर; दिसंबर 2026 तक नया ऑनलाइन राउंड खुला नहीं",
  "bannerImage": "/images/schemes/ladli-behna-yojana.webp",
  "whatIsThis_en": "Mukhyamantri Ladli Behna Yojana is the flagship direct benefit transfer (DBT) scheme of the Madhya Pradesh Government, run by the Women and Child Development Department. Eligible women get ₹1,500 per month (₹18,000 a year) directly in their Aadhaar-linked bank account. The amount was increased from ₹1,250 to ₹1,500 with effect from November 2025. The 43rd installment was released on 13 December 2026 from Singrauli: ₹1,831.86 crore to 1,24,78,937 women. Fresh online registration is not open as of December 2026; in September 2026 the Chief Minister said eligible women left out will be included next year.",
  "whatIsThis_hi": "मुख्यमंत्री लाड़ली बहना योजना मध्य प्रदेश सरकार के महिला एवं बाल विकास विभाग की प्रमुख डीबीटी (DBT) योजना है। पात्र महिलाओं को उनके आधार-लिंक्ड बैंक खाते में सीधे ₹1,500 प्रति माह (सालाना ₹18,000) मिलते हैं। नवंबर 2025 से राशि ₹1,250 से बढ़ाकर ₹1,500 की गई है। 43वीं किस्त 13 दिसंबर 2026 को सिंगरौली से जारी हुई: 1,24,78,937 महिलाओं को ₹1,831.86 करोड़। दिसंबर 2026 तक नया ऑनलाइन पंजीकरण खुला नहीं है; सितंबर 2026 में मुख्यमंत्री ने कहा था कि छूटी पात्र महिलाएं अगले साल शामिल की जाएंगी।",
  "benefitsList_en": [
  "₹1,500 per month (₹18,000 a year) transferred by Aadhaar DBT. The amount was raised from ₹1,250 to ₹1,500 with effect from November 2025.",
  "43rd installment released on 13 December 2026 from Singrauli: ₹1,831.86 crore to 1,24,78,937 women, ₹1,500 each.",
  "42nd installment released on 13 November 2026: over ₹1,831.77 crore to 1,24,81,550 women.",
  "With the December 2026 installment, total transfers since June 2023 crossed ₹70,000 crore, the state government said.",
  "Money goes only by Aadhaar DBT into the woman’s own single, Aadhaar-linked bank account; a joint account is not accepted.",
  "Samagra Aadhaar e-KYC is free on samagra.gov.in or at a CSC / Lok Seva Kendra / MP Online kiosk."
],
  "benefitsList_hi": [
  "आधार DBT से हर महीने ₹1,500 (सालाना ₹18,000)। नवंबर 2025 से राशि ₹1,250 से बढ़ाकर ₹1,500 की गई है।",
  "43वीं किस्त 13 दिसंबर 2026 को सिंगरौली से जारी: 1,24,78,937 महिलाओं को ₹1,831.86 करोड़, हर महिला को ₹1,500।",
  "42वीं किस्त 13 नवंबर 2026 को जारी: 1,24,81,550 महिलाओं को ₹1,831.77 करोड़ से अधिक।",
  "दिसंबर 2026 की किस्त के साथ जून 2023 से कुल भुगतान ₹70,000 करोड़ के पार (राज्य सरकार)।",
  "राशि केवल आधार DBT से महिला के अपने आधार-लिंक्ड एकल बैंक खाते में आती है; संयुक्त खाता स्वीकार नहीं है।",
  "समग्र आधार e-KYC samagra.gov.in पर या CSC / लोक सेवा केंद्र / MP ऑनलाइन कियोस्क पर मुफ्त होती है।"
],
  "eligibility": {
    "eligibleIf_en": [
  "Permanent resident woman of Madhya Pradesh.",
  "Married, widowed, divorced or abandoned (unmarried women are not eligible).",
  "Age and birth year as per the current official guidelines (the official FAQ fixed 1 January 1961 to 1 January 2000 for the 2023 round).",
  "Family combined annual income must not exceed ₹2.5 lakh.",
  "Family must not have an income-tax payer, a government employee or pensioner, an MP/MLA, or a chairman/director/member of a state board or corporation.",
  "Family agricultural land should be under 5 acres; a four-wheeler (car, jeep) makes the family ineligible, but an agricultural tractor is exempt.",
  "Woman must have her own single bank account linked to Aadhaar with NPCI DBT active.",
  "Samagra Family ID and member ID must be Aadhaar e-KYC compliant."
],
    "eligibleIf_hi": [
  "महिला मध्य प्रदेश की स्थायी निवासी हो।",
  "विवाहित, विधवा, तलाकशुदा या परित्यक्ता हो (अविवाहित महिलाएं पात्र नहीं हैं)।",
  "आयु व जन्म वर्ष वर्तमान आधिकारिक दिशानिर्देश के अनुसार हो (आधिकारिक FAQ में 2023 राउंड के लिए 1 जनवरी 1961 से 1 जनवरी 2000 तक जन्म तय किया गया था)।",
  "परिवार की कुल वार्षिक आय ₹2.5 लाख से अधिक न हो।",
  "परिवार में कोई आयकरदाता, सरकारी कर्मचारी या पेंशनर, सांसद/विधायक, या राज्य बोर्ड/निगम का अध्यक्ष/संचालक/सदस्य न हो।",
  "परिवार के पास कृषि भूमि 5 एकड़ से कम हो; चार पहिया वाहन (कार, जीप) होने पर परिवार अपात्र है, लेकिन कृषि ट्रैक्टर को छूट है।",
  "महिला का अपने नाम का एकल बैंक खाता आधार से लिंक और NPCI DBT सक्रिय हो।",
  "समग्र परिवार आईडी और सदस्य आईडी का आधार e-KYC पूरा हो।"
],
    "notEligibleIf_en": [
  "Unmarried women, and women outside the age/birth-year window in the current guidelines.",
  "Any family member is an income-tax payer.",
  "Any family member is a regular/permanent/contractual government employee or pensioner in Central/State Government, a local body, board/corporation or PSU. Anganwadi workers, ASHA workers, mansevi workers and outsourcing staff are not ineligible on that ground alone.",
  "Family owns more than 5 acres of agricultural land.",
  "Family owns a four-wheeler (car, jeep, SUV, taxi), excluding an agricultural tractor.",
  "A family member is a current or former MP/MLA, or a chairman/director/member of a state board/corporation, or an elected local body representative (panch and upsarpanch are exempt).",
  "Bank account has inactive DBT or is a joint account."
],
    "notEligibleIf_hi": [
  "अविवाहित महिलाएं, और वर्तमान दिशानिर्देश की आयु/जन्म-वर्ष सीमा से बाहर की महिलाएं।",
  "परिवार का कोई सदस्य आयकरदाता हो।",
  "परिवार का कोई सदस्य केंद्र/राज्य सरकार, स्थानीय निकाय, बोर्ड/निगम या PSU में नियमित/स्थायी/संविदा कर्मचारी या पेंशनर हो। आंगनवाड़ी कार्यकर्ता/सहायिका, आशा कार्यकर्ता, मानसेवी कर्मी और आउटसोर्सिंग कर्मचारी केवल इस कारण अपात्र नहीं होते।",
  "परिवार के पास 5 एकड़ से अधिक कृषि भूमि हो।",
  "परिवार के पास चार पहिया वाहन (कार, जीप, एसयूवी, टैक्सी) हो, कृषि ट्रैक्टर छोड़कर।",
  "परिवार का कोई सदस्य वर्तमान/पूर्व सांसद/विधायक, या राज्य बोर्ड/निगम का अध्यक्ष/संचालक/सदस्य, या स्थानीय निकाय का निर्वाचित जनप्रतिनिधि हो (पंच व उपसरपंच छोड़कर)।",
  "बैंक खाते में DBT निष्क्रिय हो या खाता संयुक्त हो।"
]
  },
  "requiredDocuments_en": [
    "Samagra Family ID and 9-digit Member ID (समग्र परिवार व सदस्य आईडी - fully e-KYC linked with Aadhaar)",
    "Aadhaar Card of the applicant woman (Name, DOB & gender matching Samagra data)",
    "Mobile Number linked with Aadhaar & Samagra (for receiving OTP and installment credit alerts)",
    "Active Single Savings Bank Account Passbook (Aadhaar linked and NPCI DBT mapped in MP branch)",
    "Passport-size photograph (captured live during camp biometric verification)"
  ],
  "requiredDocuments_hi": [
    "1. समग्र परिवार आईडी एवं 9 अंकों की समग्र सदस्य आईडी (आधार से ई-केवाईसी पूर्ण)",
    "2. महिला का आधार कार्ड (जिसमें नाम, जन्मतिथि व विवरण समग्र पोर्टल से मेल खाता हो)",
    "3. आधार एवं समग्र से लिंक सक्रिय मोबाइल नंबर (ओटीपी एवं किस्त क्रेडिट SMS प्राप्त करने हेतु)",
    "4. स्वयं के नाम का बैंक पासबुक (जिसमें खाता संख्या, IFSC कोड स्पष्ट हो और NPCI आधार डीबीटी सक्रिय हो)",
    "5. पासपोर्ट साइज फोटो (ग्राम पंचायत/वार्ड शिविर में लाइव फोटो ली जाती है)"
  ],
  "howToApply_en": [
  "Step 1: Complete Samagra e-KYC on samagra.gov.in or at the nearest CSC / MP Online kiosk. Enter the 9-digit Samagra member ID and Aadhaar number, verify by OTP or biometric, and ensure your name, date of birth and gender match.",
  "Step 2: Activate bank Aadhaar DBT at your bank branch: submit the Aadhaar DBT mandate form and confirm the account is mapped in NPCI (single account only).",
  "Step 3: New rounds: The state government opens fresh registration only in notified rounds through Gram Panchayat and Ward camps. No fresh online round was open as of December 2026; the Chief Minister said eligible women left out will be included next year. Do not pay agents.",
  "Step 4: When a round is open, present your Samagra member ID and Aadhaar at the camp. The camp official enters the details and takes your live photo.",
  "Step 5: Collect the acknowledgment slip with the application number and keep it safe for status tracking."
],
  "howToApply_hi": [
  "चरण 1: samagra.gov.in पर या नजदीकी CSC / MP ऑनलाइन कियोस्क पर 9 अंकों की समग्र सदस्य आईडी व आधार नंबर से e-KYC पूरी करें; OTP या बायोमेट्रिक से सत्यापन करें और नाम, जन्मतिथि व लिंग का मेल जांचें।",
  "चरण 2: बैंक शाखा में Aadhaar DBT मैंडेट फॉर्म जमा कर खाते में आधार DBT सक्रिय कराएं और NPCI मैपिंग की पुष्टि करें (केवल एकल खाता)।",
  "चरण 3: नए राउंड: राज्य सरकार नए पंजीकरण केवल अधिसूचित राउंड में ग्राम पंचायत व वार्ड शिविरों से खोलती है। दिसंबर 2026 तक नया ऑनलाइन राउंड खुला नहीं था; मुख्यमंत्री ने कहा था कि छूटी पात्र महिलाएं अगले साल शामिल की जाएंगी। एजेंट को पैसे न दें।",
  "चरण 4: राउंड खुलने पर शिविर में समग्र सदस्य आईडी और आधार कार्ड दें; कर्मचारी विवरण दर्ज कर आपकी लाइव फोटो लेगा।",
  "चरण 5: आवेदन नंबर वाली पावती रसीद लें और स्टेटस जांचने के लिए संभालकर रखें।"
],
  "statusCheckGuide_en": "Visit cmladlibahna.mp.gov.in -> Click on “आवेदन एवं भुगतान की स्थिति” (Application & Payment Status) -> Enter your 9-digit Samagra Member ID or Ladli Behna Application Number -> Enter the captcha and click “ओटीपी भेजें” (Send OTP) -> Enter the OTP received on your Samagra-registered mobile and click Search. View the status: 1) Eligibility / “पात्र”: an active beneficiary gets ₹1,500 per month. 2) “DBT Active: Yes / No”: shows whether your bank account is clearing DBT payments. 3) Payment status: month-wise installments, credit dates and UTR numbers. If e-KYC is pending, complete it free on samagra.gov.in or at a CSC / Lok Seva Kendra. For help call 0755-2700800.",
  "statusCheckGuide_hi": "आधिकारिक पोर्टल cmladlibahna.mp.gov.in पर जाएं -> “आवेदन एवं भुगतान की स्थिति” पर क्लिक करें -> अपना 9 अंकों का समग्र सदस्य आईडी या लाड़ली बहना आवेदन क्रमांक दर्ज करें -> कैप्चा भरकर “ओटीपी भेजें” पर क्लिक करें -> समग्र में पंजीकृत मोबाइल पर आए OTP को दर्ज कर खोजें। स्क्रीन पर दिखेगा: 1) पात्रता स्थिति: पात्र होने पर हर महीने ₹1,500 मिलते हैं। 2) बैंक DBT स्थिति: “DBT सक्रिय: हाँ” होना अनिवार्य है। 3) भुगतान विवरण: महीनेवार किस्त, भुगतान तिथि और UTR नंबर। e-KYC लंबित हो तो samagra.gov.in या CSC / लोक सेवा केंद्र पर मुफ्त पूरी करें। सहायता के लिए 0755-2700800 पर कॉल करें।",
  "officialStatusUrl": "https://cmladlibahna.mp.gov.in",
  "commonProblems_en": [
  {
    "problem": "Installment not credited despite “Eligible” status",
    "solution": "Most payment failures happen because the bank account has inactive NPCI Aadhaar DBT mapping or is a joint account. Government funds are paid by Aadhaar DBT, not by account number. Visit your bank branch, submit the Aadhaar DBT mandate form, and confirm that your own single account is Aadhaar-seeded in NPCI."
  },
  {
    "problem": "New registration round: when will it open and who can apply?",
    "solution": "The MP Government opens fresh registration only in notified rounds through Gram Panchayat and Urban Ward camps, free of cost. No fresh online round was open as of December 2026; in September 2026 the Chief Minister said eligible women left out will be included next year. Applications are entered by camp officials with a live photo. Do not pay agents or use unofficial apps."
  },
  {
    "problem": "Samagra ID and Aadhaar name / date of birth mismatch",
    "solution": "If the name or date of birth in Samagra does not match Aadhaar, the camp system blocks submission. On samagra.gov.in, complete Aadhaar e-KYC or request correction so that Aadhaar details are copied into Samagra, and wait for approval by the local body."
  },
  {
    "problem": "Name missing from the final list (Antim Suchi)",
    "solution": "On cmladlibahna.mp.gov.in open “अंतिम सूची” (Antim Suchi), select your district, local body, Gram Panchayat/Ward and village. If your name is absent, check the status under “आवेदन एवं भुगतान की स्थिति” for the rejection reason and file an objection at your Janpad Panchayat or ward office. Call 0755-2700800 for help."
  }
],
  "commonProblems_hi": [
  {
    "problem": "पात्र (Eligible) होने के बाद भी ₹1,500 की किस्त न आना",
    "solution": "ज्यादातर मामलों में बैंक खाते में आधार NPCI DBT सीडिंग निष्क्रिय होना या संयुक्त खाता होना कारण है। सरकारी राशि खाता नंबर से नहीं, आधार DBT से भेजी जाती है। बैंक शाखा जाएं, Aadhaar DBT मैंडेट फॉर्म जमा करें और अपने एकल खाते की NPCI में आधार सीडिंग की पुष्टि करें।"
  },
  {
    "problem": "नया पंजीकरण राउंड: कब खुलेगा और कौन आवेदन कर सकता है?",
    "solution": "मध्य प्रदेश सरकार नए पंजीकरण केवल अधिसूचित राउंड में ग्राम पंचायत व नगरीय वार्ड शिविरों से खोलती है, जो पूरी तरह मुफ्त हैं। दिसंबर 2026 तक नया ऑनलाइन राउंड खुला नहीं था; सितंबर 2026 में मुख्यमंत्री ने कहा था कि छूटी पात्र महिलाएं अगले साल शामिल की जाएंगी। फॉर्म शिविर कर्मचारी लाइव फोटो के साथ दर्ज करता है। एजेंट या अनधिकृत ऐप को पैसे न दें।"
  },
  {
    "problem": "समग्र आईडी और आधार में नाम या जन्मतिथि का अंतर",
    "solution": "समग्र में नाम या जन्मतिथि आधार से मेल न खाने पर शिविर में फॉर्म स्वीकार नहीं होता। samagra.gov.in पर आधार e-KYC पूरी करें या सुधार का अनुरोध करें, जिससे आधार का विवरण समग्र में आ जाए, और स्थानीय निकाय के अनुमोदन की प्रतीक्षा करें।"
  },
  {
    "problem": "अंतिम सूची (Antim Suchi) में नाम न दिखना",
    "solution": "cmladlibahna.mp.gov.in पर “अंतिम सूची” खोलें और अपना जिला, स्थानीय निकाय, ग्राम पंचायत/वार्ड और गांव चुनें। नाम न मिले तो “आवेदन एवं भुगतान की स्थिति” में अस्वीकृति का कारण देखें और जनपद पंचायत या वार्ड कार्यालय में आपत्ति दर्ज कराएं। सहायता के लिए 0755-2700800 पर कॉल करें।"
  }
],
  "faqs_en": [
  {
    "q": "How much does Ladli Behna Yojana pay now, and when is it credited?",
    "a": "Eligible women get ₹1,500 per month (₹18,000 a year). The amount was raised from ₹1,250 to ₹1,500 with effect from November 2025. The state government announces each installment date; the 43rd installment was released on 13 December 2026 and the 42nd on 13 November 2026. It is not fixed to the 10th of the month."
  },
  {
    "q": "Was the 43rd installment of Ladli Behna released?",
    "a": "Yes. The 43rd installment was released on 13 December 2026 from Singrauli: ₹1,831.86 crore was transferred to 1,24,78,937 women, ₹1,500 each. With this, total transfers since June 2023 crossed ₹70,000 crore, the state government said."
  },
  {
    "q": "When will the next (44th) installment come?",
    "a": "The scheme pays every month, but the state government has not announced the next installment date yet. Check cmladlibahna.mp.gov.in or wait for the official announcement."
  },
  {
    "q": "Can women apply online from home using a mobile phone?",
    "a": "No. Applications are accepted only through notified Gram Panchayat and Urban Ward camps with live photo capture. No fresh online round was open as of December 2026; in September 2026 the Chief Minister said eligible women left out will be included next year. Do not pay agents."
  },
  {
    "q": "What should a woman do if her bank account is joint with her husband?",
    "a": "Joint accounts are rejected by the DBT clearing system. The woman must hold an individual (single) savings bank account in her own name with active Aadhaar NPCI seeding."
  },
  {
    "q": "Is Samagra e-KYC mandatory to receive the scheme benefits?",
    "a": "Yes. The applicant’s Samagra Family ID and 9-digit member ID must be Aadhaar e-KYC compliant on samagra.gov.in. e-KYC is free and can be done on samagra.gov.in or at a CSC / Lok Seva Kendra / MP Online kiosk."
  },
  {
    "q": "Can families owning a tractor receive the Ladli Behna amount?",
    "a": "Yes. Families owning cars, jeeps, SUVs or commercial four-wheelers are disqualified, but an agricultural tractor is exempted."
  },
  {
    "q": "How can I check my Ladli Behna payment history and UTR status online?",
    "a": "Visit cmladlibahna.mp.gov.in, open “आवेदन एवं भुगतान की स्थिति”, enter your application number or 9-digit Samagra member ID, verify the OTP sent to your Samagra-registered mobile, and view the installment-wise credits, dates and UTR numbers."
  }
],
  "faqs_hi": [
  {
    "q": "लाड़ली बहना योजना में अब कितने पैसे मिलते हैं और किस्त कब आती है?",
    "a": "पात्र महिलाओं को हर महीने ₹1,500 (सालाना ₹18,000) मिलते हैं। नवंबर 2025 से राशि ₹1,250 से बढ़ाकर ₹1,500 की गई है। किस्त की तारीख राज्य सरकार घोषित करती है; 43वीं किस्त 13 दिसंबर 2026 को और 42वीं 13 नवंबर 2026 को जारी हुई थी। यह हर महीने की 10 तारीख को तय नहीं है।"
  },
  {
    "q": "क्या लाड़ली बहना की 43वीं किस्त जारी हो गई?",
    "a": "हां। 43वीं किस्त 13 दिसंबर 2026 को सिंगरौली से जारी हुई: 1,24,78,937 महिलाओं को ₹1,831.86 करोड़ (हर महिला को ₹1,500) भेजे गए। इसके साथ जून 2023 से कुल भुगतान ₹70,000 करोड़ के पार हो गया (राज्य सरकार)।"
  },
  {
    "q": "अगली (44वीं) किस्त कब आएगी?",
    "a": "योजना हर महीने भुगतान करती है, लेकिन अगली किस्त की तारीख राज्य सरकार ने अभी घोषित नहीं की है। cmladlibahna.mp.gov.in देखें या आधिकारिक घोषणा का इंतजार करें।"
  },
  {
    "q": "क्या महिलाएं घर बैठे मोबाइल से ऑनलाइन फॉर्म भर सकती हैं?",
    "a": "नहीं। आवेदन केवल अधिसूचित ग्राम पंचायत व नगरीय वार्ड शिविरों में लाइव फोटो के साथ लिए जाते हैं। 17 दिसंबर 2026 तक नया ऑनलाइन राउंड खुला नहीं है; सितंबर 2026 में मुख्यमंत्री ने कहा था कि छूटी पात्र महिलाएं अगले साल शामिल की जाएंगी। एजेंट को पैसे न दें।"
  },
  {
    "q": "यदि बैंक खाता पति के साथ संयुक्त (Joint) हो, तो क्या किस्त का पैसा आएगा?",
    "a": "नहीं। संयुक्त खाते में DBT ट्रांसफर रिजेक्ट हो जाता है। महिला का स्वयं के नाम पर व्यक्तिगत (एकल) बचत बैंक खाता होना और उसमें आधार NPCI सीडिंग सक्रिय होना अनिवार्य है।"
  },
  {
    "q": "क्या समग्र ई-केवाईसी (Samagra e-KYC) कराना अनिवार्य है?",
    "a": "हां। समग्र परिवार आईडी और 9 अंकों की सदस्य आईडी का आधार e-KYC samagra.gov.in पर पूरा होना चाहिए। e-KYC मुफ्त है और samagra.gov.in या CSC / लोक सेवा केंद्र / MP ऑनलाइन कियोस्क पर होती है।"
  },
  {
    "q": "क्या जिस परिवार में ट्रैक्टर है, उस परिवार की महिलाएं पात्र हैं?",
    "a": "हां। कार, जीप, एसयूवी या व्यावसायिक चार पहिया वाहन रखने वाले परिवार अपात्र हैं, लेकिन कृषि ट्रैक्टर को छूट दी गई है।"
  },
  {
    "q": "लाड़ली बहना पेमेंट स्टेटस और यूटीआर (UTR) नंबर ऑनलाइन कैसे चेक करें?",
    "a": "cmladlibahna.mp.gov.in पर “आवेदन एवं भुगतान की स्थिति” खोलें, आवेदन नंबर या 9 अंकों की समग्र सदस्य आईडी भरें, समग्र में पंजीकृत मोबाइल पर आए OTP को सत्यापित करें और किस्तवार राशि, तारीख व UTR देखें।"
  }
],
  "officialSources": [
  {
    "name": "Mukhyamantri Ladli Behna Yojana — official portal and FAQ",
    "authority": "Women and Child Development Department, Government of Madhya Pradesh",
    "url": "https://cmladlibahna.mp.gov.in",
    "verificationDate": "December 17, 2026"
  },
  {
    "name": "Samagra Social Security Mission",
    "authority": "Government of Madhya Pradesh",
    "url": "https://samagra.gov.in",
    "verificationDate": "December 17, 2026"
  }
],
  "keywords": [
    "ladli behna yojana",
    "mukhyamantri ladli behna yojana",
    "cmladlibahna mp gov in",
    "ladli behna yojana mp",
    "ladli behna yojana kist kab aayegi",
    "ladli behna yojana status check",
    "cmladlibahna mp gov in login",
    "ladli behna yojana online apply 2026",
    "ladli behna yojana payment status",
    "ladli behna yojana list",
    "ladli behna yojana installment date",
    "ladli behna yojana next installment date",
    "ladli behna yojana eligibility",
    "ladli behna yojana antim suchi",
    "ladli behna yojana 1250",
    "ladli behna yojana teesra charan kab shuru hoga",
    "ladli behna yojana samagra ekyc",
    "ladli behna yojana dbt status",
    "ladli behna yojana paisa nahi aaya to kya kare",
    "ladli behna yojana documents required",
    "ladli behna yojana 1500 kab se milega",
    "ladli behna yojana 3000 kab honge",
    "ladli behna yojana 3rd round online apply",
    "ladli behna yojana aavedan sthiti samagra id",
    "मुख्यमंत्री लाड़ली बहना योजना",
    "लाड़ली बहना योजना",
    "लाड़ली बहना योजना स्टेटस चेक",
    "लाड़ली बहना योजना की किस्त कब आएगी",
    "लाड़ली बहना योजना तीसरा चरण",
    "लाड़ली बहना योजना अंतिम सूची 2026",
    "लाड़ली बहना योजना पेमेंट स्टेटस",
    "लाड़ली बहना योजना समग्र ईकेवाईसी",
    "लाड़ली बहना योजना का पैसा नहीं आया तो क्या करें"
  ],
  "metaDescription_en": "MP Mukhyamantri Ladli Behna Yojana 2026: ₹1,500 monthly installment (43rd released 13 December 2026), payment status by Samagra ID, e-KYC and eligibility on cmladlibahna.mp.gov.in.",
  "metaDescription_hi": "मुख्यमंत्री लाड़ली बहना योजना मध्य प्रदेश 2026: ₹1,500 मासिक किस्त (43वीं 13 दिसंबर 2026 को जारी), समग्र आईडी से स्टेटस चेक, e-KYC, पात्रता व नया पंजीकरण।"
},

{
  "id": "pm-swanidhi-yojana",
  "slug": "pm-swanidhi-street-vendor-loan",
  "title_en": "PM SVANidhi – Micro Credit Scheme for Urban & Rural Street Vendors",
  "seoTitle_en": "PM SVANidhi – Micro Credit Scheme for Street Vendors",
  "title_hi": "पीएम स्वनिधि योजना – रेहड़ी-पटरी व स्ट्रीट वेंडर्स हेतु रियायती ऋण",
  "seoTitle_hi": "पीएम स्वनिधि योजना: रेहड़ी-पटरी वेंडर्स हेतु रियायती ऋण",
  "shortTitle_en": "PM SVANidhi Scheme",
  "shortTitle_hi": "पीएम स्वनिधि योजना",
  "category": "employment",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "December 17, 2026",
  "benefitSummary_en": "Collateral-free working capital loans of up to ₹15,000, ₹25,000 and ₹50,000 in three tranches with 7% interest subsidy, UPI-linked RuPay credit card up to ₹30,000 and digital cashback for street vendors.",
  "benefitSummary_hi": "स्ट्रीट वेंडरों को तीन किस्तों में ₹15,000, ₹25,000 तथा ₹50,000 तक बिना गारंटी कार्यशील पूंजी लोन, 7% ब्याज सब्सिडी, ₹30,000 तक UPI-लिंक्ड RuPay क्रेडिट कार्ड और डिजिटल कैशबैक।",
  "benefitAmount_en": "Collateral-free loans up to ₹50,000 in 3 tranches + 7% interest subsidy + RuPay credit card up to ₹30,000",
  "benefitAmount_hi": "3 किस्तों में ₹50,000 तक बिना गारंटी लोन + 7% ब्याज सब्सिडी + ₹30,000 तक RuPay कार्ड",
  "whoCanApply_en": "Street vendors, hawkers, thelawalas and small vendors aged 18+ vending in urban local bodies, census towns and peri-urban areas, with a vending certificate, ID card or portal LoR.",
  "whoCanApply_hi": "शहरी निकायों, सेंसस टाउन व पेरी-अर्बन क्षेत्रों में वेंडिंग करने वाले 18+ आयु के ठेला-रेहड़ी, फेरीवाले व फुटपाथ विक्रेता, जिनके पास वेंडिंग प्रमाण पत्र, पहचान पत्र या पोर्टल LoR है।",
  "applicationMode": "Online at pmsvanidhi.mohua.gov.in, PM SVANidhi mobile app, ULB/Block office or authorised CSC (application free)",
  "applicationMode_hi": "pmsvanidhi.mohua.gov.in, PM SVANidhi मोबाइल ऐप, ULB/ब्लॉक कार्यालय या अधिकृत CSC से (आवेदन मुफ्त)",
  "bannerImage": "/images/schemes/pm-swanidhi-yojana.webp",
  "whatIsThis_en": "PM SVANidhi is a central scheme that gives street vendors collateral-free working capital loans in three tranches (up to ₹15,000, ₹25,000 and ₹50,000), with 7% interest subsidy, digital cashback and a UPI-linked RuPay credit card up to ₹30,000 after repayment of the first two tranches.",
  "whatIsThis_hi": "पीएम स्वनिधि स्ट्रीट वेंडरों को तीन किस्तों (₹15,000, ₹25,000 व ₹50,000 तक) में बिना गारंटी कार्यशील पूंजी लोन देती है, साथ में 7% ब्याज सब्सिडी, डिजिटल कैशबैक और पहली दो किस्तें चुकाने पर ₹30,000 तक UPI-लिंक्ड RuPay क्रेडिट कार्ड।",
  "benefitsList_en": [
    "First tranche working capital loan up to ₹15,000 (minimum ₹5,000) for 12 months.",
    "Second tranche up to ₹25,000 (minimum ₹15,000) for 18 months after full repayment of the first.",
    "Third tranche up to ₹50,000 (minimum ₹30,000) for 36 months; no prepayment penalty.",
    "7% annual interest subsidy on Standard (non-NPA) accounts, credited through PAiSA.",
    "₹1 cashback per UPI transaction, up to ₹100 per month for up to 12 months of each tranche.",
    "UPI-linked RuPay credit card up to ₹30,000 (usable limit starts at ₹10,000) for vendors who repay the first two tranches."
  ],
  "benefitsList_hi": [
    "पहली किस्त में 12 महीने के लिए ₹15,000 तक (कम से कम ₹5,000) का कार्यशील पूंजी लोन।",
    "पहली किस्त पूरी चुकाने पर 18 महीने के लिए ₹25,000 तक (कम से कम ₹15,000) का दूसरा लोन।",
    "36 महीने के लिए ₹50,000 तक (कम से कम ₹30,000) का तीसरा लोन; समय से पहले चुकाने पर जुर्माना नहीं।",
    "स्टैंडर्ड (नॉन-एनपीए) खातों पर 7% सालाना ब्याज सब्सिडी, PAiSA के जरिए खाते में।",
    "हर UPI लेनदेन पर ₹1 कैशबैक, अधिकतम ₹100 प्रति माह, हर किस्त के 12 महीने तक।",
    "पहली दो किस्तें चुकाने वाले वेंडरों को ₹30,000 तक (इस्तेमाल सीमा ₹10,000 से) का UPI-लिंक्ड RuPay क्रेडिट कार्ड।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Street vendor aged 18 years or above; no upper age limit for the loan.",
      "Vending in a ULB, census town or peri-urban area covered by the scheme.",
      "Certificate of Vending, identity card or LoR issued by ULB/TVC, or BDO-approved LoR in census towns and peri-urban areas.",
      "LoR applied for and issued through the PM SVANidhi portal; Aadhaar card (Voter ID for Assam and Meghalaya vendors without Aadhaar), savings bank account and UPI ID linked to it."
    ],
    "eligibleIf_hi": [
      "18 वर्ष या अधिक आयु का स्ट्रीट वेंडर; लोन में कोई अधिकतम आयु सीमा नहीं।",
      "योजना में शामिल ULB, सेंसस टाउन या पेरी-अर्बन क्षेत्र में वेंडिंग।",
      "ULB/TVC से जारी वेंडिंग प्रमाण पत्र, पहचान पत्र या LoR, या सेंसस टाउन व पेरी-अर्बन क्षेत्रों में BDO से मंजूर LoR।",
      "LoR पीएम स्वनिधि पोर्टल से आवेदन कर जारी कराया गया हो; आधार कार्ड (असम व मेघालय में बिना आधार वालों के लिए वोटर आईडी), बचत बैंक खाता और उससे जुड़ी UPI आईडी।"
    ],
    "notEligibleIf_en": [
      "Non-vendors or persons below 18 years.",
      "Vendor whose existing loan is NPA or has been written off by any lender."
    ],
    "notEligibleIf_hi": [
      "जो स्ट्रीट वेंडिंग नहीं करते या 18 वर्ष से कम हैं।",
      "जिसका मौजूदा लोन एनपीए में हो या किसी ऋणदाता ने राइट-ऑफ कर दिया हो।"
    ]
  },
  "requiredDocuments_en": [
    "Certificate of Vending (CoV), ID card or LoR issued by ULB/TVC (or BDO-approved LoR in census towns and peri-urban areas)",
    "Aadhaar card (Voter ID for Assam and Meghalaya vendors without Aadhaar)",
    "Savings bank passbook or bank statement with account details",
    "Valid and unique UPI ID linked to the vendor's bank account",
    "Mobile number linked to Aadhaar for OTP and e-KYC"
  ],
  "requiredDocuments_hi": [
    "ULB/TVC से जारी वेंडिंग प्रमाण पत्र (CoV), पहचान पत्र या LoR (या सेंसस टाउन व पेरी-अर्बन क्षेत्रों में BDO से मंजूर LoR)",
    "आधार कार्ड (असम व मेघालय में बिना आधार वाले वेंडरों के लिए वोटर आईडी)",
    "बचत बैंक पासबुक या खाता विवरण वाला बैंक स्टेटमेंट",
    "वेंडर के अपने बैंक खाते से जुड़ी वैध, अनोखी UPI आईडी",
    "OTP व e-KYC के लिए आधार से लिंक मोबाइल नंबर"
  ],
  "howToApply_en": [
    "Open pmsvanidhi.mohua.gov.in or the PM SVANidhi mobile app; the application is free.",
    "Complete Aadhaar OTP e-KYC and enter vending, bank and UPI details.",
    "If you have no CoV or ID card, choose the LoR cum loan application; the ULB/BDO verifies it on the portal.",
    "Select your lender (bank, RRB, small finance bank, cooperative bank, NBFC or MFI).",
    "The loan is credited to your savings bank account; average sanction time is about 23 days."
  ],
  "howToApply_hi": [
    "pmsvanidhi.mohua.gov.in या PM SVANidhi मोबाइल ऐप खोलें; आवेदन मुफ्त है।",
    "आधार OTP से e-KYC पूरा करें और वेंडिंग, बैंक व UPI विवरण भरें।",
    "CoV या पहचान पत्र नहीं है तो LoR cum loan application चुनें; ULB/BDO पोर्टल पर जांच करता है।",
    "अपना ऋणदाता चुनें (बैंक, RRB, स्मॉल फाइनेंस बैंक, सहकारी बैंक, NBFC या MFI)।",
    "लोन आपके बचत बैंक खाते में आता है; स्वीकृति में औसतन लगभग 23 दिन लगते हैं।"
  ],
  "statusCheckGuide_en": "Enter your application number and registered mobile number on pmsvanidhi.mohua.gov.in/Home/Search, request OTP and click Search. For sanction and disbursement, use Applicant Login on the portal or app. Contact your ULB's PM SVANidhi nodal officer or State Nodal Officer (portal Contact page) or email pmsvanidhi.support@sidbi.in.",
  "statusCheckGuide_hi": "pmsvanidhi.mohua.gov.in/Home/Search पर अपना आवेदन नंबर और पंजीकृत मोबाइल नंबर भरें, OTP मांगें और Search दबाएं। स्वीकृति व वितरण के लिए पोर्टल या ऐप पर Applicant Login करें। अपने ULB के पीएम स्वनिधि नोडल अधिकारी या राज्य नोडल अधिकारी (पोर्टल Contact पेज) से संपर्क करें या pmsvanidhi.support@sidbi.in पर ईमेल करें।",
  "officialStatusUrl": "https://pmsvanidhi.mohua.gov.in/Home/Search",
  "commonProblems_en": [
    {
      "problem": "Vendor does not have a Certificate of Vending or ID card",
      "solution": "Submit the LoR cum loan application on pmsvanidhi.mohua.gov.in, at the ULB/Block office or an authorised CSC. The ULB, or BDO in census towns and peri-urban areas, verifies and issues the LoR digitally on the portal. A manually issued LoR is not valid."
    },
    {
      "problem": "Bank returned the loan application",
      "solution": "Ask the bank for the reason in writing and give your application number to the ULB office. The ULB can correct and resubmit the same application; banks are advised not to return applications on minor grounds."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "वेंडिंग प्रमाण पत्र या पहचान पत्र न होना",
      "solution": "pmsvanidhi.mohua.gov.in, ULB/ब्लॉक कार्यालय या अधिकृत CSC पर LoR cum loan application जमा करें। ULB, या सेंसस टाउन व पेरी-अर्बन क्षेत्रों में BDO, पोर्टल पर डिजिटल LoR जारी करता है। हाथ से जारी LoR मान्य नहीं है।"
    },
    {
      "problem": "बैंक ने लोन आवेदन वापस कर दिया",
      "solution": "बैंक से लिखित कारण मांगें और आवेदन नंबर ULB कार्यालय को दें। ULB उसी आवेदन को सुधारकर दोबारा भेज सकता है; बैंकों को छोटे कारणों पर आवेदन वापस न करने की सलाह दी गई है।"
    }
  ],
  "faqs_en": [
    {
      "q": "Is any collateral or CIBIL score required for PM SVANidhi?",
      "a": "No collateral or guarantor is required. CIBIL score is not a criterion; a loan can be refused only if an existing loan is NPA or has been written off."
    },
    {
      "q": "How much loan is available under PM SVANidhi?",
      "a": "Up to ₹15,000 (12 months), ₹25,000 (18 months) and ₹50,000 (36 months) in three tranches. Each next tranche comes after full repayment of the previous one."
    },
    {
      "q": "How do I check PM SVANidhi loan status?",
      "a": "Use Know Your Application Status on pmsvanidhi.mohua.gov.in/Home/Search with your application number, registered mobile number and OTP, or log in at Applicant Login."
    },
    {
      "q": "Is there any last date to apply under PM SVANidhi?",
      "a": "No monthly last date. The scheme is demand-driven and the lending period is extended till 31 March 2030."
    },
    {
      "q": "Who can get the PM SVANidhi RuPay credit card?",
      "a": "Vendors who have repaid the first two tranches and are eligible for the third, or have taken the third tranche. Age 21–65, no NPA or written-off account; limit up to ₹30,000 (usable limit starts at ₹10,000)."
    }
  ],
  "faqs_hi": [
    {
      "q": "क्या पीएम स्वनिधि के लिए गारंटी या सिबिल स्कोर चाहिए?",
      "a": "गारंटी या जमानतदार नहीं चाहिए। सिबिल स्कोर मानदंड नहीं है; लोन केवल तब मना हो सकता है जब मौजूदा लोन एनपीए में हो या राइट-ऑफ हो गया हो।"
    },
    {
      "q": "पीएम स्वनिधि में कितना लोन मिलता है?",
      "a": "तीन किस्तों में ₹15,000 (12 महीने), ₹25,000 (18 महीने) और ₹50,000 (36 महीने) तक। हर अगली किस्त पिछली पूरी चुकाने पर मिलती है।"
    },
    {
      "q": "पीएम स्वनिधि लोन स्टेटस कैसे चेक करें?",
      "a": "pmsvanidhi.mohua.gov.in/Home/Search पर Know Your Application Status में आवेदन नंबर, पंजीकृत मोबाइल नंबर और OTP डालें, या Applicant Login करें।"
    },
    {
      "q": "क्या पीएम स्वनिधि में आवेदन की कोई अंतिम तारीख है?",
      "a": "हर महीने कोई अंतिम तारीख नहीं है। योजना मांग पर आधारित है और ऋण देने की अवधि 31 मार्च 2030 तक बढ़ाई गई है।"
    },
    {
      "q": "पीएम स्वनिधि RuPay क्रेडिट कार्ड किसे मिलता है?",
      "a": "जिन वेंडरों ने पहली दो किस्तें चुका दी हैं और तीसरी के पात्र हैं, या तीसरी किस्त ले ली है। आयु 21–65 वर्ष, कोई एनपीए या राइट-ऑफ खाता नहीं; सीमा ₹30,000 तक (इस्तेमाल सीमा ₹10,000 से)।"
    }
  ],
  "officialSources": [
    {
      "name": "PM SVANidhi — Frequently Asked Questions (July 2026)",
      "authority": "Ministry of Housing and Urban Affairs",
      "url": "https://www.mohua.gov.in/static/uploads/2026/07/12faf90fb59f6a4252ee02dd5f600bb9.pdf",
      "verificationDate": "December 17, 2026"
    },
    {
      "name": "PM SVANidhi — official portal",
      "authority": "Ministry of Housing and Urban Affairs",
      "url": "https://pmsvanidhi.mohua.gov.in/",
      "verificationDate": "December 17, 2026"
    }
  ],
  "keywords": [
    "pm svanidhi",
    "pm svanidhi yojana",
    "pm svanidhi loan apply online",
    "pm svanidhi loan status check",
    "pm svanidhi 50000 loan",
    "pm svanidhi credit card",
    "pm svanidhi eligibility",
    "street vendor loan",
    "पीएम स्वनिधि योजना",
    "पीएम स्वनिधि लोन",
    "स्ट्रीट वेंडर लोन"
  ],
  "metaDescription_en": "PM SVANidhi 2026: Collateral-free loans up to ₹15,000, ₹25,000 and ₹50,000 for street vendors, 7% interest subsidy, RuPay credit card up to ₹30,000, apply online and status check.",
  "metaDescription_hi": "पीएम स्वनिधि योजना 2026: स्ट्रीट वेंडरों के लिए ₹15,000, ₹25,000 व ₹50,000 तक बिना गारंटी लोन, 7% ब्याज सब्सिडी, ₹30,000 तक RuPay कार्ड, ऑनलाइन आवेदन व स्टेटस।"
},

{
  "id": "kisan-credit-card",
  "slug": "kisan-credit-card-kcc-scheme",
  "title_en": "Kisan Credit Card (KCC): Loan Limit, 4% Interest, and How to Apply",
    "seoTitle_en": "Kisan Credit Card (KCC): Loan Limit, 4% Interest, How to Apply",
  "title_hi": "किसान क्रेडिट कार्ड (KCC): कितना लोन, 4% ब्याज और कैसे बनवाएं",
    "seoTitle_hi": "किसान क्रेडिट कार्ड (KCC): कितना लोन, 4% ब्याज और कैसे बनवाएं",
  "shortTitle_en": "Kisan Credit Card (KCC)",
  "shortTitle_hi": "किसान क्रेडिट कार्ड (KCC)",
  "category": "farmers",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "December 3, 2026",
  "benefitSummary_en": "Up to ₹3 lakh, 4% if repaid on time. No collateral up to ₹2 lakh.",
  "benefitSummary_hi": "₹3 लाख तक, समय पर चुकाने पर 4%। ₹2 लाख तक बिना गारंटी।",
  "benefitAmount_en": "Up to ₹3 lakh at 4% if paid on time; no collateral up to ₹2 lakh",
  "benefitAmount_hi": "₹3 लाख तक, समय पर चुकाने पर 4% ब्याज; ₹2 लाख तक बिना गारंटी",
  "whoCanApply_en": "Owner cultivators, tenant farmers, oral lessees, sharecroppers, SHGs, JLGs, and allied activity farmers.",
  "whoCanApply_hi": "अपनी ज़मीन पर खेती करने वाले किसान, बटाईदार, मौखिक पट्टेदार, शेयरक्रॉपर, SHG/JLG और पशुपालन व मत्स्य किसान।",
  "applicationMode": "Branch of a commercial, regional rural or cooperative bank, or a computerised PACS. Form at pmkisan.gov.in.",
  "applicationMode_hi": "कमर्शियल बैंक, ग्रामीण बैंक, सहकारी बैंक या कंप्यूटराइज्ड PACS की शाखा पर। फॉर्म pmkisan.gov.in पर मिलता है।",
    "bannerImage": "/images/schemes/kisan-credit-card.webp",
  "whatIsThis_en": "A Kisan Credit Card gives you a ready line of short-term credit for farming, in your own name, at a government-subsidised rate.",
  "whatIsThis_hi": "किसान क्रेडिट कार्ड आपको अपने नाम पर खेती के लिए एक तैयार उधार सीमा देता है, सरकार की ब्याज सब्सिडी के साथ।",
  "benefitsList_en": [
    "Maximum short-term loan limit: ₹3 lakh (crop + allied activities together)",
    "Sub-limit for allied activities: ₹2 lakh, within the overall ₹3 lakh",
    "Interest you pay on time: 4 per cent a year",
    "Collateral you need up to ₹2 lakh: None",
    "Composite facility tenure: 6 years"
  ],
  "benefitsList_hi": [
    "अधिकतम अल्पकालिक ऋण सीमा: ₹3 लाख (फसल + संबंधित कार्य एक साथ)",
    "संबंधित कार्यों के लिए उप-सीमा: ₹2 लाख, ₹3 लाख की कुल सीमा के भीतर",
    "समय पर चुकाने पर ब्याज: 4 प्रतिशत सालाना",
    "₹2 लाख तक गारंटी नहीं चाहिए",
    "कुल सुविधा की अवधि: 6 साल"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "A farmer, alone or jointly, who cultivates your own land.",
      "A tenant farmer, oral lessee or sharecropper. For sharecroppers and oral lessees, an affidavit with the details of the land tilled and crops grown is acceptable for loans up to ₹50,000.",
      "A Self-Help Group (SHG) or Joint Liability Group (JLG) of farmers.",
      "A farmer doing animal husbandry, poultry, fisheries, aquaculture, sericulture, beekeeping, lac culture or a similar allied activity."
    ],
    "eligibleIf_hi": [
      "किसान, अकेले या संयुक्त, जो अपनी ज़मीन पर खेती करते हैं।",
      "बटाईदार, मौखिक पट्टेदार (oral lessee) या शेयरक्रॉपर। बटाईदार और मौखिक पट्टेदारों के लिए ₹50,000 तक के लोन पर, ज़मीन और उगाई जा रही फसल की जानकारी वाला शपथ पत्र स्वीकार होता है।",
      "किसानों का स्वयं सहायता समूह (SHG) या संयुक्त देयता समूह (JLG)।",
      "पशुपालन, मुर्गी पालन, मत्स्य, जलीय खेती, रेशम कीट पालन, मधुमक्खी पालन, लाख पालन या इसी तरह के किसी संबंधित कार्य में लगे किसान।"
    ],
    "notEligibleIf_en": [
      "Applicants already holding another KCC account (one KCC account is allowed per person)."
    ],
    "notEligibleIf_hi": [
      "जिनके नाम पर पहले से दूसरा KCC खाता है (प्रति व्यक्ति सिर्फ एक KCC खाता अनुमत है)।"
    ]
  },
  "requiredDocuments_en": [
    "Aadhaar card, Aadhaar-linked to a mobile number you use.",
    "Land record, tenancy certificate, or an equivalent record acceptable to the bank. Sharecroppers and oral lessees can use an affidavit for loans up to ₹50,000.",
    "Proof of identity and address, usually your Aadhaar and voter ID or passport.",
    "A bank account passbook copy. For most farmers this is the account at the same bank where the KCC will be opened.",
    "Two passport-size photographs.",
    "A self-declaration of social category (SC/ST, etc.) if that applies. No separate certificate is needed.",
    "A declaration that you do not have another KCC."
  ],
  "requiredDocuments_hi": [
    "आधार कार्ड, जिसमें आपका चालू मोबाइल नंबर लिंक हो।",
    "ज़मीन का रिकॉर्ड (जमाबंदी, खसरा, खतौनी), पट्टेदारी प्रमाण पत्र, या बैंक को मान्य कोई समकक्ष दस्तावेज़। बटाईदार और मौखिक पट्टेदार ₹50,000 तक के लोन के लिए शपथ पत्र दे सकते हैं।",
    "पहचान और पते का प्रमाण, आम तौर पर आधार और वोटर ID या पासपोर्ट।",
    "बैंक पासबुक की कॉपी। ज़्यादातर किसानों के लिए यह उसी बैंक का खाता होता है जहाँ KCC खुलेगा।",
    "दो पासपोर्ट साइज फोटो।",
    "SC/ST आदि की स्व-घोषणा, अगर आप पर लागू हो। इसके लिए अलग प्रमाण पत्र की ज़रूरत नहीं है।",
    "एक घोषणा कि आपके पास दूसरा KCC नहीं है।"
  ],
  "howToApply_en": [
    "Step 1. Go to the bank where you already have an account. KCC is best taken at your home branch, because the limit sits as a cash credit account linked to your savings account. You can open a KCC at a commercial bank, a regional rural bank, a cooperative bank or a computerised PACS.",
    "Step 2. Collect the KCC form. The one-page form is available at the branch, and also for download from pmkisan.gov.in under \"Download KCC Form\". You can fill it offline and carry it.",
    "Step 3. The bank verifies your land and your identity. The branch officer checks your land record or tenancy certificate, verifies your Aadhaar, and runs a pre-sanction check on the Kisan Rin Portal to make sure you do not already have a KCC.",
    "Step 4. The bank fixes your limit. It uses the Scale of Finance (SoF) notified by your state for the crop you grow, multiplied by the area you cultivate. To this the bank adds 10 per cent for post-harvest and household consumption, 20 per cent for farm maintenance, and crop insurance premium if any. For a first-year SoF that has not yet been revised, the bank adds a 10 per cent notional hike.",
    "Step 5. You sign the sanction papers and get a RuPay KCC card. Every KCC account must come with a RuPay card.",
    "Step 6. Draw the money as you need it. You can withdraw at the branch, at an ATM, over UPI, through mobile banking, or at agricultural input dealers and mandis that accept KCC cards. Draw it in parts across the season, not all at once, because interest runs only on the amount you have actually taken.",
    "Step 7. Repay on time to claim the 4 per cent rate. Repay the drawn amount within one year of drawing it, and the government returns 3 per cent of the interest to the bank on your behalf. There must also be a minimum gap of seven days between repayment of one cycle and the next drawal, to prevent \"evergreening\"."
  ],
  "howToApply_hi": [
    "चरण 1. उसी बैंक जाएँ जहाँ आपका पहले से खाता है। KCC अपने होम ब्रांच पर ही सबसे बेहतर रहता है, क्योंकि यह लिमिट एक cash credit खाते की तरह आपके बचत खाते से जुड़ी होती है। आप कमर्शियल बैंक, रीजनल रूरल बैंक, कोऑपरेटिव बैंक या कंप्यूटराइज्ड PACS, किसी में भी KCC खुलवा सकते हैं।",
    "चरण 2. KCC फॉर्म लें। एक-पन्ने का फॉर्म शाखा पर मिलता है, और pmkisan.gov.in पर \"Download KCC Form\" सेक्शन से डाउनलोड भी किया जा सकता है। आप इसे पहले से भरकर ले जा सकते हैं।",
    "चरण 3. बैंक आपकी ज़मीन और पहचान सत्यापित करता है। शाखा का अधिकारी आपका ज़मीन रिकॉर्ड या पट्टेदारी प्रमाण जाँचता है, आधार प्रमाणित करता है, और किसान ऋण पोर्टल (KRP) पर एक pre-sanction जाँच करता है कि कहीं आपके पास पहले से KCC तो नहीं।",
    "चरण 4. बैंक आपकी लिमिट तय करता है। वह आपके राज्य द्वारा अधिसूचित Scale of Finance (SoF) को आपकी फसल के अनुसार और खेती के रकबे से गुणा करता है। इसमें वह फसल कटाई के बाद के खर्च और घरेलू खपत के लिए 10%, खेत के रखरखाव के लिए 20%, और अगर फसल बीमा लेना हो तो उसका प्रीमियम जोड़ता है। अगर पहले साल की SoF अभी तय नहीं हुई है, तो बैंक पिछले साल की SoF पर 10% notional hike लगाकर लिमिट तय करता है।",
    "चरण 5. कागज़ों पर दस्तख़त करें और RuPay KCC कार्ड लें। हर KCC खाते के साथ RuPay कार्ड मिलना अनिवार्य है।",
    "चरण 6. ज़रूरत के हिसाब से पैसा निकालें। आप शाखा पर, ATM से, UPI के ज़रिए, मोबाइल बैंकिंग से, या KCC कार्ड लेने वाले कृषि इनपुट डीलर और मंडियों पर निकाल सकते हैं। पूरे मौसम में थोड़ा-थोड़ा निकालें, एक बार में सब नहीं, क्योंकि ब्याज सिर्फ उसी राशि पर चलता है जो सचमुच निकाली गई है।",
    "चरण 7. समय पर चुकाकर 4% वाली दर पाएँ। जो राशि निकाली है, उसे निकाले जाने के एक साल के भीतर चुका दें, तो सरकार उस ब्याज का 3% बैंक को आपकी ओर से वापस कर देती है। एक चक्र की वापसी और अगली निकासी के बीच कम से कम 7 दिन का अंतर होना ज़रूरी है, ताकि \"evergreening\" न हो।"
  ],
  "statusCheckGuide_en": "Ask your bank branch manager or Lead District Manager (LDM), or file a complaint with the RBI Ombudsman at cms.rbi.org.in.",
  "statusCheckGuide_hi": "शाखा प्रबंधक या जिले के Lead District Manager (LDM) से संपर्क करें, या cms.rbi.org.in पर RBI Ombudsman के पास शिकायत दर्ज करें।",
  "officialStatusUrl": "https://fasalrin.gov.in",
  "commonProblems_en": [],
  "commonProblems_hi": [],
  "faqs_en": [
    {
      "q": "What is the maximum loan under a Kisan Credit Card?",
      "a": "The short-term KCC limit is ₹3 lakh, which covers crops and allied activities together. For allied activities alone (animal husbandry, fisheries, beekeeping, etc.), the sub-limit is ₹2 lakh within that ₹3 lakh."
    },
    {
      "q": "What is the interest rate on a KCC loan?",
      "a": "The base rate is 7 per cent a year on the drawn amount. If you repay within one year of drawing, the government gives you 3 per cent back, so your effective rate is 4 per cent. This is for the financial year 2025-26."
    },
    {
      "q": "How much can I borrow without collateral?",
      "a": "Up to ₹2 lakh, no collateral is asked. For crop loans with a recovery tie-up arrangement, the collateral-free limit goes up to ₹3 lakh. Above these amounts, the bank decides."
    },
    {
      "q": "Can I take a KCC if I do not own land?",
      "a": "Yes, if you cultivate land as a tenant, oral lessee or sharecropper. For loans up to ₹50,000, an affidavit about the land you till and the crops you grow is enough."
    },
    {
      "q": "Can I open a KCC online?",
      "a": "You can download the form online from pmkisan.gov.in, but the sanction happens at a bank branch after land and Aadhaar verification. \"Fully online in 5 minutes\" offers are not official."
    },
    {
      "q": "Is PAN card required for a KCC?",
      "a": "PAN is not listed in the RBI directions or MISS guidelines as a mandatory document. Carry the documents your bank's one-page checklist asks for."
    },
    {
      "q": "What if I already have a PM-Kisan registration?",
      "a": "PM-Kisan and KCC are two separate things. Having PM-Kisan does not give you a KCC automatically. You still have to apply at the bank, though many banks run joint drives where PM-Kisan beneficiaries can apply for a KCC in the same camp."
    },
    {
      "q": "Can I have two KCC accounts in two banks?",
      "a": "No. The scheme now allows only one KCC per person. If two are found, the subsidy on both can be stopped. Close the old one before you open a new one."
    },
    {
      "q": "What happens if I cannot repay in time due to a natural calamity?",
      "a": "If your loan is restructured because of a natural calamity, the subsidy continues for the first year on the restructured amount. For severe calamities, as decided by a government committee, the subsidy can continue for up to five years, and the 3 per cent prompt-repayment benefit is also given."
    },
    {
      "q": "Does the bank have to issue a RuPay card with my KCC?",
      "a": "Yes. Every KCC account must come with a RuPay KCC card."
    }
  ],
  "faqs_hi": [
    {
      "q": "किसान क्रेडिट कार्ड में अधिकतम कितना लोन मिलता है?",
      "a": "अल्पकालिक KCC लिमिट ₹3 लाख है, जिसमें फसल और संबंधित कार्य दोनों आते हैं। अकेले संबंधित कार्यों (पशुपालन, मत्स्य, मधुमक्खी पालन आदि) के लिए उप-सीमा ₹2 लाख है, उसी ₹3 लाख के भीतर।"
    },
    {
      "q": "KCC पर ब्याज दर कितनी है?",
      "a": "निकाली गई राशि पर आधार दर 7 प्रतिशत सालाना है। अगर आप निकाले जाने के एक साल के भीतर चुका देते हैं, तो सरकार 3 प्रतिशत वापस दे देती है, और आपकी प्रभावी दर 4 प्रतिशत बैठती है। यह वित्त वर्ष 2025-26 के लिए है।"
    },
    {
      "q": "बिना गारंटी कितना लोन मिल सकता है?",
      "a": "₹2 लाख तक कोई गारंटी नहीं माँगी जाती। जिन फसल लोन में recovery tie-up व्यवस्था है, उनमें collateral-free सीमा ₹3 लाख तक है। इनसे ऊपर बैंक अपनी नीति के हिसाब से तय करता है।"
    },
    {
      "q": "अगर मेरे पास अपनी ज़मीन नहीं है तो क्या KCC मिलेगा?",
      "a": "हाँ, अगर आप बटाईदार, मौखिक पट्टेदार या शेयरक्रॉपर के रूप में खेती करते हैं। ₹50,000 तक के लोन के लिए ज़मीन और फसल की जानकारी वाला शपथ पत्र स्वीकार होता है।"
    },
    {
      "q": "क्या KCC ऑनलाइन खुलवा सकते हैं?",
      "a": "फॉर्म pmkisan.gov.in से डाउनलोड कर सकते हैं, लेकिन स्वीकृति बैंक शाखा पर ज़मीन और आधार सत्यापन के बाद ही होती है। \"5 मिनट में पूरी तरह ऑनलाइन\" जैसे दावे आधिकारिक नहीं हैं।"
    },
    {
      "q": "क्या KCC के लिए पैन कार्ड ज़रूरी है?",
      "a": "RBI की directions या MISS गाइडलाइन में पैन कार्ड को अनिवार्य दस्तावेज़ के रूप में नहीं रखा गया है। अपनी बैंक शाखा की एक-पन्ने की चेकलिस्ट के हिसाब से कागज़ ले जाएँ।"
    },
    {
      "q": "मेरे पास PM-Kisan है, क्या KCC अपने आप मिल जाएगा?",
      "a": "PM-Kisan और KCC दो अलग चीज़ें हैं। PM-Kisan होने से KCC अपने आप नहीं मिलता। आवेदन बैंक में करना ही होगा, हालाँकि कई बैंक जोड़े हुए शिविर लगाते हैं जहाँ PM-Kisan के लाभार्थी उसी शिविर में KCC के लिए भी आवेदन कर सकते हैं।"
    },
    {
      "q": "क्या मैं दो बैंकों में दो KCC रख सकता हूँ?",
      "a": "नहीं। अब योजना हर व्यक्ति के नाम पर सिर्फ एक KCC की अनुमति देती है। दो पाए जाने पर दोनों खातों पर सब्सिडी रोकी जा सकती है। नया खुलवाने से पहले पुराना बंद कर लें।"
    },
    {
      "q": "प्राकृतिक आपदा की वजह से समय पर नहीं चुका पाया तो क्या होगा?",
      "a": "अगर प्राकृतिक आपदा के कारण आपका लोन restructure होता है, तो restructured राशि पर पहले साल के लिए सब्सिडी जारी रहती है। गंभीर आपदाओं में, जैसा सरकारी समिति तय करे, सब्सिडी 5 साल तक जारी रह सकती है, और 3% वाली समय पर चुकाने की छूट भी दी जाती है।"
    },
    {
      "q": "क्या बैंक को KCC के साथ RuPay कार्ड देना ज़रूरी है?",
      "a": "हाँ। हर KCC खाते के साथ RuPay KCC कार्ड मिलना अनिवार्य है।"
    }
  ],
  "officialSources": [
    {
      "name": "Modified Interest Subvention Scheme (MISS) FY 2025-26",
      "authority": "Ministry of Agriculture & Farmers' Welfare",
      "url": "https://fasalrin.gov.in",
      "verificationDate": "December 3, 2026"
    },
    {
      "name": "RBI [Commercial Banks – Kisan Credit Card (KCC) Scheme] Directions, 2026",
      "authority": "Reserve Bank of India",
      "url": "https://cms.rbi.org.in",
      "verificationDate": "December 3, 2026"
    }
  ],
  "keywords": [
    "kisan credit card",
    "kcc loan limit",
    "kcc 4 percent interest",
    "kcc collateral limit",
    "किसान क्रेडिट कार्ड",
    "केसीसी लोन"
  ],
  "metaDescription_en": "Kisan Credit Card gives farmers up to ₹3 lakh at 4% interest if paid on time, with no collateral up to ₹2 lakh. Here is how to apply, who qualifies, and what documents to carry.",
  "metaDescription_hi": "किसान क्रेडिट कार्ड से ₹3 लाख तक का कर्ज़, समय पर चुकाने पर 4% ब्याज, और ₹2 लाख तक बिना गारंटी। जानें कौन ले सकता है, कौन से कागज़ चाहिए और कैसे आवेदन करें।"
},

{
  "id": "pm-shram-yogi-maan-dhan",
  "slug": "pm-shram-yogi-maan-dhan-pension",
  "title_en": "Pradhan Mantri Shram Yogi Maan-dhan (PM-SYM) – Old Age Pension for Unorganized Workers",
    "seoTitle_en": "PM Shram Yogi Maan-dhan (PM-SYM): ₹3,000 Monthly Pension",
  "title_hi": "प्रधानमंत्री श्रम योगी मानधन योजना (PM-SYM) – असंगठित कामगारों हेतु ₹3000 मासिक पेंशन",
    "seoTitle_hi": "पीएम श्रम योगी मानधन (PM-SYM): ₹3000 मासिक पेंशन",
  "shortTitle_en": "PM Shram Yogi Maan-dhan",
  "shortTitle_hi": "पीएम श्रम योगी मानधन",
  "category": "pension",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "October 23, 2026",
  "benefitSummary_en": "Guaranteed minimum monthly pension of ₹3,000 for unorganized sector workers upon reaching 60 years of age, with 50% matching contribution from the Central Government.",
  "benefitSummary_hi": "असंगठित क्षेत्र के कामगारों को 60 वर्ष की आयु के बाद ₹3,000 प्रति माह की गारंटीड आजीवन पेंशन, जिसमें 50% प्रीमियम केंद्र सरकार भरती है।",
  "benefitAmount_en": "Guaranteed ₹3,000 monthly pension from age 60",
  "benefitAmount_hi": "60 वर्ष की आयु के बाद ₹3,000 प्रति माह आजीवन पेंशन",
  "whoCanApply_en": "Unorganized workers aged 18 to 40 years with a monthly income of ₹15,000 or less.",
  "whoCanApply_hi": "18 से 40 वर्ष के असंगठित श्रमिक (रिक्शा चालक, घरेलू कामगार, निर्माण मजदूर) जिनकी मासिक आय ₹15,000 से कम हो।",
  "applicationMode": "Online via maandhan.in or CSC Digital Seva Kendras",
  "applicationMode_hi": "ऑनलाइन maandhan.in से या CSC डिजिटल सेवा केंद्र पर",
    "bannerImage": "/images/schemes/pm-shram-yogi-maan-dhan.webp",
  "whatIsThis_en": "PM-SYM is a voluntary and contributory pension scheme offering social security and old-age financial dignity to unorganized workers with a sovereign central guarantee.",
  "whatIsThis_hi": "प्रधानमंत्री श्रम योगी मानधन योजना असंगठित क्षेत्र के दैनिक मजदूरों और श्रमिकों को बुढ़ापे में सम्मानजनक जीवन जीने के लिए पेंशन सुरक्षा देती है।",
  "benefitsList_en": [
    "Guaranteed pension of ₹3,000 per month after attaining 60 years of age.",
    "Equal matching monthly contribution deposited by the Central Government.",
    "Affordable monthly premium ranging from ₹55 to ₹200 based on entry age.",
    "Family pension of 50% (₹1,500/month) to surviving spouse in case of subscriber's demise."
  ],
  "benefitsList_hi": [
    "60 वर्ष की आयु पूरी होने पर ₹3,000 प्रति माह की पक्की पेंशन।",
    "जितनी राशि श्रमिक जमा करता है, उतनी ही 50% राशि केंद्र सरकार अपने कोष से मिलाती है।",
    "उम्र के आधार पर मात्र ₹55 से ₹200 प्रति माह का न्यूनतम अंशदान।",
    "सब्सक्राइबर की मृत्यु की दशा में पति/पत्नी को 50% (₹1,500 प्रति माह) पारिवारिक पेंशन।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Entry age between 18 and 40 years.",
      "Engaged in unorganized occupations (street vendor, domestic worker, agricultural laborer, rickshaw puller).",
      "Monthly income does not exceed ₹15,000."
    ],
    "eligibleIf_hi": [
      "प्रवेश आयु 18 से 40 वर्ष के बीच हो।",
      "असंगठित क्षेत्र में कार्यरत हों (मजदूर, दाई, धोबी, मोची, बढ़ई, ऑटो चालक)।",
      "मासिक आय ₹15,000 या उससे कम हो।"
    ],
    "notEligibleIf_en": [
      "Covered under EPFO, NPS, or ESIC statutory social security.",
      "Income tax payee."
    ],
    "notEligibleIf_hi": [
      "ईपीएफओ (EPFO), एनपीएस (NPS) अथवा ईएसआईसी (ESIC) के सदस्य।",
      "आयकरदाता।"
    ]
  },
  "requiredDocuments_en": [
    "Aadhaar card",
    "Savings bank account passbook with IFSC code",
    "Active mobile number"
  ],
  "requiredDocuments_hi": [
    "आधार कार्ड",
    "बचत बैंक खाता पासबुक (IFSC कोड सहित)",
    "मोबाइल नंबर"
  ],
  "howToApply_en": [
    "Visit any nearby Common Service Centre (CSC) with Aadhaar and bank passbook.",
    "The Village Level Entrepreneur (VLE) enters details on maandhan.in and verifies biometric KYC.",
    "Initial monthly contribution (e.g. ₹55-₹200) paid in cash.",
    "Receive your official Shram Yogi Pension Card with unique Pension Account Number."
  ],
  "howToApply_hi": [
    "अपने नजदीकी जन सेवा केंद्र (CSC) में आधार कार्ड और बैंक पासबुक लेकर जाएं।",
    "वीएलई द्वारा maandhan.in पोर्टल पर विवरण दर्ज कर बायोमेट्रिक सत्यापन किया जाएगा।",
    "प्रथम किस्त नकद जमा करें और ऑटो-डेबिट मैंडेट पर हस्ताक्षर करें।",
    "तुरंत अपना \"श्रम योगी पेंशन कार्ड\" प्राप्त करें।"
  ],
  "statusCheckGuide_en": "Log in on maandhan.in with your Mobile Number or Pension Account Number to view your account ledger and monthly debit status.",
  "statusCheckGuide_hi": "maandhan.in पोर्टल पर मोबाइल नंबर से लॉगिन कर अपनी जमा राशि और पासबुक विवरण जांचें।",
  "officialStatusUrl": "https://maandhan.in",
  "commonProblems_en": [
    {
      "problem": "Monthly auto-debit bounced due to low bank balance",
      "solution": "Maintain sufficient balance in your linked bank account on the deduction date, or pay dues at CSC."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "खाते में बैलेंस न होने से किस्त कटना रुक जाना",
      "solution": "बैंक खाते में पर्याप्त बैलेंस रखें या सीएससी केंद्र पर जाकर बकाया किस्त जमा करें।"
    }
  ],
  "faqs_en": [
    {
      "q": "Can an unorganized worker exit PM-SYM before age 60?",
      "a": "Yes. Upon exit before 10 years, the subscriber receives their own contribution with savings bank interest rate."
    }
  ],
  "faqs_hi": [
    {
      "q": "क्या 60 वर्ष से पहले योजना से बाहर निकला जा सकता है?",
      "a": "हाँ। 10 वर्ष से पहले बाहर निकलने पर श्रमिक को उसका पूरा अंशदान बचत बैंक ब्याज सहित वापस मिल जाता है।"
    }
  ],
  "officialSources": [
    {
      "name": "Ministry of Labour and Employment & LIC",
      "authority": "Government of India",
      "url": "https://maandhan.in",
      "verificationDate": "October 23, 2026"
    }
  ],
  "keywords": [
    "pm shram yogi mandhan",
    "pmsym 3000 pension",
    "unorganized worker pension",
    "shram yogi card download",
    "पीएम श्रम योगी मानधन",
    "मजदूर पेंशन योजना"
  ],
  "metaDescription_en": "PM Shram Yogi Maan-dhan (PM-SYM): Guaranteed ₹3,000 monthly pension for unorganized workers, contribution chart, eligibility rules, and CSC registration.",
  "metaDescription_hi": "प्रधानमंत्री श्रम योगी मानधन योजना: असंगठित मजदूरों हेतु ₹3000 मासिक पेंशन, उम्र अनुसार प्रीमियम चार्ट, पात्रता व पेंशन कार्ड।"
},

{
  "id": "lakhpati-didi-yojana",
  "slug": "lakhpati-didi-yojana-shg-women",
  "title_en": "Lakhpati Didi Yojana – ₹1 Lakh Income Target for SHG Women (DAY-NRLM)",
  "seoTitle_en": "Lakhpati Didi Yojana: ₹1 Lakh Target, Loans, Eligibility",
  "title_hi": "लखपति दीदी योजना – स्वयं सहायता समूह की महिलाओं के लिए ₹1 लाख आय का लक्ष्य (DAY-NRLM)",
  "seoTitle_hi": "लखपति दीदी योजना: ₹1 लाख आय, लोन और पात्रता",
  "shortTitle_en": "Lakhpati Didi Yojana",
  "shortTitle_hi": "लखपति दीदी योजना",
  "category": "women",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "December 2026",
  "benefitSummary_en": "A DAY-NRLM livelihood initiative, not a cash transfer: SHG women get training, Community Investment Fund, collateral-free bank credit up to ₹20 lakh per group and market linkages to reach ₹1 lakh annual household income.",
  "benefitSummary_hi": "यह DAY-NRLM की आजीविका पहल है, कोई नकद योजना नहीं: स्वयं सहायता समूह की महिलाओं को प्रशिक्षण, कम्युनिटी इन्वेस्टमेंट फंड, प्रति समूह ₹20 लाख तक बिना गारंटी बैंक ऋण और बाज़ार लिंकेज, ताकि परिवार की सालाना आय ₹1 लाख तक पहुँचे।",
  "benefitAmount_en": "No cash transfer — training, CIF, subsidised credit and market support",
  "benefitAmount_hi": "सीधे नकद भुगतान नहीं — प्रशिक्षण, CIF, रियायती ऋण और बाज़ार सहायता",
  "whoCanApply_en": "Women members of DAY-NRLM Self-Help Groups, identified through their SHG, Village Organisation and Cluster Level Federation.",
  "whoCanApply_hi": "DAY-NRLM स्वयं सहायता समूहों की महिला सदस्य, जिनकी पहचान SHG, ग्राम संगठन और क्लस्टर लेवल फेडरेशन के ज़रिए होती है।",
  "applicationMode": "No online form — through your SHG, Village Organisation or Cluster Level Federation",
  "applicationMode_hi": "कोई ऑनलाइन फॉर्म नहीं — अपने SHG, ग्राम संगठन या CLF के ज़रिए",
  "bannerImage": "/images/schemes/lakhpati-didi-yojana.webp",
  "whatIsThis_en": "Lakhpati Didi is an initiative under Deendayal Antyodaya Yojana-National Rural Livelihoods Mission (DAY-NRLM), implemented by the Ministry of Rural Development with States and Union Territories. It enables a woman who is already a Self-Help Group member to build a livelihood that takes her household income to at least ₹1,00,000 a year, with an average monthly income of ₹10,000 or more sustained across four agricultural seasons or business cycles. The initiative has no separate budget: training, capacity building and seed funding are financed under DAY-NRLM, and larger amounts reach her as Community Investment Fund or bank credit that is repaid.",
  "whatIsThis_hi": "लखपति दीदी, दीनदयाल अंत्योदय योजना-राष्ट्रीय ग्रामीण आजीविका मिशन (DAY-NRLM) के तहत चलने वाली पहल है, जिसे ग्रामीण विकास मंत्रालय राज्यों और केंद्र शासित प्रदेशों के साथ लागू करता है। इसका उद्देश्य स्वयं सहायता समूह की सदस्य महिला को ऐसी आजीविका तक पहुँचाना है जिससे परिवार की सालाना आय कम से कम ₹1,00,000 हो जाए, और औसत मासिक आय ₹10,000 या ज़्यादा चार कृषि सीज़न या बिज़नेस साइकिल तक बनी रहे। इस पहल का अलग बजट नहीं है: प्रशिक्षण, क्षमता निर्माण और सीड फंडिंग DAY-NRLM से होती है, और बड़ी रकम कम्युनिटी इन्वेस्टमेंट फंड या बैंक ऋण के रूप में मिलती है, जिसे चुकाना होता है।",
  "benefitsList_en": [
    "Collateral-free bank loan up to ₹20 lakh per SHG, with interest subvention bringing the effective rate to 7% on credit up to ₹3 lakh.",
    "Community Investment Fund up to ₹2.50 lakh per SHG, and a Revolving Fund of ₹20,000 to ₹30,000 for internal lending.",
    "Credit guarantee on an individual woman entrepreneur's loan up to ₹5 lakh for up to five years under the Women Enterprise Acceleration Fund.",
    "Training through master trainers and Community Resource Persons, and a Lakhpati Plan prepared on a digital tool.",
    "Support for Producer Groups (₹2 lakh each), women's FPOs (₹15 lakh equity grant) and clusters (₹5 crore each).",
    "Market access through eSaras, GeM, ONDC, Amazon, Flipkart, Meesho, JioMart and Saras Melas."
  ],
  "benefitsList_hi": [
    "प्रति SHG ₹20 लाख तक बिना गारंटी बैंक लोन, और ₹3 लाख तक के ऋण पर ब्याज दर 7% तक लाने की सब्सिडी।",
    "प्रति SHG ₹2.50 लाख तक कम्युनिटी इन्वेस्टमेंट फंड, और अंदरूनी लोन के लिए ₹20,000 से ₹30,000 का रिवॉल्विंग फंड।",
    "विमेन एंटरप्राइज़ एक्सेलरेशन फंड के तहत एक महिला उद्यमी के ₹5 लाख तक के लोन पर पाँच साल तक क्रेडिट गारंटी।",
    "मास्टर ट्रेनर और कम्युनिटी रिसोर्स पर्सन के ज़रिए प्रशिक्षण, और डिजिटल टूल पर बना लखपति प्लान।",
    "प्रोड्यूसर ग्रुप (₹2 लाख प्रति समूह), महिला FPO (₹15 लाख इक्विटी ग्रांट) और क्लस्टर (₹5 करोड़ प्रति क्लस्टर) को सहायता।",
    "eSaras, GeM, ONDC, Amazon, Flipkart, Meesho, JioMart और सरस मेलों के ज़रिए बाज़ार तक पहुँच।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Active member of a DAY-NRLM Self-Help Group for at least two years, who has availed the Community Investment Fund (CIF).",
      "Beneficiary of a mission livelihood intervention, practising at least two livelihood activities.",
      "Equal opportunity is given to all categories of SHG; about 25% of Didis may come from households already earning above ₹1 lakh and 75% from those below ₹1 lakh.",
      "Your State or UT may add its own identification criteria, so the block-level list can carry extra conditions."
    ],
    "eligibleIf_hi": [
      "DAY-NRLM स्वयं सहायता समूह की सक्रिय सदस्य, जिसने कम से कम दो साल पूरे किए हों और कम्युनिटी इन्वेस्टमेंट फंड (CIF) लिया हो।",
      "मिशन की आजीविका गतिविधि से जुड़ी लाभार्थी, जो कम से कम दो आजीविका गतिविधियाँ कर रही हो।",
      "सभी श्रेणी के स्वयं सहायता समूहों को बराबर मौका; लगभग 25% दीदियाँ ₹1 लाख से ऊपर आय वाले परिवारों से और 75% ₹1 लाख से नीचे वाले परिवारों से ली जा सकती हैं।",
      "आपका राज्य या केंद्र शासित प्रदेश अपनी पहचान-शर्तें जोड़ सकता है, इसलिए प्रखंड स्तर की सूची में अतिरिक्त नियम हो सकते हैं।"
    ],
    "notEligibleIf_en": [
      "A woman who is not a member of any Self-Help Group — only SHG members are identified.",
      "A group that has not completed two years, or has not availed CIF, does not enter the first identification list.",
      "A household running only one livelihood activity, with no second activity started."
    ],
    "notEligibleIf_hi": [
      "जो महिला किसी स्वयं सहायता समूह की सदस्य नहीं है — पहचान सिर्फ SHG सदस्यों की होती है।",
      "जिस समूह ने दो साल पूरे नहीं किए या जिसने CIF नहीं लिया, वह पहली पहचान-सूची में नहीं आता।",
      "जिस परिवार में सिर्फ एक आजीविका गतिविधि चल रही है और दूसरी शुरू नहीं हुई।"
    ]
  },
  "requiredDocuments_en": [
    "SHG passbook and a copy of the group resolution",
    "Aadhaar card of the woman member",
    "Bank or Jan-Dhan account passbook, needed for CIF, the ₹5,000 overdraft and loan linkage",
    "Records of the livelihood activity and income entered in the Digital Aajeevika Register"
  ],
  "requiredDocuments_hi": [
    "स्वयं सहायता समूह की पासबुक और समूह के प्रस्ताव (resolution) की कॉपी",
    "महिला सदस्य का आधार कार्ड",
    "बैंक या जन-धन खाते की पासबुक, जो CIF, ₹5,000 ओवरड्राफ्ट और ऋण लिंकेज के लिए चाहिए",
    "डिजिटल आजीविका रजिस्टर में दर्ज आजीविका गतिविधि और आय का रिकॉर्ड"
  ],
  "howToApply_en": [
    "Join a DAY-NRLM Self-Help Group and stay active; planning and monitoring run through the SHG, Village Organisation and CLF.",
    "Complete two years of membership and avail the Community Investment Fund, which is the starting point of the official identification criteria.",
    "Get your name on the potential Lakhpati Didi list prepared through the SHG federation and the block mission team.",
    "Attend the training cascaded through master trainers and Community Resource Persons, and pick a livelihood model.",
    "Prepare a Lakhpati Plan on the digital tool with your CRP, covering the activity, the money needed and the market.",
    "Take the CIF or bank loan with interest subvention, and report activity and income in the Aajeevika Register every six months."
  ],
  "howToApply_hi": [
    "DAY-NRLM के स्वयं सहायता समूह से जुड़ें और सक्रिय रहें; योजना बनाना और निगरानी SHG, ग्राम संगठन व CLF के ज़रिए होती है।",
    "दो साल की सदस्यता पूरी करें और कम्युनिटी इन्वेस्टमेंट फंड लें — आधिकारिक पहचान की शर्त यहीं से शुरू होती है।",
    "SHG फेडरेशन और प्रखंड मिशन टीम के ज़रिए बनने वाली संभावित लखपति दीदी की सूची में अपना नाम आने दें।",
    "मास्टर ट्रेनर और कम्युनिटी रिसोर्स पर्सन के ज़रिए मिलने वाला प्रशिक्षण लें और आजीविका मॉडल चुनें।",
    "अपने CRP के साथ डिजिटल टूल पर लखपति प्लान बनाएँ, जिसमें गतिविधि, ज़रूरी पैसा और बाज़ार शामिल हो।",
    "ब्याज सब्सिडी के साथ CIF या बैंक लोन लें, और हर छह महीने में आजीविका रजिस्टर में गतिविधि व आय दर्ज करें।"
  ],
  "statusCheckGuide_en": "There is no individual application status portal. Ask your CLF or Block Mission Management Unit (BMMU) for the block-level list. Activity and income are recorded in the Digital Aajeevika Register every six months, while lakhpatididi.gov.in shows only aggregate State and district numbers.",
  "statusCheckGuide_hi": "व्यक्तिगत आवेदन की स्थिति देखने का कोई पोर्टल नहीं है। प्रखंड स्तर की सूची के लिए अपने CLF या प्रखंड मिशन प्रबंधन इकाई (BMMU) से पूछें। गतिविधि और आय हर छह महीने में डिजिटल आजीविका रजिस्टर में दर्ज होती है, जबकि lakhpatididi.gov.in पर सिर्फ राज्य और जिला स्तर के कुल आँकड़े दिखते हैं।",
  "officialStatusUrl": "https://lakhpatididi.gov.in/insight-hub/",
  "commonProblems_en": [
    {
      "problem": "A website or agent demands a fee for Lakhpati Didi registration",
      "solution": "No official document describes an application fee, and there is no online application form. Identification is done through your SHG federation and the block mission team, so there is nothing to pay an agent for."
    },
    {
      "problem": "Your name is not in the Lakhpati Didi list",
      "solution": "Ask the CLF or BMMU for the block-level list. The two-year membership and CIF conditions must be met first, and your State may have added criteria of its own."
    },
    {
      "problem": "The bank turns down the loan application",
      "solution": "Banks assess the group's credit history, the CIF record and the micro-credit plan. The loan is collateral-free up to ₹20 lakh per SHG and interest subvention applies to credit up to ₹3 lakh, so ask the block mission to review the plan before resubmitting."
    },
    {
      "problem": "Money was expected in the bank account but never arrived",
      "solution": "No amount is transferred under this initiative. The ₹1 lakh is income earned from a livelihood activity, and support reaches the member as CIF or a bank loan that is repaid."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "कोई वेबसाइट या एजेंट लखपति दीदी रजिस्ट्रेशन के पैसे माँगता है",
      "solution": "किसी आधिकारिक दस्तावेज़ में आवेदन शुल्क का ज़िक्र नहीं है, और ऑनलाइन आवेदन फॉर्म भी नहीं है। पहचान आपके SHG फेडरेशन और प्रखंड मिशन टीम से होती है, इसलिए किसी एजेंट को पैसे देने की ज़रूरत नहीं।"
    },
    {
      "problem": "लखपति दीदी की सूची में नाम नहीं आया",
      "solution": "प्रखंड स्तर की सूची के लिए CLF या BMMU से पूछें। पहले दो साल की सदस्यता और CIF की शर्त पूरी होनी चाहिए, और आपके राज्य ने अपनी कुछ शर्तें भी जोड़ी हो सकती हैं।"
    },
    {
      "problem": "बैंक ऋण आवेदन नामंज़ूर कर देता है",
      "solution": "बैंक समूह का क्रेडिट रिकॉर्ड, CIF का रिकॉर्ड और माइक्रो-क्रेडिट प्लान देखता है। प्रति SHG ₹20 लाख तक लोन बिना गारंटी है और ₹3 लाख तक के ऋण पर ब्याज सब्सिडी मिलती है, इसलिए दोबारा आवेदन से पहले प्रखंड मिशन से प्लान जाँच लें।"
    },
    {
      "problem": "खाते में पैसा आने की उम्मीद थी, पर आया नहीं",
      "solution": "इस पहल में कोई रकम सीधे ट्रांसफर नहीं होती। ₹1 लाख आजीविका से कमाई जाने वाली आय है, और सहायता CIF या बैंक लोन के रूप में मिलती है, जिसे चुकाना होता है।"
    }
  ],
  "faqs_en": [
    {
      "q": "How much money does the government pay a Lakhpati Didi?",
      "a": "No amount is paid. The initiative has no separate budget; training, capacity building and seed funding are financed under DAY-NRLM, and anything larger comes as Community Investment Fund or bank credit that the member repays."
    },
    {
      "q": "Is there an online application form for Lakhpati Didi?",
      "a": "No. The portal publishes guidelines, training material, advisories and a dashboard. Identification is done through your Self-Help Group, Village Organisation and Cluster Level Federation, so there is no form to fill online."
    },
    {
      "q": "What income level makes a woman a Lakhpati Didi?",
      "a": "A household income of ₹1,00,000 a year, with an average monthly income of ₹10,000 or more, sustained for at least four agricultural seasons or business cycles."
    },
    {
      "q": "How old must my Self-Help Group be before I can be identified?",
      "a": "The identification criteria require at least two years of membership and that the Community Investment Fund has been availed, plus at least two livelihood activities. States can add their own conditions."
    },
    {
      "q": "How large a loan can my Self-Help Group get?",
      "a": "A collateral-free bank loan of up to ₹20 lakh per SHG, with interest subvention that brings the effective rate to 7% on credit up to ₹3 lakh per group."
    },
    {
      "q": "Where does the ₹5 lakh figure people talk about come from?",
      "a": "It is the credit guarantee ceiling under the Women Enterprise Acceleration Fund for a loan taken by one woman entrepreneur, for up to five years. It is a bank loan that is repaid, not a grant."
    },
    {
      "q": "Is Lakhpati Didi the same as Namo Drone Didi?",
      "a": "No. Namo Drone Didi is implemented by the Ministry of Agriculture and Farmers Welfare and supplies drones as a package with 15 days of training for one SHG member. The Lakhpati Didi initiative gives no certified technical training of its own."
    },
    {
      "q": "How many women have become Lakhpati Didis so far?",
      "a": "Over 3.46 crore as on 31 March 2026, against a target of 6 crore; the portal dashboard showed 3.76 crore in December 2026."
    },
    {
      "q": "How do I check whether my name is in the Lakhpati Didi list?",
      "a": "Ask your Cluster Level Federation or Block Mission Management Unit. Activity and income are recorded in the Digital Aajeevika Register every six months, and the portal dashboard shows only aggregate numbers."
    },
    {
      "q": "Can a woman who is not in a Self-Help Group become a Lakhpati Didi?",
      "a": "No. Only members of Self-Help Groups under DAY-NRLM are identified, so joining a group is the first step."
    },
    {
      "q": "Do I have to pay anyone to be identified as a Lakhpati Didi?",
      "a": "No official document describes an application fee. Identification happens through the SHG federation and the block mission team, so there is nothing to pay an agent for."
    },
    {
      "q": "Which States and Union Territories does the initiative cover?",
      "a": "DAY-NRLM is implemented in partnership with all States and Union Territories except Chandigarh and Delhi."
    }
  ],
  "faqs_hi": [
    {
      "q": "लखपति दीदी को सरकार कितने पैसे देती है?",
      "a": "कोई रकम नहीं दी जाती। इस पहल का अलग बजट नहीं है; प्रशिक्षण, क्षमता निर्माण और सीड फंडिंग DAY-NRLM से होती है, और इससे बड़ी सहायता कम्युनिटी इन्वेस्टमेंट फंड या बैंक ऋण के रूप में मिलती है जिसे चुकाना होता है।"
    },
    {
      "q": "क्या लखपति दीदी के लिए कोई ऑनलाइन फॉर्म है?",
      "a": "नहीं। पोर्टल पर दिशानिर्देश, प्रशिक्षण सामग्री, एडवाइज़री और डैशबोर्ड हैं। पहचान आपके स्वयं सहायता समूह, ग्राम संगठन और CLF के ज़रिए होती है, ऑनलाइन कोई फॉर्म नहीं भरना होता।"
    },
    {
      "q": "कितनी आय पर महिला लखपति दीदी कहलाती है?",
      "a": "परिवार की सालाना आय ₹1,00,000, और औसत मासिक आय ₹10,000 या ज़्यादा, जो कम से कम चार कृषि सीज़न या बिज़नेस साइकिल तक बनी रहे।"
    },
    {
      "q": "पहचान के लिए स्वयं सहायता समूह कितना पुराना होना चाहिए?",
      "a": "पहचान की शर्तों में कम से कम दो साल की सदस्यता, कम्युनिटी इन्वेस्टमेंट फंड लिया होना और कम से कम दो आजीविका गतिविधियाँ शामिल हैं। राज्य अपनी शर्तें भी जोड़ सकते हैं।"
    },
    {
      "q": "मेरा स्वयं सहायता समूह कितना लोन ले सकता है?",
      "a": "प्रति SHG ₹20 लाख तक बिना गारंटी बैंक लोन, और ₹3 लाख तक के ऋण पर ब्याज दर 7% तक लाने की सब्सिडी।"
    },
    {
      "q": "₹5 लाख की बात कहाँ से आती है?",
      "a": "यह विमेन एंटरप्राइज़ एक्सेलरेशन फंड के तहत एक महिला उद्यमी के लोन पर क्रेडिट गारंटी की सीमा है, पाँच साल तक। यह बैंक लोन है जिसे चुकाना होता है, ग्रांट नहीं।"
    },
    {
      "q": "क्या लखपति दीदी और नमो ड्रोन दीदी एक ही योजना है?",
      "a": "नहीं। नमो ड्रोन दीदी कृषि एवं किसान कल्याण मंत्रालय की योजना है, जिसमें ड्रोन के पैकेज के साथ समूह की एक सदस्य को 15 दिन का प्रशिक्षण मिलता है। लखपति दीदी के तहत अपना कोई प्रमाणित तकनीकी प्रशिक्षण नहीं दिया जाता।"
    },
    {
      "q": "अब तक कितनी महिलाएँ लखपति दीदी बनी हैं?",
      "a": "31 मार्च 2026 तक 3.46 करोड़ से ज़्यादा, जबकि लक्ष्य 6 करोड़ है; पोर्टल डैशबोर्ड पर दिसंबर 2026 में 3.76 करोड़ दिख रहे थे।"
    },
    {
      "q": "लखपति दीदी की सूची में अपना नाम कैसे देखें?",
      "a": "अपने CLF या प्रखंड मिशन प्रबंधन इकाई (BMMU) से पूछें। गतिविधि और आय हर छह महीने में डिजिटल आजीविका रजिस्टर में दर्ज होती है, और पोर्टल डैशबोर्ड पर सिर्फ कुल आँकड़े दिखते हैं।"
    },
    {
      "q": "क्या स्वयं सहायता समूह से जुड़े बिना लखपति दीदी बना जा सकता है?",
      "a": "नहीं। पहचान सिर्फ DAY-NRLM के स्वयं सहायता समूहों की सदस्यों की होती है, इसलिए समूह से जुड़ना पहला कदम है।"
    },
    {
      "q": "लखपति दीदी के रूप में पहचान के लिए किसी को पैसे देने पड़ते हैं?",
      "a": "किसी आधिकारिक दस्तावेज़ में आवेदन शुल्क का ज़िक्र नहीं है। पहचान SHG फेडरेशन और प्रखंड मिशन टीम करती है, इसलिए किसी एजेंट को पैसे देने की ज़रूरत नहीं।"
    },
    {
      "q": "यह पहल किन राज्यों और केंद्र शासित प्रदेशों में लागू है?",
      "a": "DAY-NRLM सभी राज्यों और केंद्र शासित प्रदेशों के साथ चलती है, चंडीगढ़ और दिल्ली को छोड़कर।"
    }
  ],
  "officialSources": [
    {
      "name": "Lakhpati Didi portal — About, identification criteria and financial assistance",
      "authority": "Ministry of Rural Development, Government of India",
      "url": "https://lakhpatididi.gov.in/",
      "verificationDate": "December 2026"
    },
    {
      "name": "PIB — Lakhpati Didi Scheme, 22 July 2025 (no separate budget; State/UT-wise figures)",
      "authority": "Ministry of Rural Development, Government of India",
      "url": "https://pib.gov.in/PressReleasePage.aspx?PRID=2146870",
      "verificationDate": "December 2026"
    },
    {
      "name": "PIB — Action Plan under Lakhpati Didi Initiative, 28 July 2026",
      "authority": "Ministry of Rural Development, Government of India",
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290658",
      "verificationDate": "December 2026"
    },
    {
      "name": "Lok Sabha annexure, 27 July 2026 — 3.46 crore Lakhpati Didis and the 6 crore target",
      "authority": "Ministry of Rural Development, Government of India",
      "url": "https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AS123_3PK8V5.pdf",
      "verificationDate": "December 2026"
    }
  ],
  "keywords": [
    "lakhpati didi yojana",
    "lakhpati didi yojana 2026",
    "lakhpati didi yojana apply online",
    "lakhpati didi yojana registration",
    "lakhpati didi yojana paisa kab milega",
    "lakhpati didi kitne paise milte hain",
    "lakhpati didi yojana loan",
    "lakhpati didi yojana eligibility",
    "lakhpati didi list state wise",
    "lakhpati didi vs drone didi",
    "shg loan 20 lakh interest subvention",
    "लखपति दीदी योजना",
    "लखपति दीदी योजना 2026",
    "लखपति दीदी योजना आवेदन",
    "लखपति दीदी योजना में कितने पैसे मिलते हैं",
    "लखपति दीदी योजना लिस्ट",
    "लखपति दीदी पात्रता",
    "स्वयं सहायता समूह लोन"
  ],
  "metaDescription_en": "Lakhpati Didi is a DAY-NRLM livelihood initiative, not a cash scheme: ₹1 lakh income target, SHG identification rules, CIF and ₹20 lakh group loans, and how to join.",
  "metaDescription_hi": "लखपति दीदी योजना DAY-NRLM की आजीविका पहल है, नकद योजना नहीं: ₹1 लाख आय लक्ष्य, SHG पहचान की शर्तें, CIF और ₹20 लाख तक समूह ऋण, और जुड़ने का तरीका।"
},

{
  "id": "up-kanya-sumangala-yojana",
  "slug": "up-mukhyamantri-kanya-sumangala-yojana",
  "title_en": "UP Kanya Sumangala Yojana: ₹25,000 in 6 Instalments, Status and Dates",
  "seoTitle_en": "UP Kanya Sumangala Yojana: ₹25,000 in 6 Instalments & Status",
  "title_hi": "कन्या सुमंगला योजना: पैसा कब आएगा, किस्त और स्टेटस कैसे देखें",
  "seoTitle_hi": "कन्या सुमंगला योजना 2026: ₹25,000 की 6 किस्तें, पैसा कब आएगा व स्टेटस चेक",
  "shortTitle_en": "UP Kanya Sumangala Yojana (₹25k MKSY)",
  "shortTitle_hi": "कन्या सुमंगला योजना (UP ₹25,000)",
  "category": "women",
  "state": "uttar-pradesh",
  "stateLabel_en": "Uttar Pradesh State Scheme",
  "stateLabel_hi": "उत्तर प्रदेश राज्य योजना",
  "status": "Active",
  "lastVerified": "November 2026",
  "benefitSummary_en": "Total financial grant of ₹25,000 (increased from ₹15,000) disbursed in 6 milestone stages from birth to graduation/diploma for the healthcare, nutrition, and higher education of daughters in Uttar Pradesh via mksy.up.gov.in.",
  "benefitSummary_hi": "उत्तर प्रदेश में बेटियों के जन्म से लेकर स्नातक/डिप्लोमा तक की पढ़ाई के लिए 6 महत्वपूर्ण चरणों में कुल ₹25,000 (पूर्व में ₹15,000) की सरकारी वित्तीय सहायता सीधे बैंक खाते में (डीबीटी)।",
  "benefitAmount_en": "Total ₹25,000 across 6 milestone stages (Birth to Graduation)",
  "benefitAmount_hi": "कुल ₹25,000 की वित्तीय सहायता (6 चरणों में जन्म से स्नातक तक)",
  "whoCanApply_en": "Permanent resident families of Uttar Pradesh with an annual income below ₹3,00,000 (maximum two biological or legally adopted daughters per household).",
  "whoCanApply_hi": "उत्तर प्रदेश के मूल निवासी परिवार जिनकी कुल वार्षिक आय ₹3 लाख से कम हो (प्रति परिवार अधिकतम 2 सगी या कानूनी रूप से गोद ली गई बेटियां)।",
  "applicationMode": "Online via Citizen Service Portal (mksy.up.gov.in)",
  "applicationMode_hi": "ऑनलाइन, mksy.up.gov.in पोर्टल से",
  "bannerImage": "/images/schemes/up-kanya-sumangala-yojana.webp",
  "whatIsThis_en": "Mukhyamantri Kanya Sumangala Yojana (MKSY) is the flagship conditional cash transfer initiative launched by the Women and Child Development Department, Government of Uttar Pradesh under Chief Minister Yogi Adityanath. Designed to prevent female foeticide, eliminate child marriage, and achieve universal secondary and higher education for girls, the government enhanced the total grant from ₹15,000 to ₹25,000. The funds are released directly to the bank account of the mother/father or the student in 6 milestone instalments as the child achieves critical developmental and educational benchmarks.",
  "whatIsThis_hi": "मुख्यमंत्री कन्या सुमंगला योजना (MKSY) उत्तर प्रदेश सरकार के महिला एवं बाल विकास विभाग द्वारा संचालित एक ऐतिहासिक सशर्त नकद हस्तांतरण (Conditional Cash Transfer) योजना है। इसका मुख्य उद्देश्य कन्या भ्रूण हत्या रोकना, बाल विवाह समाप्त करना, बेटियों के स्वास्थ्य व टीकाकरण को मजबूत बनाना और उच्च शिक्षा को बढ़ावा देना है। मुख्यमंत्री योगी आदित्यनाथ द्वारा इस योजना की कुल सहायता राशि ₹15,000 से बढ़ाकर ₹25,000 कर दी गई है। यह राशि जन्म से लेकर 12वीं/डिप्लोमा/स्नातक तक कुल 6 किस्तों में सीधे बैंक खाते में DBT के माध्यम से ट्रांसफर की जाती है।",
  "benefitsList_en": [
    "Stage 1 (At Birth): ₹5,000 one-time grant upon birth of the girl child (born on or after April 1, 2019; application within 6 months of birth).",
    "Stage 2 (Complete 1-Year Immunization): ₹2,000 upon complete vaccination within 1 year (BCG, OPV, DPT, Measles/MR, etc.; claim within 2 years of age).",
    "Stage 3 (Class 1 Admission): ₹3,000 upon taking formal admission into Class 1 in any recognized primary school.",
    "Stage 4 (Class 6 Admission): ₹3,000 upon admission into Class 6 in a recognized upper primary/middle school.",
    "Stage 5 (Class 9 Admission): ₹5,000 upon enrolling in Class 9 in a recognized secondary/high school.",
    "Stage 6 (Graduation / 2-Year Diploma): ₹7,000 upon passing Class 12 and taking admission in a minimum 2-year undergraduate degree or polytechnic/ITI diploma.",
    "Universal Direct Benefit Transfer: 100% funds transferred directly via PFMS into beneficiary's verified bank account without intermediaries."
  ],
  "benefitsList_hi": [
    "प्रथम चरण (जन्म के समय): बालिका के जन्म पर ₹5,000 की एकमुश्त सहायता (1 अप्रैल 2019 के बाद जन्मी बेटियां; जन्म के 6 माह के भीतर आवेदन)।",
    "द्वितीय चरण (1 वर्ष पर पूर्ण टीकाकरण): 1 वर्ष की आयु तक पूर्ण टीकाकरण (BCG, OPV, हेपेटाइटिस, पेंटावेलेंट, मीजल्स आदि) पर ₹2,000।",
    "तृतीय चरण (कक्षा 1 में प्रवेश): किसी भी मान्यता प्राप्त प्राथमिक विद्यालय में कक्षा 1 में विधिवत दाखिला लेने पर ₹3,000।",
    "चतुर्थ चरण (कक्षा 6 में प्रवेश): मान्यता प्राप्त जूनियर हाई स्कूल/मिडिल स्कूल में कक्षा 6 में प्रवेश लेने पर ₹3,000।",
    "पंचम चरण (कक्षा 9 में प्रवेश): हाई स्कूल/माध्यमिक विद्यालय में कक्षा 9 में नामांकन कराने पर ₹5,000।",
    "छठा चरण (स्नातक / 2 वर्षीय डिप्लोमा में दाखिला): 12वीं पास करके किसी मान्यता प्राप्त कॉलेज/विश्वविद्यालय में स्नातक अथवा कम से कम 2 वर्षीय डिप्लोमा कोर्स में प्रवेश पर ₹7,000।",
    "100% डीबीटी (DBT) भुगतान: बिना किसी बिचौलिए के PFMS प्रणाली द्वारा राशि सीधे लाभार्थी के बैंक खाते में सुरक्षित ट्रांसफर।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Permanent resident of Uttar Pradesh holding valid Domicile / Niwas Praman Patra.",
      "Family's gross annual income from all sources must not exceed ₹3,00,000 (verified by Tehsildar income certificate).",
      "Maximum two daughters per household are eligible.",
      "Exception 1 (Twins): If second childbirth results in twin daughters, all three daughters are eligible.",
      "Exception 2 (Adoption): Legally adopted orphan daughters (with legal court adoption decree) are fully eligible within the two-child ceiling.",
      "Active bank account with Aadhaar DBT seeding (Mother/Father's account for Stages 1-4; Student's single or joint account for Stages 5-6)."
    ],
    "eligibleIf_hi": [
      "उत्तर प्रदेश का स्थायी निवासी होना और वैध निवास प्रमाण पत्र होना अनिवार्य।",
      "परिवार की सभी स्रोतों से कुल वार्षिक आय ₹3,00,000 (₹3 लाख) से अधिक नहीं होनी चाहिए (तहसीलदार द्वारा निर्गत आय प्रमाण पत्र मान्य)।",
      "एक परिवार से अधिकतम 2 सगी बालिकाओं को ही इस योजना का लाभ मिल सकता है।",
      "जुड़वां बहनों का अपवाद: यदि पहली संतान बेटी है और दूसरी डिलीवरी में जुड़वां बेटियां पैदा होती हैं, तो तीनों बेटियों को पूरा लाभ मिलेगा।",
      "कानूनी रूप से गोद ली गई बालिका: यदि परिवार ने विधिवत न्यायालय के आदेश द्वारा अनाथ बेटी को गोद लिया है, तो वह भी इस योजना की पूर्ण पात्र है।",
      "बैंक खाते में आधार सीडिंग और NPCI डीबीटी सक्रिय होना अनिवार्य (चरण 1-4 हेतु माता/पिता का खाता; चरण 5-6 हेतु बालिका का एकल या संयुक्त खाता)।"
    ],
    "notEligibleIf_en": [
      "Families with annual household income exceeding ₹3,00,000.",
      "Permanent residents of other states living temporarily in UP without permanent domicile.",
      "Third biological daughter born where the twin exemption does not apply.",
      "Non-recognized private schools/coaching centers where formal board enrollment does not exist.",
      "Bank accounts without Aadhaar NPCI seeding or out-of-state bank branches."
    ],
    "notEligibleIf_hi": [
      "परिवार की कुल वार्षिक आय ₹3,00,000 से अधिक होना।",
      "उत्तर प्रदेश के बाहर के स्थायी निवासी।",
      "परिवार की तीसरी संतान (जुड़वां बहनों के अपवाद को छोड़कर)।",
      "गैर-मान्यता प्राप्त शिक्षण संस्थान जहां विधिवत यू-डाइस (UDISE) कोड या बोर्ड पंजीकरण न हो।",
      "बैंक खाते में NPCI आधार सीडिंग न होना या उत्तर प्रदेश से बाहर की बैंक शाखाओं में खाता होना।"
    ]
  },
  "requiredDocuments_en": [
    "Birth Certificate of the girl child (issued by Municipal Corporation / Gram Panchayat / Registrar)",
    "Uttar Pradesh Permanent Residence Certificate (निवास प्रमाण पत्र - issued by Tehsildar / SDO)",
    "Family Income Certificate (सालाना आय ₹3 लाख से कम - issued by competent authority)",
    "Aadhaar Card of the girl child (mandatory for school stages) and Parents' Aadhaar Cards",
    "Mother's / Father's / Girl's Bank Account Passbook (Showing Account No., Branch Name, and IFSC)",
    "Self-Declaration / Affidavit Format (निर्धारित प्रारूप में अभिभावक का स्व-घोषणा पत्र)",
    "Stage-specific Proof: Complete Immunization / MCP Card (Stage 2), Admission Certificate / UDISE Fees Receipt (Stages 3, 4, 5), 12th Marksheet & College Admission Receipt / Identity Card (Stage 6)",
    "Recent joint photograph of the girl child with mother/father"
  ],
  "requiredDocuments_hi": [
    "बालिका का जन्म प्रमाण पत्र (नगर निगम / ग्राम पंचायत / रजिस्ट्रार द्वारा निर्गत)",
    "उत्तर प्रदेश का स्थायी निवास प्रमाण पत्र (तहसीलदार / उपजिलाधिकारी द्वारा जारी)",
    "परिवार का आय प्रमाण पत्र (सालाना आय ₹3 लाख से कम, 3 वर्ष से अधिक पुराना न हो)",
    "बालिका का आधार कार्ड (स्कूल चरणों हेतु) तथा माता व पिता दोनों का आधार कार्ड",
    "बैंक पासबुक की छायाप्रति (जिसमें खाता संख्या, बैंक शाखा व IFSC कोड स्पष्ट हो)",
    "निर्धारित प्रारूप में अभिभावक का स्व-घोषणा / शपथ पत्र (Affidavit Format)",
    "चरणवार शैक्षणिक प्रमाण पत्र: टीकाकरण कार्ड/MCP कार्ड (चरण 2 हेतु), स्कूल प्रवेश प्रमाण पत्र व फीस रसीद (चरण 3, 4, 5 हेतु), 12वीं मार्कशीट व कॉलेज एडमिशन रसीद/आईडी कार्ड (चरण 6 हेतु)",
    "बालिका की माता/पिता के साथ संयुक्त नवीनतम पासपोर्ट साइज फोटो"
  ],
  "howToApply_en": [
    "Step 1: Citizen Registration on MKSY Portal: Visit mksy.up.gov.in and click on 'Citizen Service Portal (Apply Here)'. Read terms, accept declaration, and register with applicant's name, mobile number, and relation to girl child.",
    "Step 2: Generate Login Credentials: Enter OTP sent to registered mobile number to generate your unique Login ID and Password.",
    "Step 3: Add Beneficiary Girl Child Profile: Log in with credentials, navigate to 'Add Beneficiary', enter girl's details (Name, DOB, Aadhaar, Bank account IFSC & A/c), and upload family joint photo.",
    "Step 4: Select Applicable Milestone Stage (Stages 1 to 6): Choose the specific stage based on eligibility (e.g., Stage 1 for newborn, Stage 3 for Class 1, Stage 6 for Degree/Diploma). Upload stage-specific certificates (Birth, Vaccine card, School admission receipt).",
    "Step 5: Upload Affidavit & Domicile: Attach signed Self-Declaration/Affidavit form and valid income certificate, then click 'Submit Application'.",
    "Step 6: Multilevel Department Verification: Application is reviewed and approved by Block Development Officer (BDO) / Sub-Divisional Magistrate (SDM) -> District Probation Officer (DPO) -> Fund disbursement directly to bank account via DBT."
  ],
  "howToApply_hi": [
    "चरण 1: MKSY पोर्टल पर नया पंजीकरण: आधिकारिक वेबसाइट mksy.up.gov.in पर जाएं और 'नागरिक सेवा पोर्टल (यहां आवेदन करें)' पर क्लिक करें। दिशा-निर्देश पढ़कर सहमति दें और आवेदक का नाम, मोबाइल नंबर व बालिका से संबंध दर्ज करें।",
    "चरण 2: लॉगिन आईडी व पासवर्ड बनाएं: मोबाइल पर प्राप्त 6 अंकों का OTP दर्ज करें और अपना लॉगिन आईडी व पासवर्ड सुरक्षित बनाएं।",
    "चरण 3: लाभार्थी बालिका (Beneficiary) का विवरण जोड़ें: यूजर आईडी और पासवर्ड से लॉगिन करें। 'Add Beneficiary' पर क्लिक करके बेटी का नाम, जन्मतिथि, आधार नंबर, बैंक खाता (IFSC व A/c) और परिवार की संयुक्त फोटो अपलोड करें।",
    "चरण 4: संबंधित किस्त/चरण (Stage 1 से 6) का चयन करें: अपनी बेटी की वर्तमान स्थिति के अनुसार सही चरण चुनें (जैसे जन्म पर Stage 1, पहली कक्षा पर Stage 3, स्नातक पर Stage 6)। संबंधित शैक्षणिक प्रमाण पत्र (जैसे फीस रसीद या टीका कार्ड) अपलोड करें।",
    "चरण 5: शपथ पत्र व आय प्रमाण पत्र अपलोड करें: निर्धारित स्व-घोषणा/शपथ पत्र (Affidavit) तथा वैध आय प्रमाण पत्र संलग्न कर 'Submit Application' पर क्लिक करें।",
    "चरण 6: ब्लॉक, एसडीएम व जिला स्तर पर सत्यापन: फॉर्म खंड विकास अधिकारी (BDO) / एसडीएम (SDM) स्तर से सत्यापित होकर जिला प्रोबेशन अधिकारी (DPO) के पास जाता है। स्वीकृति मिलते ही किस्त की राशि सीधे बैंक खाते में ट्रांसफर हो जाती है।"
  ],
  "statusCheckGuide_en": "Open mksy.up.gov.in -> Click 'Citizen Service Portal' -> Log in with your Login ID, Password, and Captcha code. Click on 'Application Status' to view stage-wise tracking. Key statuses decoded: 1) 'Pending at BDO / SDM': Local verification of income and domicile in progress. 2) 'Pending at DPO': File forwarded to District Probation Officer for final financial clearance. 3) 'Approved by DPO / Payment in Process': Sanction order issued; funds initiated via PFMS. 4) 'Query / Objection Raised': Officer has requested document re-upload (e.g., clear school receipt or updated income certificate); click 'Modify/Clarify' to resolve.",
  "statusCheckGuide_hi": "mksy.up.gov.in पोर्टल पर जाएं -> 'नागरिक सेवा पोर्टल' पर क्लिक करें -> अपनी लॉगिन आईडी, पासवर्ड और कैप्चा कोड डालकर लॉगिन करें। मेन्यू में 'Application Status' पर क्लिक करें। स्टेटस कोड के अर्थ: 1) 'Pending at BDO / SDM': ब्लॉक विकास अधिकारी या तहसील स्तर पर आय व निवास का सत्यापन चल रहा है। 2) 'Pending at DPO': जिला प्रोबेशन अधिकारी के पास अंतिम वित्तीय अनुमोदन हेतु लंबित है। 3) 'Approved by DPO / Payment in Process': जिला स्तर से स्वीकृति मिल चुकी है, PFMS द्वारा पैसा खाते में भेजा जा रहा है। 4) 'Query / Objection Raised': अधिकारी ने किसी दस्तावेज पर आपत्ति लगाई है (जैसे अस्पष्ट रसीद या पुराना आय प्रमाण पत्र); लॉगिन करके 'Modify' पर जाकर नया दस्तावेज अपलोड करें।",
  "officialStatusUrl": "https://mksy.up.gov.in",
  "commonProblems_en": [
    {
      "problem": "Application stuck at 'Pending at BDO / SDM' for several months",
      "solution": "Physical verification by lekhpal/gram pradhan or heavy pendency at block level causes this delay. Visit your block development office (BDO) or Tehsil SDM office with your application printout, Aadhaar, and original income certificate to fast-track verification."
    },
    {
      "problem": "Confusion over Bank Account Rule: Whose passbook should be uploaded?",
      "solution": "For Stages 1 through 4 (Birth, Vaccine, Class 1, Class 6), the mother's bank account is preferred (father's account permitted if mother is deceased). For Stages 5 and 6 (Class 9 and Graduation/Diploma), the bank account MUST be opened in the name of the girl child (either single or joint with mother/father)."
    },
    {
      "problem": "Affidavit (शपथ पत्र) Format Rejection on MKSY portal",
      "solution": "Parents often submit a generic court stamp paper. MKSY has a standardized self-declaration format available directly on the mksy.up.gov.in portal. It only requires the parent's signature, Aadhaar details, and declaration of having not more than two daughters; an expensive notary stamp is not mandatory unless specifically queried by the DPO."
    },
    {
      "problem": "Application rejected due to expired Income Certificate (आय प्रमाण पत्र)",
      "solution": "In Uttar Pradesh, Tehsildar income certificates are legally valid for exactly 3 years from issuance date. If your certificate is older than 3 years, obtain a new digital certificate from edistrict.up.gov.in and update it in your MKSY beneficiary profile before applying for the next stage."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "महीनों से आवेदन 'Pending at BDO / SDM' पर अटका रहना",
      "solution": "ब्लॉक स्तर पर लेखपाल या ग्राम विकास अधिकारी द्वारा स्थलीय सत्यापन में देरी के कारण ऐसा होता है। अपने आवेदन पत्र का प्रिंटआउट, आधार कार्ड और मूल आय प्रमाण पत्र लेकर संबंधित विकास खंड कार्यालय (BDO) अथवा तहसील के एसडीएम कार्यालय में संपर्क करें ताकि वेरिफिकेशन तुरंत पूरा हो सके।"
    },
    {
      "problem": "बैंक खाते को लेकर संशय: माता, पिता या बेटी किसका खाता अपलोड करें?",
      "solution": "चरण 1 से 4 (जन्म से कक्षा 6 तक) में माता का बैंक खाता सबसे प्राथमिकता पर रखा जाता है (माता के न होने पर पिता का खाता मान्य)। लेकिन चरण 5 और 6 (कक्षा 9 तथा 12वीं/स्नातक) में बैंक खाता अनिवार्य रूप से बालिका के नाम पर (एकल खाता या माता-पिता के साथ संयुक्त) होना चाहिए।"
    },
    {
      "problem": "शपथ पत्र (Affidavit / Self Declaration) रिजेक्ट होना",
      "solution": "कई अभिभावक कचहरी से गलत प्रारूप का स्टाम्प पेपर लगा देते हैं। कन्या सुमंगला योजना का आधिकारिक स्व-घोषणा प्रारूप mksy.up.gov.in पोर्टल पर उपलब्ध है। इसमें केवल अभिभावक के हस्ताक्षर, आधार संख्या और परिवार में 2 से अधिक बेटियां न होने की घोषणा भरनी होती है; महंगे नोटरी स्टाम्प की आवश्यकता नहीं होती।"
    },
    {
      "problem": "पुराने आय प्रमाण पत्र के कारण आवेदन निरस्त (Rejected) होना",
      "solution": "उत्तर प्रदेश में तहसीलदार द्वारा जारी आय प्रमाण पत्र जारी होने की तिथि से केवल 3 वर्ष तक वैध होता है। यदि आपका प्रमाण पत्र 3 वर्ष से अधिक पुराना है, तो edistrict.up.gov.in या जनसेवा केंद्र से नया डिजिटल आय प्रमाण पत्र बनवाएं और पोर्टल पर अपलोड करें।"
    }
  ],
  "faqs_en": [
    {
      "q": "What is the newly revised financial assistance under UP Kanya Sumangala Yojana?",
      "a": "The Uttar Pradesh Government has officially increased the total assistance from ₹15,000 to ₹25,000 across 6 milestone stages: Stage 1 (Birth) ₹5,000, Stage 2 (Vaccine) ₹2,000, Stage 3 (Class 1) ₹3,000, Stage 4 (Class 6) ₹3,000, Stage 5 (Class 9) ₹5,000, and Stage 6 (Graduation/Diploma) ₹7,000."
    },
    {
      "q": "Can a family apply for Kanya Sumangala Yojana if they already have sons?",
      "a": "Yes! The restriction is on the number of daughters—a maximum of two daughters per family are eligible, irrespective of the number of male children."
    },
    {
      "q": "What should parents do if twin daughters are born in the second childbirth?",
      "a": "Under special rules of MKSY, if a family has an elder daughter and the second pregnancy results in twin daughters, all three daughters are fully eligible to receive the entire ₹25,000 grant."
    },
    {
      "q": "Is an expensive judicial stamp paper mandatory for the Kanya Sumangala affidavit?",
      "a": "No. The department accepts a standard Self-Declaration (स्व-प्रमाणित घोषणा पत्र) on plain paper signed by parents/guardians stating family income, residence, and number of children as per the official portal format."
    },
    {
      "q": "Can girls studying in private schools or private colleges receive the grant?",
      "a": "Yes! The school or college can be private or government, provided it is recognized by the state education department/board or university and possesses a valid U-DISE / AISHE code."
    },
    {
      "q": "What is the family income limit for Kanya Sumangala Yojana in UP?",
      "a": "The maximum annual family income from all sources must not exceed ₹3,00,000 (Three Lakh Rupees), verified via a digital certificate from the Tehsildar."
    },
    {
      "q": "If a girl child missed applying at birth, can she apply directly for Class 1, 6, 9, or College?",
      "a": "Yes, absolutely! Each milestone stage has an independent application window. If you missed Stage 1 or 2, you can directly register and claim Stage 3 (Class 1), Stage 4 (Class 6), Stage 5 (Class 9), or Stage 6 (Graduation/Diploma) whenever the girl attains that educational level."
    },
    {
      "q": "How can I recover my forgotten Login ID or Password on mksy.up.gov.in?",
      "a": "Go to mksy.up.gov.in -> 'Citizen Service Portal' -> click 'Forgot User ID' or 'Forgot Password'. Enter your registered mobile number and captcha to receive an OTP and reset your credentials instantly."
    }
  ],
  "faqs_hi": [
    {
      "q": "मुख्यमंत्री कन्या सुमंगला योजना की नई संशोधित राशि कितनी है?",
      "a": "उत्तर प्रदेश सरकार ने इस योजना की कुल सहायता राशि ₹15,000 से बढ़ाकर ₹25,000 कर दी है: प्रथम चरण (जन्म) ₹5,000, द्वितीय चरण (टीकाकरण) ₹2,000, तृतीय चरण (कक्षा 1) ₹3,000, चतुर्थ चरण (कक्षा 6) ₹3,000, पंचम चरण (कक्षा 9) ₹5,000, और छठा चरण (स्नातक/डिप्लोमा) ₹7,000।"
    },
    {
      "q": "यदि परिवार में पहले से बेटा है, तो क्या बेटियों को कन्या सुमंगला का लाभ मिलेगा?",
      "a": "हाँ, बिल्कुल! नियम केवल बेटियों की संख्या पर है—एक परिवार से अधिकतम दो बेटियों को लाभ मिल सकता है, चाहे परिवार में कितने भी बेटे हों।"
    },
    {
      "q": "यदि दूसरी डिलीवरी में जुड़वां बेटियां पैदा हों, तो क्या नियम है?",
      "a": "विशेष नियम के तहत, यदि पहली संतान बेटी है और दूसरी डिलीवरी में जुड़वां बेटियां जन्म लेती हैं, तो तीनों बेटियों को अलग-अलग पूरी ₹25,000 की सहायता राशि मिलेगी।"
    },
    {
      "q": "क्या कन्या सुमंगला के शपथ पत्र (Affidavit) के लिए महंगा स्टाम्प पेपर जरूरी है?",
      "a": "नहीं। विभाग की आधिकारिक वेबसाइट पर उपलब्ध निर्धारित प्रारूप में सादे कागज पर अभिभावक के हस्ताक्षरयुक्त स्व-घोषणा पत्र (Self Declaration) पूरी तरह मान्य है। महंगे नोटरी स्टाम्प की जरूरत नहीं होती।"
    },
    {
      "q": "क्या प्राइवेट स्कूल या प्राइवेट कॉलेज में पढ़ने वाली छात्राएं भी पात्र हैं?",
      "a": "हाँ! स्कूल या कॉलेज सरकारी हो या प्राइवेट, बस वह संबंधित शिक्षा बोर्ड या विश्वविद्यालय से मान्यता प्राप्त होना चाहिए और उसका वैध U-DISE अथवा कॉलेज कोड होना चाहिए।"
    },
    {
      "q": "कन्या सुमंगला योजना में पारिवारिक वार्षिक आय की अधिकतम सीमा क्या है?",
      "a": "परिवार की सभी स्रोतों से कुल वार्षिक आय ₹3,00,000 (तीन लाख रुपये) से अधिक नहीं होनी चाहिए, जिसे तहसीलदार द्वारा जारी आय प्रमाण पत्र से प्रमाणित किया जाता है।"
    },
    {
      "q": "अगर जन्म के समय आवेदन छूट गया हो, तो क्या कक्षा 1, 6, 9 या कॉलेज में सीधे आवेदन कर सकते हैं?",
      "a": "हाँ! योजना के सभी 6 चरणों का आवेदन स्वतंत्र (Independent) होता है। यदि जन्म या टीकाकरण का लाभ छूट भी गया हो, तो जैसे ही बेटी कक्षा 1, 6, 9 या स्नातक/डिप्लोमा में प्रवेश लेती है, आप सीधे उस चरण का लाभ ले सकते हैं।"
    },
    {
      "q": "mksy.up.gov.in पर लॉगिन आईडी या पासवर्ड भूल जाने पर क्या करें?",
      "a": "पोर्टल पर जाएं -> 'नागरिक सेवा पोर्टल' पर क्लिक करें -> 'Forgot User ID' या 'Forgot Password' चुनें। अपना पंजीकृत मोबाइल नंबर दर्ज करें; मोबाइल पर OTP आएगा जिसके जरिए आप तुरंत नया पासवर्ड सेट कर सकते हैं।"
    }
  ],
  "officialSources": [
    {
      "name": "Women and Child Development Department",
      "authority": "Government of Uttar Pradesh",
      "url": "https://mksy.up.gov.in",
      "verificationDate": "November 2026"
    },
    {
      "name": "Citizen Service Portal (MKSY)",
      "authority": "NIC Uttar Pradesh State Centre",
      "url": "https://mksy.up.gov.in/mksy/index.php",
      "verificationDate": "November 2026"
    }
  ],
  "keywords": [
    "kanya sumangala yojana",
    "mukhyamantri kanya sumangala yojana",
    "mksyup",
    "sumangala yojana",
    "kanya sumangala yojana up",
    "mksy up gov in",
    "mksy up gov in login",
    "sumangala kanya yojana",
    "sumangla kanya yojana",
    "kanya sumangala yojana online apply",
    "kanya sumangala yojana status check",
    "kanya sumangala yojana 25000",
    "kanya sumangala yojana status check online by application number",
    "mksy citizen service portal",
    "kanya sumangala yojana me kitna paisa milta hai",
    "kanya sumangala yojana eligibility",
    "kanya sumangala yojana documents required",
    "kanya sumangala yojana affidavit format pdf",
    "kanya sumangala yojana apply online 2026",
    "kanya sumangala yojana form pdf download",
    "kanya sumangala yojana me aavedan kaise kare",
    "kanya sumangala yojana 6 kiste details",
    "kanya sumangala yojana login id password",
    "kanya sumangala yojana helpline number",
    "kanya sumangala yojana income limit",
    "kanya sumangala yojana bank passbook rule",
    "kanya sumangala yojana payment status check",
    "kanya sumangala yojana pending at bdo sdm solution",
    "kanya sumangala yojana correction kaise kare",
    "mukhyamantri kanya sumangala yojana list kaise dekhe",
    "pradhan mantri sumangala yojana",
    "pradhanmantri kanya sumangala yojana",
    "sukanya sumangala yojana",
    "sumangala samriddhi yojana",
    "sumangala yojana online form",
    "uttar pradesh kanya yojana",
    "मुख्यमंत्री कन्या सुमंगला योजना",
    "कन्या सुमंगला योजना उत्तर प्रदेश",
    "कन्या सुमंगला योजना स्टेटस चेक",
    "कन्या सुमंगला योजना 25000 ऑनलाइन आवेदन",
    "कन्या सुमंगला योजना का पैसा कब आएगा",
    "कन्या सुमंगला योजना में दस्तावेज क्या क्या लगेंगे",
    "कन्या सुमंगला योजना की किस्त कैसे चेक करें",
    "कन्या सुमंगला योजना शपथ पत्र प्रारूप pdf",
    "कन्या सुमंगला योजना 6 किस्त विवरण"
  ],
  "metaDescription_en": "From birth to graduation, your daughter can get ₹25,000 in 6 instalments. See when each one is paid, how to check a stuck payment, and the mistakes that delay it.",
  "metaDescription_hi": "बेटी के जन्म से ग्रेजुएशन तक ₹25,000 — 6 किस्तें किस स्टेज पर मिलती हैं? पैसा कब आएगा, स्टेटस कैसे देखें और वो आम गलतियां जो किस्त रोक देती हैं।"
},

{
  "id": "maharashtra-ladki-bahin",
  "slug": "maharashtra-ladki-bahin-yojana",
  "title_en": "Majhi Ladki Bahin Yojana Maharashtra – ₹1,500 Monthly Installment, Status Check Online, List, Hamipatra & Nari Shakti Doot App",
    "seoTitle_en": "Majhi Ladki Bahin Yojana: ₹1,500 Status, List & Apply",
  "title_hi": "मुख्यमंत्री माझी लाडकी बहीण योजना महाराष्ट्र – ₹1500 हप्ता स्टेटस, लाडकी बहीण यादी, हमीपत्र PDF, नारी शक्ती दूत ॲप व अर्ज",
    "seoTitle_hi": "माझी लाडकी बहीण योजना: ₹1500 हप्ता स्टेटस, यादी व अर्ज",
  "shortTitle_en": "Majhi Ladki Bahin (Maharashtra ₹1,500)",
  "shortTitle_hi": "माझी लाडकी बहीण योजना (₹1,500)",
  "category": "women",
  "state": "maharashtra",
  "stateLabel_en": "Maharashtra State Scheme",
  "stateLabel_hi": "महाराष्ट्र राज्य योजना",
  "status": "Active",
  "lastVerified": "November 2026",
  "benefitSummary_en": "Direct monthly financial grant of ₹1,500 (total ₹18,000 annually) transferred via DBT into Aadhaar-linked bank accounts of women aged 21 to 65 in Maharashtra through ladkibahin.maharashtra.gov.in and Nari Shakti Doot App.",
  "benefitSummary_hi": "महाराष्ट्र की 21 से 65 वर्ष की महिलाओं को प्रति माह ₹1,500 की सीधी आर्थिक सहायता (सालाना ₹18,000)। ladkibahin.maharashtra.gov.in व नारी शक्ती दूत ॲप के माध्यम से आधार लिंक बैंक खाते में डीबीटी (DBT)।",
  "benefitAmount_en": "₹1,500 per month (₹18,000 annually via DBT)",
  "benefitAmount_hi": "₹1,500 प्रति माह (सालाना ₹18,000 डीबीटी द्वारा)",
  "whoCanApply_en": "Permanent resident women of Maharashtra aged 21 to 65 years from families holding Yellow/Orange ration cards or annual income up to ₹2.5 Lakh.",
  "whoCanApply_hi": "महाराष्ट्र की स्थायी निवासी महिलाएं (21 से 65 वर्ष) जिनके परिवार के पास पीला या केसरी राशन कार्ड हो अथवा वार्षिक आय ₹2.5 लाख तक हो।",
  "applicationMode": "Online via ladkibahin.maharashtra.gov.in or Nari Shakti Doot Mobile App",
  "applicationMode_hi": "ऑनलाइन ladkibahin.maharashtra.gov.in से या नारी शक्ति दूत मोबाइल ऐप से",
  "bannerImage": "/images/schemes/maharashtra-ladki-bahin.webp",
  "whatIsThis_en": "Mukhyamantri Majhi Ladki Bahin Yojana is Maharashtra's landmark direct benefit transfer (DBT) welfare initiative launched by the Women and Child Development Department. Providing unconditional financial security of ₹1,500 per month directly into bank accounts, the scheme covers married, unmarried, widowed, divorced, deserted, and destitute women aged 21 to 65. The program aims to ensure nutritional self-reliance, emergency healthcare autonomy, and economic dignity for more than 2.3 crore women across urban and rural Maharashtra.",
  "whatIsThis_hi": "मुख्यमंत्री माझी लाडकी बहीण योजना महाराष्ट्र शासनाच्या महिला व बालविकास विभागाची अत्यंत क्रांतिकारी थेट लाभ हस्तांतरण (DBT) योजना आहे। या योजनेअंतर्गत 21 ते 65 वयोगटातील पात्र महिलांना दरमहा ₹1,500 (वार्षिक ₹18,000) थेट त्यांच्या आधार-लिंक्ड बँक खात्यात जमा केले जातात। ही योजना विवाहित, अविवाहित, विधवा, घटस्फोटित आणि निराधार महिलांना आर्थिक स्वावलंबन, आरोग्य आणि पोषण सुरक्षा प्रदान करण्यासाठी सुरू करण्यात आली आहे।",
  "benefitsList_en": [
    "₹1,500 Fixed Monthly Allowance: Deposited directly into Aadhaar-seeded bank accounts on a recurring monthly schedule (totaling ₹18,000 per year).",
    "Inclusive Coverage: Applicable to married, unmarried, widowed, divorced, abandoned, and destitute women.",
    "Ration Card Exemption for Income: Families holding Yellow or Orange Ration Cards do not need a separate Tehsildar income certificate.",
    "Simplified Digital Application: Paperless submission via the official portal ladkibahin.maharashtra.gov.in or the Nari Shakti Doot mobile application.",
    "No Intermediary / 100% Direct DBT: Cash transferred through RBI/PFMS directly, eliminating commission and corruption.",
    "Financial Security: Autonomous funds for personal medical expenses, nutrition, and domestic essentials without financial dependency."
  ],
  "benefitsList_hi": [
    "दरमहा ₹1,500 निश्चित आर्थिक सहाय्य: लाभार्थी महिलांच्या आधार-लिंक बँक खात्यात दर महिन्याला ₹1,500 थेट जमा (वार्षिक ₹18,000 ची मदत)।",
    "सर्वसमावेशक महिला वर्ग: विवाहित, अविवाहित, विधवा, घटस्फोटित, परित्यक्ता आणि निराधार महिला या योजनेसाठी पात्र।",
    "राशन कार्ड असणाऱ्यांना उत्पन्नाच्या दाखल्याची सूट: ज्या कुटुंबांकडे पिवळे (Yellow) किंवा केशरी (Orange) रेशन कार्ड आहे, त्यांना स्वतंत्र उत्पन्न प्रमाणपत्राची गरज नाही।",
    "सुलभ डिजिटल अर्ज प्रक्रिया: ladkibahin.maharashtra.gov.in पोर्टल अथवा 'नारी शक्ती दूत ॲप' (Nari Shakti Doot App) द्वारे मोबाईलवरून घरबसल्या अर्ज।",
    "100% डीबीटी (DBT) हस्तांतरण: कोणत्याही दलालाशिवाय थेट बँक खात्यात पैसे जमा, एसएमएस अलर्टची सुविधा।",
    "आरोग्य व पोषण सुरक्षा: महिलांना स्वतःच्या औषधोपचार, मुलांचे शिक्षण आणि घरगुती गरजांसाठी आर्थिक स्वातंत्र्य।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Permanent domicile resident of Maharashtra state.",
      "Women in the age bracket of 21 to 65 years (completed 21 years on the date of application).",
      "Family annual income from all sources must not exceed ₹2,50,000 (relaxed if holding Yellow/Orange Ration Card).",
      "Beneficiary must hold an active individual bank account in her own name with Aadhaar NPCI DBT mapping enabled.",
      "Eligible categories: Married women, unmarried adult girls (21+), widows, divorcees, deserted wives, and destitute single women.",
      "Family may own a two-wheeler, tractor, or small agricultural implement."
    ],
    "eligibleIf_hi": [
      "अर्जदार महिला अनिवार्यपणे महाराष्ट्र राज्याची कायमस्वरूपी रहिवासी असणे आवश्यक (अधिवास प्रमाणपत्र किंवा 15 वर्षांपूर्वीचे रेशन कार्ड/मतदार ओळखपत्र)।",
      "महिलेचे वय 21 ते 65 वर्षे पूर्ण असावे (अर्ज करण्याच्या दिनांकास 21 वर्षे पूर्ण आणि 65 वर्षांपेक्षा जास्त नसावे)।",
      "कुटुंबाचे सर्व मार्गांनी मिळणारे वार्षिक उत्पन्न ₹2,50,000 (अडीच लाख) पेक्षा जास्त नसावे (पिवळे/केशरी रेशन कार्ड असल्यास उत्पन्न दाखला आवश्यक नाही)।",
      "महिलेचे स्वतःच्या नावावर बँक खाते असावे आणि ते आधार क्रमांकाशी NPCI DBT द्वारे सक्रियपणे जोडलेले (Aadhaar Seeded) असावे।",
      "विवाहित, अविवाहित (21+ वय), विधवा, घटस्फोटित, परित्यक्ता आणि निराधार महिला या योजनेसाठी पूर्णपणे पात्र आहेत।",
      "कुटुंबाकडे दुचाकी (Two-wheeler) किंवा शेतीचा ट्रॅक्टर असल्यास अपात्र मानले जात नाही।"
    ],
    "notEligibleIf_en": [
      "Family annual income exceeds ₹2,50,000 (White Ration Card holders without income proof below ₹2.5L).",
      "Any member of the family is an active Income Tax payer.",
      "Any family member is a regular/permanent employee or pensioner in Central/State Government, PSU, or autonomous body.",
      "Family owns a four-wheeler light motor vehicle (car, jeep, SUV), excluding farm tractors.",
      "Beneficiary already receives ₹1,500 or more per month under Sanjay Gandhi Niradhar Yojana or other government pension schemes.",
      "Bank account has disabled NPCI Aadhaar DBT mapping or joint bank accounts with husband/relatives."
    ],
    "notEligibleIf_hi": [
      "कुटुंबाचे वार्षिक उत्पन्न ₹2.5 लाखांपेक्षा जास्त असणे (पांढरे रेशन कार्ड धारक ज्यांचे उत्पन्न ₹2.5 लाखांपेक्षा जास्त आहे)।",
      "कुटुंबातील कोणताही सदस्य आयकर (Income Tax) भरणारा असणे।",
      "कुटुंबातील कोणताही सदस्य नियमित/कायमस्वरूपी सरकारी नोकरीत असणे किंवा निवृत्तीवेतन (Pension) घेत असणे।",
      "कुटुंबाच्या नावावर चारचाकी वाहन (कार, जीप, एसयूव्ही) नोंदणीकृत असणे (शेतीसाठीचा ट्रॅक्टर वगळून)।",
      "महिला आधीपासूनच संजय गांधी निराधार योजना किंवा अन्य शासकीय पेन्शन योजनेतून ₹1,500 किंवा त्यापेक्षा जास्त मासिक लाभ घेत असल्यास।",
      "बँक खाते आधारशी NPCI लिंक नसणे किंवा पती/इतरांसोबतचे संयुक्त (Joint) बँक खाते असणे।"
    ]
  },
  "requiredDocuments_en": [
    "Aadhaar Card of the applicant woman (clear front and back copy with updated phone number)",
    "Maharashtra Domicile Certificate (अधिवास प्रमाणपत्र) OR 15-year-old Ration Card / Voter ID / School Leaving Certificate",
    "Yellow or Orange Ration Card copy (if available, waives separate income certificate) OR Competent Authority Income Certificate (below ₹2.5 Lakh)",
    "Active Bank Passbook copy (Showing Account Number, Beneficiary Name, and IFSC code; must be single account)",
    "Hamipatra (हमीपत्र - Self-Declaration Form) signed by the applicant woman",
    "Active Mobile Number registered with Aadhaar (for receiving OTP and SMS installment alerts)",
    "Passport-size colour photograph of the woman"
  ],
  "requiredDocuments_hi": [
    "1. अर्जदार महिलेचे आधार कार्ड (दोन्ही बाजूंची स्पष्ट प्रत, आधारशी मोबाईल नंबर जोडलेला असावा)",
    "2. महाराष्ट्र अधिवास प्रमाणपत्र (Domicile) किंवा 15 वर्षांपूर्वीचे रेशन कार्ड / मतदार ओळखपत्र / शाळा सोडल्याचा दाखला (TC)",
    "3. पिवळे (Yellow) किंवा केशरी (Orange) रेशन कार्ड (रेशन कार्ड असल्यास उत्पन्नाचा दाखला लागत नाही) किंवा अधिकृत ₹2.5 लाखांखालील उत्पन्न दाखला",
    "4. स्वतःच्या नावाचे बँक पासबुक (खाते क्रमांक, नाव आणि IFSC कोड स्पष्ट असावा, NPCI DBT सक्रिय असावे)",
    "5. स्वाक्षरी केलेले हमीपत्र (Hamipatra - Self Declaration Form)",
    "6. आधार लिंक असलेला चालू मोबाईल नंबर (ओटीपी व हप्ता जमा झाल्याचा एसएमएस मिळण्यासाठी)",
    "7. अर्जदार महिलेचा पासपोर्ट आकाराचा रंगीत फोटो"
  ],
  "howToApply_en": [
    "Step 1: Choose Application Mode: You can apply online through the official web portal (ladkibahin.maharashtra.gov.in), via the 'Nari Shakti Doot' mobile app, or offline at Anganwadi / CSC Seva Kendras.",
    "Step 2: Citizen Registration: On ladkibahin.maharashtra.gov.in, click 'Applicant Login' -> 'Create Account'. Enter full name, mobile number, district, taluka, village, and set password. Verify mobile with OTP.",
    "Step 3: Fill Scheme Application Form: Login to the portal. Enter Aadhaar number, verify demographic details. Enter bank account number and IFSC (ensure it is single account and Aadhaar seeded).",
    "Step 4: Upload Required Documents: Upload Aadhaar card copy, Yellow/Orange Ration Card (or Income Certificate), and domicile/residence proof.",
    "Step 5: Sign & Upload Hamipatra: Download Hamipatra (Self-Declaration), fill details, sign by hand, capture clear photo/PDF, and upload to the portal.",
    "Step 6: Submit & Track Status: Submit form and download the digital acknowledgment receipt with Application ID. Status can be tracked under 'Submitted Applications'."
  ],
  "howToApply_hi": [
    "चरण 1: अर्जाचा पर्याय निवडा: आपण ladkibahin.maharashtra.gov.in पोर्टलवरून, 'नारी शक्ती दूत' मोबाईल ॲपवरून किंवा जवळच्या अंगणवाडी केंद्र / सेतू केंद्र (CSC) वरून अर्ज करू शकता.",
    "चरण 2: पोर्टलवर नवीन नोंदणी: ladkibahin.maharashtra.gov.in वर जाऊन 'Applicant Login' वर क्लिक करा. 'Create Account' निवडून संपूर्ण नाव, मोबाईल नंबर, जिल्हा, तालुका आणि पासवर्ड सेट करा. मोबाईलवर आलेला OTP टाकून खाते सक्रिय करा.",
    "चरण 3: योजनेचा मुख्य अर्ज भरा: लॉगिन करून 'मुख्यमंत्री माझी लाडकी बहीण योजना अर्ज' वर क्लिक करा. आधार क्रमांक, वैयक्तिक माहिती आणि स्वतःचा बँक खाते क्रमांक व IFSC कोड भरा.",
    "चरण 4: आवश्यक कागदपत्रे अपलोड करा: आधार कार्ड, पिवळे/केशरी रेशन कार्ड (किंवा उत्पन्न प्रमाणपत्र) आणि अधिवास पुरावा अपलोड करा.",
    "चरण 5: हमीपत्र (Hamipatra) स्वाक्षरी करून अपलोड करा: हमीपत्र डाऊनलोड करा, माहिती भरा, स्वतःची स्वाक्षरी करा आणि मोबाईलने फोटो काढून पोर्टलवर अपलोड करा.",
    "चरण 6: अर्ज सबमिट करा व पोचपावती घ्या: अर्ज अंतिम सबमिट करा आणि ॲप्लिकेशन आयडी असलेली पोचपावती डाऊनलोड करा. 'Submitted Applications' मेन्यूमध्ये जाऊन अर्जाची स्थिती तपासा."
  ],
  "statusCheckGuide_en": "Visit ladkibahin.maharashtra.gov.in -> Click 'Applicant Login' -> Enter registered Mobile Number, Password, and Captcha -> Navigate to 'Submitted Applications' menu -> View stage status. Key statuses decoded: 1) 'Approved (मंजूर)': Your application has passed scrutiny and bank mapping is active; monthly ₹1,500 is credited on installment date. 2) 'Pending (प्रलंबित)': Scrutiny by Anganwadi/WCD committee in progress. 3) 'Disapproved / Rejected (नामंजूर)': Ineligible reason displayed (e.g., 4-wheeler, Aadhaar-bank mismatch, or outside MH domicile). 4) 'Edit Application': Allows re-uploading clear documents or corrected bank IFSC.",
  "statusCheckGuide_hi": "ladkibahin.maharashtra.gov.in पोर्टलवर जा -> 'Applicant Login' वर क्लिक करा -> नोंदणीकृत मोबाईल नंबर, पासवर्ड आणि कॅप्चा टाकून लॉगिन करा -> 'Submitted Applications' मेन्यूवर जा -> अर्जाची सद्यस्थिती तपासा. स्टेटसचे अर्थ: 1) 'Approved (मंजूर)': अर्ज मंजूर झाला आहे, दरमहा ₹1,500 हप्ता थेट बँकेत जमा होईल. 2) 'Pending (प्रलंबित)': अंगणवाडी सेविका/तालुका समिती स्तरावर अर्जाची छाननी सुरू आहे. 3) 'Rejected / Disapproved (नामंजूर)': अपात्रतेचे कारण (उदा. चारचाकी वाहन, बँकेत नाव मिसमॅच किंवा उत्पन्नाची मर्यादा) दाखवले जाते. 4) 'Edit': त्रुटी असल्यास दुरुस्ती करून पुन्हा हमीपत्र व कागदपत्रे अपलोड करण्याची संधी मिळते.",
  "officialStatusUrl": "https://ladkibahin.maharashtra.gov.in",
  "commonProblems_en": [
    {
      "problem": "Payment not received ('हप्ता जमा झाला नाही / ₹1,500 nahi aaya') despite Approved status",
      "solution": "This happens when the bank account has inactive NPCI Aadhaar DBT mapping. The fund is transferred via Aadhaar DBT, not standard IFSC account transfer. Visit your bank branch, submit an 'Aadhaar DBT Mandate Form' to link NPCI, and check status on the UIDAI/NPCI Aadhaar banking status portal."
    },
    {
      "problem": "Hamipatra (हमीपत्र) PDF: Where to download and what to write?",
      "solution": "Do NOT purchase expensive affidavit stamp papers. The standardized Hamipatra is a 1-page Marathi self-declaration stating family income is below ₹2.5 Lakh, no family member pays income tax, and no 4-wheeler is owned. Download the format from ladkibahin.maharashtra.gov.in, take a printout, fill details by hand, sign, take a photo, and upload."
    },
    {
      "problem": "Yellow or Orange Ration Card name mismatch with Aadhaar",
      "solution": "If the married woman's surname has changed after marriage, submit an affidavit or marriage certificate, or provide father's/husband's ration card where the name is mentioned. Ration card issuance prior to cut-off proves permanent Maharashtra residency."
    },
    {
      "problem": "Application stuck or Rejected due to Four-Wheeler (चारचाकी वाहन) in family",
      "solution": "The rules strictly prohibit 4-wheelers (cars, SUVs, taxis registered under family members' names). However, agricultural tractors are explicitly EXEMPTED. If an erroneous vehicle flag was raised for a tractor, upload tractor RC proof in the grievance window."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "अर्ज मंजूर (Approved) असूनही ₹1,500 हप्ता खात्यात जमा न होणे (पैसे न येण्याचे कारण)",
      "solution": "याचे 95% कारण बँकेत आधार NPCI डीबीटी (Aadhaar Seeding) सक्रिय नसणे हे असते. सरकारी पैसे खात्यात थेट आधार क्रमांकाद्वारे जमा होतात. त्वरित आपल्या बँकेच्या शाखेत जा, 'Aadhaar DBT Mandate Form' भरून द्या आणि बँकेला NPCI मॅपिंग सक्रिय करण्यास सांगा. बँक स्टेटस अपडेट होताच रखडलेले सर्व हप्ते खात्यात जमा होतात."
    },
    {
      "problem": "हमीपत्र (Hamipatra PDF) कुठून डाउनलोड करावे आणि त्यात काय भरावे?",
      "solution": "हमीपत्रासाठी कोणत्याही स्टॅम्प पेपरची गरज नाही. हे साधे 1 पानाचे स्व-घोषणापत्र आहे, ज्यामध्ये कुटुंबाचे उत्पन्न ₹2.5 लाखांपेक्षा कमी असणे, चारचाकी वाहन नसणे आणि आयकर न भरण्याची हमी दिली जाते. हे पोर्टलवरून मोफत डाउनलोड करा, त्यावर सही करा आणि मोबाईलने फोटो काढून अर्जात अपलोड करा."
    },
    {
      "problem": "लग्नानंतर नावात बदल झाल्यामुळे रेशन कार्ड किंवा आधारमध्ये नाव न जुळणे",
      "solution": "लग्नानंतर आडनाव बदलले असल्यास विवाह नोंदणी प्रमाणपत्र (Marriage Certificate) किंवा वडिलांच्या 15 वर्षांपूर्वीच्या रेशन कार्डचा पुरावा जोडावा. पिवळे किंवा केशरी रेशन कार्ड असेल तर वेगळा उत्पन्नाचा दाखला लागत नाही."
    },
    {
      "problem": "कुटुंबात चारचाकी वाहन (कार/जीप) असल्याचे कारण दाखवून अर्ज नामंजूर (Rejected) होणे",
      "solution": "योजनेच्या नियमानुसार कुटुंबाच्या नावावर चारचाकी हलकी वाहने (कार, जीप, टॅक्सी) असणाऱ्यांना लाभ मिळत नाही. परंतु, शेतीसाठी वापरला जाणारा ट्रॅक्टर (Tractor) यातून पूर्णपणे वगळण्यात आला आहे. ट्रॅक्टर असताना अर्ज बाद झाला असल्यास पोर्टलवर ग्रीव्हन्स टाकून ट्रॅक्टर आरसी बुक जोडावे."
    }
  ],
  "faqs_en": [
    {
      "q": "What is the monthly installment amount and schedule under Majhi Ladki Bahin Yojana?",
      "a": "Beneficiary women receive ₹1,500 per month (total ₹18,000 annually) deposited directly into their Aadhaar-linked bank accounts, typically between the 10th and 15th of each month."
    },
    {
      "q": "Is an Income Certificate compulsory if the family possesses a Yellow or Orange Ration Card?",
      "a": "No! Families possessing a Yellow (पिवळे) or Orange (केशरी) Ration Card are legally exempted from submitting a separate Tehsildar income certificate."
    },
    {
      "q": "Can unmarried adult girls (above 21 years) apply for this scheme?",
      "a": "Yes! Unmarried women aged 21 to 65 years living with their families are fully eligible, provided the total family annual income does not exceed ₹2.5 Lakh."
    },
    {
      "q": "What is the official website and mobile app to apply and check status?",
      "a": "The official web portal is ladkibahin.maharashtra.gov.in, and the official mobile application on Google Play Store is 'Nari Shakti Doot' developed by the Government of Maharashtra."
    },
    {
      "q": "Is a court notary stamp required for Hamipatra (हमीपत्र)?",
      "a": "No, absolutely not. The standard one-page Self-Declaration (स्व-घोषणापत्र / हमीपत्र) signed by the applicant on plain paper is 100% valid. No court stamp or lawyer notarization is necessary."
    },
    {
      "q": "If my application was rejected, can I edit and reapply?",
      "a": "Yes! Log in to ladkibahin.maharashtra.gov.in or the Nari Shakti Doot app, go to 'Submitted Applications', click 'Edit', rectify the objection (such as re-uploading clear bank passbook or corrected Hamipatra), and resubmit."
    },
    {
      "q": "Can women whose bank account is joint with their husband receive the ₹1,500 grant?",
      "a": "No. The scheme strictly requires an individual (single) savings bank account in the woman's own name with active Aadhaar NPCI DBT mapping."
    },
    {
      "q": "What is the family income limit and four-wheeler vehicle rule?",
      "a": "Total annual household income from all sources must be ₹2,50,000 or less. Families must not own personal four-wheelers (cars/jeeps), but agricultural tractors are specifically permitted."
    }
  ],
  "faqs_hi": [
    {
      "q": "माझी लाडकी बहीण योजनेचा हप्ता किती मिळतो आणि कधी जमा होतो?",
      "a": "पात्र महिलांना दरमहा ₹1,500 (वार्षिक ₹18,000) थेट आधार-लिंक बँक खात्यात दिले जातात. हा हप्ता दर महिन्याच्या 10 ते 15 तारखेच्या दरम्यान थेट बँक खात्यात डीबीटीद्वारे जमा होतो."
    },
    {
      "q": "पिवळे किंवा केशरी रेशन कार्ड असल्यास उत्पन्नाचा दाखला आवश्यक आहे का?",
      "a": "नाही! ज्या कुटुंबांकडे पिवळे (Yellow) किंवा केशरी (Orange) रेशन कार्ड आहे, त्यांना स्वतंत्र तहसीलदार उत्पन्न दाखला सादर करण्याची आवश्यकता नाही; रेशन कार्ड हीच उत्पन्नाची पावती मानली जाते."
    },
    {
      "q": "21 वर्षांवरील अविवाहित मुलींना या योजनेचा लाभ मिळू शकतो का?",
      "a": "होय! 21 ते 65 वयोगटातील अविवाहित तरुणी या योजनेसाठी पूर्णपणे पात्र आहेत, फक्त त्यांच्या कुटुंबाचे वार्षिक उत्पन्न ₹2.5 लाखांपेक्षा कमी असावे."
    },
    {
      "q": "ऑनलाइन अर्ज करण्यासाठी आणि स्टेटस तपासण्यासाठी अधिकृत वेबसाईट व ॲप कोणते?",
      "a": "अधिकृत वेबसाईट ladkibahin.maharashtra.gov.in ही आहे, आणि मोबाईलवरून अर्ज करण्यासाठी गुगल प्ले स्टोअरवर 'नारी शक्ती दूत' (Nari Shakti Doot) ॲप उपलब्ध आहे."
    },
    {
      "q": "हमीपत्रासाठी (Hamipatra) कोर्टाचा स्टॅम्प पेपर किंवा नोटरी लागते का?",
      "a": "नाही, अजिबात नाही! पोर्टलवर उपलब्ध असलेल्या साध्या 1 पानांच्या हमीपत्रावर (स्व-घोषणापत्र) स्वतःची सही करून फोटो अपलोड करणे पुरेसे आहे. स्टॅम्प पेपरची कोणतीही गरज नाही."
    },
    {
      "q": "अर्ज नामंजूर (Rejected) झाल्यास दुरुस्ती करून पुन्हा अर्ज कसा करावा?",
      "a": "पोर्टल किंवा नारी शक्ती दूत ॲपवर लॉगिन करून 'Submitted Applications' मध्ये जा. तेथे 'Edit' पर्याय निवडून ज्या त्रुटीमुळे अर्ज नाकारला गेला (उदा. बँक पासबुक किंवा हमीपत्र), ती कागदपत्रे पुन्हा स्पष्टपणे अपलोड करून अर्ज सबमिट करा."
    },
    {
      "q": "पतीसोबत संयुक्त (Joint) बँक खाते असल्यास ₹1,500 जमा होतील का?",
      "a": "नाही. शासनाच्या नियमानुसार महिलांचे स्वतःच्या नावावर स्वतंत्र (Single) बँक खाते असणे आणि ते आधार क्रमांकाशी NPCI लिंक असणे बंधनकारक आहे."
    },
    {
      "q": "कुटुंबाच्या उत्पन्नाची मर्यादा आणि चारचाकी वाहनाचा नियम काय आहे?",
      "a": "कुटुंबाचे वार्षिक उत्पन्न ₹2,50,000 पेक्षा कमी असावे. कुटुंबाच्या नावावर चारचाकी वाहन (कार/जीप) नसावे; मात्र शेतीसाठी वापरला जाणारा ट्रॅक्टर असल्यास अर्ज बाद केला जात नाही."
    }
  ],
  "officialSources": [
    {
      "name": "Women and Child Development Department",
      "authority": "Government of Maharashtra",
      "url": "https://ladkibahin.maharashtra.gov.in",
      "verificationDate": "November 2026"
    },
    {
      "name": "Nari Shakti Doot Application",
      "authority": "Government of Maharashtra",
      "url": "https://play.google.com/store/apps/details?id=com.cgd.narishakti",
      "verificationDate": "November 2026"
    }
  ],
  "keywords": [
    "ladkibahin maharashtra gov in",
    "ladki bahin yojana",
    "majhi ladki bahin yojana",
    "mukhyamantri majhi ladki bahin yojana",
    "ladki bahin yojana status check",
    "ladki bahin yojana status check online",
    "ladki bahin yojana list",
    "ladki bahin yojana list maharashtra",
    "ladki bahin yojana installment date",
    "ladki bahin yojana next installment date",
    "ladki bahin yojana payment status",
    "nari shakti doot app",
    "nari shakti doot app login",
    "ladki bahin yojana online apply",
    "ladki bahin yojana login",
    "ladki bahin yojana official website",
    "ladki bahin yojana hamipatra pdf download",
    "ladki bahin yojana eligibility criteria",
    "ladki bahin yojana documents required",
    "ladki bahin yojana rejected form re apply",
    "ladki bahin yojana bank account aadhaar link",
    "ladki bahin yojana 1500 nahi aaya to kya kare",
    "लाडकी बहीण योजना यादी 2026",
    "माझी लाडकी बहीण योजना",
    "मुख्यमंत्री माझी लाडकी बहीण योजना",
    "लाडकी बहीण योजना स्टेटस चेक",
    "लाडकी बहीण योजना पैसे कधी येणार",
    "लाडकी बहीण योजनेचा हप्ता कधी जमा होणार",
    "हमीपत्र pdf download",
    "नारी शक्ती दूत ॲप",
    "लाडकी बहीण योजना अपात्र यादी",
    "लाडकी बहीण योजना अर्ज कसा करावा",
    "लाडकी बहीण योजना नवीन अपडेट"
  ],
  "metaDescription_en": "Majhi Ladki Bahin Yojana Maharashtra 2026: Check ₹1,500 installment date, application status, beneficiary list, Hamipatra PDF download, and Nari Shakti Doot app login.",
  "metaDescription_hi": "मुख्यमंत्री माझी लाडकी बहीण योजना महाराष्ट्र 2026: ₹1500 मासिक हप्ता स्टेटस, लाडकी बहीण यादी 2026, हमीपत्र PDF डाऊनलोड, नारी शक्ती दूत ॲप लॉगिन व अर्ज प्रक्रिया।"
},

{
  "id": "pm-internship-scheme",
  "slug": "pm-internship-scheme-youth-employment",
  "title_en": "Prime Minister's Internship Scheme – Paid Internship in Top Companies",
    "seoTitle_en": "PM Internship Scheme: ₹9,000 a Month for Youth",
  "title_hi": "प्रधानमंत्री इंटर्नशिप योजना – शीर्ष कंपनियों में युवाओं हेतु सशुल्क इंटर्नशिप",
    "seoTitle_hi": "पीएम इंटर्नशिप योजना: युवाओं हेतु ₹9,000 मासिक",
  "shortTitle_en": "PM Internship Scheme",
  "shortTitle_hi": "पीएम इंटर्नशिप योजना",
  "category": "students",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "December 07, 2026",
  "benefitSummary_en": "Paid internship in top companies for 6 or 9 months with ₹9,000 monthly assistance (₹900 from the company + ₹8,100 government DBT), a ₹6,000 joining grant and insurance, open to ages 18 to 25.",
  "benefitSummary_hi": "शीर्ष कंपनियों में 6 या 9 महीने की सशुल्क इंटर्नशिप, ₹9,000 मासिक सहायता (₹900 कंपनी + ₹8,100 सरकारी डीबीटी), ₹6,000 जॉइनिंग ग्रांट और बीमा, आयु 18 से 25 वर्ष।",
  "benefitAmount_en": "₹9,000 monthly assistance + ₹6,000 one-time grant",
  "benefitAmount_hi": "₹9,000 प्रति माह सहायता + ₹6,000 एकमुश्त ग्रांट",
  "whoCanApply_en": "Indian youth aged 18 to 25 who have passed Class 10 or 12, or hold an ITI certificate, polytechnic diploma, graduation or post-graduation; final-year students with an institutional NOC.",
  "whoCanApply_hi": "18 से 25 वर्ष के भारतीय युवा जिन्होंने 10वीं या 12वीं, आईटीआई सर्टिफिकेट, पॉलिटेक्निक डिप्लोमा, स्नातक या परास्नातक पूरा किया हो; अंतिम वर्ष के विद्यार्थी संस्थान की एनओसी के साथ।",
  "applicationMode": "Online via pminternship.mca.gov.in portal",
  "applicationMode_hi": "ऑनलाइन, pminternship.mca.gov.in पोर्टल से",
    "bannerImage": "/images/schemes/pm-internship-scheme.webp",
    "secondaryImage": "/images/schemes/pm-internship-scheme-secondary.webp",
  "whatIsThis_en": "PM Internship Scheme is a pilot project of the Ministry of Corporate Affairs that places youth in companies for real work exposure with a monthly assistance of ₹9,000. It began in October 2024 and has been extended to December 2026 with a target of 1.10 lakh internship opportunities. Selection is done by the companies, at least half the tenure must be spent in actual work rather than classroom training, and there is no guarantee of a job at the end.",
  "whatIsThis_hi": "प्रधानमंत्री इंटर्नशिप योजना कॉर्पोरेट कार्य मंत्रालय का पायलट प्रोजेक्ट है, जो युवाओं को कंपनियों में वास्तविक कार्य अनुभव देता है और ₹9,000 मासिक सहायता देता है। यह अक्टूबर 2024 में शुरू हुई और दिसंबर 2026 तक बढ़ाई गई है, जिसमें 1.10 लाख इंटर्नशिप अवसरों का लक्ष्य है। चयन कंपनियां करती हैं, कम से कम आधी अवधि क्लासरूम प्रशिक्षण के बजाय असली काम में बितनी होती है, और अंत में नौकरी की कोई गारंटी नहीं है।",
  "benefitsList_en": [
    "₹9,000 monthly assistance for the full internship — ₹900 from the company and ₹8,100 by government DBT.",
    "One-time grant of ₹6,000, paid in two tranches of ₹3,000 after joining and after about three months.",
    "Life and personal accident insurance equivalent to PMJJBY and PMSBY for the internship period.",
    "Real work experience and a completion certificate from a leading company, plus any additional benefits listed on the posting."
  ],
  "benefitsList_hi": [
    "पूरी इंटर्नशिप के लिए ₹9,000 मासिक सहायता — ₹900 कंपनी से और ₹8,100 सरकारी डीबीटी से।",
    "एकमुश्त ₹6,000 ग्रांट, जॉइनिंग के बाद और लगभग तीन महीने बाद ₹3,000 की दो किस्तों में।",
    "इंटर्नशिप अवधि के लिए पीएमजेजेबीवाई व पीएमएसबीवाई के समकक्ष जीवन व दुर्घटना बीमा।",
    "अग्रणी कंपनी में वास्तविक कार्य अनुभव और पूर्णता प्रमाण पत्र, साथ में पोस्टिंग पर दिए अतिरिक्त लाभ।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Indian citizen aged 18 to 25 years on the date of application.",
      "Class 10 or 12 pass, ITI certificate, polytechnic diploma, graduation or post-graduation.",
      "Final-year undergraduate or postgraduate students, with an institutional No Objection Certificate.",
      "Not engaged in full-time employment; distance and online learners are allowed."
    ],
    "eligibleIf_hi": [
      "आवेदन तिथि पर 18 से 25 वर्ष का भारतीय नागरिक।",
      "10वीं या 12वीं पास, आईटीआई सर्टिफिकेट, पॉलिटेक्निक डिप्लोमा, स्नातक या परास्नातक।",
      "अंतिम वर्ष के स्नातक या परास्नातक विद्यार्थी, संस्थान के अनापत्ति प्रमाण पत्र के साथ।",
      "पूर्णकालिक नौकरी में न हो; दूरस्थ और ऑनलाइन शिक्षार्थी पात्र हैं।"
    ],
    "notEligibleIf_en": [
      "Family member (self, parents or spouse) with income above ₹12 lakh in the preceding financial year.",
      "A permanent or regular government employee in the family; contractual staff are excluded from this bar.",
      "Already enrolled in another Central or State skilling, apprenticeship or internship scheme.",
      "Completed an apprenticeship or training under NATS or NAPS at any point."
    ],
    "notEligibleIf_hi": [
      "परिवार में (स्वयं, माता-पिता या जीवनसाथी) किसी की आय पिछले वित्त वर्ष में ₹12 लाख से अधिक।",
      "परिवार में स्थायी या नियमित सरकारी कर्मचारी; संविदा कर्मचारी इस शर्त से बाहर हैं।",
      "किसी अन्य केंद्रीय या राज्य कौशल, अप्रेंटिसशिप या इंटर्नशिप योजना में पहले से नामांकित।",
      "कभी भी एनएटीएस या एनएपीएस के तहत अप्रेंटिसशिप या प्रशिक्षण पूरा किया हुआ।"
    ]
  },
  "requiredDocuments_en": [
    "Aadhaar card, with a linked mobile number",
    "Educational certificates and marksheets (10th/12th/ITI/Diploma/Degree)",
    "Self-declaration of family income (not above ₹12 lakh)",
    "Aadhaar-seeded bank account details for the DBT credit",
    "No Objection Certificate from the institution, for final-year students",
    "Passport-size photograph and a one-page CV"
  ],
  "requiredDocuments_hi": [
    "आधार कार्ड, जिससे मोबाइल नंबर जुड़ा हो",
    "शैक्षणिक अंकतालिका व प्रमाण पत्र (10वीं/12वीं/आईटीआई/डिप्लोमा/डिग्री)",
    "पारिवारिक आय का स्व-घोषणा पत्र (₹12 लाख से अधिक नहीं)",
    "डीबीटी के लिए आधार से जुड़े बैंक खाते का विवरण",
    "अंतिम वर्ष के विद्यार्थियों के लिए संस्थान का अनापत्ति प्रमाण पत्र",
    "पासपोर्ट साइज फोटो और एक पेज का सीवी"
  ],
  "howToApply_en": [
    "Visit the dedicated portal pminternship.mca.gov.in and click \"Register Candidate\".",
    "Verify mobile and Aadhaar via OTP and complete the profile with every marksheet.",
    "Select preferred sectors and nearby districts within a realistic travel distance.",
    "Apply to individual internship listings, since each posting closes when its seats are filled."
  ],
  "howToApply_hi": [
    "आधिकारिक पोर्टल pminternship.mca.gov.in पर जाकर \"Register Candidate\" पर क्लिक करें।",
    "मोबाइल व आधार ओटीपी से सत्यापन कर प्रोफाइल में हर अंकतालिका भरें।",
    "वास्तविक यात्रा दूरी के भीतर पसंदीदा क्षेत्र और आसपास के जिले चुनें।",
    "हर इंटर्नशिप पोस्टिंग पर अलग आवेदन करें, क्योंकि सीटें भरने पर वह पोस्टिंग बंद हो जाती है।"
  ],
  "statusCheckGuide_en": "Log in on pminternship.mca.gov.in to track profile status, application shortlisting, company interview calls and offers, and to see the company payment upload and DBT credit.",
  "statusCheckGuide_hi": "pminternship.mca.gov.in पर लॉगिन कर प्रोफाइल स्थिति, आवेदन की शॉर्टलिस्टिंग, इंटरव्यू कॉल व ऑफर, तथा कंपनी का भुगतान अपलोड और डीबीटी क्रेडिट देखें।",
  "officialStatusUrl": "https://pminternship.mca.gov.in",
  "commonProblems_en": [
    {
      "problem": "Application rejected because a family member's income is above ₹12 lakh",
      "solution": "Re-check the self-declaration for self, parents and spouse against the preceding financial year. The limit is ₹12 lakh, not ₹8 lakh, and only regular government employment in the family is a separate bar."
    },
    {
      "problem": "Company paid ₹900 but the ₹8,100 government share did not arrive",
      "solution": "The DBT is released against the company's monthly upload and an Aadhaar-seeded account. Ask the internship coordinator to confirm the upload and get the bank to verify DBT and Aadhaar seeding."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "परिवार में किसी की आय ₹12 लाख से अधिक होने पर आवेदन अस्वीकृत",
      "solution": "स्वयं, माता-पिता और जीवनसाथी के लिए पिछले वित्त वर्ष की स्व-घोषणा दोबारा जांचें। सीमा ₹12 लाख है, ₹8 लाख नहीं, और परिवार में नियमित सरकारी नौकरी एक अलग शर्त है।"
    },
    {
      "problem": "कंपनी ने ₹900 दिए पर ₹8,100 सरकारी हिस्सा नहीं आया",
      "solution": "डीबीटी कंपनी के मासिक अपलोड और आधार से जुड़े खाते पर जारी होती है। इंटर्नशिप समन्वयक से अपलोड की पुष्टि कराएं और बैंक से डीबीटी व आधार सीडिंग जांचें।"
    }
  ],
  "faqs_en": [
    {
      "q": "How much does the PM Internship Scheme pay?",
      "a": "₹9,000 a month for the whole internship — ₹900 from the company and ₹8,100 by government DBT — plus a one-time ₹6,000 grant in two tranches of ₹3,000."
    },
    {
      "q": "What is the age limit for PM Internship Scheme?",
      "a": "18 to 25 years on the date of application. The earlier pilot rounds used 21 to 24 years, which the revised guidelines of 12 March 2026 relaxed."
    },
    {
      "q": "How long is the internship?",
      "a": "Either 6 or 9 months depending on the role, sector and company requirement, with at least half the period in actual work rather than classroom training."
    }
  ],
  "faqs_hi": [
    {
      "q": "पीएम इंटर्नशिप योजना में कितना मिलता है?",
      "a": "पूरी इंटर्नशिप के लिए ₹9,000 मासिक — ₹900 कंपनी से और ₹8,100 सरकारी डीबीटी से — साथ में ₹6,000 की एकमुश्त ग्रांट ₹3,000 की दो किस्तों में।"
    },
    {
      "q": "पीएम इंटर्नशिप योजना की आयु सीमा क्या है?",
      "a": "आवेदन तिथि पर 18 से 25 वर्ष। पुराने पायलट राउंड में 21 से 24 वर्ष थी, जिसे 12 मार्च 2026 के संशोधित दिशानिर्देशों में बदला गया।"
    },
    {
      "q": "इंटर्नशिप कितने समय की होती है?",
      "a": "भूमिका, क्षेत्र और कंपनी की आवश्यकता के अनुसार 6 या 9 महीने, जिसमें कम से कम आधी अवधि क्लासरूम प्रशिक्षण के बजाय असली काम में बितनी होती है।"
    }
  ],
  "officialSources": [
    {
      "name": "Ministry of Corporate Affairs (MCA)",
      "authority": "Government of India",
      "url": "https://pminternship.mca.gov.in",
      "verificationDate": "December 07, 2026"
    },
    {
      "name": "MCA expands PMIS eligibility to final-year graduate and postgraduate students",
      "authority": "Press Information Bureau",
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2254498",
      "verificationDate": "December 07, 2026"
    }
  ],
  "keywords": [
    "pm internship scheme",
    "pminternship mca gov in",
    "pm internship 9000 stipend",
    "pm internship eligibility age",
    "pm internship family income 12 lakh",
    "प्रधानमंत्री इंटर्नशिप योजना",
    "पीएम इंटर्नशिप आवेदन"
  ],
  "metaDescription_en": "PM Internship Scheme: 6 or 9-month paid internship in top companies with ₹9,000 monthly assistance and a ₹6,000 grant. Eligibility from age 18 to 25 and portal registration.",
  "metaDescription_hi": "प्रधानमंत्री इंटर्नशिप योजना: शीर्ष कंपनियों में 6 या 9 महीने की सशुल्क इंटर्नशिप, ₹9,000 मासिक सहायता, ₹6,000 ग्रांट, आयु 18 से 25 वर्ष और ऑनलाइन पंजीकरण।"
},

{
  "id": "pm-egp-loan",
  "slug": "pmegp-prime-minister-employment-generation-programme",
  "title_en": "Prime Minister's Employment Generation Programme (PMEGP) – 15% to 35% Margin Money Subsidy on a Project Loan",
  "seoTitle_en": "PMEGP Subsidy: 15% to 35% on Loans Up to ₹50 Lakh",
  "title_hi": "प्रधानमंत्री रोजगार सृजन कार्यक्रम (PMEGP) – परियोजना ऋण पर 15% से 35% मार्जिन मनी सब्सिडी",
  "seoTitle_hi": "PMEGP सब्सिडी: ₹50 लाख तक ऋण पर 15% से 35%",
  "shortTitle_en": "PMEGP Subsidy Scheme",
  "shortTitle_hi": "PMEGP योजना",
  "category": "employment",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "December 2026",
  "benefitSummary_en": "Margin money subsidy of 15% to 35% of project cost on a bank loan for a new micro-enterprise — up to ₹50 lakh in manufacturing and ₹20 lakh in service — with your own contribution at 5% or 10%.",
  "benefitSummary_hi": "नई सूक्ष्म इकाई के बैंक ऋण पर 15% से 35% मार्जिन मनी सब्सिडी — विनिर्माण में ₹50 लाख और सेवा में ₹20 लाख तक की परियोजना — जिसमें आपका अंशदान 5% या 10% होता है।",
  "benefitAmount_en": "15% to 35% subsidy, project cost up to ₹50 lakh",
  "benefitAmount_hi": "₹50 लाख तक की परियोजना पर 15% से 35% सब्सिडी",
  "whoCanApply_en": "Any individual above 18 years setting up a new micro-enterprise, with Class VIII pass required only for projects above ₹10 lakh (manufacturing) or ₹5 lakh (service).",
  "whoCanApply_hi": "नई सूक्ष्म इकाई लगाने वाला 18 वर्ष से अधिक आयु का कोई भी व्यक्ति; 8वीं पास की शर्त केवल ₹10 लाख (विनिर्माण) या ₹5 लाख (सेवा) से ऊपर की परियोजना पर।",
  "applicationMode": "Online only, on the PMEGP e-portal (kviconline.gov.in)",
  "applicationMode_hi": "केवल ऑनलाइन, PMEGP ई-पोर्टल (kviconline.gov.in) पर",
  "bannerImage": "/images/schemes/pm-egp-loan.webp",
  "whatIsThis_en": "PMEGP is a credit-linked subsidy scheme of the Ministry of MSME, implemented by KVIC with KVIBs, District Industries Centres and banks. It gives margin money subsidy of 15% or 25% of project cost for general category units and 25% or 35% for special category units, urban or rural, on projects of up to ₹50 lakh in manufacturing and ₹20 lakh in service. The bank sanctions 90% or 95% of the project cost, you put in 5% or 10%, and the subsidy is held in a TDR for three years before it is adjusted into your loan account after physical verification.",
  "whatIsThis_hi": "PMEGP सूक्ष्म, लघु व मध्यम उद्यम मंत्रालय की ऋण-आधारित सब्सिडी योजना है, जिसे KVIC, KVIB, जिला उद्योग केंद्रों और बैंकों के साथ लागू करता है। सामान्य वर्ग को परियोजना लागत का 15% या 25% और विशेष श्रेणी को 25% या 35% मार्जिन मनी सब्सिडी मिलती है, शहरी या ग्रामीण क्षेत्र के अनुसार, विनिर्माण में ₹50 लाख और सेवा में ₹20 लाख तक की परियोजना पर। बैंक परियोजना लागत का 90% या 95% स्वीकृत करता है, आप 5% या 10% लगाते हैं, और सब्सिडी तीन साल टीडीआर में रखकर भौतिक सत्यापन के बाद ऋण खाते में समायोजित की जाती है।",
  "benefitsList_en": [
    "Margin money subsidy of 15% of project cost for a general category urban unit and 25% for a rural unit.",
    "Subsidy of 25% urban and 35% rural for special category beneficiaries, including SC, ST, OBC, minorities, women, ex-servicemen, transgenders, differently abled applicants, NER, hill and border areas and aspirational districts.",
    "Project cost of up to ₹50 lakh in manufacturing and ₹20 lakh in service or trading, which includes capital expenditure and one cycle of working capital but not land.",
    "Your own contribution is only 10% of project cost, or 5% for the special category; the bank sanctions 90% or 95%.",
    "A second loan of up to ₹1 crore for manufacturing and ₹25 lakh for service to upgrade an existing PMEGP, REGP or MUDRA unit, with 15% subsidy, or 20% in the North East and hill states.",
    "No subsidy on land, on a project financed from two sources, or on a credit limit enhancement."
  ],
  "benefitsList_hi": [
    "सामान्य वर्ग की शहरी इकाई को परियोजना लागत का 15% और ग्रामीण इकाई को 25% मार्जिन मनी सब्सिडी।",
    "विशेष श्रेणी — SC, ST, OBC, अल्पसंख्यक, महिलाएँ, भूतपूर्व सैनिक, ट्रांसजेंडर, दिव्यांग, पूर्वोत्तर क्षेत्र, पहाड़ी व सीमावर्ती क्षेत्र और आकांक्षी जिले — को शहरी 25% और ग्रामीण 35% सब्सिडी।",
    "विनिर्माण में ₹50 लाख और सेवा या व्यापार में ₹20 लाख तक की परियोजना लागत, जिसमें पूंजीगत व्यय और कार्यशील पूंजी का एक चक्र आता है, भूमि नहीं।",
    "आपका अपना अंशदान केवल 10%, विशेष श्रेणी में 5%; बैंक 90% या 95% स्वीकृत करता है।",
    "पहले से चल रही PMEGP, REGP या मुद्रा इकाई के विस्तार के लिए विनिर्माण में ₹1 करोड़ और सेवा में ₹25 लाख तक दूसरा ऋण, 15% सब्सिडी के साथ, पूर्वोत्तर व पहाड़ी राज्यों में 20%।",
    "भूमि पर, दो स्रोतों से वित्त पोषित परियोजना पर, या ऋण सीमा बढ़ाने पर सब्सिडी नहीं।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Any individual above 18 years of age; there is no ceiling on family income.",
      "At least Class VIII pass if the project cost is above ₹10 lakh in manufacturing or above ₹5 lakh in service or trading.",
      "A new project sanctioned specifically under PMEGP, with capital expenditure in it.",
      "Only one person per family, counting self and spouse.",
      "Co-operative societies, self help groups, trusts and institutions can also apply.",
      "Trading is allowed only for KVIC-certified khadi and village industry products, goods of PMEGP units and SFURTI clusters, on a project of up to ₹20 lakh.",
      "Units must be registered on the Udyam portal before physical verification and before the subsidy is adjusted."
    ],
    "eligibleIf_hi": [
      "18 वर्ष से अधिक आयु का कोई भी व्यक्ति; पारिवारिक आय की कोई सीमा नहीं।",
      "परियोजना लागत विनिर्माण में ₹10 लाख या सेवा/व्यापार में ₹5 लाख से ऊपर हो तो कम से कम 8वीं पास।",
      "विशेष रूप से PMEGP के तहत स्वीकृत नई परियोजना, जिसमें पूंजीगत व्यय हो।",
      "परिवार में केवल एक व्यक्ति, जिसमें स्वयं और जीवनसाथी शामिल हैं।",
      "सहकारी समितियाँ, स्वयं सहायता समूह, ट्रस्ट और संस्थाएँ भी आवेदन कर सकती हैं।",
      "व्यापार केवल KVIC-प्रमाणित खादी व ग्रामोद्योग उत्पादों, PMEGP इकाइयों के उत्पादों और SFURTI क्लस्टर के सामान पर, ₹20 लाख तक की परियोजना में मान्य है।",
      "भौतिक सत्यापन और सब्सिडी समायोजन से पहले इकाई का उद्यम पोर्टल पर पंजीकरण अनिवार्य है।"
    ],
    "notEligibleIf_en": [
      "Existing units, and units that have already taken a capital subsidy under PMRY, REGP or any other central or state scheme.",
      "A project with no capital expenditure.",
      "More than one person from the same family.",
      "Meat processing or serving, intoxicants and tobacco, a liquor-serving hotel or dhaba, toddy tapping, and polythene carry bags thinner than 75 microns.",
      "A project financed jointly from two sources, which cannot claim the subsidy."
    ],
    "notEligibleIf_hi": [
      "पहले से चल रही इकाइयाँ, और जिन्होंने PMRY, REGP या किसी अन्य केंद्रीय/राज्य योजना से पूंजी सब्सिडी ली है।",
      "पूंजीगत व्यय के बिना परियोजना।",
      "एक ही परिवार के एक से अधिक व्यक्ति।",
      "मांस का प्रसंस्करण या परोसना, नशीले पदार्थ व तंबाकू, शराब परोसने वाला होटल या ढाबा, ताड़ी निकालना, और 75 माइक्रोन से पतले पॉलिथीन कैरी बैग।",
      "दो स्रोतों से संयुक्त रूप से वित्त पोषित परियोजना, जो सब्सिडी का दावा नहीं कर सकती।"
    ]
  },
  "requiredDocuments_en": [
    "Aadhaar number, authenticated with UIDAI at registration; an enrolment number or, in the North East and Jammu & Kashmir, PAN or another ID where no Aadhaar has been issued.",
    "Project report (DPR) with cost estimates, for which over 1,000 model project reports are published on the portal.",
    "Caste certificate, if you are claiming the special category rate.",
    "Special category proof — disability certificate, ex-servicemen document, transgender ID, minority certificate, or proof of location for NER, hill, border or aspirational district.",
    "Rural area certificate, if the unit is in a village or an area under a Panchayati Raj institution, for the higher rural subsidy rate.",
    "Education certificate showing Class VIII pass or above, required for projects above ₹10 lakh in manufacturing and ₹5 lakh in service.",
    "EDP or skill development training certificate, if you have already completed a course of 10 days or more.",
    "Rent agreement or lease deed for the workshop, since up to three years of rent for a rented workshed can be included in the project cost.",
    "Udyam registration certificate, mandatory before physical verification of the unit and before the subsidy is adjusted in the loan account.",
    "Bank account passbook or cancelled cheque, and proof of the own contribution deposit that the bank verifies before claiming the subsidy."
  ],
  "requiredDocuments_hi": [
    "आधार संख्या, पंजीकरण पर UIDAI से प्रमाणित; आधार न मिला हो तो नामांकन संख्या या, पूर्वोत्तर व जम्मू-कश्मीर में, पैन या अन्य पहचान पत्र।",
    "लागत अनुमान के साथ परियोजना रिपोर्ट (DPR), जिसके लिए पोर्टल पर 1,000 से अधिक मॉडल प्रोजेक्ट रिपोर्ट उपलब्ध हैं।",
    "जाति प्रमाण पत्र, अगर विशेष श्रेणी दर का दावा कर रहे हैं।",
    "विशेष श्रेणी का प्रमाण — दिव्यांगता प्रमाण पत्र, भूतपूर्व सैनिक दस्तावेज़, ट्रांसजेंडर आईडी, अल्पसंख्यक प्रमाण पत्र, या पूर्वोत्तर/पहाड़ी/सीमावर्ती/आकांक्षी जिले में स्थित होने का प्रमाण।",
    "ग्रामीण क्षेत्र प्रमाण पत्र, अगर इकाई गाँव या पंचायती राज संस्था के क्षेत्र में है, ताकि अधिक ग्रामीण सब्सिडी दर मिले।",
    "8वीं कक्षा पास या उससे अधिक का शैक्षणिक प्रमाण पत्र, जो विनिर्माण में ₹10 लाख और सेवा में ₹5 लाख से ऊपर की परियोजना पर ज़रूरी है।",
    "ईडीपी या कौशल विकास प्रशिक्षण प्रमाण पत्र, अगर 10 दिन या अधिक का प्रशिक्षण पूरा कर चुके हैं।",
    "कार्यशाला का किरायानामा या पट्टा, क्योंकि किराए की कार्यशाला का अधिकतम तीन साल का किराया परियोजना लागत में शामिल हो सकता है।",
    "उद्यम पंजीकरण प्रमाण पत्र, जो इकाई के भौतिक सत्यापन और ऋण खाते में सब्सिडी समायोजन से पहले अनिवार्य है।",
    "बैंक खाता पासबुक या कैंसिल चेक, और स्वयं के अंशदान जमा होने का प्रमाण जिसे बैंक सब्सिडी क्लेम से पहले जाँचता है।"
  ],
  "howToApply_en": [
    "Register on the PMEGP e-portal with Aadhaar authentication and choose the implementing agency and bank branch.",
    "Upload the project report, category certificates and other documents; the portal generates a self-assessed score.",
    "The agency reviews and forwards the file to the bank, which sanctions 90% or 95% of the project cost and issues the sanction order online.",
    "Complete EDP training for projects above ₹2 lakh and deposit your 5% or 10% own contribution.",
    "After the first instalment, the bank claims the margin money; it is held in a TDR for three years.",
    "After physical verification and the three-year lock-in, the agency issues the adjustment letter and the bank writes the subsidy into your loan account."
  ],
  "howToApply_hi": [
    "आधार प्रमाणीकरण के साथ PMEGP ई-पोर्टल पर पंजीकरण करें और कार्यान्वयन एजेंसी तथा बैंक शाखा चुनें।",
    "परियोजना रिपोर्ट, श्रेणी प्रमाण पत्र और अन्य दस्तावेज़ अपलोड करें; पोर्टल स्व-मूल्यांकन स्कोर बनाता है।",
    "एजेंसी जाँच कर फाइल बैंक को भेजती है, जो परियोजना लागत का 90% या 95% स्वीकृत कर स्वीकृति आदेश ऑनलाइन जारी करता है।",
    "₹2 लाख से ऊपर की परियोजना पर ईडीपी प्रशिक्षण पूरा करें और अपना 5% या 10% अंशदान जमा करें।",
    "पहली किस्त के बाद बैंक मार्जिन मनी का क्लेम करता है; वह तीन साल टीडीआर में रखी जाती है।",
    "भौतिक सत्यापन और तीन साल के लॉक-इन के बाद एजेंसी समायोजन पत्र जारी करती है और बैंक सब्सिडी ऋण खाते में लिख देता है।"
  ],
  "statusCheckGuide_en": "Log in on the PMEGP e-portal with your application ID to see the agency review, bank sanction, disbursement and margin money claim status. The bank branch and the implementing agency can also tell you where the file is.",
  "statusCheckGuide_hi": "PMEGP ई-पोर्टल पर आवेदन आईडी से लॉगिन कर एजेंसी की जाँच, बैंक स्वीकृति, वितरण और मार्जिन मनी क्लेम की स्थिति देखें। बैंक शाखा और कार्यान्वयन एजेंसी भी बता सकती हैं कि फाइल कहाँ है।",
  "officialStatusUrl": "https://www.kviconline.gov.in/pmegpeportal",
  "commonProblems_en": [
    {
      "problem": "The bank rejected the project report",
      "solution": "Use one of the model project reports published on the PMEGP portal for your activity, and keep the cost estimates realistic — exaggerating the project cost to get a higher subsidy is prohibited."
    },
    {
      "problem": "The subsidy has not come even after the loan was disbursed",
      "solution": "Margin money is not paid to you directly. The bank claims it after the first instalment, EDP completion and your own contribution, and keeps it in a TDR for three years until a physical verification report and an adjustment letter allow it to be written into the loan account."
    },
    {
      "problem": "The application was rejected for the special category rate",
      "solution": "The higher rate needs documentary proof — caste, minority, disability, ex-servicemen or transgender certificate, or proof that the unit is in a rural area, hill or border area, NER or an aspirational district."
    },
    {
      "problem": "The unit was not found during physical verification",
      "solution": "Verification is done with geo-tagging of the actual establishment, within two years of setting up and before the three-year lock-in ends. A unit that cannot be traced there loses the subsidy."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "बैंक ने परियोजना रिपोर्ट नामंज़ूर कर दी",
      "solution": "अपनी गतिविधि के लिए PMEGP पोर्टल पर उपलब्ध मॉडल प्रोजेक्ट रिपोर्ट में से एक लें और लागत अनुमान वास्तविक रखें — अधिक सब्सिडी के लिए परियोजना लागत बढ़ाना प्रतिबंधित है।"
    },
    {
      "problem": "ऋण वितरित होने के बाद भी सब्सिडी नहीं आई",
      "solution": "मार्जिन मनी सीधे आपको नहीं दी जाती। बैंक पहली किस्त, ईडीपी पूरा होने और आपके अंशदान के बाद उसका क्लेम करता है, और भौतिक सत्यापन रिपोर्ट व समायोजन पत्र तक तीन साल टीडीआर में रखता है।"
    },
    {
      "problem": "विशेष श्रेणी दर पर आवेदन नामंज़ूर हो गया",
      "solution": "अधिक दर के लिए दस्तावेज़ी प्रमाण चाहिए — जाति, अल्पसंख्यक, दिव्यांगता, भूतपूर्व सैनिक या ट्रांसजेंडर प्रमाण पत्र, या इकाई के ग्रामीण, पहाड़ी, सीमावर्ती, पूर्वोत्तर क्षेत्र या आकांक्षी जिले में होने का प्रमाण।"
    },
    {
      "problem": "भौतिक सत्यापन में इकाई नहीं मिली",
      "solution": "सत्यापन वास्तविक प्रतिष्ठान की जियो-टैगिंग के साथ, इकाई लगने के दो साल के भीतर और तीन साल के लॉक-इन से पहले होता है। जो इकाई वहाँ नहीं मिलती, उसकी सब्सिडी चली जाती है।"
    }
  ],
  "faqs_en": [
    {
      "q": "How much subsidy does PMEGP give?",
      "a": "15% of project cost for a general category urban unit and 25% for a rural unit. For the special category it is 25% urban and 35% rural."
    },
    {
      "q": "What is the maximum project cost under PMEGP?",
      "a": "₹50 lakh in manufacturing and ₹20 lakh in service or trading. Anything above that can be funded by the bank without any government subsidy."
    },
    {
      "q": "How much do I have to contribute from my own pocket?",
      "a": "10% of the project cost for the general category and 5% for the special category. The bank sanctions the remaining 90% or 95%."
    },
    {
      "q": "Who is included in the PMEGP special category?",
      "a": "SC, ST, OBC, minorities, women, ex-servicemen, transgenders, differently abled applicants, and projects in the North Eastern Region, notified hill and border areas, and aspirational districts."
    },
    {
      "q": "Is there an age limit or income limit for PMEGP?",
      "a": "You must be above 18 years and there is no ceiling on family income. Class VIII pass is needed only for projects above ₹10 lakh in manufacturing or ₹5 lakh in service."
    },
    {
      "q": "Can an existing business get PMEGP?",
      "a": "No. PMEGP is only for new projects, and units that already took a subsidy under PMRY, REGP or another scheme are excluded. An existing PMEGP, REGP or MUDRA unit can instead apply for the second loan for upgradation."
    },
    {
      "q": "Can two members of the same family take PMEGP loans?",
      "a": "No. Only one person per family is eligible, and the family includes self and spouse."
    },
    {
      "q": "Is EDP training compulsory for PMEGP?",
      "a": "It is not needed for projects up to ₹2 lakh. Up to ₹5 lakh the training is at least 5 days, and above ₹5 lakh at least 10 days. It is mandatory for claiming the margin money subsidy, and a 10-day course already completed through KVIC or a recognised centre exempts you."
    },
    {
      "q": "When do I actually receive the subsidy?",
      "a": "Not at sanction. The bank receives it after the first instalment, keeps it in a TDR or subsidy reserve fund for three years, and writes it into your loan account only after a physical verification report and an adjustment letter. If the loan turns bad in the meantime, the subsidy goes back to KVIC."
    },
    {
      "q": "Can the cost of land be included in the PMEGP project cost?",
      "a": "No. Land cost is excluded. The cost of a ready built shed, or up to three years of rent for a rented workshed, can be included."
    },
    {
      "q": "Can I claim PMEGP subsidy on a project costing more than ₹50 lakh?",
      "a": "The subsidy is limited to a project cost of ₹50 lakh in manufacturing or ₹20 lakh in service. Any amount above that may be lent by the bank, but without a government subsidy."
    },
    {
      "q": "How much second loan can I get to expand my unit?",
      "a": "Up to ₹1 crore for manufacturing and ₹25 lakh for service, with a subsidy of 15%, or 20% in the North East and hill states — capped at ₹15 lakh for manufacturing and ₹3.75 lakh for service, or ₹20 lakh and ₹5 lakh in those regions. Your contribution is 10%, and the first loan must have been repaid."
    },
    {
      "q": "Do I need Udyam registration to get the PMEGP subsidy?",
      "a": "Yes. Every new PMEGP unit must be registered on the Udyam portal before physical verification and before the margin money is adjusted in the loan account. There is no registration fee."
    },
    {
      "q": "Is PMEGP still running after 31 March 2026?",
      "a": "PMEGP was approved for 2021-22 to 2025-26. The Expenditure Finance Committee has met on continuation for the next five years and further releases are subject to that approval, although subsidy releases continued in 2026-27. Check the portal for the current position before applying."
    }
  ],
  "faqs_hi": [
    {
      "q": "PMEGP में कितनी सब्सिडी मिलती है?",
      "a": "सामान्य वर्ग की शहरी इकाई को परियोजना लागत का 15% और ग्रामीण इकाई को 25%। विशेष श्रेणी में शहरी 25% और ग्रामीण 35%।"
    },
    {
      "q": "PMEGP में अधिकतम परियोजना लागत कितनी है?",
      "a": "विनिर्माण में ₹50 लाख और सेवा या व्यापार में ₹20 लाख। उससे ऊपर की राशि बैंक बिना सरकारी सब्सिडी के दे सकता है।"
    },
    {
      "q": "अपनी जेब से कितना लगाना होता है?",
      "a": "सामान्य वर्ग में परियोजना लागत का 10% और विशेष श्रेणी में 5%। बाकी 90% या 95% बैंक स्वीकृत करता है।"
    },
    {
      "q": "PMEGP की विशेष श्रेणी में कौन आता है?",
      "a": "SC, ST, OBC, अल्पसंख्यक, महिलाएँ, भूतपूर्व सैनिक, ट्रांसजेंडर, दिव्यांग आवेदक, और पूर्वोत्तर क्षेत्र, अधिसूचित पहाड़ी व सीमावर्ती क्षेत्र तथा आकांक्षी जिलों की परियोजनाएँ।"
    },
    {
      "q": "क्या PMEGP में आयु या आय की सीमा है?",
      "a": "आयु 18 वर्ष से अधिक होनी चाहिए और पारिवारिक आय की कोई सीमा नहीं। 8वीं पास की शर्त केवल विनिर्माण में ₹10 लाख या सेवा में ₹5 लाख से ऊपर की परियोजना पर है।"
    },
    {
      "q": "क्या चलता हुआ व्यवसाय PMEGP ले सकता है?",
      "a": "नहीं। PMEGP केवल नई परियोजनाओं के लिए है, और जिन्होंने PMRY, REGP या अन्य योजना से सब्सिडी ली है वे बाहर हैं। पहले से चल रही PMEGP, REGP या मुद्रा इकाई विस्तार के लिए दूसरा ऋण ले सकती है।"
    },
    {
      "q": "क्या एक ही परिवार के दो सदस्य PMEGP ऋण ले सकते हैं?",
      "a": "नहीं। परिवार में केवल एक व्यक्ति पात्र है, जिसमें स्वयं और जीवनसाथी शामिल हैं।"
    },
    {
      "q": "क्या PMEGP के लिए ईडीपी प्रशिक्षण अनिवार्य है?",
      "a": "₹2 लाख तक की परियोजना पर ज़रूरी नहीं। ₹5 लाख तक कम से कम 5 दिन और उससे ऊपर कम से कम 10 दिन का प्रशिक्षण होता है। मार्जिन मनी सब्सिडी के लिए यह अनिवार्य है, और KVIC या मान्यता प्राप्त केंद्र से किया गया 10 दिन का प्रशिक्षण छूट देता है।"
    },
    {
      "q": "सब्सिडी असल में कब मिलती है?",
      "a": "स्वीकृति पर नहीं। बैंक पहली किस्त के बाद राशि पाता है, उसे तीन साल टीडीआर या सब्सिडी रिज़र्व फंड में रखता है, और भौतिक सत्यापन रिपोर्ट व समायोजन पत्र के बाद ही ऋण खाते में लिखता है। बीच में ऋण खराब हो जाए तो सब्सिडी KVIC को लौट जाती है।"
    },
    {
      "q": "क्या भूमि की लागत परियोजना लागत में शामिल हो सकती है?",
      "a": "नहीं। भूमि की लागत शामिल नहीं होती। तैयार शेड की लागत, या किराए की कार्यशाला का अधिकतम तीन साल का किराया शामिल हो सकता है।"
    },
    {
      "q": "₹50 लाख से महँगी परियोजना पर सब्सिडी मिल सकती है?",
      "a": "सब्सिडी विनिर्माण में ₹50 लाख और सेवा में ₹20 लाख की परियोजना लागत तक सीमित है। उससे ऊपर की राशि बैंक दे सकता है, पर सरकारी सब्सिडी नहीं मिलेगी।"
    },
    {
      "q": "विस्तार के लिए कितना दूसरा ऋण मिलता है?",
      "a": "विनिर्माण में ₹1 करोड़ और सेवा में ₹25 लाख तक, 15% सब्सिडी के साथ, पूर्वोत्तर व पहाड़ी राज्यों में 20% — विनिर्माण में अधिकतम ₹15 लाख और सेवा में ₹3.75 लाख, उन क्षेत्रों में ₹20 लाख और ₹5 लाख। आपका अंशदान 10% और पहला ऋण चुका होना ज़रूरी है।"
    },
    {
      "q": "PMEGP सब्सिडी के लिए उद्यम पंजीकरण ज़रूरी है?",
      "a": "हाँ। हर नई PMEGP इकाई का उद्यम पोर्टल पर पंजीकरण भौतिक सत्यापन और ऋण खाते में मार्जिन मनी समायोजन से पहले अनिवार्य है। पंजीकरण का कोई शुल्क नहीं है।"
    },
    {
      "q": "31 मार्च 2026 के बाद भी PMEGP चल रही है?",
      "a": "PMEGP 2021-22 से 2025-26 तक स्वीकृत थी। अगले पाँच वर्षों के लिए निरंतरता पर व्यय वित्त समिति की बैठक हो चुकी है और आगे की राशि उस स्वीकृति के अधीन है, हालाँकि 2026-27 में सब्सिडी जारी होती रही। आवेदन से पहले पोर्टल पर मौजूदा स्थिति देख लें।"
    }
  ],
  "officialSources": [
    {
      "name": "PMEGP revised guidelines — Ministry of MSME, 7 December 2023 (PDF)",
      "authority": "Ministry of Micro, Small and Medium Enterprises, Government of India",
      "url": "https://master-msme.digifootprint.gov.in/static/uploads/2025/06/9a440310b5d789b2988e12f7769e15e0.pdf",
      "verificationDate": "December 2026"
    },
    {
      "name": "Frequently asked questions on PMEGP — KVIC e-portal",
      "authority": "Khadi and Village Industries Commission",
      "url": "https://kviconline.gov.in/pmegpeportal/jsp/FAQ.jsp",
      "verificationDate": "December 2026"
    },
    {
      "name": "PMEGP online application portal — KVIC",
      "authority": "Khadi and Village Industries Commission",
      "url": "https://www.kviconline.gov.in/pmegpeportal",
      "verificationDate": "December 2026"
    },
    {
      "name": "PIB release, 26 May 2026 — PMEGP units, subsidy and employment",
      "authority": "Press Information Bureau, Government of India",
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2265369",
      "verificationDate": "December 2026"
    }
  ],
  "keywords": [
    "pmegp",
    "pmegp subsidy",
    "pmegp 35 percent subsidy",
    "pmegp margin money",
    "pmegp online apply",
    "pmegp project cost 50 lakh",
    "pmegp eligibility age 18",
    "pmegp edp training",
    "pmegp documents required",
    "pmegp second loan upgradation",
    "pmegp subsidy when will it come",
    "pmegp negative list",
    "प्रधानमंत्री रोजगार सृजन कार्यक्रम",
    "पीएमईजीपी सब्सिडी",
    "पीएमईजीपी 35 प्रतिशत सब्सिडी",
    "पीएमईजीपी मार्जिन मनी",
    "पीएमईजीपी ऑनलाइन आवेदन",
    "पीएमईजीपी दस्तावेज़"
  ],
  "metaDescription_en": "PMEGP gives 15% to 35% margin money subsidy on project loans up to ₹50 lakh, with 5–10% own contribution. Subsidy rates, eligibility, documents and the 3-year lock-in.",
  "metaDescription_hi": "PMEGP: ₹50 लाख तक की परियोजना पर 15% से 35% सब्सिडी, अंशदान 5-10%, पात्रता, ईडीपी, दस्तावेज़ और सब्सिडी समायोजन के तीन साल के नियम।"
},

{
  "id": "pm-suraksha-bima",
  "slug": "pm-suraksha-bima-yojana-accidental-cover",
  "title_en": "Pradhan Mantri Suraksha Bima Yojana (PMSBY) – ₹2 Lakh Accident Cover for ₹20 a Year",
  "seoTitle_en": "PMSBY: ₹2 Lakh Accident Cover at ₹20, Claim Rules",
  "title_hi": "प्रधानमंत्री सुरक्षा बीमा योजना (PMSBY) – ₹20 सालाना में ₹2 लाख का दुर्घटना कवर",
  "seoTitle_hi": "पीएम सुरक्षा बीमा: ₹20 में ₹2 लाख दुर्घटना कवर, क्लेम नियम",
  "shortTitle_en": "PM Suraksha Bima Yojana",
  "shortTitle_hi": "पीएम सुरक्षा बीमा योजना",
  "category": "health",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "December 2026",
  "benefitSummary_en": "₹2 lakh for accidental death or total disability and ₹1 lakh for loss of sight of one eye or loss of a hand or foot, for a ₹20 annual premium auto-debited from your bank or post office account. Entry is at 18–70.",
  "benefitSummary_hi": "दुर्घटना से मृत्यु या पूर्ण दिव्यांगता पर ₹2 लाख और एक आंख या एक हाथ/पैर की क्षति पर ₹1 लाख, सालाना ₹20 प्रीमियम पर जो बैंक या डाकघर खाते से ऑटो-डेबिट होता है। प्रवेश 18 से 70 वर्ष।",
  "benefitAmount_en": "₹2 lakh accident cover for ₹20 a year",
  "benefitAmount_hi": "₹20 सालाना में ₹2 लाख का दुर्घटना कवर",
  "whoCanApply_en": "Individual bank or post office account holders aged 18 to 70, including joint account holders.",
  "whoCanApply_hi": "18 से 70 वर्ष के व्यक्तिगत बैंक या डाकघर खाताधारक, संयुक्त खाताधारक सहित।",
  "applicationMode": "Bank or post office branch, net banking, or the Jan Suraksha portal",
  "applicationMode_hi": "बैंक या डाकघर शाखा, नेट बैंकिंग, या जन सुरक्षा पोर्टल",
  "bannerImage": "/images/schemes/pm-suraksha-bima.webp",
  "whatIsThis_en": "PMSBY is a one-year renewable personal accident insurance scheme run by the Department of Financial Services with banks, post offices and general insurers. It pays ₹2 lakh for accidental death or the total loss defined in the scheme, and ₹1 lakh for total loss of sight of one eye or loss of use of one hand or foot. It is accident cover only: illness, hospital bills and suicide are excluded, there is no waiting period because risk starts on the date of the premium debit, and the cover can run until age 70.",
  "whatIsThis_hi": "PMSBY वित्तीय सेवाएँ विभाग द्वारा बैंकों, डाकघरों और सामान्य बीमा कंपनियों के साथ चलाई जाने वाली एक वर्षीय नवीनीकरण योग्य व्यक्तिगत दुर्घटना बीमा योजना है। यह दुर्घटना-मृत्यु या योजना में तय पूर्ण क्षति पर ₹2 लाख देती है, और एक आंख की दृष्टि या एक हाथ/पैर के उपयोग की पूर्ण क्षति पर ₹1 लाख। यह केवल दुर्घटना कवर है: बीमारी, अस्पताल का बिल और आत्महत्या शामिल नहीं; कोई प्रतीक्षा अवधि नहीं क्योंकि जोखिम प्रीमियम कटने की तारीख से शुरू होता है, और कवर 70 वर्ष की आयु तक चल सकता है।",
  "benefitsList_en": [
    "₹2 lakh on accidental death, paid to the nominee or legal heir.",
    "₹2 lakh for total and irrecoverable loss of both eyes, or loss of use of both hands or both feet, or loss of sight of one eye together with loss of use of one hand or one foot.",
    "₹1 lakh for total and irrecoverable loss of sight of one eye, or loss of use of one hand or one foot.",
    "₹20 annual premium, auto-debited in one instalment, with cover from 1 June to 31 May.",
    "No waiting period: risk cover starts on the date the premium is auto-debited, for new and re-joining members alike."
  ],
  "benefitsList_hi": [
    "दुर्घटना में मृत्यु पर ₹2 लाख, नॉमिनी या कानूनी वारिस को।",
    "दोनों आंखों की पूर्ण और अपूरणीय क्षति, या दोनों हाथ या दोनों पैर के उपयोग की क्षति, या एक आंख की दृष्टि और एक हाथ या पैर के उपयोग की क्षति पर ₹2 लाख।",
    "एक आंख की दृष्टि की पूर्ण और अपूरणीय क्षति, या एक हाथ या एक पैर के उपयोग की क्षति पर ₹1 लाख।",
    "सालाना ₹20 प्रीमियम, एक ही किस्त में ऑटो-डेबिट, और कवर 1 जून से 31 मई तक।",
    "कोई प्रतीक्षा अवधि नहीं: जोखिम कवर प्रीमियम के ऑटो-डेबिट की तारीख से शुरू होता है, नए और दोबारा जुड़ने वाले सदस्यों दोनों के लिए।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Holder of an individual bank or post office account — single or joint; in a joint account each holder joins separately by paying ₹20.",
      "Age between 18 and 70 years at the time of enrolment.",
      "Enrolment through only one account, even if you hold accounts in several banks or post offices.",
      "An NRI holding an account at a branch in India, with the claim payable in Indian rupees only.",
      "Membership can be renewed every year until age 70."
    ],
    "eligibleIf_hi": [
      "व्यक्तिगत बैंक या डाकघर खाताधारक — एकल या संयुक्त; संयुक्त खाते में हर धारक ₹20 देकर अलग से जुड़ता है।",
      "नामांकन के समय आयु 18 से 70 वर्ष के बीच।",
      "कई बैंकों या डाकघरों में खाते होने पर भी नामांकन सिर्फ एक खाते से।",
      "भारत की शाखा में खाता रखने वाला NRI भी पात्र, पर क्लेम का भुगतान केवल भारतीय रुपये में।",
      "सदस्यता हर साल 70 वर्ष की आयु तक नवीनीकृत हो सकती है।"
    ],
    "notEligibleIf_en": [
      "Anyone below 18 or above 70 years at the time of enrolment.",
      "A person without an individual bank or post office account.",
      "Institutional account holders.",
      "Hospital or treatment bills, illness and death by suicide, which the scheme does not cover."
    ],
    "notEligibleIf_hi": [
      "नामांकन के समय 18 से कम या 70 से अधिक आयु।",
      "जिसके पास व्यक्तिगत बैंक या डाकघर खाता नहीं है।",
      "संस्थागत खाताधारक।",
      "अस्पताल या इलाज का बिल, बीमारी और आत्महत्या से मृत्यु, जो योजना में कवर नहीं हैं।"
    ]
  },
  "requiredDocuments_en": [
    "Savings account passbook of the bank or post office where you will be enrolled (single or joint account).",
    "PMSBY consent-cum-declaration form, signed, with the ₹20 auto-debit mandate.",
    "One KYC document — Aadhaar, voter ID (EPIC), MGNREGA card, driving licence, PAN card or passport.",
    "Nominee's name, address, date of birth and relationship; the guardian's details if the nominee is a minor.",
    "Acknowledgement slip cum certificate of insurance, which the branch gives you after enrolling.",
    "Claim-cum-discharge form, signed by the insured member for disability or by the nominee for death.",
    "Proof of permanent disability, or proof of accidental death with the police report and death certificate.",
    "Nominee's or claimant's KYC document, and the passbook first two pages or a cancelled cheque for the credit.",
    "Proof of being a legal heir, if the claimant is not the nominee or appointee."
  ],
  "requiredDocuments_hi": [
    "उसी बैंक या डाकघर की बचत खाता पासबुक जहाँ नामांकन होगा (एकल या संयुक्त खाता)।",
    "PMSBY सहमति-सह-घोषणा फॉर्म, हस्ताक्षर सहित, ₹20 के ऑटो-डेबिट अधिकार के साथ।",
    "एक केवाईसी दस्तावेज़ — आधार, वोटर आईडी (EPIC), मनरेगा कार्ड, ड्राइविंग लाइसेंस, पैन कार्ड या पासपोर्ट।",
    "नॉमिनी का नाम, पता, जन्मतिथि और संबंध; नॉमिनी नाबालिग हो तो अभिभावक का विवरण।",
    "नामांकन के बाद शाखा से मिलने वाली पावती-सह-बीमा प्रमाणपत्र पर्ची।",
    "क्लेम-सह-डिस्चार्ज फॉर्म — दिव्यांगता पर बीमित सदस्य के हस्ताक्षर, मृत्यु पर नॉमिनी के हस्ताक्षर।",
    "स्थायी दिव्यांगता का प्रमाण, या दुर्घटना-मृत्यु का प्रमाण पुलिस रिपोर्ट और मृत्यु प्रमाण पत्र के साथ।",
    "नॉमिनी या दावेदार का केवाईसी दस्तावेज़, और राशि जमा होने के लिए पासबुक के पहले दो पृष्ठ या कैंसिल चेक।",
    "अगर दावेदार नॉमिनी या अपॉइंटी नहीं है, तो कानूनी वारिस होने का प्रमाण।"
  ],
  "howToApply_en": [
    "Fill the PMSBY consent-cum-declaration form and sign the ₹20 auto-debit mandate.",
    "Attach one KYC document and enter the nominee's details, with a guardian if the nominee is a minor.",
    "Submit it at your bank or post office branch, through net banking or the mobile app, or on the Jan Suraksha portal.",
    "Collect the acknowledgement slip cum certificate of insurance and confirm the ₹20 debit in your passbook."
  ],
  "howToApply_hi": [
    "PMSBY सहमति-सह-घोषणा फॉर्म भरें और ₹20 के ऑटो-डेबिट अधिकार पर हस्ताक्षर करें।",
    "एक केवाईसी दस्तावेज़ लगाएँ और नॉमिनी का विवरण भरें; नॉमिनी नाबालिग हो तो अभिभावक का भी।",
    "फॉर्म बैंक या डाकघर शाखा में, नेट बैंकिंग या मोबाइल ऐप से, या जन सुरक्षा पोर्टल पर जमा करें।",
    "पावती-सह-बीमा प्रमाणपत्र लें और पासबुक में ₹20 की कटौती की पुष्टि करें।"
  ],
  "statusCheckGuide_en": "Your proof of cover is the acknowledgement slip cum certificate of insurance given by the branch at enrolment. Check your passbook or statement for the annual ₹20 debit after 25 May, and use the Jan Suraksha portal for policy search and grievances.",
  "statusCheckGuide_hi": "कवर का प्रमाण वही पावती-सह-बीमा प्रमाणपत्र है जो शाखा नामांकन के समय देती है। 25 मई के बाद पासबुक या स्टेटमेंट में सालाना ₹20 की कटौती देखें, और पॉलिसी सर्च व शिकायत के लिए जन सुरक्षा पोर्टल का उपयोग करें।",
  "officialStatusUrl": "https://www.jansuraksha.gov.in/",
  "commonProblems_en": [
    {
      "problem": "The claim was filed for an illness or a hospital bill",
      "solution": "PMSBY covers only death or disability caused by an accident. The official FAQ says there is no provision for reimbursement of hospitalisation expenses, so such a claim cannot be paid."
    },
    {
      "problem": "A claim for a smaller injury was rejected",
      "solution": "Payment follows only the listed definitions: ₹2 lakh for the named total losses, ₹1 lakh for loss of sight of one eye or loss of use of one hand or foot. Any lesser disability, such as a finger or a tooth, pays nothing."
    },
    {
      "problem": "The claim was returned for want of a police report",
      "solution": "Road, rail and similar vehicular accidents, drowning and deaths involving a crime must be reported to the police. For a snake bite or a fall from a tree, the immediate hospital record supports the cause of death."
    },
    {
      "problem": "Cover lapsed because the ₹20 could not be debited",
      "solution": "Insufficiency of balance is one of the listed reasons the accident cover stops. Re-joining needs a fresh consent form, and the new cover starts from the date of the new debit."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "क्लेम बीमारी या अस्पताल के बिल पर जमा किया गया",
      "solution": "PMSBY सिर्फ दुर्घटना से हुई मृत्यु या दिव्यांगता पर है। आधिकारिक FAQ के मुताबिक अस्पताल में भर्ती होने के खर्च की कोई प्रतिपूर्ति नहीं है, इसलिए ऐसा क्लेम मंज़ूर नहीं हो सकता।"
    },
    {
      "problem": "छोटी चोट का क्लेम नामंज़ूर हो गया",
      "solution": "भुगतान सिर्फ तय परिभाषाओं पर होता है: बताई गई पूर्ण क्षतियों पर ₹2 लाख, एक आंख की दृष्टि या एक हाथ/पैर के उपयोग की क्षति पर ₹1 लाख। उँगली या दाँत जैसी कम दिव्यांगता पर कुछ नहीं मिलता।"
    },
    {
      "problem": "पुलिस रिपोर्ट न होने से क्लेम लौटा दिया गया",
      "solution": "सड़क, रेल और ऐसी ही वाहन दुर्घटनाओं, डूबने और अपराध वाली मौतों की सूचना पुलिस को देनी होती है। साँप काटने या पेड़ से गिरने जैसी घटनाओं में तुरंत का अस्पताल रिकॉर्ड मृत्यु के कारण का प्रमाण बनता है।"
    },
    {
      "problem": "₹20 कट न पाने से कवर टूट गया",
      "solution": "अपर्याप्त बैलेंस कवर समाप्त होने की सूचीबद्ध वजहों में है। दोबारा जुड़ने के लिए नया सहमति फॉर्म लगेगा, और नया कवर नई कटौती की तारीख से शुरू होगा।"
    }
  ],
  "faqs_en": [
    {
      "q": "How much does PMSBY cost and what does it pay?",
      "a": "₹20 a year. It pays ₹2 lakh for accidental death or the total losses defined in the scheme, and ₹1 lakh for total loss of sight of one eye or loss of use of one hand or one foot."
    },
    {
      "q": "Who can join PMSBY?",
      "a": "Any individual bank or post office account holder aged 18 to 70 years, including joint account holders. Institutional accounts cannot join, and only one account can be used."
    },
    {
      "q": "What counts as total disability that pays ₹2 lakh?",
      "a": "Total and irrecoverable loss of both eyes, or loss of use of both hands or both feet, or loss of sight of one eye together with loss of use of one hand or one foot."
    },
    {
      "q": "When does PMSBY pay ₹1 lakh instead of ₹2 lakh?",
      "a": "For total and irrecoverable loss of sight of one eye, or loss of use of one hand or one foot. Any lesser disability pays nothing."
    },
    {
      "q": "Is suicide covered under PMSBY?",
      "a": "No. Death by suicide is not covered. Death by murder is covered, and so is death or disability from a natural calamity such as an earthquake or flood."
    },
    {
      "q": "Does PMSBY pay hospital or treatment bills after an accident?",
      "a": "No. The official FAQ states that there is no provision for reimbursement of hospitalisation expenses following an accident."
    },
    {
      "q": "Is there a waiting period in PMSBY?",
      "a": "No. Risk cover starts from the date the premium is auto-debited, whether you are a new member, a late joiner or someone who re-joins after a break."
    },
    {
      "q": "Do I need an FIR to claim PMSBY?",
      "a": "For road, rail and similar vehicular accidents, drowning, and deaths involving a crime, the accident should be reported to the police. For a snake bite or a fall from a tree, the immediate hospital record supports the cause."
    },
    {
      "q": "Which documents are needed for a PMSBY claim?",
      "a": "The claim-cum-discharge form, proof of permanent disability or proof of accidental death, the nominee's KYC, the passbook first two pages or a cancelled cheque, and proof of being a legal heir if the claimant is not the nominee."
    },
    {
      "q": "Who receives the PMSBY claim amount?",
      "a": "A disability claim is credited to the insured member's own account. A death claim is paid to the nominee's account, or to the legal heir if no nominee was named."
    },
    {
      "q": "Can I claim from two banks where PMSBY premium was debited?",
      "a": "No. Only one claim is allowed. If premium reaches the insurer from more than one account, the cover stays with one account and the extra premium is forfeited."
    },
    {
      "q": "How do I get proof that I am covered under PMSBY?",
      "a": "The bank or post office gives an acknowledgement slip cum certificate of insurance at enrolment. Keep it, and check your passbook for the annual ₹20 debit each year."
    },
    {
      "q": "Until what age does PMSBY cover continue?",
      "a": "Until age 70. The cover also stops if the account is closed, if the balance is too low for the debit, or if the same person is covered through more than one account."
    }
  ],
  "faqs_hi": [
    {
      "q": "PMSBY में कितना प्रीमियम है और क्या मिलता है?",
      "a": "सालाना ₹20। दुर्घटना-मृत्यु या योजना में तय पूर्ण क्षतियों पर ₹2 लाख, और एक आंख की दृष्टि या एक हाथ/पैर के उपयोग की पूर्ण क्षति पर ₹1 लाख।"
    },
    {
      "q": "PMSBY में कौन जुड़ सकता है?",
      "a": "18 से 70 वर्ष का कोई भी व्यक्तिगत बैंक या डाकघर खाताधारक, संयुक्त खाताधारक सहित। संस्थागत खाते नहीं जुड़ सकते, और सिर्फ एक खाते का उपयोग हो सकता है।"
    },
    {
      "q": "₹2 लाख देने वाली पूर्ण दिव्यांगता क्या है?",
      "a": "दोनों आंखों की पूर्ण और अपूरणीय क्षति, या दोनों हाथ या दोनों पैर के उपयोग की क्षति, या एक आंख की दृष्टि और एक हाथ या पैर के उपयोग की क्षति।"
    },
    {
      "q": "PMSBY में ₹2 लाख की जगह ₹1 लाख कब मिलता है?",
      "a": "एक आंख की दृष्टि की पूर्ण और अपूरणीय क्षति, या एक हाथ या एक पैर के उपयोग की क्षति पर। इससे कम दिव्यांगता पर कुछ नहीं मिलता।"
    },
    {
      "q": "क्या PMSBY में आत्महत्या कवर है?",
      "a": "नहीं। आत्महत्या से मृत्यु कवर नहीं है। हत्या से मृत्यु कवर है, और भूकंप या बाढ़ जैसी प्राकृतिक आपदा से मृत्यु या दिव्यांगता भी कवर है।"
    },
    {
      "q": "क्या PMSBY दुर्घटना के बाद अस्पताल का बिल देता है?",
      "a": "नहीं। आधिकारिक FAQ में स्पष्ट है कि दुर्घटना के बाद अस्पताल में भर्ती होने के खर्च की कोई प्रतिपूर्ति नहीं है।"
    },
    {
      "q": "क्या PMSBY में कोई प्रतीक्षा अवधि है?",
      "a": "नहीं। जोखिम कवर प्रीमियम के ऑटो-डेबिट की तारीख से शुरू होता है, चाहे आप नए सदस्य हों, देर से जुड़ रहे हों या बीच में निकलकर दोबारा जुड़ रहे हों।"
    },
    {
      "q": "क्या PMSBY क्लेम के लिए FIR ज़रूरी है?",
      "a": "सड़क, रेल और ऐसी ही वाहन दुर्घटनाओं, डूबने और अपराध वाली मौतों की सूचना पुलिस को देनी होती है। साँप काटने या पेड़ से गिरने जैसी घटनाओं में तुरंत का अस्पताल रिकॉर्ड कारण का प्रमाण बनता है।"
    },
    {
      "q": "PMSBY क्लेम के लिए कौन से दस्तावेज़ चाहिए?",
      "a": "क्लेम-सह-डिस्चार्ज फॉर्म, स्थायी दिव्यांगता का प्रमाण या दुर्घटना-मृत्यु का प्रमाण, नॉमिनी का केवाईसी, पासबुक के पहले दो पृष्ठ या कैंसिल चेक, और अगर दावेदार नॉमिनी नहीं है तो कानूनी वारिस होने का प्रमाण।"
    },
    {
      "q": "PMSBY की क्लेम राशि किसे मिलती है?",
      "a": "दिव्यांगता की राशि बीमित सदस्य के अपने खाते में आती है। मृत्यु की राशि नॉमिनी के खाते में, और नॉमिनी न हो तो कानूनी वारिस को मिलती है।"
    },
    {
      "q": "जिन दो बैंकों से PMSBY प्रीमियम कटा, वहाँ से दो क्लेम ले सकते हैं?",
      "a": "नहीं। एक ही क्लेम मान्य है। अगर एक से अधिक खातों से प्रीमियम बीमा कंपनी तक पहुँच जाए, तो कवर एक ही खाते के साथ रहेगा और अतिरिक्त प्रीमियम ज़ब्त होगा।"
    },
    {
      "q": "PMSBY कवर होने का प्रमाण कैसे मिलेगा?",
      "a": "नामांकन के समय बैंक या डाकघर पावती-सह-बीमा प्रमाणपत्र देता है। इसे संभालकर रखें, और हर साल पासबुक में ₹20 की कटौती जाँचते रहें।"
    },
    {
      "q": "PMSBY का कवर किस आयु तक चलता है?",
      "a": "70 वर्ष की आयु तक। कवर तब भी रुक जाता है जब खाता बंद हो जाए, कटौती के लिए बैलेंस कम हो, या एक ही व्यक्ति का कवर एक से अधिक खातों से हो।"
    }
  ],
  "officialSources": [
    {
      "name": "PMSBY — Department of Financial Services, Ministry of Finance (official FAQ)",
      "authority": "Department of Financial Services, Government of India",
      "url": "https://financialservices.gov.in/pmsby",
      "verificationDate": "December 2026"
    },
    {
      "name": "FAQs on PMSBY — Jan Suraksha (PDF)",
      "authority": "Department of Financial Services, Government of India",
      "url": "https://www.jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf",
      "verificationDate": "December 2026"
    },
    {
      "name": "PMSBY claim-cum-discharge form — Jan Suraksha (PDF)",
      "authority": "Department of Financial Services, Government of India",
      "url": "https://jansuraksha.gov.in/Files/PMSBY/English/ClaimForm.pdf",
      "verificationDate": "December 2026"
    },
    {
      "name": "PIB backgrounder, 12 August 2026 — PMSBY enrolments and claims",
      "authority": "Press Information Bureau, Government of India",
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298306",
      "verificationDate": "December 2026"
    }
  ],
  "keywords": [
    "pmsby",
    "pmsby 20 rupees insurance",
    "pmsby claim",
    "pmsby claim documents",
    "pmsby disability cover",
    "pmsby age limit 70",
    "pmsby certificate download",
    "pmsby apply online",
    "pmsby vs pmjjby",
    "pmsby accident insurance 2 lakh",
    "pmsby nomination",
    "प्रधानमंत्री सुरक्षा बीमा योजना",
    "पीएमएसबीवाई 20 रुपये बीमा",
    "सुरक्षा बीमा क्लेम",
    "सुरक्षा बीमा दिव्यांगता",
    "सुरक्षा बीमा 70 वर्ष",
    "सुरक्षा बीमा सर्टिफिकेट"
  ],
  "metaDescription_en": "PMSBY: ₹2 lakh for accidental death or total disability and ₹1 lakh for one eye or limb, for ₹20 a year. Age 18–70, no waiting period, exact claim documents.",
  "metaDescription_hi": "PMSBY: सालाना ₹20 में दुर्घटना-मृत्यु या पूर्ण दिव्यांगता पर ₹2 लाख, एक आंख या अंग की क्षति पर ₹1 लाख। आयु 18-70, कोई प्रतीक्षा अवधि नहीं, क्लेम के दस्तावेज़।"
},

{
  "id": "pm-jeevan-jyoti-bima",
  "slug": "pm-jeevan-jyoti-bima-yojana-life-cover",
  "title_en": "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY) – ₹2 Lakh Life Cover at ₹436 a Year",
  "seoTitle_en": "PMJJBY: ₹2 Lakh Life Cover at ₹436, Claim Rules",
  "title_hi": "प्रधानमंत्री जीवन ज्योति बीमा योजना (PMJJBY) – ₹436 सालाना में ₹2 लाख का जीवन बीमा",
  "seoTitle_hi": "पीएम जीवन ज्योति बीमा: ₹436 में ₹2 लाख कवर, क्लेम नियम",
  "shortTitle_en": "PM Jeevan Jyoti Bima",
  "shortTitle_hi": "पीएम जीवन ज्योति बीमा",
  "category": "pension",
  "state": "all-india",
  "stateLabel_en": "Central Scheme (All India)",
  "stateLabel_hi": "केंद्रीय योजना (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "December 2026",
  "benefitSummary_en": "₹2 lakh is paid to your nominee on death due to any reason, for a ₹436 annual premium auto-debited from your bank or post office account. Entry is at 18–50 and the cover can be renewed until 55.",
  "benefitSummary_hi": "किसी भी कारण से मृत्यु पर नॉमिनी को ₹2 लाख, सालाना ₹436 प्रीमियम पर जो बैंक या डाकघर खाते से ऑटो-डेबिट होता है। प्रवेश 18 से 50 वर्ष, और कवर 55 वर्ष तक नवीनीकृत हो सकता है।",
  "benefitAmount_en": "₹2 lakh life cover for ₹436 a year",
  "benefitAmount_hi": "₹436 सालाना में ₹2 लाख का जीवन बीमा कवर",
  "whoCanApply_en": "Individual bank or post office account holders aged 18 to 50, including joint account holders.",
  "whoCanApply_hi": "18 से 50 वर्ष के व्यक्तिगत बैंक या डाकघर खाताधारक, संयुक्त खाताधारक सहित।",
  "applicationMode": "Bank or post office branch, net banking, or the Jan Suraksha portal",
  "applicationMode_hi": "बैंक या डाकघर शाखा, नेट बैंकिंग, या जन सुरक्षा पोर्टल",
  "bannerImage": "/images/schemes/pm-jeevan-jyoti-bima.webp",
  "whatIsThis_en": "PMJJBY is a one-year renewable term life insurance scheme run by the Department of Financial Services with banks, post offices and life insurers, and it pays ₹2 lakh to the nominee on the member's death from any cause. It is pure term cover: there is no maturity, money-back or surrender value. Entry is allowed between 18 and 50, the cover can be renewed until 55, and the first 30 days carry a waiting period for death other than by accident.",
  "whatIsThis_hi": "PMJJBY वित्तीय सेवाएँ विभाग द्वारा बैंकों, डाकघरों और जीवन बीमा कंपनियों के साथ चलाई जाने वाली एक वर्षीय नवीनीकरण योग्य टर्म जीवन बीमा योजना है, जो सदस्य की किसी भी कारण से मृत्यु पर नॉमिनी को ₹2 लाख देती है। यह शुद्ध टर्म कवर है: कोई मैच्योरिटी, मनी-बैक या सरेंडर वैल्यू नहीं। प्रवेश 18 से 50 वर्ष के बीच, कवर 55 वर्ष तक नवीनीकृत हो सकता है, और पहले 30 दिनों में दुर्घटना के अलावा मृत्यु पर प्रतीक्षा अवधि लागू होती है।",
  "benefitsList_en": [
    "₹2 lakh paid to the nominee on death from any cause, including illness, an accident, a natural calamity, suicide or murder.",
    "₹436 annual premium, auto-debited in one instalment; a part premium of ₹342, ₹228 or ₹114 applies in the first year depending on the month of joining.",
    "The ₹2 lakh cover is in addition to any other insurance the member already holds.",
    "No medical examination is part of the enrolment process; a consent-cum-declaration form and an auto-debit mandate are enough.",
    "The insurer processes a claim within seven days of receiving the papers from the bank, and the amount is credited to the nominee's account."
  ],
  "benefitsList_hi": [
    "किसी भी कारण से मृत्यु पर नॉमिनी को ₹2 लाख — बीमारी, दुर्घटना, प्राकृतिक आपदा, आत्महत्या या हत्या सहित।",
    "सालाना ₹436 प्रीमियम, एक ही किस्त में ऑटो-डेबिट; पहले साल जुड़ने के महीने के हिसाब से ₹342, ₹228 या ₹114 का आंशिक प्रीमियम।",
    "यह ₹2 लाख का कवर सदस्य के पास पहले से मौजूद किसी भी बीमा के अतिरिक्त है।",
    "नामांकन प्रक्रिया में कोई मेडिकल जाँच नहीं; सहमति-सह-घोषणा फॉर्म और ऑटो-डेबिट अधिकार पर्याप्त है।",
    "बैंक से कागज़ मिलने के सात दिन के भीतर बीमा कंपनी क्लेम निपटाती है और राशि नॉमिनी के खाते में जमा होती है।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Holder of an individual bank or post office account — single or joint; in a joint account every holder can join separately.",
      "Age between 18 and 50 years at the time of enrolment.",
      "Enrolment through only one account, even if you hold accounts in several banks or post offices.",
      "An NRI holding an account at a branch in India, with the claim payable in Indian rupees only.",
      "Membership can be renewed every year until age 55, when the assurance ends."
    ],
    "eligibleIf_hi": [
      "व्यक्तिगत बैंक या डाकघर खाताधारक — एकल या संयुक्त; संयुक्त खाते में हर धारक अलग से जुड़ सकता है।",
      "नामांकन के समय आयु 18 से 50 वर्ष के बीच।",
      "कई बैंकों या डाकघरों में खाते होने पर भी नामांकन सिर्फ एक खाते से।",
      "भारत की शाखा में खाता रखने वाला NRI भी पात्र, पर क्लेम का भुगतान केवल भारतीय रुपये में।",
      "सदस्यता हर साल 55 वर्ष की आयु तक नवीनीकृत हो सकती है, जिसके बाद कवर समाप्त हो जाता है।"
    ],
    "notEligibleIf_en": [
      "Anyone below 18 or above 50 years at the time of first enrolment.",
      "A person without an individual bank or post office account.",
      "Institutional account holders.",
      "Anyone seeking a second policy through another account — the cover stays capped at ₹2 lakh and the extra premium is forfeited."
    ],
    "notEligibleIf_hi": [
      "पहले नामांकन के समय 18 से कम या 50 से अधिक आयु।",
      "जिसके पास व्यक्तिगत बैंक या डाकघर खाता नहीं है।",
      "संस्थागत खाताधारक।",
      "दूसरे खाते से दूसरी पॉलिसी लेने वाले — कवर ₹2 लाख पर सीमित रहता है और अतिरिक्त प्रीमियम ज़ब्त होता है।"
    ]
  },
  "requiredDocuments_en": [
    "Savings account passbook of the bank or post office where you will be enrolled (single or joint account).",
    "PMJJBY consent-cum-declaration form, signed, with the auto-debit mandate for ₹436.",
    "Nominee's name, age and relationship, filled in the same form.",
    "Aadhaar number — marked optional on the official claim form, so quoting it is not a condition of joining.",
    "Claim-cum-discharge form, filled and signed by the nominee or the claimant.",
    "Proof of death — the death certificate; proof of accidental death if death occurred within 30 days of joining.",
    "KYC document of the nominee or claimant, along with the Aadhaar and PAN numbers of the member and the nominee.",
    "Nominee's passbook first two pages, account statement or cancelled cheque, for the credit.",
    "Proof that the claimant is a legal heir, if the nominee has died or no nominee was named."
  ],
  "requiredDocuments_hi": [
    "उसी बैंक या डाकघर की बचत खाता पासबुक जहाँ नामांकन होगा (एकल या संयुक्त खाता)।",
    "PMJJBY सहमति-सह-घोषणा फॉर्म, हस्ताक्षर सहित, ₹436 के ऑटो-डेबिट अधिकार के साथ।",
    "उसी फॉर्म में नॉमिनी का नाम, आयु और संबंध।",
    "आधार संख्या — आधिकारिक क्लेम फॉर्म पर वैकल्पिक, इसलिए यह जुड़ने की शर्त नहीं है।",
    "क्लेम-सह-डिस्चार्ज फॉर्म, नॉमिनी या दावेदार के हस्ताक्षर सहित।",
    "मृत्यु का प्रमाण — मृत्यु प्रमाण पत्र; जुड़ने के 30 दिन के भीतर मृत्यु हुई हो तो दुर्घटना-मृत्यु का प्रमाण।",
    "नॉमिनी या दावेदार का केवाईसी दस्तावेज़, सदस्य व नॉमिनी की आधार और पैन संख्या के साथ।",
    "राशि जमा होने के लिए नॉमिनी की पासबुक के पहले दो पृष्ठ, खाता विवरण या कैंसिल चेक।",
    "अगर नॉमिनी की मृत्यु हो गई या कोई नॉमिनी नहीं था, तो दावेदार के कानूनी वारिस होने का प्रमाण।"
  ],
  "howToApply_en": [
    "Fill the PMJJBY consent-cum-declaration form and sign the auto-debit mandate for ₹436.",
    "Add the nominee's name, age and relationship in the same form.",
    "Submit it at your bank or post office branch, through net banking or the mobile app, or on the Jan Suraksha portal.",
    "Confirm the premium debit in your passbook or statement, usually between 25 May and 1 June, and keep the enrolment record."
  ],
  "howToApply_hi": [
    "PMJJBY सहमति-सह-घोषणा फॉर्म भरें और ₹436 के ऑटो-डेबिट अधिकार पर हस्ताक्षर करें।",
    "उसी फॉर्म में नॉमिनी का नाम, आयु और संबंध भरें।",
    "फॉर्म बैंक या डाकघर शाखा में, नेट बैंकिंग या मोबाइल ऐप से, या जन सुरक्षा पोर्टल पर जमा करें।",
    "आम तौर पर 25 मई से 1 जून के बीच पासबुक या स्टेटमेंट में प्रीमियम कटौती जाँचें और नामांकन का रिकॉर्ड रखें।"
  ],
  "statusCheckGuide_en": "Check your passbook or account statement for the annual ₹436 debit and confirm the nomination at your branch, since the bank is the master policyholder. The Jan Suraksha portal also offers policy search, claim tracking and grievance filing for enrolled members.",
  "statusCheckGuide_hi": "पासबुक या खाता विवरण में सालाना ₹436 की कटौती देखें और शाखा में नॉमिनेशन की पुष्टि करें, क्योंकि बैंक ही मास्टर पॉलिसीधारक है। जन सुरक्षा पोर्टल पर पॉलिसी सर्च, क्लेम ट्रैकिंग और शिकायत दर्ज करने की सुविधा भी है।",
  "officialStatusUrl": "https://www.jansuraksha.gov.in/",
  "commonProblems_en": [
    {
      "problem": "Premium was debited but there is no confirmation of enrolment",
      "solution": "Ask the branch for the enrolment record, since the bank or post office is the master policyholder and keeps the consent-cum-declaration form; the Jan Suraksha portal also allows a policy search."
    },
    {
      "problem": "A claim was refused for a death in the first 30 days",
      "solution": "Only accidental death is covered in the first 30 days. A death from any other cause in that window is not admissible under the scheme rules, and the waiting period applies again after a break in membership."
    },
    {
      "problem": "The cover lapsed because the account balance was low",
      "solution": "A short balance means the premium could not be debited, and insufficiency of balance is one of the listed reasons the assurance stops. Re-joining later starts a fresh 30-day waiting period."
    },
    {
      "problem": "Premium was debited from two accounts",
      "solution": "Only one policy can be held. The cover stays capped at ₹2 lakh and the premium paid for the duplicate insurance is forfeited."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "प्रीमियम कट गया पर नामांकन की पुष्टि नहीं मिली",
      "solution": "शाखा से नामांकन का रिकॉर्ड माँगें, क्योंकि बैंक या डाकघर ही मास्टर पॉलिसीधारक है और सहमति-सह-घोषणा फॉर्म उसी के पास रहता है; जन सुरक्षा पोर्टल पर पॉलिसी सर्च भी कर सकते हैं।"
    },
    {
      "problem": "पहले 30 दिनों में मृत्यु पर क्लेम नामंज़ूर हो गया",
      "solution": "पहले 30 दिनों में सिर्फ दुर्घटना-मृत्यु कवर है। इस अवधि में किसी अन्य कारण से मृत्यु योजना के नियमों के तहत मान्य नहीं है, और सदस्यता टूटने के बाद दोबारा जुड़ने पर प्रतीक्षा अवधि फिर लागू होती है।"
    },
    {
      "problem": "खाते में बैलेंस कम होने से कवर टूट गया",
      "solution": "बैलेंस कम होने पर प्रीमियम कट नहीं पाता, और अपर्याप्त बैलेंस कवर समाप्त होने की सूचीबद्ध वजहों में है। बाद में दोबारा जुड़ने पर 30 दिन की नई प्रतीक्षा अवधि लगती है।"
    },
    {
      "problem": "दो खातों से प्रीमियम कट गया",
      "solution": "एक ही पॉलिसी रखी जा सकती है। कवर ₹2 लाख पर सीमित रहता है और दोहरे बीमा का प्रीमियम ज़ब्त हो जाता है।"
    }
  ],
  "faqs_en": [
    {
      "q": "How much does PMJJBY cost and what is the cover?",
      "a": "₹436 a year for ₹2 lakh of cover on death due to any reason, auto-debited in one instalment from your bank or post office account."
    },
    {
      "q": "Who can join PMJJBY?",
      "a": "Any individual bank or post office account holder aged 18 to 50 years, including joint account holders. Institutional accounts cannot join."
    },
    {
      "q": "Can I join PMJJBY after turning 50?",
      "a": "No. Entry closes after 50, but members who joined earlier can keep renewing until they turn 55."
    },
    {
      "q": "What is the 30-day waiting period in PMJJBY?",
      "a": "A death other than by accident in the first 30 days of enrolment is not payable. It applies to new members, late joiners and anyone who re-joins after a break; accidental death is covered from day one."
    },
    {
      "q": "Is suicide or murder covered under PMJJBY?",
      "a": "Yes. The scheme pays on death due to any reason, and the official FAQ names suicide and murder among covered events. Only the 30-day waiting period for non-accidental death applies at the start."
    },
    {
      "q": "Do I need a medical test to join PMJJBY?",
      "a": "The official enrolment process has no medical examination step. It is a consent-cum-declaration form with an auto-debit mandate at your bank or post office."
    },
    {
      "q": "When is the PMJJBY premium debited?",
      "a": "In one instalment each year, usually after 25 May and not later than 1 June, because the policy year runs from 1 June to 31 May."
    },
    {
      "q": "What happens if my balance is low on the debit date?",
      "a": "The premium cannot be debited and the cover can lapse, since insufficiency of balance is one of the listed reasons the assurance stops. Re-joining later starts a fresh 30-day waiting period."
    },
    {
      "q": "Can I hold PMJJBY policies from two banks?",
      "a": "No. You may join through only one account. If premium is received twice, the cover remains at ₹2 lakh and the duplicate premium is forfeited."
    },
    {
      "q": "Which documents does the nominee need for a PMJJBY claim?",
      "a": "The claim-cum-discharge form, proof of death, the nominee's KYC, and the nominee's passbook first two pages or a cancelled cheque, submitted at the branch where the member was enrolled."
    },
    {
      "q": "How long does a PMJJBY claim take?",
      "a": "The claim form asks for submission preferably within 30 days of the death, and the insurer processes the claim within seven days of receiving the papers from the bank."
    },
    {
      "q": "Is there any maturity or surrender benefit in PMJJBY?",
      "a": "No. PMJJBY is pure term insurance: nothing is paid if the member survives the policy year, and there is no surrender value or money-back component."
    }
  ],
  "faqs_hi": [
    {
      "q": "PMJJBY में कितना प्रीमियम लगता है और कितना कवर मिलता है?",
      "a": "सालाना ₹436 में किसी भी कारण से मृत्यु पर ₹2 लाख का कवर, जो बैंक या डाकघर खाते से एक ही किस्त में ऑटो-डेबिट होता है।"
    },
    {
      "q": "PMJJBY में कौन जुड़ सकता है?",
      "a": "18 से 50 वर्ष का कोई भी व्यक्तिगत बैंक या डाकघर खाताधारक, संयुक्त खाताधारक सहित। संस्थागत खाते नहीं जुड़ सकते।"
    },
    {
      "q": "क्या 50 वर्ष के बाद PMJJBY में जुड़ा जा सकता है?",
      "a": "नहीं। 50 के बाद नया प्रवेश नहीं होता, लेकिन जो सदस्य पहले जुड़ चुके हैं वे 55 वर्ष तक नवीनीकरण करते रह सकते हैं।"
    },
    {
      "q": "PMJJBY में 30 दिन की प्रतीक्षा अवधि क्या है?",
      "a": "नामांकन के पहले 30 दिनों में दुर्घटना के अलावा किसी कारण से मृत्यु पर भुगतान नहीं होता। यह नए सदस्यों, देर से जुड़ने वालों और सदस्यता टूटने के बाद दोबारा जुड़ने वालों पर लागू है; दुर्घटना-मृत्यु पहले दिन से कवर है।"
    },
    {
      "q": "क्या आत्महत्या या हत्या PMJJBY में कवर है?",
      "a": "हाँ। योजना किसी भी कारण से मृत्यु पर भुगतान करती है, और आधिकारिक FAQ में आत्महत्या व हत्या कवर घटनाओं में गिनाई गई हैं। शुरुआत में सिर्फ दुर्घटना के अलावा मृत्यु पर 30 दिन की प्रतीक्षा अवधि लागू होती है।"
    },
    {
      "q": "क्या PMJJBY में जुड़ने के लिए मेडिकल जाँच करानी पड़ती है?",
      "a": "आधिकारिक नामांकन प्रक्रिया में कोई मेडिकल जाँच चरण नहीं है। बैंक या डाकघर में सहमति-सह-घोषणा फॉर्म और ऑटो-डेबिट अधिकार ही पर्याप्त है।"
    },
    {
      "q": "PMJJBY का प्रीमियम कब कटता है?",
      "a": "हर साल एक ही किस्त में, आम तौर पर 25 मई के बाद और 1 जून से पहले, क्योंकि पॉलिसी वर्ष 1 जून से 31 मई तक चलता है।"
    },
    {
      "q": "कटौती की तारीख पर खाते में बैलेंस कम हो तो क्या होता है?",
      "a": "प्रीमियम कट नहीं पाता और कवर टूट सकता है, क्योंकि अपर्याप्त बैलेंस कवर समाप्त होने की सूचीबद्ध वजहों में है। बाद में दोबारा जुड़ने पर 30 दिन की नई प्रतीक्षा अवधि लगती है।"
    },
    {
      "q": "क्या दो बैंकों से दो PMJJBY पॉलिसी रखी जा सकती हैं?",
      "a": "नहीं। नामांकन सिर्फ एक खाते से हो सकता है। अगर दो बार प्रीमियम मिल जाए, तो कवर ₹2 लाख ही रहेगा और दोहरा प्रीमियम ज़ब्त होगा।"
    },
    {
      "q": "PMJJBY क्लेम के लिए नॉमिनी को कौन से दस्तावेज़ चाहिए?",
      "a": "क्लेम-सह-डिस्चार्ज फॉर्म, मृत्यु का प्रमाण, नॉमिनी का केवाईसी, और नॉमिनी की पासबुक के पहले दो पृष्ठ या कैंसिल चेक — यह सब उसी शाखा में जहाँ सदस्य का नामांकन था।"
    },
    {
      "q": "PMJJBY का क्लेम कितने दिन में मिलता है?",
      "a": "फॉर्म में मृत्यु के 30 दिन के भीतर जमा करने को कहा गया है, और बैंक से कागज़ मिलने के सात दिन के भीतर बीमा कंपनी क्लेम निपटाती है।"
    },
    {
      "q": "क्या PMJJBY में मैच्योरिटी या सरेंडर लाभ मिलता है?",
      "a": "नहीं। PMJJBY शुद्ध टर्म बीमा है: पॉलिसी वर्ष पूरा होने पर कुछ नहीं मिलता, और कोई सरेंडर वैल्यू या मनी-बैक नहीं है।"
    }
  ],
  "officialSources": [
    {
      "name": "PMJJBY — Department of Financial Services, Ministry of Finance (official FAQ)",
      "authority": "Department of Financial Services, Government of India",
      "url": "https://financialservices.gov.in/pmjjby",
      "verificationDate": "December 2026"
    },
    {
      "name": "FAQs on PMJJBY — Jan Suraksha (PDF)",
      "authority": "Department of Financial Services, Government of India",
      "url": "https://www.jansuraksha.gov.in/Files/PMJJBY/ENGLISH/FAQ.pdf",
      "verificationDate": "December 2026"
    },
    {
      "name": "PMJJBY claim-cum-discharge form — Jan Suraksha (PDF)",
      "authority": "Department of Financial Services, Government of India",
      "url": "https://jansuraksha.gov.in/Files/PMJJBY/English/ClaimForm.pdf",
      "verificationDate": "December 2026"
    },
    {
      "name": "PIB backgrounder, 12 August 2026 — PMJJBY enrolments and claims",
      "authority": "Press Information Bureau, Government of India",
      "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2298306",
      "verificationDate": "December 2026"
    }
  ],
  "keywords": [
    "pmjjby",
    "pmjjby premium 436",
    "pmjjby claim form",
    "pmjjby claim documents",
    "pmjjby age limit",
    "pmjjby 55 years cover",
    "pmjjby 30 days waiting period",
    "pmjjby renewal date",
    "pmjjby online apply",
    "pmjjby vs pmsby",
    "pmjjby nominee",
    "pmjjby status check",
    "प्रधानमंत्री जीवन ज्योति बीमा योजना",
    "पीएमजेजेबीवाई प्रीमियम 436",
    "जीवन ज्योति बीमा क्लेम",
    "जीवन ज्योति बीमा दस्तावेज",
    "जीवन ज्योति बीमा 55 वर्ष",
    "जीवन ज्योति बीमा नॉमिनी"
  ],
  "metaDescription_en": "PMJJBY: ₹2 lakh life cover for ₹436 a year, paid to your nominee on death from any cause. Entry at 18–50, cover till 55, 30-day waiting period, and the exact claim documents.",
  "metaDescription_hi": "PMJJBY: सालाना ₹436 में ₹2 लाख का जीवन बीमा, किसी भी कारण से मृत्यु पर नॉमिनी को भुगतान। प्रवेश 18-50, कवर 55 तक, 30 दिन की प्रतीक्षा अवधि और क्लेम के दस्तावेज़।"
},

{
  "id": "bihar-kanya-utthan",
  "slug": "bihar-mukhyamantri-kanya-utthan-yojana",
  "title_en": "Bihar Mukhyamantri Kanya Utthan Yojana – ₹50,000 Graduation Scholarship, Medhasoft Online Apply, Status Check & Eligibility",
    "seoTitle_en": "Bihar Kanya Utthan Yojana: ₹50,000 Apply & Status Check",
  "title_hi": "मुख्यमंत्री कन्या उत्थान योजना बिहार – स्नातक ₹50,000 व 12वीं ₹25,000 प्रोत्साहन, मेधासॉफ्ट ऑनलाइन आवेदन व पेमेंट स्टेटस",
    "seoTitle_hi": "बिहार कन्या उत्थान योजना: ₹50,000 आवेदन व पेमेंट स्टेटस",
  "shortTitle_en": "Bihar Kanya Utthan Yojana (Medhasoft ₹50k)",
  "shortTitle_hi": "कन्या उत्थान योजना (मेधासॉफ्ट ₹50,000)",
  "category": "women",
  "state": "bihar",
  "stateLabel_en": "Bihar State Scheme",
  "stateLabel_hi": "बिहार राज्य योजना",
  "status": "Active",
  "lastVerified": "November 2026",
  "benefitSummary_en": "Direct DBT incentive of up to ₹54,100 from birth through graduation, including a one-time ₹50,000 grant for female graduates (both married & unmarried) and ₹25,000 for unmarried 12th pass girls via the Medhasoft portal.",
  "benefitSummary_hi": "बिहार की बेटियों को जन्म से स्नातक तक कुल ₹54,100 की सरकारी सहायता। स्नातक उत्तीर्ण छात्राओं (विवाहित व अविवाहित दोनों) को एकमुश्त ₹50,000 तथा 12वीं पास अविवाहित छात्राओं को ₹25,000 सीधे बैंक खाते में (डीबीटी)।",
  "benefitAmount_en": "Up to ₹54,100 total (₹50,000 on graduation, ₹25,000 on 12th pass)",
  "benefitAmount_hi": "जन्म से स्नातक तक कुल ₹54,100 (स्नातक पर ₹50,000, 12वीं पर ₹25,000)",
  "whoCanApply_en": "Permanent female residents of Bihar who have passed 12th (unmarried) or Graduation (married/unmarried) from recognized colleges/universities in Bihar.",
  "whoCanApply_hi": "बिहार की स्थायी निवासी छात्राएं जिन्होंने राज्य के मान्यता प्राप्त कॉलेज/विश्वविद्यालय से 12वीं (अविवाहित) अथवा स्नातक (विवाहित/अविवाहित) उत्तीर्ण किया हो।",
  "applicationMode": "Online via Medhasoft Portal (medhasoft.bih.nic.in)",
  "applicationMode_hi": "ऑनलाइन, मेधासॉफ्ट पोर्टल (medhasoft.bih.nic.in) से",
  "bannerImage": "/images/schemes/bihar-kanya-utthan.webp",
  "whatIsThis_en": "Mukhyamantri Kanya Utthan Yojana is Bihar Government's flagship initiative administered by the Education and Social Welfare Departments to promote female education, prevent child marriage, and eliminate female foeticide. Under this scheme, financial assistance is disbursed at milestone educational stages from birth up to graduation. The largest component is the ₹50,000 direct bank transfer awarded to every female student graduating from any recognized university or college located in Bihar, regardless of marks, category, or marital status.",
  "whatIsThis_hi": "मुख्यमंत्री कन्या उत्थान योजना बिहार सरकार के शिक्षा एवं समाज कल्याण विभाग द्वारा संचालित एक अत्यंत महत्वाकांक्षी योजना है। इसका मुख्य उद्देश्य कन्या भ्रूण हत्या रोकना, बाल विवाह समाप्त करना और बेटियों को उच्च शिक्षा के लिए प्रोत्साहित करना है। योजना के तहत जन्म से लेकर स्नातक (Graduation) स्तर तक अलग-अलग चरणों में कुल ₹54,100 तक का वित्तीय सहयोग दिया जाता है। इसका सबसे प्रमुख घटक स्नातक पास छात्राओं को मिलने वाली ₹50,000 की एकमुश्त प्रोत्साहन राशि है, जो बिहार के किसी भी मान्यता प्राप्त विश्वविद्यालय/कॉलेज से उत्तीर्ण सभी छात्राओं (विवाहित व अविवाहित दोनों) को बिना किसी जाति या डिवीजन भेदभाव के सीधे बैंक खाते में दी जाती है।",
  "benefitsList_en": [
    "₹50,000 One-time Graduation Grant: Disbursed to every female graduate (B.A., B.Sc., B.Com., B.Tech, MBBS, BBA, BCA, etc.) passed from Bihar-based recognized universities.",
    "Marital Status Flexibility for Graduates: Unlike intermediate, married female graduates are 100% eligible for the full ₹50,000 amount.",
    "₹25,000 Intermediate (12th Pass) Grant: Awarded to unmarried girl students passing Class 12 exams from BSEB/recognized boards in Bihar.",
    "Early Childhood Assistance: ₹2,000 on birth registration, ₹1,000 on Aadhaar registration at age 1, and ₹2,000 on complete 2-year vaccination.",
    "School Uniform & Sanitary Napkin Allowance: Annual stipend for uniforms (Class 1 to 12) and ₹300 per year for menstrual hygiene napkins.",
    "100% Direct Bank Transfer (DBT): Money credited directly via PFMS into the student's personal bank account situated in a Bihar bank branch, eliminating middle-men."
  ],
  "benefitsList_hi": [
    "स्नातक उत्तीर्ण पर एकमुश्त ₹50,000: बिहार के किसी भी मान्यता प्राप्त विश्वविद्यालय से स्नातक (B.A., B.Sc., B.Com., B.Tech, MBBS, BBA, BCA आदि) उत्तीर्ण करने पर ₹50,000 का सीधा अनुदान।",
    "विवाहित व अविवाहित दोनों स्नातक छात्राएं पात्र: 12वीं के विपरीत, स्नातक पास ₹50,000 योजना में शादीशुदा छात्राओं को भी पूरा लाभ मिलता है।",
    "इंटरमीडिएट (12वीं पास) पर ₹25,000: बिहार बोर्ड अथवा मान्यता प्राप्त संस्थान से 12वीं उत्तीर्ण अविवाहित छात्राओं को ₹25,000 की प्रोत्साहन राशि।",
    "जन्म से प्रारंभिक सहायता: जन्म पर ₹2,000, 1 वर्ष पर आधार पंजीकरण होने पर ₹1,000 तथा 2 वर्ष तक पूर्ण टीकाकरण पर ₹2,000।",
    "पोशाक व सेनेटरी नैपकिन भत्ता: कक्षा 1 से 12वीं तक पोशाक राशि एवं माहवारी स्वच्छता हेतु ₹300 प्रति वर्ष सेनेटरी नैपकिन भत्ता।",
    "100% डायरेक्ट बेनिफिट ट्रांसफर (DBT): बिना किसी बिचौलिए के PFMS प्रणाली द्वारा सीधे छात्रा के बिहार स्थित व्यक्तिगत बैंक खाते में पैसा ट्रांसफर।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Must be a permanent domicile resident of Bihar.",
      "Must have completed Graduation (or equivalent degree) from a recognized state university, constituent college, or affiliated college located in Bihar.",
      "All academic divisions (1st Division, 2nd Division, 3rd Division/Pass) are equally eligible.",
      "For Graduation ₹50,000: Both married and unmarried female graduates are fully eligible.",
      "For Intermediate ₹25,000: Must be unmarried at the time of 12th results.",
      "Student must hold a sole/single bank account in her own name in a bank branch situated inside Bihar.",
      "Bank account must be actively linked with Aadhaar and mapped for NPCI DBT payments.",
      "Student's degree and result records must be uploaded and verified by the respective university on the Medhasoft portal."
    ],
    "eligibleIf_hi": [
      "छात्रा अनिवार्य रूप से बिहार राज्य की मूल/स्थायी निवासी होनी चाहिए।",
      "बिहार स्थित किसी भी मान्यता प्राप्त विश्वविद्यालय, अंगीभूत (Constituent) या संबद्ध (Affiliated) कॉलेज से स्नातक उत्तीर्ण होना अनिवार्य।",
      "सभी डिवीजन (प्रथम, द्वितीय अथवा तृतीय श्रेणी पास) समान रूप से ₹50,000 पाने के पात्र हैं।",
      "स्नातक ₹50,000 हेतु: विवाहित और अविवाहित दोनों छात्राएं 100% पात्र हैं।",
      "इंटरमीडिएट (12वीं) ₹25,000 हेतु: 12वीं पास होने के समय छात्रा का अविवाहित होना अनिवार्य है।",
      "छात्रा का अपना व्यक्तिगत (सिंगल) बैंक खाता होना चाहिए, जो बिहार राज्य में स्थित किसी बैंक शाखा में हो।",
      "बैंक खाते में आधार सीडिंग और NPCI डीबीटी मैपिंग सक्रिय (Active) होनी चाहिए।",
      "छात्रा का रिजल्ट संबंधित विश्वविद्यालय द्वारा मेधासॉफ्ट पोर्टल (medhasoft.bih.nic.in) पर अपलोड व सत्यापित होना चाहिए।"
    ],
    "notEligibleIf_en": [
      "Male candidates are strictly not eligible.",
      "Students holding permanent domicile outside Bihar state.",
      "Graduates from open/private distance universities outside Bihar not officially notified by the Bihar Education Department.",
      "Joint bank accounts (with parents or spouse) or bank branches located outside the territorial boundary of Bihar.",
      "Students whose bank account has inactive NPCI Aadhaar mapping leading to PFMS rejection."
    ],
    "notEligibleIf_hi": [
      "छात्र (पुरुष अभ्यर्थी) इस योजना के लिए पात्र नहीं हैं।",
      "बिहार राज्य के बाहर के स्थायी निवासी।",
      "बिहार से बाहर के ऐसे निजी/दूरस्थ विश्वविद्यालय जो बिहार सरकार के शिक्षा विभाग द्वारा अधिसूचित नहीं हैं।",
      "माता-पिता या पति के साथ संयुक्त (Joint) बैंक खाता अथवा बिहार राज्य के बाहर की बैंक शाखाओं में स्थित खाता मान्य नहीं होगा।",
      "बैंक खाते में NPCI आधार मैपिंग निष्क्रिय होने पर PFMS द्वारा आवेदन निरस्त कर दिया जाएगा।"
    ]
  },
  "requiredDocuments_en": [
    "Graduation Final Year Marksheet / Degree Certificate (bearing University Registration Number and Roll Number)",
    "Student's Aadhaar Card (Name, DOB & Father's Name should strictly match academic records)",
    "Bihar Domicile Certificate (निवास प्रमाण पत्र - issued by Revenue Officer/SDO in Bihar)",
    "Personal Bank Passbook (Showing Account Number, Bank Name, and IFSC of a branch inside Bihar)",
    "Active Mobile Number (For receiving OTP, User ID & Password via SMS)",
    "Active Personal Email ID",
    "Recent passport-size colour photograph and scanned signature of the student"
  ],
  "requiredDocuments_hi": [
    "स्नातक अंतिम वर्ष की अंकतालिका (Marksheet) व प्रवेश पत्र (जिसमें यूनिवर्सिटी रजिस्ट्रेशन नंबर व रोल नंबर अंकित हो)",
    "छात्रा का आधार कार्ड (जिसमें नाम, जन्मतिथि व पिता का नाम मार्कशीट के अनुरूप हो)",
    "बिहार का स्थायी निवास प्रमाण पत्र (सक्षम प्राधिकारी / अंचल अधिकारी / SDO द्वारा निर्गत)",
    "व्यक्तिगत बैंक पासबुक (जिसमें खाता संख्या, बैंक शाखा का नाम व IFSC कोड स्पष्ट हो, शाखा बिहार में होनी चाहिए)",
    "सक्रिय मोबाइल नंबर (रजिस्ट्रेशन, OTP, यूजर आईडी व पासवर्ड प्राप्त करने हेतु)",
    "सक्रिय व्यक्तिगत ईमेल आईडी",
    "हाल की पासपोर्ट साइज रंगीन फोटो और स्पष्ट डिजिटल हस्ताक्षर (Signature)"
  ],
  "howToApply_en": [
    "Step 1: Check Name on Portal: Visit medhasoft.bih.nic.in, click 'Mukhyamantri Kanya Utthan Yojana (Snathak)', and search your University, College, and Registration Number to verify if your result is uploaded.",
    "Step 2: Student Online Registration: Click 'Student Registration'. Enter University Registration No., Roll No., Father's Name, DOB, Aadhaar Number, and Bank details (IFSC & A/c). Verify mobile with OTP.",
    "Step 3: Department & Bank Verification (7-15 Days): The Education Department verifies Aadhaar with UIDAI, bank details with PFMS, and marks with the university. No action needed during this waiting period.",
    "Step 4: Receive User ID & Password: Once PFMS and University verify your application, User ID and Password are sent via SMS to your registered mobile phone.",
    "Step 5: Finalize Application: Login with received User ID and Password, verify uploaded details, check bank account preview, click 'Finalize Application', and submit the final verification OTP.",
    "Step 6: Payment Disbursement (DBT): Status progresses from 'Ready for Payment' to 'Payment in Process', and ₹50,000 is directly credited to your Bihar bank account."
  ],
  "howToApply_hi": [
    "चरण 1: पोर्टल पर रिजल्ट चेक करें: आधिकारिक वेबसाइट medhasoft.bih.nic.in पर जाएं, 'मुख्यमंत्री कन्या उत्थान योजना (स्नातक)' पर क्लिक करें और अपनी यूनिवर्सिटी, कॉलेज व रजिस्ट्रेशन नंबर डालकर चेक करें कि रिजल्ट अपलोड है या नहीं।",
    "चरण 2: ऑनलाइन छात्रा पंजीकरण (Registration): 'Student Registration' लिंक पर क्लिक करें। अपना यूनिवर्सिटी रजिस्ट्रेशन नंबर, रोल नंबर, जन्मतिथि, आधार विवरण व बैंक खाता (IFSC व A/c नंबर) दर्ज करें और OTP से सत्यापित करें।",
    "चरण 3: विभाग व PFMS सत्यापन (7 से 15 दिन): विभाग आपके आधार का UIDAI से, बैंक खाते का PFMS से तथा अंकों का यूनिवर्सिटी से मिलान करता है। इस अवधि में यूजर आईडी का इंतजार करें।",
    "चरण 4: User ID और Password प्राप्त करें: सत्यापन सफल होते ही आपके रजिस्टर्ड मोबाइल नंबर पर SMS द्वारा यूजर आईडी और पासवर्ड भेजा जाएगा।",
    "चरण 5: आवेदन को फाइनलाइज करें (Finalize Application): यूजर आईडी और पासवर्ड से लॉगिन करें, सभी विवरण जांचें, 'Finalize Application' पर क्लिक करें और मोबाइल OTP दर्ज कर अंतिम रूप से सबमिट करें।",
    "चरण 6: खाते में ₹50,000 क्रेडिट (DBT): पोर्टल पर स्टेटस 'Ready for Payment' से 'Payment in Process' में बदलेगा और कुछ ही दिनों में ₹50,000 की राशि सीधे आपके बैंक खाते में क्रेडिट हो जाएगी।"
  ],
  "statusCheckGuide_en": "Open medhasoft.bih.nic.in -> Select 'Mukhyamantri Kanya Utthan Yojana (Graduation)' -> Click 'Reports' menu and select 'Click Here to View Application Status' -> Enter your University Registration Number and click 'Search'. Key statuses explained: 1) 'Pending at University': College/University must approve your uploaded result. 2) 'Ready for Payment': Financial sanction completed, pending clearing. 3) 'Payment in Process': Amount initiated via PFMS DBT, credited within 3-7 working days. 4) 'Rejected by PFMS': Bank account seeding or NPCI mapping issue requiring bank branch visit.",
  "statusCheckGuide_hi": "मेधासॉफ्ट पोर्टल (medhasoft.bih.nic.in) पर जाएं -> 'मुख्यमंत्री कन्या उत्थान योजना (स्नातक)' चुनें -> 'Reports' मेन्यू में जाकर 'Click Here to View Application Status' पर क्लिक करें -> अपना यूनिवर्सिटी रजिस्ट्रेशन नंबर दर्ज कर 'Search' दबाएं। स्टेटस के मुख्य अर्थ: 1) 'Pending at University': यूनिवर्सिटी द्वारा सत्यापन प्रक्रियाधीन। 2) 'Ready for Payment': वित्तीय स्वीकृति मिल चुकी है, भुगतान सूची में शामिल। 3) 'Payment in Process': PFMS द्वारा भुगतान भेजा जा चुका है, 3-7 कार्यदिवसों में खाते में पहुंचेगा। 4) 'Rejected by PFMS': बैंक में NPCI आधार सीडिंग न होने के कारण रिजेक्ट हुआ है।",
  "officialStatusUrl": "https://medhasoft.bih.nic.in",
  "commonProblems_en": [
    {
      "problem": "Name not found in University list / 'Result Not Uploaded' error on Medhasoft",
      "solution": "Universities upload finalized degree results in batches. If your registration number displays 'Result Not Uploaded' or 'Data Not Found', contact your college examination controller or University Medhasoft Nodal Desk. Once the university uploads your consolidated marksheet data to the portal, the registration form unlocks automatically."
    },
    {
      "problem": "Bank Account Rejected by PFMS / 'Aadhaar Not Seeded with NPCI' error",
      "solution": "This is the #1 reason for delayed payment. Visit your home bank branch situated in Bihar and submit an 'Aadhaar Mandate DBT Seeding Form'. Ensure your account is not a joint account or basic zero-balance account with deposit caps. Once seeded, update your bank status in Medhasoft or submit an grievance ticket on the portal."
    },
    {
      "problem": "User ID and Password not received after initial registration",
      "solution": "Credentials are sent only AFTER UIDAI, PFMS, and University complete back-end verification (which takes 7 to 15 days). If 15 days have passed without an SMS, click 'Student' -> 'Get User ID & Password' on the Medhasoft portal, enter your Registration Number & registered Mobile, and your credentials will be resent instantly."
    },
    {
      "problem": "Father's Name or Student Name Spelling Mismatch between Aadhaar and Marksheet",
      "solution": "Medhasoft automatically checks the exact spelling of student name and father name against UIDAI data. If rejected for mismatch, update your Aadhaar card at your nearest Aadhaar Seva Kendra to match your graduation marksheet exactly, then re-verify on Medhasoft."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "मेधासॉफ्ट पोर्टल पर नाम या रिजल्ट न दिखना ('Result Not Uploaded / Data Not Found')",
      "solution": "विश्वविद्यालय परीक्षा विभाग रिजल्ट का डेटा कई चरणों (Batches) में पोर्टल पर अपलोड करता है। यदि आपका रजिस्ट्रेशन नंबर डालने पर रिजल्ट नहीं दिख रहा है, तो अपने कॉलेज या यूनिवर्सिटी के मेधासॉफ्ट नोडल अधिकारी से संपर्क करें। यूनिवर्सिटी द्वारा मास्टर डेटाशीट अपलोड होते ही आपका रजिस्ट्रेशन शुरू हो जाएगा।"
    },
    {
      "problem": "PFMS द्वारा बैंक खाता रिजेक्ट होना ('Bank Account Rejected by PFMS / NPCI Not Seeded')",
      "solution": "पैसा अटकने का सबसे बड़ा कारण बैंक खाते में आधार NPCI लिंक न होना है। तुरंत अपनी बिहार स्थित बैंक शाखा में जाएं और 'Aadhaar DBT Mandate Form' जमा करें। सुनिश्चित करें कि खाता सिंगल (व्यक्तिगत) हो, जॉइंट खाता न हो। आधार सीडिंग होने के बाद मेधासॉफ्ट पर स्टेटस स्वतः अपडेट हो जाता है।"
    },
    {
      "problem": "रजिस्ट्रेशन के बाद यूजर आईडी और पासवर्ड (User ID & Password) SMS न मिलना",
      "solution": "रजिस्ट्रेशन करते ही पासवर्ड नहीं आता; विभाग, बैंक और यूनिवर्सिटी के सत्यापन में 7 से 15 दिन लगते हैं। यदि 15 दिन से अधिक हो गए हैं, तो पोर्टल के 'Student' मेन्यू में जाकर 'Get User ID & Password' पर क्लिक करें और अपना रजिस्ट्रेशन नंबर व मोबाइल नंबर डालकर पासवर्ड पुनः प्राप्त करें।"
    },
    {
      "problem": "पिता के नाम या छात्रा के नाम में स्पेलिंग का अंतर (Name / Father Name Mismatch)",
      "solution": "मेधासॉफ्ट पोर्टल आधार और मार्कशीट के नाम का अक्षरशः मिलान करता है। यदि स्पेलिंग में अंतर के कारण रिजेक्ट हुआ है, तो नजदीकी आधार सेवा केंद्र पर जाकर आधार में वही नाम या पिता का नाम सही करवाएं जो स्नातक मार्कशीट में दर्ज है, उसके बाद पोर्टल पर री-वेरिफिकेशन करें।"
    }
  ],
  "faqs_en": [
    {
      "q": "Are married female graduates eligible for the ₹50,000 scholarship in Bihar?",
      "a": "Yes, absolutely! For the ₹50,000 Graduation component, the Bihar Government permits BOTH married and unmarried female graduates. The unmarried restriction applies solely to the ₹25,000 Intermediate (12th pass) incentive."
    },
    {
      "q": "What does 'Ready for Payment' and 'Payment in Process' mean on Medhasoft?",
      "a": "'Ready for Payment' means your university, Aadhaar, and bank account have been 100% verified and the Education Department has approved your file for fund release. 'Payment in Process' means the fund advice has been submitted to PFMS/RBI, and ₹50,000 will be credited to your bank account within 3 to 15 working days."
    },
    {
      "q": "Can female students from private colleges or technical universities get this ₹50,000 grant?",
      "a": "Yes, provided the private college is affiliated with a recognized Bihar state university or the institution is recognized under the Bihar State Higher Education Council (such as B.Tech, MBBS, B.Sc Nursing, B.Com, B.A., B.Sc., BCA, BBA)."
    },
    {
      "q": "Can I provide a bank account from a bank branch located outside Bihar?",
      "a": "No. The scheme rules strictly mandate that the beneficiary's bank account must belong to a bank branch located within the territorial boundaries of Bihar state. Accounts from other states are automatically rejected by the portal."
    },
    {
      "q": "Is there any division or marks restriction (1st, 2nd, or 3rd division)?",
      "a": "No marks or division bar exists. Every girl student who passes graduation with 1st, 2nd, or 3rd Division/Pass is eligible for the identical ₹50,000 assistance."
    },
    {
      "q": "What should I do if my college says 'University has not uploaded result data'?",
      "a": "Colleges do not directly upload results; the central University Examination Department (e.g., PPU, LNMU, BRABU, Magadh University) creates the master Excel data file and submits it to the Medhasoft server. If your session result is pending, contact your university examination department nodal desk."
    },
    {
      "q": "Can a student receive both 12th ₹25,000 and Graduation ₹50,000 incentives?",
      "a": "Yes! If an eligible girl student passed 12th unmarried, she received ₹25,000, and subsequently upon completing graduation from a Bihar university, she is entitled to an additional ₹50,000."
    },
    {
      "q": "Is income certificate or caste certificate mandatory for Kanya Utthan ₹50,000?",
      "a": "No, income certificates and caste certificates are NOT required for the ₹50,000 graduation grant. The benefit is completely universal across all categories (General, EWS, OBC, EBC, SC, ST) with zero family income ceiling."
    }
  ],
  "faqs_hi": [
    {
      "q": "क्या शादीशुदा (विवाहित) छात्राएं भी स्नातक ₹50,000 के लिए पात्र हैं?",
      "a": "हाँ, बिल्कुल! स्नातक ₹50,000 प्रोत्साहन राशि हेतु विवाहित और अविवाहित दोनों छात्राएं 100% पात्र हैं। अविवाहित होने की शर्त केवल इंटरमीडिएट (12वीं ₹25,000) योजना पर लागू होती है।"
    },
    {
      "q": "मेधासॉफ्ट पर 'Ready for Payment' और 'Payment in Process' का क्या मतलब है और पैसा कब तक आएगा?",
      "a": "'Ready for Payment' का अर्थ है कि आपके कॉलेज, आधार और बैंक का सत्यापन पूरा हो चुका है और शिक्षा विभाग ने बिल पास कर दिया है। 'Payment in Process' का अर्थ है कि PFMS/ट्रेजरी द्वारा बैंक को भुगतान आदेश भेजा जा चुका है; इसके 3 से 15 कार्यदिवसों के भीतर ₹50,000 सीधे आपके बैंक खाते में क्रेडिट हो जाते हैं।"
    },
    {
      "q": "क्या प्राइवेट कॉलेज या तकनीकी कोर्स (B.Tech, MBBS, BCA, BBA, Nursing) की छात्राओं को ₹50,000 मिलेंगे?",
      "a": "हाँ। यदि आपका प्राइवेट कॉलेज या संस्थान बिहार के किसी मान्यता प्राप्त विश्वविद्यालय अथवा तकनीकी शिक्षा पर्षद से संबद्ध है, तो पारंपरिक डिग्री (BA, BSc, BCom) के साथ-साथ B.Tech, MBBS, Nursing, BCA, BBA की सभी छात्राएं पात्र हैं।"
    },
    {
      "q": "क्या बिहार से बाहर की किसी बैंक शाखा का खाता दिया जा सकता है?",
      "a": "नहीं। योजना की नियमावली के अनुसार छात्रा का बैंक खाता अनिवार्य रूप से बिहार राज्य की भौगोलिक सीमा में स्थित किसी बैंक शाखा का ही होना चाहिए। बिहार से बाहर की शाखाओं वाले खाते मेधासॉफ्ट पर सीधे रिजेक्ट हो जाते हैं।"
    },
    {
      "q": "क्या 1st, 2nd या 3rd डिवीजन पास छात्राओं में राशि का कोई अंतर है?",
      "a": "कोई अंतर नहीं है। स्नातक परीक्षा में चाहे छात्रा प्रथम (1st), द्वितीय (2nd) अथवा तृतीय (3rd/Pass) श्रेणी में उत्तीर्ण हुई हो, सभी पात्र छात्राओं को एक समान पूरी ₹50,000 की राशि दी जाती है।"
    },
    {
      "q": "अगर पोर्टल पर 'Result Not Uploaded' बता रहा हो तो क्या करें?",
      "a": "कॉलेज स्वयं डेटा अपलोड नहीं करते, बल्कि विश्वविद्यालय (जैसे PPU, BRABU, LNMU, मगध, VKSU आदि) का परीक्षा विभाग मेधासॉफ्ट पोर्टल पर अंतिम रिजल्ट का मास्टर डेटा अपलोड करता है। अपने कॉलेज के परीक्षा विभाग या यूनिवर्सिटी के मेधासॉफ्ट नोडल काउंटर पर संपर्क करें।"
    },
    {
      "q": "क्या एक छात्रा को 12वीं का ₹25,000 और स्नातक का ₹50,000 दोनों लाभ मिल सकते हैं?",
      "a": "हाँ! यदि छात्रा ने अविवाहित रहते हुए 12वीं पास की तो उसे ₹25,000 मिले, और आगे चलकर जब वह बिहार से स्नातक उत्तीर्ण करती है तो उसे पुनः ₹50,000 की अलग सहायता राशि मिलती है।"
    },
    {
      "q": "क्या कन्या उत्थान स्नातक ₹50,000 के लिए आय प्रमाण पत्र या जाति प्रमाण पत्र जरूरी है?",
      "a": "नहीं। स्नातक ₹50,000 के लिए आय प्रमाण पत्र या जाति प्रमाण पत्र की कोई आवश्यकता नहीं है। यह योजना सभी वर्गों (General, EWS, OBC, EBC, SC, ST) के लिए बिना किसी पारिवारिक आय सीमा के समान रूप से लागू है।"
    }
  ],
  "officialSources": [
    {
      "name": "Education Department (Higher Education)",
      "authority": "Government of Bihar",
      "url": "https://medhasoft.bih.nic.in",
      "verificationDate": "November 2026"
    },
    {
      "name": "Medhasoft Snathak Portal",
      "authority": "NIC Bihar State Centre",
      "url": "https://medhasoft.bih.nic.in/medhasoft/Index.aspx",
      "verificationDate": "November 2026"
    }
  ],
  "keywords": [
    "kanya utthan yojana",
    "mukhyamantri kanya utthan yojana",
    "mukhyamantri kanya utthan yojana bihar",
    "kanya utthan yojana bihar graduation 50000",
    "bihar kanya utthan yojana 50000 online apply",
    "medhasoft bihar nic in",
    "medhasoft snatak scholarship 50000",
    "bihar graduation scholarship 50000",
    "bihar graduation scholarship status check",
    "kanya utthan yojana payment status check",
    "medhasoft status check bihar",
    "medhasoft graduation status check online",
    "kanya utthan yojana list kaise dekhe",
    "medhasoft student list bihar 2026",
    "kanya utthan payment in process kab tak aayega",
    "medhasoft ready for payment meaning",
    "kanya utthan name not found in list solution",
    "medhasoft user id and password nahi aaya",
    "kanya utthan bank account rejected by pfms",
    "bihar graduation 50000 married girl eligible",
    "kanya utthan yojana me document kya kya lagta hai",
    "kanya utthan yojana me aavedan kaise kare",
    "medhasoft portal me result kab upload hoga",
    "kanya utthan yojana 12th pass 25000",
    "mukhyamantri balika madhyamik protsahan yojana",
    "kanya utthan yojana patliputra university",
    "brabu kanya utthan 50000 online apply",
    "lnmu kanya utthan yojana graduation",
    "magadh university kanya utthan yojana 50000",
    "vksu kanya utthan yojana graduation list",
    "bihar mukhyamantri kanya utthan yojana 2026",
    "मुख्यमंत्री कन्या उत्थान योजना बिहार",
    "कन्या उत्थान योजना स्नातक 50000",
    "मेधासॉफ्ट बिहार 50000 स्टेटस चेक",
    "कन्या उत्थान योजना का पैसा कब तक आएगा",
    "कन्या उत्थान योजना लिस्ट में नाम कैसे देखें",
    "मेधासॉफ्ट स्नातक पेमेंट स्टेटस"
  ],
  "metaDescription_en": "Bihar Mukhyamantri Kanya Utthan Yojana 2026: Apply online for ₹50,000 graduation grant on Medhasoft portal. Check payment status, university list, eligibility for married/unmarried girls, and PFMS solutions.",
  "metaDescription_hi": "मुख्यमंत्री कन्या उत्थान योजना बिहार 2026: स्नातक पास छात्राओं हेतु ₹50,000 व 12वीं हेतु ₹25,000। मेधासॉफ्ट ऑनलाइन फॉर्म, पेमेंट स्टेटस ट्रैकिंग, विवाहित पात्रता नियम व PFMS समाधान।"
},

{
  "id": "rajasthan-anupriti-coaching",
  "slug": "rajasthan-anupriti-coaching-yojana",
  "title_en": "Mukhyamantri Anupriti Coaching Yojana – Rajasthan Free Competitive Exam Coaching",
    "seoTitle_en": "Anupriti Coaching Yojana: Rajasthan Free Exam Coaching",
  "title_hi": "मुख्यमंत्री अनुप्रति कोचिंग योजना – राजस्थान मुफ्त प्रतियोगी परीक्षा कोचिंग व आवास सहायता",
    "seoTitle_hi": "अनुप्रति कोचिंग योजना: राजस्थान मुफ्त परीक्षा कोचिंग",
  "shortTitle_en": "Anupriti Coaching (Rajasthan)",
  "shortTitle_hi": "अनुप्रति कोचिंग योजना",
  "category": "scholarships",
  "state": "rajasthan",
  "stateLabel_en": "Rajasthan State Scheme",
  "stateLabel_hi": "राजस्थान राज्य योजना",
  "status": "Active",
  "lastVerified": "October 14, 2026",
  "benefitSummary_en": "100% free coaching in reputed institutes for UPSC, RPSC, REET, NEET, IIT-JEE, and banking exams, plus ₹40,000 annual accommodation allowance for outstation students in Rajasthan.",
  "benefitSummary_hi": "आईएएस, आरएएस, नीट, जेईई व अन्य प्रतियोगी परीक्षाओं हेतु प्रतिष्ठित संस्थानों में निःशुल्क कोचिंग तथा बाहर रहकर पढ़ने पर ₹40,000 वार्षिक आवास भत्ता।",
  "benefitAmount_en": "100% Free Coaching + ₹40,000/year living allowance",
  "benefitAmount_hi": "100% मुफ्त कोचिंग + ₹40,000 सालाना आवास/भोजन भत्ता",
  "whoCanApply_en": "Meritorious SC, ST, OBC, MBC, EWS, and minority students of Rajasthan with family annual income up to ₹8 Lakh.",
  "whoCanApply_hi": "राजस्थान के मूल निवासी एससी, एसटी, ओबीसी, एमबीसी, ईडब्ल्यूएस व अल्पसंख्यक छात्र जिनकी पारिवारिक वार्षिक आय ₹8 लाख तक हो।",
  "applicationMode": "Online via sso.rajasthan.gov.in (SJMS Portal)",
  "applicationMode_hi": "ऑनलाइन, SSO राजस्थान पोर्टल (sso.rajasthan.gov.in) से",
  "bannerImage": "/images/schemes/rajasthan-anupriti-coaching.webp",
  "whatIsThis_en": "Mukhyamantri Anupriti Coaching Yojana breaks financial barriers for underprivileged youth in Rajasthan, granting merit seats in top coaching centers with state-funded fees.",
  "whatIsThis_hi": "अनुप्रति कोचिंग योजना राजस्थान सरकार की अनूठी पहल है जो आर्थिक रूप से कमजोर मेधावी युवाओं को सिविल सेवा व मेडिकल-इंजीनियरिंग की मुफ्त तैयारी कराती है।",
  "benefitsList_en": [
    "Complete tuition fee waiver for premier coaching institutes across Jaipur, Kota, Jodhpur, and Delhi.",
    "₹40,000 per annum paid directly to students living in hostels or rented rooms away from home.",
    "Over 30,000 merit coaching seats allocated annually.",
    "Covers UPSC Civil Services, RPSC RAS, Sub-Inspector, REET, Constable, Patwari, CLAT, NEET, and IIT-JEE."
  ],
  "benefitsList_hi": [
    "जयपुर, कोटा, जोधपुर आदि के शीर्ष कोचिंग संस्थानों की पूरी फीस सरकार द्वारा वहन।",
    "अपने गृह नगर से बाहर हॉस्टल/किराये पर रहने वाले छात्रों को ₹40,000 वार्षिक आवास व भोजन भत्ता।",
    "प्रति वर्ष 30,000 से अधिक मेधावी सीटों पर पारदर्शी चयन।",
    "आईएएस, आरएएस, सब-इंस्पेक्टर, नीट, जेईई व क्लैट की संपूर्ण तैयारी।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Domicile resident of Rajasthan.",
      "Belongs to SC, ST, OBC, MBC, EWS, or Minority communities.",
      "Family annual income must not exceed ₹8,00,000.",
      "Meets minimum 10th/12th qualifying percentage for the chosen coaching track."
    ],
    "eligibleIf_hi": [
      "राजस्थान का मूल निवासी छात्र/छात्रा।",
      "अनुसूचित जाति, जनजाति, ओबीसी, एमबीसी, ईडब्ल्यूएस या अल्पसंख्यक वर्ग से संबंधित हों।",
      "परिवार की वार्षिक आय ₹8 लाख या उससे कम हो।",
      "संबंधित परीक्षा की न्यूनतम शैक्षणिक योग्यता पूरी करते हों।"
    ],
    "notEligibleIf_en": [
      "Already availed Anupriti coaching benefit for the same competitive exam stage earlier.",
      "Family income above ₹8 Lakh."
    ],
    "notEligibleIf_hi": [
      "पूर्व में उसी परीक्षा हेतु अनुप्रति योजना का लाभ ले चुके हों।",
      "पारिवारिक आय ₹8 लाख से अधिक हो।"
    ]
  },
  "requiredDocuments_en": [
    "Jan Aadhaar Card / Rajasthan SSO ID",
    "Caste Certificate (Jati Praman Patra)",
    "Income Certificate (below ₹8 Lakh)",
    "10th and 12th marksheet",
    "Domicile Certificate (Mool Niwas Praman Patra)",
    "Bank passbook details in Jan Aadhaar"
  ],
  "requiredDocuments_hi": [
    "जन आधार कार्ड / एसएसओ आईडी (SSO ID)",
    "जाति प्रमाण पत्र",
    "आय प्रमाण पत्र (सालाना ₹8 लाख से कम)",
    "10वीं व 12वीं की अंकतालिका",
    "मूल निवास प्रमाण पत्र",
    "जन आधार से लिंक बैंक खाता"
  ],
  "howToApply_en": [
    "Log in to sso.rajasthan.gov.in using your SSO ID and password.",
    "Click on the \"SJMS Portal\" and select \"Mukhyamantri Anupriti Coaching Yojana\".",
    "Fetch your Jan Aadhaar profile and select the competitive exam track and preferred coaching institute.",
    "Submit the application. Merit lists are announced transparently based on 10th/12th marks."
  ],
  "howToApply_hi": [
    "sso.rajasthan.gov.in पर अपनी एसएसओ आईडी से लॉगिन करें।",
    "SJMS पोर्टल पर जाकर \"मुख्यमंत्री अनुप्रति कोचिंग योजना\" का चयन करें।",
    "जन आधार से डाटा सत्यापित कर पसंदीदा प्रतियोगी परीक्षा और कोचिंग संस्थान का चयन करें।",
    "फॉर्म सबमिट करें; 10वीं/12वीं के अंकों की मेरिट के आधार पर चयन सूची जारी होती है।"
  ],
  "statusCheckGuide_en": "Log in on sso.rajasthan.gov.in to check application verification status, district merit rank, and coaching allotment letter.",
  "statusCheckGuide_hi": "एसएसओ पोर्टल पर लॉगिन कर अपनी मेरिट रैंक और कोचिंग आवंटन पत्र (Allotment Letter) डाउनलोड करें।",
  "officialStatusUrl": "https://sso.rajasthan.gov.in",
  "commonProblems_en": [
    {
      "problem": "Jan Aadhaar profile missing caste or income data",
      "solution": "Update your Jan Aadhaar card details at any E-Mitra kiosk before filling the coaching form."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "जन आधार में जाति या आय अपडेट न होना",
      "solution": "फॉर्म भरने से पहले ई-मित्र केंद्र पर जाकर जन आधार कार्ड में जाति व आय अपडेट कराएं।"
    }
  ],
  "faqs_en": [
    {
      "q": "Is there any exam to get selected in Anupriti Coaching?",
      "a": "No entrance exam is conducted. Selection is done strictly on the basis of 10th and 12th board examination marks."
    }
  ],
  "faqs_hi": [
    {
      "q": "क्या अनुप्रति कोचिंग में चयन के लिए कोई परीक्षा देनी होती है?",
      "a": "नहीं। चयन पूर्णतः 10वीं व 12वीं बोर्ड परीक्षा के अंकों की मेरिट के आधार पर पारदर्शी तरीके से किया जाता है।"
    }
  ],
  "officialSources": [
    {
      "name": "Social Justice and Empowerment Department",
      "authority": "Government of Rajasthan",
      "url": "https://sje.rajasthan.gov.in",
      "verificationDate": "October 14, 2026"
    }
  ],
  "keywords": [
    "anupriti coaching yojana",
    "sso rajasthan gov in",
    "free neet iit coaching rajasthan",
    "anupriti merit list",
    "अनुप्रति कोचिंग योजना",
    "राजस्थान फ्री कोचिंग"
  ],
  "metaDescription_en": "Mukhyamantri Anupriti Coaching Yojana Rajasthan: Free coaching for UPSC, NEET, IIT-JEE, and ₹40,000 living allowance. Eligibility criteria, SSO online application.",
  "metaDescription_hi": "मुख्यमंत्री अनुप्रति कोचिंग योजना राजस्थान: यूपीएससी, नीट, जेईई की मुफ्त कोचिंग व ₹40,000 आवास भत्ता, पात्रता व एसएसओ ऑनलाइन फॉर्म।"
}
,
{
  "id": "mgnrega-job-card",
  "slug": "mgnrega-job-card-list-online-apply",
  "title_en": "MGNREGA Job Card List: Online Apply, Check Name in NREGA List, Download PDF, Muster Roll & Payment Status",
    "seoTitle_en": "MGNREGA Job Card List: Apply, Check Name & Payment",
  "title_hi": "मनरेगा जॉब कार्ड लिस्ट: ऑनलाइन आवेदन, नरेगा लिस्ट में नाम देखें, PDF डाउनलोड, मस्टर रोल व पेमेंट स्टेटस",
    "seoTitle_hi": "मनरेगा जॉब कार्ड लिस्ट: नाम देखें, आवेदन व पेमेंट स्टेटस",
  "shortTitle_en": "MGNREGA Job Card",
  "shortTitle_hi": "मनरेगा जॉब कार्ड (NREGA)",
  "category": "employment",
  "state": "all-india",
  "stateLabel_en": "Central (All India)",
  "stateLabel_hi": "केंद्र सरकार (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "November 18, 2026",
  "benefitSummary_en": "Guaranteed 100 days of wage employment per financial year for rural households at government-notified daily wages (₹234 to ₹374/day), paid directly into Aadhaar-seeded bank accounts via ABPS DBT.",
  "benefitSummary_hi": "ग्रामीण परिवारों के वयस्क सदस्यों को प्रति वित्तीय वर्ष 100 दिनों के अकुशल शारीरिक रोजगार की कानूनी गारंटी, सरकारी अधिसूचित दैनिक मजदूरी (₹234 से ₹374/दिन) पर सीधे आधार-सीडेड बैंक खाते में डीबीटी (DBT) द्वारा भुगतान।",
  "benefitAmount_en": "100 Days Guaranteed Wage Work (₹234 to ₹374/day state-wise) + Statutory Unemployment Allowance",
  "benefitAmount_hi": "100 दिनों का कानूनी गारंटी रोजगार (₹234 से ₹374 प्रतिदिन राज्यवार) + 15 दिनों में काम न मिलने पर बेरोजगारी भत्ता",
  "whoCanApply_en": "Adult members (aged 18+) of rural households residing in Gram Panchayats willing to do unskilled manual physical work.",
  "whoCanApply_hi": "ग्राम पंचायत के ग्रामीण परिवारों के 18 वर्ष या उससे अधिक आयु के वयस्क सदस्य जो अकुशल शारीरिक श्रम करने के इच्छुक हों।",
  "applicationMode": "Online (nrega.nic.in / UMANG) & Offline (Gram Panchayat / Block Office / CSC)",
  "applicationMode_hi": "ऑनलाइन (nrega.nic.in / UMANG) और ऑफलाइन (ग्राम पंचायत / प्रखंड कार्यालय / CSC)",
  "bannerImage": "/images/schemes/mgnrega-job-card.webp",
  "whatIsThis_en": "The Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA / NREGA) is India’s landmark social security and rural wage employment guarantee program passed under the MGNREGA Act 2005. It legally guarantees 100 days of unskilled manual wage employment every financial year to every rural household whose adult members volunteer for public community works such as water conservation, check dams, canal digging, rural road connectivity, tree plantation, and land development. A NREGA Job Card is issued within 15 days of application, serving as a statutory identity card and proof of employment demand. Under the Act, if the government fails to provide employment within 15 days of submitting Form 6 (Work Demand Application), the worker is legally entitled to a daily Unemployment Allowance paid by the State Government directly into their bank account.",
  "whatIsThis_hi": "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम (मनरेगा / MGNREGA) भारत सरकार का ऐतिहासिक ग्रामीण आजीविका व सामाजिक सुरक्षा कानून है। इसके तहत देश के प्रत्येक ग्रामीण परिवार के 18 वर्ष से अधिक उम्र के इच्छुक वयस्क सदस्यों को एक वित्तीय वर्ष में कम से कम 100 दिनों के अकुशल शारीरिक रोजगार की कानूनी गारंटी दी जाती है। जल संरक्षण, चेक डैम निर्माण, नहर व तालाब खुदाई, ग्रामीण संपर्क मार्ग, पौधरोपण और भूमि सुधार जैसे सार्वजनिक कार्यों के लिए जॉब कार्ड जारी किया जाता है। आवेदन जमा करने के 15 दिनों के भीतर ग्राम पंचायत द्वारा मनरेगा जॉब कार्ड जारी करना अनिवार्य है। यदि काम की मांग (फॉर्म-6) जमा करने के 15 दिनों के अंदर रोजगार उपलब्ध नहीं कराया जाता है, तो अधिनियम के तहत आवेदक को प्रतिदिन बेरोजगारी भत्ता (Unemployment Allowance) पाने का कानूनी अधिकार प्राप्त है।",
  "benefitsList_en": [
    "Legal guarantee of 100 days of wage employment per rural household in every financial year.",
    "State-notified daily wage rates revised up to ₹234 to ₹374 per day (highest in Haryana and Sikkim; ₹245+ in UP, Bihar, Jharkhand, MP, and Rajasthan).",
    "Statutory Unemployment Allowance paid if the administration fails to provide employment within 15 days of applying through Form 6.",
    "Direct Benefit Transfer (DBT) directly into worker bank or post office savings account via Aadhaar Based Payment System (ABPS).",
    "Mandatory worksite facilities: clean drinking water, shade for rest, medical first-aid kit, and crèche facility for workers with children under 6 years.",
    "Extra 10% wage bonus as travel allowance if the allotted work site is beyond 5 kilometers from the worker residence.",
    "Equal wages for men and women without gender wage discrimination, with special priority for single women, widows, and persons with disabilities (Divyangjan)."
  ],
  "benefitsList_hi": [
    "प्रत्येक ग्रामीण परिवार को प्रति वित्तीय वर्ष 100 दिनों के सुनिश्चित रोजगार की कानूनी गारंटी।",
    "राज्यवार संशोधित दैनिक मजदूरी ₹234 से ₹374 प्रतिदिन (हरियाणा/सिक्किम में उच्चतम, यूपी, बिहार, झारखंड, एमपी, राजस्थान में ₹245 से अधिक)।",
    "काम की मांग (फॉर्म-6) जमा करने के 15 दिनों के भीतर काम न मिलने पर राज्य सरकार द्वारा कानूनी बेरोजगारी भत्ता।",
    "बिना किसी बिचौलिए या ठेकेदार के, आधार आधारित भुगतान प्रणाली (ABPS) व डीबीटी द्वारा सीधे बैंक या डाकघर खाते में मजदूरी अंतरण।",
    "कार्यस्थल पर स्वच्छ पेयजल, छायादार विश्राम स्थल, प्राथमिक उपचार किट और 6 वर्ष से छोटे बच्चों हेतु शिशु गृह (क्रेश) की अनिवार्य सुविधा।",
    "गाँव या निवास स्थान से 5 किलोमीटर से अधिक दूरी पर काम मिलने पर 10% अतिरिक्त यात्रा भत्ता।",
    "पुरुष व महिला श्रमिकों को बिना किसी भेदभाव के समान काम के लिए समान मजदूरी, तथा एकल महिलाओं व दिव्यांगों हेतु विशेष कार्य आवंटन प्राथमिकता।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "The applicant is a citizen of India and permanent resident of a rural area (Gram Panchayat jurisdiction).",
      "The applicant is an adult member of the household (completed 18 years of age or older).",
      "The applicant is willing to undertake unskilled manual physical labor for public works projects.",
      "The applicant holds an active Bank or Post Office Savings Account linked to Aadhaar (NPCI mapped for ABPS payment).",
      "All adult members of the household agree to register their names under the single household Job Card unit."
    ],
    "eligibleIf_hi": [
      "आवेदक भारत का नागरिक हो और किसी ग्रामीण क्षेत्र/ग्राम पंचायत का स्थायी निवासी हो।",
      "परिवार का वयस्क सदस्य हो (उम्र 18 वर्ष या उससे अधिक पूर्ण हो चुकी हो)।",
      "ग्रामीण विकास व सार्वजनिक निर्माण कार्यों में अकुशल शारीरिक श्रम (मैनुअल लेबर) करने के लिए स्वेच्छा से तैयार हो।",
      "आवेदक के पास आधार से लिंक और डीबीटी/ABPS सक्षम बैंक या डाकघर बचत खाता हो।",
      "परिवार के सभी वयस्क सदस्य एक ही पारिवारिक जॉब कार्ड इकाई के अंतर्गत अपना नाम दर्ज कराने के लिए सहमत हों।"
    ],
    "notEligibleIf_en": [
      "Residents of urban statutory areas (Municipal Corporations, Nagar Palikas, or Cantonment Boards).",
      "Minors under 18 years of age (child labor is strictly prohibited under the MGNREGA Act).",
      "Individuals looking only for clerical, managerial, desk, or skilled contractor work (MGNREGA is exclusively for unskilled manual work).",
      "Households that already possess an active Job Card (only one Job Card is issued per rural household unit).",
      "Private contractors, labor intermediaries, or brokers attempting proxy enrollment."
    ],
    "notEligibleIf_hi": [
      "शहरी क्षेत्रों (नगर निगम, नगरपालिका परिषद, नगर पंचायत या छावनी बोर्ड) के निवासी।",
      "18 वर्ष से कम आयु के नाबालिग (मनरेगा कानून के तहत बाल श्रम पूर्णतः अवैध व प्रतिबंधित है)।",
      "केवल क्लर्क, पर्यवेक्षक, डेस्क वर्क या कुशल ठेकेदारी कार्य चाहने वाले व्यक्ति (मनरेगा केवल अकुशल शारीरिक श्रम हेतु है)।",
      "जिन ग्रामीण परिवारों का पहले से सक्रिय जॉब कार्ड बना हुआ है (एक परिवार का केवल एक ही कार्ड जारी होता है)।",
      "निजी ठेकेदार, दलाल या बिचौलिए जो फर्जी या प्रॉक्सी पंजीकरण कराने का प्रयास करते हैं।"
    ]
  },
  "requiredDocuments_en": [
    "Aadhaar Card of all adult household members applying for the Job Card",
    "Recent passport-sized photographs of all applying adult members",
    "Proof of Rural Residence (Ration Card, Voter ID / EPIC Card, or Electricity Bill)",
    "Bank Account Passbook / Post Office Savings Account (must be Aadhaar-seeded for ABPS payments)",
    "Active Mobile Number linked to Aadhaar for receiving muster roll notifications and DBT wage alerts",
    "Duly filled and signed Form 4 Application for Job Card registration (submitted to Gram Panchayat or CSC)"
  ],
  "requiredDocuments_hi": [
    "जॉब कार्ड में शामिल होने वाले सभी वयस्क पारिवारिक सदस्यों का आधार कार्ड",
    "आवेदन करने वाले सभी वयस्क सदस्यों की हालिया पासपोर्ट साइज फोटो",
    "ग्रामीण निवास का वैध प्रमाण (राशन कार्ड, वोटर आईडी कार्ड अथवा बिजली बिल)",
    "बैंक या डाकघर पासबुक (खाता आधार से सीडेड व ABPS डीबीटी हेतु सक्रिय होना अनिवार्य)",
    "मस्टर रोल सूचना व मजदूरी भुगतान एसएमएस प्राप्त करने हेतु आधार से लिंक चालू मोबाइल नंबर",
    "ग्राम पंचायत या सीएससी में जमा करने हेतु विधिवत हस्ताक्षरित जॉब कार्ड आवेदन पत्र (फॉर्म 4)"
  ],
  "howToApply_en": [
    "Offline via Gram Panchayat (Fastest): Visit your local Gram Panchayat office or meet your Gram Rozgar Sahayak (GRS) / Panchayat Secretary.",
    "Collect Form 4 (Application Form for Registration under MGNREGA) free of cost, fill in personal details, age, caste, and Aadhaar numbers of all adult family members.",
    "Attach passport photos, copies of Aadhaar cards, and bank passbooks, then submit it to the Gram Panchayat.",
    "Collect the dated acknowledgment receipt. By law, the Gram Panchayat must verify records and issue your NREGA Job Card within 15 days.",
    "Online via UMANG Portal: Download the UMANG App or visit web.umang.gov.in > Search \"MGNREGA\" > Select \"Apply for Job Card\" > Enter father/husband name, address, category, Aadhaar, and upload photos > Submit to generate tracking reference.",
    "State Rural Portals: In states with e-Panchayat facilities (e.g. VB-GRAM-G, e-GramSwaraj, or State PRD portals), apply through CSC Common Service Centers with biometric verification.",
    "Requesting Work (Form 6): Once your Job Card is issued, submit Form 6 (Application for Work) specifying dates and days of employment needed. The administration must allot work within 15 days or pay unemployment allowance."
  ],
  "howToApply_hi": [
    "ग्राम पंचायत द्वारा ऑफलाइन आवेदन (सबसे सरल): अपनी ग्राम पंचायत कार्यालय में जाएं अथवा ग्राम रोजगार सहायक (GRS) या पंचायत सचिव से मिलें।",
    "फॉर्म-4 (मनरेगा पंजीकरण आवेदन पत्र) निःशुल्क प्राप्त करें और परिवार के सभी 18+ वर्ष के वयस्क सदस्यों का नाम, उम्र, जाति और आधार नंबर भरें।",
    "पासपोर्ट फोटो, आधार कार्ड की छायाप्रति और बैंक पासबुक संलग्न कर ग्राम पंचायत में जमा करें।",
    "आवेदन जमा करने की तारीख वाली पावती (रसीद) अवश्य प्राप्त करें। कानूनन 15 दिनों के अंदर ग्राम पंचायत द्वारा जॉब कार्ड जारी करना अनिवार्य है।",
    "उमंग (UMANG) ऐप से ऑनलाइन आवेदन: उमंग ऐप या web.umang.gov.in पर जाएं > \"MGNREGA\" सर्च करें > \"Apply for Job Card\" चुनें > व्यक्तिगत विवरण, पता, बैंक खाता व आधार विवरण भरकर फोटो अपलोड करें और सबमिट करें।",
    "राज्य ग्रामीण पोर्टल/सीएससी: अपने नजदीकी जन सेवा केंद्र (CSC) पर जाकर ई-ग्रामस्वराज या संबंधित राज्य के पंचायती राज पोर्टल से बायोमेट्रिक सत्यापन के साथ आवेदन करें।",
    "काम की मांग (फॉर्म-6): जॉब कार्ड बनने के बाद रोजगार पाने के लिए फॉर्म-6 भरकर ग्राम पंचायत में जमा करें। ग्राम पंचायत को 15 दिनों में काम देना होगा अन्यथा बेरोजगारी भत्ता देना पड़ेगा।"
  ],
  "statusCheckGuide_en": "To check your NREGA Job Card List 2026, Job Card Number, Muster Roll Attendance, and DBT Payment Status: 1. Visit the official portal at nrega.nic.in (or state-level VB-GRAM-G / e-GramSwaraj portals). 2. Under the \"Quick Navigation\" section, select \"Gram Panchayats\" > click \"Generate Reports\". 3. Select your State (e.g. Uttar Pradesh, Bihar, Jharkhand, Rajasthan, Madhya Pradesh, West Bengal, Odisha, Maharashtra). 4. Select Financial Year (2025-2026 or 2026-2027), District, Block, and Panchayat. 5. Under R1. Job Card/Registration, click \"Job Card/Employment Register\". 6. Your entire village list with Job Card Numbers and Worker Names will appear. Click your Job Card Number (blue link) to view and download your full Job Card PDF, worked days history, muster roll numbers, and direct payment transfer dates.",
  "statusCheckGuide_hi": "मनरेगा जॉब कार्ड लिस्ट 2026, जॉब कार्ड नंबर, मस्टर रोल हाजिरी और बैंक पेमेंट स्टेटस चेक करने का तरीका: 1. आधिकारिक वेबसाइट nrega.nic.in (या राज्य स्तरीय VB-GRAM-G/ई-ग्रामस्वराज) पर जाएं। 2. होमपेज पर \"Gram Panchayats\" अनुभाग में \"Generate Reports\" पर क्लिक करें। 3. अपना राज्य चुनें (जैसे उत्तर प्रदेश, बिहार, झारखंड, राजस्थान, मध्य प्रदेश, पश्चिम बंगाल आदि)। 4. वित्तीय वर्ष (2025-2026 / 2026-2027), जिला, ब्लॉक और ग्राम पंचायत चुनें। 5. R1. Job Card/Registration के तहत \"Job Card/Employment Register\" लिंक पर क्लिक करें। 6. आपके गाँव के सभी पंजीकृत श्रमिकों की सूची खुल जाएगी। अपने जॉब कार्ड नंबर (नीले लिंक) पर क्लिक करें—यहाँ आपका जॉब कार्ड PDF, कुल काम किए गए दिन, मस्टर रोल संख्या और खाते में भेजी गई मजदूरी का पूरा ब्योरा दिख जाएगा।",
  "officialStatusUrl": "https://nrega.nic.in/netnrega/sthome.aspx",
  "commonProblems_en": [
    {
      "problem": "Job Card Marked Inactive or Name Deleted from NREGA List",
      "solution": "During nationwide Aadhaar verification drives, job cards without Aadhaar linking or suspected duplicate entries were flagged inactive. Visit your Gram Panchayat Secretary or Program Officer (PO) at the Block office with your original Aadhaar card, ration card, and bank passbook to submit a Re-verification & Re-activation application."
    },
    {
      "problem": "Payment Failed or Rejected due to ABPS (Aadhaar Based Payment System)",
      "solution": "MGNREGA wages are disbursed strictly through ABPS. If your bank account is not seeded with NPCI or your Aadhaar details have name/spelling mismatches, payment fails. Visit your bank branch immediately, fill the NPCI Aadhaar Seeding Mandate Form, or open an Aadhaar-seeded account in India Post Payments Bank (IPPB)."
    },
    {
      "problem": "Form 6 Work Demand Submitted but No Work Allotted in 15 Days",
      "solution": "Under Section 7 of the MGNREGA Act 2005, if employment is not provided within 15 days of submitting Form 6, you are entitled to daily Unemployment Allowance (1/4th of daily wage for first 30 days, 1/2 thereafter). File a written claim for Unemployment Allowance with your dated Form 6 receipt before the Block Development Officer (BDO)."
    },
    {
      "problem": "Attendance Mismatch in NMMS (National Mobile Monitoring System) Muster Roll",
      "solution": "NREGA worksite attendance is captured twice daily through the NMMS mobile app with geotagged worker photos. If your attendance was missed due to network glitch or supervisor oversight, file an objection with your Gram Rozgar Sahayak (GRS) before the weekly muster roll is closed and signed."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "जॉब कार्ड निष्क्रिय (Inactive) दिखा रहा है या लिस्ट से नाम कट गया है",
      "solution": "राष्ट्रव्यापी आधार सत्यापन अभियान के दौरान जिन कार्डों में आधार सीडिंग नहीं थी या दोहरी प्रविष्टि की आशंका थी, उन्हें निष्क्रिय कर दिया गया था। अपने मूल आधार कार्ड, राशन कार्ड और बैंक पासबुक के साथ ग्राम रोजगार सहायक या ब्लॉक कार्यालय में कार्यक्रम अधिकारी (PO) से मिलकर पुनः सत्यापन व री-एक्टिवेशन का फॉर्म भरें।"
    },
    {
      "problem": "एबीपीएस (ABPS) के कारण मजदूरी भुगतान विफल (Payment Rejected)",
      "solution": "मनरेगा मजदूरी का भुगतान केवल आधार आधारित भुगतान प्रणाली (ABPS) से होता है। यदि बैंक खाता एनपीसीआई से लिंक नहीं है या नाम की स्पेलिंग में अंतर है, तो पेमेंट रुक जाता है। अपनी बैंक शाखा में जाकर आधार सीडिंग फॉर्म जमा करें अथवा नजदीकी डाकघर (IPPB) में नया डीबीटी सक्षम खाता खुलवाएं।"
    },
    {
      "problem": "काम की मांग (फॉर्म 6) जमा की लेकिन 15 दिनों में काम नहीं मिला",
      "solution": "मनरेगा कानून की धारा 7 के अनुसार, फॉर्म 6 जमा करने के 15 दिनों के भीतर काम न मिलने पर राज्य सरकार द्वारा बेरोजगारी भत्ता देना अनिवार्य है। अपने आवेदन की प्राप्ति रसीद के साथ प्रखंड विकास पदाधिकारी (BDO) या कार्यक्रम अधिकारी को बेरोजगारी भत्ते हेतु लिखित आवेदन दें।"
    },
    {
      "problem": "एनएमएमएस (NMMS) मोबाइल ऐप हाजिरी या मस्टर रोल में अनुपस्थिति दर्ज होना",
      "solution": "कार्यस्थल पर श्रमिकों की फोटो युक्त लाइव हाजिरी NMMS ऐप से दिन में दो बार ली जाती है। यदि नेटवर्क समस्या या मेट की गलती से हाजिरी छूट गई है, तो मस्टर रोल क्लोज होने से पहले अपने ग्राम रोजगार सहायक को सूचित करें और आपत्ति दर्ज करवाएं।"
    }
  ],
  "faqs_en": [
    {
      "q": "How to check NREGA Job Card List 2026 online state-wise on nrega.nic.in?",
      "a": "Go to nrega.nic.in > Select \"Gram Panchayats\" > Click \"Generate Reports\" > Select your State (UP, Bihar, Jharkhand, MP, Rajasthan, etc.) > Choose Financial Year 2025-2026 / 2026-2027, District, Block, and Panchayat > Click \"Job Card/Employment Register\" to see the full village worker list."
    },
    {
      "q": "How to download NREGA Job Card PDF online?",
      "a": "When you open your Panchayat’s Job Card List on nrega.nic.in, click on your blue Job Card Number (e.g. UP-01-002-...). Your complete official Job Card will open showing family member details, registration photo, and work history. Press Ctrl+P or use the print option to save it as a PDF."
    },
    {
      "q": "What is the MGNREGA daily wage rate in 2026 for different states?",
      "a": "The central government revises MGNREGA wages annually based on CPI-AL (Consumer Price Index for Agricultural Laborers). In 2026, daily wages range from ₹234 to ₹374 per day across states: Haryana and Sikkim have the highest rates (₹374/day), while states like Uttar Pradesh, Bihar, Jharkhand, Madhya Pradesh, and Rajasthan range between ₹237 and ₹275 per day."
    },
    {
      "q": "How to check NREGA payment status and DBT account credit online?",
      "a": "Open your Job Card on nrega.nic.in and scroll to the employment details table. Click on the Muster Roll Number next to your work period. The system displays the Wage List Number, FTO (Fund Transfer Order) Number, and credit date. You can also track the transaction on the PFMS portal (pfms.nic.in) using your Aadhaar number."
    },
    {
      "q": "What is NREGA muster roll and how to check online attendance (NMMS)?",
      "a": "A muster roll is the official statutory attendance and wage register for each sanctioned work project. Attendance is captured live via the NMMS (National Mobile Monitoring System) mobile application twice a day. Workers can view filled and e-muster rolls under the \"Muster Roll\" section of their Gram Panchayat report on nrega.nic.in."
    },
    {
      "q": "What is the VB-GRAM-G portal and how is it related to NREGA job cards?",
      "a": "VB-GRAM-G (Village Beneficiary Gram Panchayat Gateway) is a dedicated state-level rural reporting interface used in several states to fetch Village Wise Job Card Lists, public work assets, and Panchayat muster roll statuses directly synced with the central NIC NREGA server."
    },
    {
      "q": "Can a rural household get more than 100 days of work under MGNREGA?",
      "a": "Normally, the legal guarantee under Section 3(1) of the Act is 100 days per rural household per financial year. However, in officially notified drought-affected or natural calamity-hit rural areas, or for Scheduled Tribe (ST) households living in Forest Rights Act areas, the central government extends this limit up to 150 days of guaranteed wage employment."
    },
    {
      "q": "What should you do if NREGA wages are delayed beyond 15 days?",
      "a": "Under the MGNREGA Act, wages must be credited within 15 days of the closure of the muster roll. If wages are delayed beyond this period, workers are legally entitled to Delay Compensation at the rate of 0.05% of the unpaid wages per day of delay. You can file a grievance on nrega.nic.in under \"Lodge Public Grievance\" or call the rural helpline 1800-345-6500."
    }
  ],
  "faqs_hi": [
    {
      "q": "मनरेगा जॉब कार्ड लिस्ट 2026 में अपना नाम ऑनलाइन कैसे देखें (nrega.nic.in)?",
      "a": "1. आधिकारिक पोर्टल nrega.nic.in पर जाएं। 2. \"Gram Panchayats\" > \"Generate Reports\" पर क्लिक करें। 3. अपना राज्य चुनें (जैसे उत्तर प्रदेश, बिहार, झारखंड, राजस्थान, मध्य प्रदेश आदि)। 4. वित्तीय वर्ष (2025-2026 / 2026-2027), जिला, ब्लॉक और ग्राम पंचायत सेलेक्ट करें। 5. \"Job Card/Employment Register\" पर क्लिक करते ही पूरे गाँव की जॉब कार्ड लिस्ट स्क्रीन पर आ जाएगी।"
    },
    {
      "q": "नरेगा जॉब कार्ड ऑनलाइन PDF कैसे डाउनलोड करें?",
      "a": "जब आप nrega.nic.in पर अपनी पंचायत की लिस्ट खोलते हैं, तो अपने नाम के आगे दिए गए नीले रंग के जॉब कार्ड नंबर पर क्लिक करें। आपका डिजिटल जॉब कार्ड खुल जाएगा, जिसमें परिवार के सदस्यों के नाम, फोटो और काम का इतिहास दर्ज होगा। ब्राउज़र में \"Print\" (Ctrl+P) दबाकर इसे PDF फॉर्मेट में सेव कर लें।"
    },
    {
      "q": "साल 2026 में मनरेगा की दैनिक मजदूरी (Wage Rate) कितनी है?",
      "a": "केंद्र सरकार कृषि मजदूरों के उपभोक्ता मूल्य सूचकांक (CPI-AL) के आधार पर हर वर्ष मजदूरी दरों में संशोधन करती है। 2026 में विभिन्न राज्यों में दैनिक मजदूरी ₹234 से लेकर ₹374 प्रतिदिन तक है। हरियाणा और सिक्किम में यह सर्वाधिक (₹374/दिन) है, जबकि यूपी, बिहार, झारखंड, एमपी और राजस्थान में यह ₹237 से ₹275 प्रतिदिन के बीच है।"
    },
    {
      "q": "नरेगा मजदूरी का पेमेंट स्टेटस (डीबीटी ट्रांसफर) कैसे चेक करें?",
      "a": "nrega.nic.in पर अपना जॉब कार्ड खोलें और नीचे कार्य विवरण तालिका में जाएं। संबंधित कार्य अवधि के मस्टर रोल नंबर पर क्लिक करें। यहाँ आपको वेज लिस्ट नंबर, FTO (फंड ट्रांसफर ऑर्डर) नंबर और बैंक में राशि क्रेडिट होने की तारीख दिख जाएगी। इसे आप PFMS पोर्टल पर भी आधार से चेक कर सकते हैं।"
    },
    {
      "q": "नरेगा मस्टर रोल क्या है और ऑनलाइन हाजिरी (NMMS) कैसे चेक करें?",
      "a": "मस्टर रोल कार्यस्थल का आधिकारिक उपस्थिति और मजदूरी रजिस्टर होता है। श्रमिकों की हाजिरी नेशनल मोबाइल मॉनिटरिंग सिस्टम (NMMS) ऐप के माध्यम से दिन में दो बार लाइव फोटो के साथ ली जाती है। nrega.nic.in पर अपनी ग्राम पंचायत रिपोर्ट के तहत \"Muster Roll\" विकल्प में जाकर आप चालू और बंद मस्टर रोल की हाजिरी देख सकते हैं।"
    },
    {
      "q": "VB-GRAM-G पोर्टल क्या है और यह नरेगा जॉब कार्ड से कैसे जुड़ा है?",
      "a": "VB-GRAM-G (विलेज बेनिफिशियरी ग्राम पंचायत गेटवे) कई राज्यों में इस्तेमाल होने वाला ग्रामीण सेवा इंटरफ़ेस है, जिससे ग्रामीण नागरिक सीधे अपने गाँव की जॉब कार्ड लिस्ट, स्वीकृत निर्माण कार्य और मस्टर रोल रिपोर्ट केंद्रीय NIC सर्वर से रियल-टाइम देख सकते हैं।"
    },
    {
      "q": "क्या एक परिवार को मनरेगा में 100 दिन से ज्यादा का काम मिल सकता है?",
      "a": "सामान्यतः प्रति परिवार प्रति वर्ष 100 दिनों के काम की कानूनी गारंटी होती है। परंतु सूखाग्रस्त या प्राकृतिक आपदा प्रभावित घोषित ग्रामीण क्षेत्रों में, तथा वन अधिकार अधिनियम के तहत आने वाले अनुसूचित जनजाति (ST) परिवारों को सरकार 150 दिनों तक के रोजगार का विशेष प्रावधान करती है।"
    },
    {
      "q": "यदि नरेगा का पैसा 15 दिनों में खाते में न आए तो क्या करें?",
      "a": "मनरेगा कानून के अनुसार मस्टर रोल बंद होने के 15 दिनों के भीतर मजदूरी का भुगतान अनिवार्य है। 15 दिन से अधिक देरी होने पर श्रमिक को प्रतिदिन 0.05% की दर से देरी का मुआवजा (Delay Compensation) पाने का कानूनी अधिकार है। आप nrega.nic.in पर \"Lodge Public Grievance\" में जाकर ऑनलाइन शिकायत दर्ज करा सकते हैं या टोल-फ्री हेल्पलाइन पर कॉल कर सकते हैं।"
    }
  ],
  "officialSources": [
    {
      "name": "MGNREGA National Official Portal",
      "authority": "Ministry of Rural Development, Government of India",
      "url": "https://nrega.nic.in",
      "verificationDate": "November 2026"
    },
    {
      "name": "Department of Rural Development Guidelines",
      "authority": "Government of India",
      "url": "https://rural.gov.in",
      "verificationDate": "November 2026"
    }
  ],
  "keywords": [
    "nrega job card list",
    "mgnrega job card list 2026",
    "nrega nic in",
    "nrega job card",
    "nrega job card list 2026 up",
    "nrega job card list bihar",
    "nrega job card jharkhand",
    "nrega job card mp",
    "nrega job card rajasthan",
    "nrega job card list odisha",
    "nrega job card west bengal",
    "nrega job card list haryana",
    "nrega job card chhattisgarh",
    "vb gram g job card list",
    "vbgramg",
    "vb gram g nrega portal",
    "nrega nic in online apply",
    "nrega online apply",
    "nrega job card online apply",
    "job card download pdf",
    "nrega job card download",
    "mgnrega job card download pdf",
    "job card status",
    "nrega payment status check",
    "nrega payment status check aadhar card",
    "mgnrega payment status",
    "nrega muster roll online",
    "mgnrega muster roll check",
    "nrega attendance online check",
    "nmms nrega attendance",
    "nrega wage rate 2026",
    "mgnrega daily wage 2026",
    "nrega form 6 download",
    "nrega unemployment allowance",
    "abps nrega payment",
    "मनरेगा जॉब कार्ड लिस्ट 2026",
    "नरेगा जॉब कार्ड लिस्ट",
    "नरेगा जॉब कार्ड कैसे देखें",
    "नरेगा हाजिरी चेक ऑनलाइन",
    "नरेगा पेमेंट चेक आधार कार्ड",
    "मनरेगा मस्टर रोल ऑनलाइन",
    "जॉब कार्ड कैसे बनाएं ऑनलाइन",
    "नरेगा जॉब कार्ड डाउनलोड",
    "मनरेगा मजदूरी दर 2026",
    "नरेगा काम की मांग फॉर्म 6",
    "नरेगा बेरोजगारी भत्ता नियम",
    "नरेगा लिस्ट में अपना नाम कैसे देखें"
  ],
  "metaDescription_en": "✅ MGNREGA Job Card List 2026: Check your name in NREGA village list, download Job Card PDF, check NMMS muster roll attendance, ABPS payment status & wage rates at nrega.nic.in.",
  "metaDescription_hi": "✅ मनरेगा जॉब कार्ड लिस्ट 2026: नरेगा ग्राम पंचायत लिस्ट में अपना नाम देखें, जॉब कार्ड PDF डाउनलोड करें, मस्टर रोल हाजिरी और खाते में मजदूरी पेमेंट स्टेटस nrega.nic.in से चेक करें।"
},
{
  "id": "gujarat-mukhyamantri-mahila-utkarsh-yojana",
  "slug": "gujarat-mukhyamantri-mahila-utkarsh-yojana",
  "title_en": "Gujarat Mukhyamantri Mahila Utkarsh Yojana (MMUY)",
  "title_hi": "गुजरात मुख्यमंत्री महिला उत्कर्ष योजना (MMUY)",
  "shortTitle_en": "Mahila Utkarsh Yojana",
  "shortTitle_hi": "महिला उत्कर्ष योजना",
  "category": "women",
  "state": "gujarat",
  "stateLabel_en": "Gujarat",
  "stateLabel_hi": "गुजरात",
  "status": "Active",
  "lastVerified": "November 18, 2026",
  "benefitSummary_en": "0% interest-free, collateral-free group loans up to ₹1,00,000 for women Joint Liability Earning and Saving Groups (JLESG / Sakhi Mandal) of 10 members. The Government of Gujarat pays the complete bank interest as subvention, waives 100% stamp duty, and provides a ₹3,000 incentive bonus directly to the group account upon on-time repayment over 12 months.",
  "benefitSummary_hi": "10 महिलाओं के संयुक्त देयता समूह (सखी मंडल / JLESG) को ₹1,00,000 (1 लाख) तक का 0% ब्याज-मुक्त व बिना गारंटी ऋण। बैंक के पूरे ब्याज का भुगतान गुजरात सरकार सीधे वहन करती है, स्टाम्प शुल्क 100% माफ है तथा 12 माह में नियमित किश्तें चुकाने पर समूह के खाते में ₹3,000 की अतिरिक्त प्रोत्साहन राशि मिलती है।",
  "benefitAmount_en": "Up to ₹1,00,000 (0% Interest-Free Loan) + ₹3,000 Incentive",
  "benefitAmount_hi": "₹1,00,000 तक (0% ब्याज-मुक्त समूह ऋण) + ₹3,000 प्रोत्साहन बोनस",
  "whoCanApply_en": "Permanent resident women of Gujarat aged 18 to 59 years organized into a 10-member Joint Liability Earning & Saving Group (JLESG / Sakhi Mandal) in rural or urban areas.",
  "whoCanApply_hi": "गुजरात की 18 से 59 वर्ष की स्थायी निवासी महिलाएं जो ग्रामीण या शहरी क्षेत्र में 10 सदस्यों वाले संयुक्त देयता समूह (सखी मंडल / JLESG) से जुड़ी हैं।",
  "applicationMode": "Offline via Taluka Panchayat (GLPC) / Urban Local Body (NULM) & Online mmuy.gujarat.gov.in",
  "applicationMode_hi": "ऑफलाइन तालुका पंचायत (GLPC) / शहरी स्थानीय निकाय (NULM) के माध्यम से और ऑनलाइन mmuy.gujarat.gov.in",
  "bannerImage": "/images/schemes/gujarat-mukhyamantri-mahila-utkarsh-yojana.webp",
  "whatIsThis_en": "Mukhyamantri Mahila Utkarsh Yojana (MMUY), popularly searched as Mahila Utkarsh Yojana Gujarat, is a flagship women economic empowerment initiative by the Government of Gujarat. Designed to provide 0% interest-free institutional capital to women from poor and middle-class families, the scheme is implemented through the Gujarat Livelihood Promotion Company (GLPC - Mission Mangalam) in rural areas and Gujarat Urban Development Mission (GUDM - NULM) in urban areas. Under the scheme, women are organized into 10-member Joint Liability Earning and Saving Groups (JLESGs / Sakhi Mandals). Participating commercial banks, cooperative banks, and regional rural banks disburse loans of up to ₹1,00,000 per group with 0% interest to the beneficiaries, as the entire interest burden is reimbursed directly to the bank by the state government through an interest subvention grant. To further ease credit access, stamp duties are 100% waived, and groups that repay all 12 equal monthly installments (EMIs) on schedule receive an additional ₹3,000 incentive credited to their group savings account. (Note on State: MMUY is strictly an initiative of Gujarat State and is not applicable in Uttar Pradesh, Maharashtra, or other states).",
  "whatIsThis_hi": "मुख्यमंत्री महिला उत्कर्ष योजना (MMUY), जिसे आम बोलचाल में 'गुजरात महिला उत्कर्ष योजना' भी कहा जाता है, गुजरात सरकार की एक ऐतिहासिक महिला सशक्तिकरण पहल है। इसका मुख्य उद्देश्य ग्रामीण एवं शहरी क्षेत्रों की गरीब व मध्यमवर्गीय महिलाओं को आत्मनिर्भर बनाकर छोटे उद्यम, स्वरोजगार और आजीविका गतिविधियों हेतु बिना किसी ब्याज के संस्थागत ऋण उपलब्ध कराना है। ग्रामीण क्षेत्रों में इसे गुजरात लाइवलीहुड प्रमोशन कंपनी (GLPC - मिशन मंगलम) तथा शहरी क्षेत्रों में गुजरात अर्बन डेवलपमेंट मिशन (GUDM - NULM) द्वारा संचालित किया जाता है। योजना के अंतर्गत 10-10 महिलाओं के 'संयुक्त देयता एवं बचत समूह' (JLESG / सखी मंडल) बनाए जाते हैं। राष्ट्रीयकृत, सहकारी एवं ग्रामीण बैंकों के माध्यम से प्रति समूह ₹1,00,000 तक का ऋण स्वीकृत किया जाता है, जिस पर ब्याज दर 0% होती है क्योंकि पूरे बैंक ब्याज का भुगतान गुजरात सरकार सीधे वहन करती है। इसके अतिरिक्त स्टाम्प ड्यूटी 100% माफ है तथा 12 माह में समय पर ऋण चुकाने वाले समूहों को ₹3,000 का नकद प्रोत्साहन बोनस दिया जाता है। (स्पष्टीकरण: यह योजना केवल गुजरात राज्य के निवासियों के लिए है; उत्तर प्रदेश या महाराष्ट्र जैसे अन्य राज्यों में यह लागू नहीं है)।",
  "benefitsList_en": [
    "Collateral-Free Institutional Credit: Up to ₹1,00,000 per 10-women group (effective ₹10,000 per member) without mortgaging any land or personal asset.",
    "100% Interest Subvention (0% Interest Rate): Complete interest charges assessed by lending banks are directly paid by the Government of Gujarat.",
    "Zero Stamp Duty & Fee Waiver: All stamp duty charges on loan agreements and bank documentation are fully exempted by the state government.",
    "Timely Repayment Bonus: Groups that repay all 12 monthly installments on or before the due date receive a ₹3,000 performance incentive directly in their group bank account.",
    "Shield Against Predatory Lenders: Protects rural and semi-urban women from high-interest private moneylenders and microfinance traps.",
    "Micro-Enterprise Support: Facilitates group businesses such as handicrafts, tailoring, dairy farming, food processing, beauty parlours, and retail shops.",
    "Integrated Skill Training: Technical guidance and capacity building support via Mission Mangalam (GLPC) and urban self-employment cells (NULM)."
  ],
  "benefitsList_hi": [
    "बिना किसी गारंटी (Collateral-Free) बैंक लोन: 10 महिलाओं के समूह को बिना किसी जमीन, मकान या जेवर गिरवी रखे ₹1,00,000 तक का संस्थागत ऋण।",
    "0% ब्याज दर (100% सरकारी ब्याज अनुदान): बैंक द्वारा लिए जाने वाले पूरे ब्याज का भुगतान गुजरात सरकार द्वारा सीधे बैंक को किया जाता है।",
    "100% स्टाम्प शुल्क व प्रोसेसिंग छूट: ऋण अनुबंध और बैंक दस्तावेजीकरण पर लगने वाला पूरा स्टाम्प शुल्क सरकार द्वारा माफ है।",
    "₹3,000 नियमित भुगतान प्रोत्साहन: 12 महीने में समय पर सभी किश्तें (EMI) चुकाने वाले सखी मंडलों को ₹3,000 का अतिरिक्त नकद बोनस।",
    "निजी साहूकारों के कर्जजाल से मुक्ति: महिलाओं को अत्यधिक ब्याज वसूलने वाले स्थानीय साहूकारों व निजी माइक्रोफाइनेंस कंपनियों से सुरक्षा।",
    "छोटे कारोबार व स्वरोजगार को बढ़ावा: सिलाई, ब्यूटी पार्लर, डेयरी, हस्तशिल्प, खान-पान कैटरिंग और किराना जैसे आजीविका कार्यों हेतु कार्यशील पूंजी।",
    "मिशन मंगलम से कौशल प्रशिक्षण: ग्रामीण क्षेत्रों में GLPC और शहरी क्षेत्रों में NULM द्वारा व्यवसाय प्रबंधन व खाता संचालन का व्यावहारिक मार्गदर्शन।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Applicant must be a permanent resident woman of Gujarat (strictly Gujarat state only).",
      "Age of all participating group members must be between 18 and 59 years.",
      "Applicants must form or belong to an active Joint Liability Earning and Saving Group (JLESG / Sakhi Mandal) consisting of exactly 10 women.",
      "Rural Beneficiaries: Women from priority households under SECC-2011, BPL lists, or active NRLM Self-Help Groups (SHGs).",
      "Urban Beneficiaries: Women organized through Area Level Federations (ALFs) or Self-Help Groups under Deendayal Antyodaya Yojana - NULM.",
      "All 10 members must hold valid Aadhaar cards and individual/joint bank savings accounts with active mobile linkages."
    ],
    "eligibleIf_hi": [
      "आवेदक महिला गुजरात राज्य की स्थायी निवासी होनी चाहिए (केवल गुजरात राज्य हेतु मान्य)।",
      "समूह के सभी 10 महिला सदस्यों की आयु 18 से 59 वर्ष के मध्य होनी आवश्यक है।",
      "महिलाओं का 10 सदस्यों वाले संयुक्त देयता एवं बचत समूह (सखी मंडल / JLESG / स्वयं सहायता समूह) से जुड़ा होना अनिवार्य है (अकेले व्यक्ति को ऋण नहीं मिलता)।",
      "ग्रामीण क्षेत्र: सामाजिक-आर्थिक जाति जनगणना (SECC-2011), बीपीएल प्राथमिकता सूची अथवा मिशन मंगलम (NRLM) समूहों से जुड़ी महिलाएं।",
      "शहरी क्षेत्र: दीनदयाल अंत्योदय योजना - NULM और स्थानीय नगर पालिका/महानगर पालिका क्षेत्र में गठित महिला समूह।",
      "सभी 10 सदस्यों के पास वैध आधार कार्ड, बैंक बचत खाता और आधार-लिंक्ड मोबाइल नंबर होना अनिवार्य है।"
    ],
    "notEligibleIf_en": [
      "Individual women applying without forming a 10-member group are not eligible.",
      "Residents of states outside Gujarat (such as Uttar Pradesh, Maharashtra, Rajasthan, etc.).",
      "Women younger than 18 years or aged 60 years and above at the time of group loan application.",
      "Households having regular government employees or institutional taxpayers in executive grades.",
      "Groups or individual members who have defaulted on earlier bank loans or NRLM/NULM credit lines until prior dues are regularized."
    ],
    "notEligibleIf_hi": [
      "अकेले (व्यक्तिगत रूप से) आवेदन करने वाली महिलाएं पात्र नहीं हैं (10 का समूह अनिवार्य है)।",
      "गुजरात से बाहर के अन्य राज्यों (जैसे उत्तर प्रदेश, महाराष्ट्र, राजस्थान आदि) के निवासी।",
      "18 वर्ष से कम अथवा 60 वर्ष या उससे अधिक आयु की महिलाएं।",
      "जिन परिवारों में कोई सदस्य नियमित सरकारी सेवा में कार्यरत हो अथवा उच्च आयकर श्रेणी में आता हो।",
      "पूर्व में किसी बैंक या सरकारी ऋण योजना में डिफ़ॉल्टर (बकायादार) घोषित समूह अथवा सदस्य।"
    ]
  },
  "requiredDocuments_en": [
    "Aadhaar Card of all 10 group members",
    "Gujarat Residence Proof (Ration Card / Voter ID / Electricity Bill / Domicile Certificate)",
    "Group Bank Account Passbook (joint account of Group Leader/Secretary with IFSC and account number)",
    "Individual Bank Passbooks and Passport-size Photographs of all 10 members",
    "Group Resolution / Resolution Book (JLESG Samiti Resolution consenting to joint liability loan)",
    "Self-Declaration regarding age, residence, and non-default status",
    "Duly filled Mukhyamantri Mahila Utkarsh Yojana Gujarat Application Form PDF"
  ],
  "requiredDocuments_hi": [
    "समूह के सभी 10 सदस्यों के आधार कार्ड की छायाप्रति",
    "गुजरात निवास प्रमाण (राशन कार्ड / वोटर कार्ड / बिजली बिल / मूल निवास प्रमाण पत्र)",
    "सखी मंडल/समूह का बैंक खाता पासबुक (समूह अध्यक्ष व सचिव के संयुक्त हस्ताक्षर वाला खाता)",
    "सभी 10 सदस्यों की व्यक्तिगत बैंक पासबुक और पासपोर्ट आकार की नवीनतम फोटो",
    "समूह का संकल्प पत्र (JLESG बैठक की कार्यवाही पुस्तिका जिसमें ऋण लेने और संयुक्त जिम्मेदारी की सहमति दर्ज हो)",
    "आयु, निवास और किसी बैंक में डिफ़ॉल्ट न होने का स्व-घोषणा पत्र",
    "विधिवत भरा हुआ मुख्यमंत्री महिला उत्कर्ष योजना गुजरात आवेदन पत्र (PDF Form)"
  ],
  "howToApply_en": [
    "Group Formation (Step 1): Organize a 10-woman Joint Liability Earning and Saving Group (JLESG / Sakhi Mandal) in your village or ward. Choose a Group Leader (Pradhyaksh) and Secretary (Sachiv).",
    "Contact Nodal Coordinator (Step 2): Rural applicants must visit the Taluka Panchayat office and contact the GLPC (Mission Mangalam) Block Coordinator. Urban applicants must visit the Municipal Corporation / Municipality and meet the NULM Community Organizer.",
    "Bank Account Opening (Step 3): Open a joint savings bank account in the name of your JLESG at a local participating public sector, regional rural (e.g. Baroda Gujarat Gramin Bank, Saurashtra Gramin Bank), or cooperative bank.",
    "Form Submission & Online Registration (Step 4): Fill out the MMUY Loan Application Form (available online at mmuy.gujarat.gov.in or from Taluka office) and attach members' Aadhaar cards, bank details, and the group resolution. The nodal coordinator verifies documents and forwards the dossier to the branch manager.",
    "Loan Sanction & EMI Repayment (Step 5): The bank disburses up to ₹1,00,000 into the group account. The group repays the principal in 12 equal monthly installments (~₹8,333/month). The state government reimburses all interest to the bank. After 12 on-time EMIs, collect your ₹3,000 performance incentive."
  ],
  "howToApply_hi": [
    "समूह गठन (चरण 1): अपने गाँव या वार्ड में 10 महिलाओं का एक संयुक्त देयता समूह (JLESG / सखी मंडल) बनाएं। समूह में एक अध्यक्ष और एक सचिव का चुनाव करें।",
    "नोडल अधिकारी से संपर्क (चरण 2): ग्रामीण महिलाएं अपनी तालुका पंचायत में जाकर GLPC (मिशन मंगलम) ब्लॉक समन्वयक से मिलें। शहरी महिलाएं अपनी नगर पालिका या महानगर पालिका में NULM कम्युनिटी ऑर्गेनाइजर से संपर्क करें।",
    "समूह का बैंक खाता (चरण 3): किसी भी राष्ट्रीयकृत, क्षेत्रीय ग्रामीण बैंक (उदा. बड़ौदा गुजरात ग्रामीण बैंक, सौराष्ट्र ग्रामीण बैंक) या सहकारी बैंक में समूह के नाम पर संयुक्त खाता खुलवाएं।",
    "आवेदन पत्र व ऑनलाइन रजिस्ट्रेशन (चरण 4): MMUY आवेदन पत्र भरें (पोर्टल mmuy.gujarat.gov.in से डाउनलोड करें या तालुका कार्यालय से लें), उसमें सभी 10 सदस्यों के आधार कार्ड, फोटो और समूह का संकल्प पत्र संलग्न कर जमा करें।",
    "ऋण स्वीकृति और किश्त भुगतान (चरण 5): बैंक द्वारा ₹1 लाख तक का ऋण समूह के खाते में जमा किया जाता है। समूह को 12 आसान मासिक किश्तों (~₹8,333/माह) में केवल मूलधन चुकाना होता है (ब्याज 0%)। सभी 12 किश्तें समय पर चुकाने पर ₹3,000 का बोनस सीधे खाते में आता है।"
  ],
  "statusCheckGuide_en": "To track your Mukhyamantri Mahila Utkarsh Yojana application status in Gujarat: 1. Visit the official portal mmuy.gujarat.gov.in. 2. Log in using your registered mobile number and OTP. 3. Enter your JLESG Group Reference ID generated during submission. 4. Alternatively, inquire with your Taluka Mission Mangalam Block Project Coordinator (rural) or City NULM Project Officer (urban) with your group name and bank account details.",
  "statusCheckGuide_hi": "गुजरात मुख्यमंत्री महिला उत्कर्ष योजना में अपने आवेदन और ऋण की स्थिति चेक करने का तरीका: 1. आधिकारिक पोर्टल mmuy.gujarat.gov.in पर जाएं। 2. पंजीकृत मोबाइल नंबर और ओटीपी के माध्यम से लॉगिन करें। 3. आवेदन के समय मिली JLESG संदर्भ संख्या (Application ID) दर्ज करें। 4. अथवा ग्रामीण क्षेत्र में अपने तालुका पंचायत के मिशन मंगलम ब्लॉक समन्वयक तथा शहरी क्षेत्र में नगर पालिका NULM सेल में जाकर अपने समूह के नाम व बैंक खाता नंबर से स्थिति पता करें।",
  "officialStatusUrl": "https://mmuy.gujarat.gov.in",
  "commonProblems_en": [
    {
      "problem": "Loan Application Rejected Due to Fewer than 10 Members in the Group",
      "solution": "Operational guidelines strictly mandate that a JLESG under MMUY must comprise exactly 10 eligible women members. If any member withdraws or is disqualified, coordinate with your GLPC/NULM coordinator to induct a new eligible resident member and re-submit the updated resolution."
    },
    {
      "problem": "Bank Charging Commercial Interest or EMI Delay Charges",
      "solution": "Under MMUY, the loan is 100% interest-free for beneficiaries, provided installments are paid on time. If a commercial rate appears on your passbook, verify with your branch manager that the account has been tagged under 'Gujarat MMUY Subvention Scheme'. Ensure all 12 EMIs are paid before the due date each month so the state government can automatically clear the interest subsidy."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "समूह में 10 से कम सदस्य होने के कारण आवेदन रुकना",
      "solution": "MMUY मार्गदर्शिका के अनुसार समूह में ठीक 10 पात्र महिला सदस्य होना अनिवार्य है। यदि कोई सदस्य हट जाती है, तो अपनी तालुका पंचायत के मिशन मंगलम समन्वयक से संपर्क करके नई पात्र स्थानीय महिला को जोड़ें और संशोधित बैठक प्रस्ताव के साथ पुनः जमा करें।"
    },
    {
      "problem": "बैंक खाते में ब्याज कटना या सबवेंशन न मिलना",
      "solution": "MMUY योजना में 0% ब्याज का लाभ तभी मिलता है जब किश्तें समय पर जमा की जाएं। यदि पासबुक में ब्याज दर्ज दिख रहा है, तो शाखा प्रबंधक से मिलकर पुष्टि करें कि खाता 'Gujarat MMUY Scheme Code' के तहत टैग है या नहीं। हर महीने तय तारीख से पहले मूलधन किश्त जमा करें ताकि सरकार सीधे ब्याज की भरपाई बैंक को कर सके।"
    }
  ],
  "faqs_en": [
    {
      "q": "Mukhyamantri Mahila Utkarsh Yojana belongs to which state? Is it available in Uttar Pradesh or Maharashtra?",
      "a": "Mukhyamantri Mahila Utkarsh Yojana (MMUY) is exclusively an initiative of the Government of Gujarat. It is NOT available in Uttar Pradesh, Maharashtra, or any other state. Only permanent resident women of Gujarat can apply. Women from other states can explore central initiatives like PM Mudra Yojana or Lakhpati Didi."
    },
    {
      "q": "What is the official website for Mukhyamantri Mahila Utkarsh Yojana online application?",
      "a": "The official portal for MMUY is mmuy.gujarat.gov.in. Applicants can also check announcements via the Gujarat Livelihood Promotion Company (glpc.gujarat.gov.in) and Gujarat Urban Development Mission (gudm.gujarat.gov.in)."
    },
    {
      "q": "How to apply online for Mukhyamantri Mahila Utkarsh Yojana (MMUY) Gujarat?",
      "a": "To apply, form a 10-woman Joint Liability Earning and Saving Group (JLESG). Visit mmuy.gujarat.gov.in for registration, or approach your Taluka Panchayat Mission Mangalam (GLPC) coordinator in rural areas or Municipal Corporation (NULM) office in urban areas with your group resolution, Aadhaar cards, and bank passbooks."
    },
    {
      "q": "Where to download Mukhyamantri Mahila Utkarsh Yojana Gujarat PDF application form?",
      "a": "The MMUY Gujarat Application Form PDF and group resolution format can be obtained directly from your Taluka Panchayat office free of cost, downloaded from the official mmuy.gujarat.gov.in portal, or collected from local Mission Mangalam coordinators."
    },
    {
      "q": "What is the maximum loan amount under Mukhyamantri Mahila Utkarsh Yojana?",
      "a": "The maximum loan sanctioned under MMUY is up to ₹1,00,000 (one lakh rupees) per Joint Liability Earning and Saving Group (JLESG) consisting of 10 women members (effective ₹10,000 per member). The loan is disbursed directly into the joint bank account of the group."
    },
    {
      "q": "What is the interest rate for the loan under MMUY Gujarat?",
      "a": "The effective interest rate for eligible women groups is 0% (zero interest). While the lending bank assesses interest, the complete interest amount is reimbursed directly to the bank by the Government of Gujarat as an interest subvention grant."
    },
    {
      "q": "Can an individual woman apply alone without a group?",
      "a": "No. Individual personal applications are strictly not admissible under MMUY. Beneficiaries must form a Joint Liability Earning and Saving Group (JLESG) of 10 women to avail of this scheme."
    },
    {
      "q": "What is the ₹3,000 incentive bonus and how is it paid?",
      "a": "If the group repays all 12 equal monthly installments (approx ₹8,333/month) on time without any default or delay, the Gujarat Government awards a one-time cash incentive of ₹3,000 directly into the group's savings bank account."
    }
  ],
  "faqs_hi": [
    {
      "q": "मुख्यमंत्री महिला उत्कर्ष योजना किस राज्य की है? क्या यह उत्तर प्रदेश या महाराष्ट्र में भी है?",
      "a": "मुख्यमंत्री महिला उत्कर्ष योजना (MMUY) केवल और केवल 'गुजरात' सरकार की योजना है। यह उत्तर प्रदेश, महाराष्ट्र या किसी अन्य राज्य में लागू नहीं है। इसका लाभ केवल गुजरात की स्थायी निवासी महिलाएं ही ले सकती हैं। अन्य राज्यों की महिलाएं केंद्र सरकार की लखपति दीदी या पीएम मुद्रा योजना का लाभ ले सकती हैं।"
    },
    {
      "q": "मुख्यमंत्री महिला उत्कर्ष योजना की ऑफिशियल वेबसाइट (Official Website) कौन सी है?",
      "a": "इस योजना का आधिकारिक सरकारी वेब पोर्टल mmuy.gujarat.gov.in है। इसके अलावा ग्रामीण क्षेत्रों के लिए GLPC (glpc.gujarat.gov.in) तथा शहरी क्षेत्रों के लिए GUDM (gudm.gujarat.gov.in) इसके नोडल क्रियान्वयन पोर्टल हैं।"
    },
    {
      "q": "मुख्यमंत्री महिला उत्कर्ष योजना गुजरात में ऑनलाइन आवेदन (How to Apply Online) कैसे करें?",
      "a": "आवेदन करने के लिए पहले अपने क्षेत्र की 10 महिलाओं का सखी मंडल (JLESG) बनाएं। आधिकारिक पोर्टल mmuy.gujarat.gov.in पर जाएं अथवा ग्रामीण महिलाएं तालुका पंचायत (मिशन मंगलम GLPC) और शहरी महिलाएं नगर पालिका (NULM सेल) में जाकर सभी सदस्यों के आधार कार्ड, फोटो और समूह संकल्प पत्र के साथ फॉर्म जमा करें।"
    },
    {
      "q": "मुख्यमंत्री महिला उत्कर्ष योजना गुजरात फॉर्म पीडीएफ (PDF Form) कहाँ से डाउनलोड करें?",
      "a": "MMUY योजना का आवेदन फॉर्म और सखी मंडल बैठक संकल्प पत्र पीडीएफ आप आधिकारिक पोर्टल mmuy.gujarat.gov.in से डाउनलोड कर सकते हैं अथवा अपनी तालुका पंचायत कार्यालय या मिशन मंगलम ब्लॉक समन्वयक से निःशुल्क प्राप्त कर सकते हैं।"
    },
    {
      "q": "मुख्यमंत्री महिला उत्कर्ष योजना के तहत कितना ऋण मिलता है?",
      "a": "इस योजना के अंतर्गत 10 महिलाओं के संयुक्त देयता समूह (JLESG / सखी मंडल) को अधिकतम ₹1,00,000 (1 लाख रुपये) तक का ऋण स्वीकृत किया जाता है, जो सीधे समूह के संयुक्त बैंक खाते में अंतरित होता है।"
    },
    {
      "q": "क्या इस लोन पर कोई ब्याज देना होता है?",
      "a": "नहीं, महिलाओं के लिए यह लोन बिल्कुल 0% ब्याज-मुक्त होता है। बैंक का जो भी सामान्य ब्याज बनता है, उसका पूरा भुगतान गुजरात सरकार सीधे बैंक को सब्सिडी के रूप में करती है।"
    },
    {
      "q": "क्या कोई महिला अकेले व्यक्तिगत रूप से लोन ले सकती है?",
      "a": "नहीं, इस योजना में व्यक्तिगत लोन का कोई प्रावधान नहीं है। लाभ केवल 10 महिलाओं के संयुक्त समूह (सखी मंडल / JLESG) को ही दिया जाता है ताकि आपसी सहयोग से समय पर ऋण अदायगी सुनिश्चित हो सके।"
    },
    {
      "q": "समय पर लोन चुकाने पर ₹3,000 का बोनस कैसे मिलता है?",
      "a": "यदि महिला समूह 12 महीने में सभी किश्तें बिना किसी देरी के समय पर चुका देता है, तो गुजरात सरकार समूह के अच्छे वित्तीय अनुशासन के लिए ₹3,000 का अतिरिक्त प्रोत्साहन बोनस सीधे समूह के बैंक खाते में जमा करती है।"
    }
  ],
  "officialSources": [
    {
      "name": "Mukhyamantri Mahila Utkarsh Yojana Official Portal",
      "authority": "Government of Gujarat",
      "url": "https://mmuy.gujarat.gov.in",
      "verificationDate": "November 2026"
    },
    {
      "name": "Gujarat Livelihood Promotion Company (GLPC - Mission Mangalam)",
      "authority": "Panchayats, Rural Housing and Rural Development Department, Government of Gujarat",
      "url": "https://glpc.gujarat.gov.in",
      "verificationDate": "November 2026"
    },
    {
      "name": "Gujarat Urban Development Mission (GUDM)",
      "authority": "Urban Development & Urban Housing Department, Government of Gujarat",
      "url": "https://gudm.gujarat.gov.in",
      "verificationDate": "November 2026"
    }
  ],
  "keywords": [
    "mukhyamantri mahila utkarsh yojana",
    "मुख्यमंत्री महिला उत्कर्ष योजना",
    "mahila utkarsh yojana",
    "mahila utkarsh yojana gujarat",
    "mukhyamantri mahila utkarsh yojana gujarat",
    "mukhyamantri mahila utkarsh yojana (mmuy)",
    "mukhyamantri mahila utkarsh yojana mmuy",
    "mukhya mantri mahila utkarsh yojana",
    "mukhyamantri mahila utkarsh yojana how to apply",
    "how to apply for mukhyamantri mahila utkarsh yojana",
    "mukhyamantri mahila utkarsh yojana eligibility",
    "mukhyamantri mahila utkarsh yojana how to apply online",
    "mukhyamantri mahila utkarsh yojana apply online",
    "mukhyamantri mahila utkarsh yojana online apply",
    "mahila utkarsh yojana online application",
    "mukhyamantri mahila utkarsh yojana in gujarat",
    "mukhyamantri mahila utkarsh yojana official website",
    "mukhyamantri mahila utkarsh yojana online registration",
    "mukhyamantri mahila utkarsh yojana gujarat pdf",
    "mahila utkarsh yojana form pdf",
    "mahila utkarsh yojana loan",
    "what is mukhyamantri mahila utkarsh yojana",
    "mukhyamantri mahila utkarsh yojana which state",
    "mukhyamantri mahila utkarsh yojana in hindi",
    "mukhyamantri mahila utkarsh yojana in gujarati",
    "mukhyamantri mahila utkarsh yojana 2026",
    "mukhyamantri mahila utkarsh yojana 2025",
    "mukhyamantri mahila utkarsh yojana 2024",
    "mukhyamantri mahila utkarsh yojana 2023",
    "mukhyamantri mahila utkarsh yojana uttar pradesh",
    "mukhyamantri mahila utkarsh yojana maharashtra",
    "mmuy gujarat gov in",
    "mmuy portal gujarat",
    "sakhi mandal loan gujarat",
    "gujarat mahila loan yojana",
    "gujarat 1 lakh interest free loan",
    "mission mangalam gujarat loan",
    "glpc gujarat gov in mmuy",
    "gudm mahila utkarsh yojana",
    "gujarat women self help group loan",
    "jlesg mahila utkarsh yojana",
    "chief minister mahila utkarsh yojana 2026",
    "गुजरात मुख्यमंत्री महिला उत्कर्ष योजना",
    "महिला उत्कर्ष योजना गुजरात",
    "सखी मंडल 1 लाख लोन गुजरात",
    "गुजरात महिला ब्याज मुक्त ऋण",
    "मिशन मंगलम महिला उत्कर्ष योजना",
    "गुजरात सरकारी योजनाएं 2026",
    "mmuy फॉर्म पीडीएफ डाउनलोड",
    "महिला उत्कर्ष योजना पात्रता",
    "गुजरात महिला स्वरोजगार लोन",
    "मुख्यमंत्री महिला उत्कर्ष योजना किस राज्य की है",
    "महिला उत्कर्ष योजना ऑनलाइन आवेदन"
  ],
  "metaDescription_en": "✅ Mukhyamantri Mahila Utkarsh Yojana (MMUY) Gujarat 2026: Get 0% interest-free group loan up to ₹1 Lakh for women Sakhi Mandals (JLESG). Check eligibility, which state, official website mmuy.gujarat.gov.in, PDF form & how to apply online.",
  "metaDescription_hi": "✅ गुजरात मुख्यमंत्री महिला उत्कर्ष योजना (MMUY) 2026: 10 महिलाओं के सखी मंडल को ₹1 लाख का 0% ब्याज-मुक्त लोन और ₹3,000 बोनस। जानिए पात्रता, ऑफिशियल वेबसाइट mmuy.gujarat.gov.in, फॉर्म पीडीएफ व ऑनलाइन आवेदन की पूरी जानकारी।"
},
{
  "id": "senior-citizen-ayushman-card-70-plus",
  "slug": "senior-citizen-ayushman-card-70-plus",
  "title_en": "Ayushman Vay Vandana Card (70+): Apply Online",
  "title_hi": "आयुष्मान वय वंदना कार्ड: 70+ बुजुर्ग ऐसे करें अप्लाई",
  "shortTitle_en": "Senior Citizen Ayushman Card (70+)",
  "shortTitle_hi": "सीनियर सिटीजन आयुष्मान कार्ड (70+)",
  "category": "health",
  "state": "all-india",
  "stateLabel_en": "Central (All India)",
  "stateLabel_hi": "केंद्र सरकार (अखिल भारतीय)",
  "status": "Active",
  "lastVerified": "November 18, 2026",
  "benefitSummary_en": "Universal free hospitalization healthcare cover of ₹5,00,000 per year for all senior citizens aged 70 years and above across India, regardless of income, caste, or ration card status. Senior citizens from existing Ayushman PM-JAY families receive an additional distinct ₹5 Lakh top-up cover exclusively for their individual medical care. Instant digital Golden Ayushman Vay Vandana Card generation via beneficiary.nha.gov.in and the Ayushman App using Aadhaar e-KYC.",
  "benefitSummary_hi": "70 वर्ष और उससे अधिक आयु के देश के सभी वरिष्ठ नागरिकों को ₹5,00,000 (5 लाख) प्रति वर्ष का सार्वभौमिक मुफ्त कैशलेस स्वास्थ्य सुरक्षा कवच। यह आय, जाति या राशन कार्ड के बिना प्रत्येक बुजुर्ग को मिलता है। पहले से आयुष्मान कार्ड धारक परिवारों के बुजुर्गों को पारिवारिक 5 लाख के अतिरिक्त अलग से ₹5 लाख का विशेष टॉप-अप कार्ड मिलता है। beneficiary.nha.gov.in और आयुष्मान ऐप से आधार ई-केवाईसी द्वारा तुरंत गोल्डन वय वंदना कार्ड बन जाता है।",
  "benefitAmount_en": "₹5,00,000 / year (Universal Free Hospitalization)",
  "benefitAmount_hi": "₹5,00,000 / वर्ष (सार्वभौमिक मुफ्त कैशलेस इलाज)",
  "whoCanApply_en": "Every Indian citizen aged 70 years or above (as per Aadhaar date of birth, born in or before 1956). No income limit or ration card required.",
  "whoCanApply_hi": "70 वर्ष या उससे अधिक आयु के सभी भारतीय नागरिक (आधार कार्ड के अनुसार जन्म वर्ष 1956 या उससे पहले)। कोई आय सीमा या राशन कार्ड अनिवार्य नहीं है।",
  "applicationMode": "Online via beneficiary.nha.gov.in & Ayushman App / Offline via CSC & Ayushman Mitra Desks",
  "applicationMode_hi": "ऑनलाइन (beneficiary.nha.gov.in / आयुष्मान ऐप) और ऑफलाइन (CSC केंद्र)",
  "bannerImage": "/images/schemes/senior-citizen-ayushman-card-70-plus.webp",
  "whatIsThis_en": "The Ayushman Vaya Vandana Card (commonly searched as Senior Citizen Ayushman Card 70+) is a historic universal health expansion under the flagship Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY), approved by the Union Cabinet chaired by Prime Minister Narendra Modi. Under this initiative, every Indian citizen aged 70 years and older is entitled to free, cashless inpatient hospital treatment up to ₹5,00,000 annually at over 29,000 empannelled public and private hospitals across the country. Crucially, the scheme has zero income criteria: whether poor, middle class, or wealthy, all 70+ seniors are eligible solely on the basis of their Aadhaar birth record (born in 1956 or earlier). For senior citizens whose families already hold an active Ayushman Card, this policy provides an extraordinary benefit: an exclusive, distinct ₹5 Lakh top-up that belongs solely to the 70+ senior member and does not deplete the ₹5 Lakh family floater shared by other family members. Senior citizens holding private health insurance can also enroll and utilize this card as a supplementary shield.",
  "whatIsThis_hi": "आयुष्मान वय वंदना कार्ड (जिसे आम बोलचाल में '70+ सीनियर सिटीजन आयुष्मान कार्ड' कहा जाता है) प्रधानमंत्री नरेंद्र मोदी की अध्यक्षता में केंद्रीय मंत्रिमंडल द्वारा स्वीकृत आयुष्मान भारत योजना (AB PM-JAY) का एक ऐतिहासिक सार्वभौमिक विस्तार है। इस योजना के अंतर्गत 70 वर्ष या उससे अधिक उम्र के प्रत्येक भारतीय नागरिक को देश भर के 29,000 से अधिक सूचीबद्ध सरकारी व निजी अस्पतालों में प्रति वर्ष ₹5,00,000 (5 लाख रुपये) तक का मुफ्त कैशलेस इलाज दिया जाता है। इस योजना की सबसे बड़ी विशेषता यह है कि इसमें कोई आय सीमा (Income Limit), राशन कार्ड या सामाजिक-आर्थिक जाति जनगणना (SECC) की बंदिश नहीं है—अमीर, मध्यमवर्गीय या गरीब, सभी 70+ बुजुर्ग केवल अपने आधार कार्ड के आधार पर पात्र हैं (जन्म वर्ष 1956 या उससे पूर्व)। जिन परिवारों के पास पहले से आयुष्मान कार्ड मौजूद है, उनके 70+ बुजुर्गों को पारिवारिक ₹5 लाख से अलग एक अतिरिक्त ₹5 लाख का व्यक्तिगत टॉप-अप कार्ड जारी किया जाता है, जिससे परिवार के अन्य सदस्यों का इलाज कोटा बिल्कुल सुरक्षित रहता है।",
  "benefitsList_en": [
    "Universal Healthcare Access: Annual cashless hospitalization cover of ₹5,00,000 for every senior citizen aged 70 and above.",
    "Zero Income Eligibility Limit: Universal coverage open to all economic classes without requiring ration cards, BPL certificates, or income proofs.",
    "Independent ₹5 Lakh Top-Up for Existing Enrolled Families: Seniors belonging to existing PM-JAY families receive their own ₹5 Lakh pool, ensuring the family floater remains untouched.",
    "Dual Protection for Private Health Insurance Holders: Seniors holding private medical insurance can also hold this card to cover deductibles or high-cost treatments after policy limits.",
    "Pre-Existing Illnesses Covered from Day 1: Treatment for diabetes, hypertension, cardiac ailments, oncology, and joint replacements begins immediately without waiting periods.",
    "Nationwide Portability: The distinct golden Ayushman Vay Vandana Card is valid across 29,000+ empanelled hospitals in all participating Indian states.",
    "Instant 5-Minute Paperless Generation: Quick issuance using the official 'Ayushman App' or portal via Aadhaar OTP, Biometric, or Face Authentication."
  ],
  "benefitsList_hi": [
    "सार्वभौमिक स्वास्थ्य सुरक्षा: 70 वर्ष और उससे अधिक आयु के प्रत्येक बुजुर्ग को प्रति वर्ष ₹5,00,000 का मुफ्त कैशलेस अस्पताल इलाज।",
    "कोई आय या राशन कार्ड बाध्यता नहीं: किसी भी आय प्रमाण पत्र, बीपीएल सूची या राशन कार्ड के बिना अमीर-गरीब सभी बुजुर्गों हेतु मान्य।",
    "मौजूदा आयुष्मान परिवारों को अलग से ₹5 लाख टॉप-अप: पुराने कार्ड वाले परिवारों के बुजुर्गों को अलग ₹5 लाख का विशेष कोटा, जिससे परिवार का मूल ₹5 लाख सुरक्षित रहेगा।",
    "निजी स्वास्थ्य बीमा (Private Insurance) धारकों को दोहरा लाभ: प्राइवेट हेल्थ पॉलिसी वाले बुजुर्ग भी यह कार्ड बनवा सकते हैं, जिससे बड़ी बीमारियों में अतिरिक्त वित्तीय सुरक्षा मिलती है।",
    "पहले दिन से पुरानी बीमारियों (Pre-existing Diseases) का इलाज: हृदय रोग, कैंसर, मोतियाबिंद, घुटने का प्रत्यारोपण और डायलिसिस जैसी गंभीर बीमारियां पहले दिन से कवर।",
    "देशव्यापी पोर्टेबिलिटी: विशिष्ट गोल्डन आयुष्मान वय वंदना कार्ड देश के किसी भी सहभागी राज्य के 29,000+ सूचीबद्ध अस्पतालों में मान्य।",
    "5 मिनट में पेपरलेस कार्ड निर्माण: 'Ayushman App' या आधिकारिक पोर्टल पर आधार ई-केवाईसी या फेस-ऑथ द्वारा तुरंत डिजिटल कार्ड डाउनलोड।"
  ],
  "eligibility": {
    "eligibleIf_en": [
      "Applicant must be an Indian citizen aged 70 years or above according to the date of birth in their Aadhaar card (Birth year 1956 or earlier).",
      "Senior citizens residing in any state/UT implementing Ayushman Bharat PM-JAY.",
      "Senior citizens whose families do not currently have an Ayushman Card (they receive a fresh individual card).",
      "Senior citizens whose families already hold an active Ayushman Card (they receive an additional dedicated ₹5 Lakh top-up).",
      "Senior citizens holding commercial/private health insurance policies or ESIC benefits."
    ],
    "eligibleIf_hi": [
      "आवेदक भारतीय नागरिक हो और आधार कार्ड में दर्ज जन्मतिथि के अनुसार आयु 70 वर्ष या उससे अधिक हो (जन्म वर्ष 1956 या उससे पूर्व)।",
      "आवेदक आयुष्मान भारत PM-JAY लागू करने वाले किसी भी राज्य अथवा केंद्र शासित प्रदेश का निवासी हो।",
      "ऐसे बुजुर्ग जिनके परिवार के पास पहले से कोई आयुष्मान कार्ड नहीं है (उन्हें नया स्वतंत्र कार्ड मिलता है)।",
      "ऐसे बुजुर्ग जिनके परिवार के पास पहले से आयुष्मान कार्ड है (उन्हें परिवार के अलावा अलग से ₹5 लाख का टॉप-अप मिलता है)।",
      "निजी मेडिकल इंश्योरेंस (Private Health Insurance) अथवा ईएसआईसी (ESIC) का लाभ ले रहे बुजुर्ग भी पूरी तरह पात्र हैं।"
    ],
    "notEligibleIf_en": [
      "Individuals aged below 70 years (they must qualify under standard state/SECC income-based Ayushman criteria).",
      "Senior citizens enrolled in other central government contributory healthcare schemes (CGHS, ECHS for military veterans, CAPF) who choose to retain their existing scheme without opting out.",
      "Individuals whose Aadhaar card reflects a date of birth after December 31, 1956 until they officially reach 70 years."
    ],
    "notEligibleIf_hi": [
      "70 वर्ष से कम आयु के नागरिक (उन्हें सामान्य आयुष्मान भारत के आय/राशन कार्ड पात्रता नियमों के अंतर्गत आना होगा)।",
      "केंद्र सरकार की अन्य अंशदायी स्वास्थ्य योजनाओं (जैसे केंद्रीय कर्मचारियों के लिए CGHS, पूर्व सैनिकों के लिए ECHS, CAPF) के लाभार्थी जिन्होंने पुरानी योजना में ही रहने का विकल्प चुना है।",
      "जिनके आधार कार्ड में दर्ज जन्म वर्ष 1956 के बाद का है (जब तक वे आधिकारिक तौर पर 70 वर्ष पूरे नहीं कर लेते)।"
    ]
  },
  "requiredDocuments_en": [
    "Aadhaar Card of the 70+ Senior Citizen (Mandatory statutory age and identity document; birth year must be 1956 or earlier).",
    "Active Mobile Number linked with Aadhaar for OTP verification (or use Aadhaar Face RD App for mobile face scan).",
    "Live Camera Photograph / Selfie (captured automatically during online registration via webcam or mobile camera).",
    "Existing Ayushman / PM-JAY Card or Ration Card (Optional — required only if linking the senior citizen to an existing enrolled family pool).",
    "Important Exemption: No income certificate, no BPL card, no caste certificate, and no residential domicile certificate required."
  ],
  "requiredDocuments_hi": [
    "बुजुर्ग का आधार कार्ड (उम्र 70+ और पहचान सत्यापन हेतु एकमात्र कानूनी व अनिवार्य दस्तावेज; जन्म वर्ष 1956 या उससे पूर्व होना चाहिए)।",
    "आधार लिंक्ड एक्टिव मोबाइल नंबर (ओटीपी सत्यापन के लिए) अथवा स्मार्टफोन में आधार फेस आरडी (Aadhaar Face RD) ऐप।",
    "लाइव कैमरा फोटो / सेल्फी (आवेदन के समय मोबाइल कैमरे से सीधे ली जाती है)।",
    "परिवार का पुराना आयुष्मान कार्ड या राशन कार्ड (वैकल्पिक—केवल तब आवश्यक जब बुजुर्ग को मौजूदा पंजीकृत परिवार के साथ जोड़ना हो)।",
    "महत्वपूर्ण छूट: आय प्रमाण पत्र, जाति प्रमाण पत्र, बीपीएल सूची या निवास प्रमाण पत्र की कोई आवश्यकता नहीं है।"
  ],
  "howToApply_en": [
    "Step 1: Open the official National Health Authority portal at beneficiary.nha.gov.in on any browser, or download the official 'Ayushman App' from Google Play Store.",
    "Step 2: On the login panel, select 'Beneficiary' mode, enter your 10-digit mobile number, click 'Verify', and input the 6-digit OTP received via SMS along with the security captcha.",
    "Step 3: On the main dashboard, click on the prominent banner: 'Enrolment for Ayushman Vaya Vandana (Senior Citizens Aged 70 and Above)'.",
    "Step 4: Enter the Senior Citizen's 12-digit Aadhaar number. Select authentication method: Aadhaar OTP, Fingerprint, Iris, or Face Authentication (Face RD).",
    "Step 5: Enter the verification OTP or complete the live face scan using your phone camera. Take a clear live photo against a well-lit plain background.",
    "Step 6: Review auto-fetched Aadhaar details (Name, DOB, Gender, Address). Enter active mobile number, pin code, and designated family nominee details.",
    "Step 7: Click 'Submit'. The portal performs instant algorithmic e-KYC approval without manual block-level scrutiny.",
    "Step 8: Click the 'Download Card' icon to instantly save your official Golden Ayushman Vaya Vandana Card PDF featuring the official QR code."
  ],
  "howToApply_hi": [
    "स्टेप 1: अपने कंप्यूटर या मोबाइल ब्राउज़र में आधिकारिक पोर्टल beneficiary.nha.gov.in खोलें, अथवा गूगल प्ले स्टोर से आधिकारिक 'Ayushman App' इंस्टॉल करें।",
    "स्टेप 2: लॉगिन स्क्रीन पर 'Beneficiary' (लाभार्थी) विकल्प चुनें, अपना 10 अंकों का मोबाइल नंबर दर्ज करें, 'Verify' पर क्लिक करें और एसएमएस से प्राप्त 6 अंकों का ओटीपी व कैप्चा भरें।",
    "स्टेप 3: होमपेज डैशबोर्ड पर सबसे ऊपर दिख रहे विशेष बैनर '70 वर्ष और उससे अधिक आयु के वरिष्ठ नागरिकों के लिए आयुष्मान वय वंदना कार्ड नामांकन (Enrolment for Ayushman Vaya Vandana)' पर क्लिक करें।",
    "स्टेप 4: बुजुर्ग का 12 अंकों का आधार नंबर दर्ज करें। सत्यापन के लिए 'Aadhaar OTP' अथवा 'Face Authentication' विकल्प चुनें।",
    "स्टेप 5: आधार लिंक्ड मोबाइल पर आया ओटीपी दर्ज करें अथवा कैमरे से फेस ऑथेंटिकेशन पूरा करें। इसके बाद मोबाइल कैमरे से एक साफ लाइव सेल्फी क्लिक करें।",
    "स्टेप 6: आधार से ऑटो-फेच हुआ विवरण (नाम, जन्मतिथि, लिंग व पता) जांचें। चालू मोबाइल नंबर, पिन कोड और परिवार के नॉमिनी (वारिस) का विवरण भरें।",
    "स्टेप 7: 'Submit' बटन पर क्लिक करें। पोर्टल पर बिना किसी ब्लॉक या तहसील सत्यापन के तुरंत ऑटोमैटिक ई-केवाईसी अप्रूवल मिल जाता है।",
    "स्टेप 8: स्क्रीन पर 'Download Card' के बटन पर क्लिक करें और विशिष्ट क्यूआर कोड युक्त गोल्डन आयुष्मान वय वंदना कार्ड पीडीएफ तुरंत डाउनलोड व लेमिनेट प्रिंट करें।"
  ],
  "statusCheckGuide_en": "To check senior citizen application or download status, visit beneficiary.nha.gov.in, log in with mobile OTP as 'Beneficiary', enter the Senior Citizen's Aadhaar number, and click Search. Approved records display an active green 'Approved' badge with a one-click 'Download Card' button.",
  "statusCheckGuide_hi": "सीनियर सिटीजन कार्ड का स्टेटस जांचने या दोबारा डाउनलोड करने के लिए beneficiary.nha.gov.in पर जाएं, मोबाइल ओटीपी से 'Beneficiary' लॉगिन करें, बुजुर्ग का आधार नंबर दर्ज कर सर्च करें। स्वीकृत कार्ड के सामने हरा 'Approved' बैज और तुरंत 'Download Card' का विकल्प दिखाई देगा।",
  "officialStatusUrl": "https://beneficiary.nha.gov.in",
  "commonProblems_en": [
    {
      "problem": "Ayushman card me naam kaise jode? (How to add a 70+ senior citizen to an existing family card)",
      "solution": "Log in to beneficiary.nha.gov.in with mobile OTP. Search your existing family PMJAY ID or Ration Card. In the member list, click on 'Add Member' or select the 70+ Senior Citizen enrollment banner. Enter the senior's Aadhaar card and perform Aadhaar OTP/Face e-KYC. The senior is mapped to your family records while receiving an exclusive, independent ₹5 Lakh top-up pool without reducing the rest of the family's coverage."
    },
    {
      "problem": "Aadhaar date of birth shows age less than 70 years due to incorrect birth year",
      "solution": "The NHA portal strictly computes age from the UIDAI database. If the senior citizen is 70 in reality but their Aadhaar reflects a birth year after 1956 (e.g. 1957 or later), the application will be rejected at the entry stage. You must first visit an Aadhaar Seva Kendra with valid age proof (such as a Birth Certificate, School Certificate, or PAN) to correct the birth year in Aadhaar before applying."
    },
    {
      "problem": "Existing beneficiary of CGHS, ECHS, or Private Health Insurance",
      "solution": "Private medical insurance holders can freely apply and enjoy both benefits simultaneously. However, senior citizens enrolled in CGHS (Central Govt Health Scheme), ECHS (Ex-Servicemen Contributory Health Scheme), or CAPF medical cover are offered a one-time choice: they may either continue with their existing scheme or surrender it and switch to Ayushman Vaya Vandana. Dual claims for the same inpatient hospital stay are strictly prohibited."
    },
    {
      "problem": "Face Authentication or OTP failure on Ayushman App",
      "solution": "Ensure you have installed the official 'Aadhaar Face RD' app developed by UIDAI alongside the 'Ayushman App' and granted camera access. During the face scan, the senior should face a plain, brightly lit background without shadows and blink when prompted. Alternatively, visit the nearest Common Service Centre (CSC) or the Ayushman Mitra desk at any nearby empanelled government hospital for fingerprint biometric e-KYC."
    }
  ],
  "commonProblems_hi": [
    {
      "problem": "आयुष्मान कार्ड में 70+ बुजुर्ग का नाम कैसे जोड़ें? (Ayushman Card Me Naam Kaise Jode)",
      "solution": "beneficiary.nha.gov.in पर मोबाइल ओटीपी से लॉगिन करें। अपने परिवार की पुरानी PMJAY फैमिली आईडी या राशन कार्ड नंबर से सर्च करें। परिवार के सदस्यों की सूची में 'Add Member' अथवा 70+ सीनियर सिटीजन विकल्प पर क्लिक करें। बुजुर्ग का आधार नंबर दर्ज करके ओटीपी या फेस ई-केवाईसी पूरा करें। बुजुर्ग का नाम परिवार से जुड़ जाएगा और उन्हें अलग से ₹5 लाख का स्वतंत्र टॉप-अप कोटा प्राप्त होगा, जिससे परिवार का मूल ₹5 लाख बिल्कुल अप्रभावित रहेगा।"
    },
    {
      "problem": "आधार कार्ड में जन्मतिथि गलत दर्ज है (उम्र 70 वर्ष से कम दिख रही है)",
      "solution": "एनएचए पोर्टल केवल आधार कार्ड में दर्ज जन्म वर्ष को पढ़ता है। यदि बुजुर्ग वास्तव में 70 वर्ष के हैं लेकिन आधार में जन्म वर्ष 1956 के बाद का है (जैसे 1958 या 1960), तो पोर्टल आवेदन स्वीकार नहीं करेगा। इसके लिए पहले नजदीकी आधार सेवा केंद्र जाकर जन्म प्रमाण पत्र, पैन कार्ड या स्कूल सर्टिफिकेट के जरिए आधार में सही जन्मतिथि सुधरवाएं, उसके बाद आवेदन करें।"
    },
    {
      "problem": "पहले से CGHS, ECHS या प्राइवेट हेल्थ इंश्योरेंस होने पर क्या करें?",
      "solution": "प्राइवेट हेल्थ इंश्योरेंस धारक बुजुर्ग दोनों का लाभ एक साथ ले सकते हैं (आयुष्मान ₹5 लाख अतिरिक्त टॉप-अप के रूप में काम करता है)। लेकिन यदि बुजुर्ग केंद्र सरकार की CGHS, पूर्व सैनिकों की ECHS या CAPF स्वास्थ्य योजना के लाभार्थी हैं, तो उन्हें एक बार विकल्प चुनना होगा—या तो वे अपनी पुरानी योजना चालू रखें या आयुष्मान वय वंदना कार्ड में स्विच करें (दोहरी कैशलेस क्लेम की अनुमति नहीं है)।"
    },
    {
      "problem": "आयुष्मान ऐप पर फेस-ऑथेंटिकेशन या ओटीपी विफल होने पर समाधान",
      "solution": "गूगल प्ले स्टोर से यूआईडीएआई का आधिकारिक 'Aadhaar Face RD' ऐप इंस्टॉल करें और कैमरे की अनुमति दें। फेस स्कैन के समय बुजुर्ग का चेहरा अच्छी रोशनी में रखें और आंखें झपकाने (Blink) पर ही ऑथेंटिकेशन पूरा होता है। यदि मोबाइल से न हो, तो नजदीकी कॉमन सर्विस सेंटर (CSC) अथवा किसी भी सूचीबद्ध सरकारी अस्पताल के 'आयुष्मान मित्र' डेस्क पर जाकर फिंगरप्रिंट बायोमेट्रिक से तुरंत कार्ड बनवाएं।"
    }
  ],
  "faqs_en": [
    {
      "q": "What is the age requirement for Senior Citizen Ayushman Vaya Vandana Card?",
      "a": "The applicant must have completed 70 years of age or above. The portal strictly verifies the birth year recorded in the Aadhaar card (birth year must be 1956 or earlier)."
    },
    {
      "q": "Is a ration card or income certificate required for 70+ Ayushman card apply online?",
      "a": "No. The Ayushman Vaya Vandana scheme is completely universal across India. No income certificate, BPL card, ration card, or caste certificate is required. Only an Aadhaar card is needed."
    },
    {
      "q": "How to add a senior citizen's name in an existing family Ayushman card? (Ayushman card me naam kaise jode)",
      "a": "Log in as Beneficiary on beneficiary.nha.gov.in using mobile OTP. Search your family records, select 'Add Member', enter the 70+ senior's Aadhaar number, and complete e-KYC. An independent ₹5 Lakh cover is added specifically for the senior citizen."
    },
    {
      "q": "Will 70+ senior citizens get an additional ₹5 Lakh if the family already has an Ayushman Card?",
      "a": "Yes! If your family already has an Ayushman Card with ₹5 Lakh coverage, senior citizens aged 70 and above receive an extra, distinct ₹5,00,000 top-up dedicated strictly for their medical care. The family's regular ₹5 Lakh remains intact for the rest of the members."
    },
    {
      "q": "Can senior citizens with private health insurance get this card?",
      "a": "Yes. Senior citizens who have private health insurance or corporate post-retirement health cover are fully eligible to apply and hold the Ayushman Vaya Vandana Card as supplementary coverage."
    }
  ],
  "faqs_hi": [
    {
      "q": "सीनियर सिटीजन आयुष्मान वय वंदना कार्ड के लिए न्यूनतम उम्र क्या होनी चाहिए?",
      "a": "आवेदक की आयु 70 वर्ष या उससे अधिक होनी अनिवार्य है। पोर्टल आधार कार्ड में दर्ज जन्म वर्ष (1956 या उससे पूर्व) के आधार पर स्वतः पात्रता की पुष्टि करता है।"
    },
    {
      "q": "क्या 70+ आयुष्मान कार्ड के लिए राशन कार्ड या आय प्रमाण पत्र अनिवार्य है?",
      "a": "नहीं, बिल्कुल नहीं। यह योजना पूरे भारत में सार्वभौमिक (Universal) है। इसके लिए किसी भी राशन कार्ड, आय प्रमाण पत्र या जाति प्रमाण पत्र की आवश्यकता नहीं है; सिर्फ आधार कार्ड अनिवार्य है।"
    },
    {
      "q": "आयुष्मान कार्ड में 70+ बुजुर्ग का नाम कैसे जोड़ें? (Ayushman Card Me Naam Kaise Jode)",
      "a": "beneficiary.nha.gov.in पर मोबाइल ओटीपी से लॉगिन करें। अपने परिवार की फैमिली आईडी या राशन कार्ड सर्च करके 'Add Member' चुनें, बुजुर्ग का आधार नंबर डालकर ओटीपी/फेस ई-केवाईसी पूरा करें। बुजुर्ग का नाम जुड़ जाएगा और उन्हें अलग से ₹5 लाख का कवर मिलेगा।"
    },
    {
      "q": "यदि परिवार के पास पहले से 5 लाख का आयुष्मान कार्ड है, तो क्या बुजुर्ग को अलग से ₹5 लाख मिलेंगे?",
      "a": "हाँ, बिल्कुल! यदि परिवार के पास पहले से आयुष्मान कार्ड है, तो परिवार के 70+ बुजुर्ग को अलग से ₹5 लाख का विशेष टॉप-अप कार्ड मिलेगा। परिवार के मूल 5 लाख रुपये परिवार के अन्य सदस्यों के लिए यथावत सुरक्षित रहेंगे।"
    },
    {
      "q": "क्या प्राइवेट हेल्थ इंश्योरेंस वाले बुजुर्ग भी यह आयुष्मान कार्ड बनवा सकते हैं?",
      "a": "हाँ। जिन बुजुर्गों के पास पहले से कोई प्राइवेट मेडिकल इंश्योरेंस पॉलिसी है, वे भी इस योजना के तहत अपना कार्ड बनवा सकते हैं और अतिरिक्त सुरक्षा प्राप्त कर सकते हैं।"
    }
  ],
  "officialSources": [
    {
      "name": "National Health Authority (NHA) - Ayushman Beneficiary Portal",
      "authority": "Ministry of Health & Family Welfare, Government of India",
      "url": "https://beneficiary.nha.gov.in",
      "verificationDate": "November 2026"
    },
    {
      "name": "Press Information Bureau: Union Cabinet Approves Universal Health Coverage for All Senior Citizens Aged 70+",
      "authority": "PIB, Government of India",
      "url": "https://pib.gov.in",
      "verificationDate": "November 2026"
    }
  ],
  "keywords": [
    "senior citizen ayushman card apply online",
    "70+ senior citizen ayushman card apply online",
    "how to apply senior citizen ayushman card online",
    "ayushman card for senior citizens above 70",
    "ayushman card for senior citizens above 70 years",
    "ayushman card me naam kaise jode",
    "ayushman card ki list me naam kaise jode",
    "ayushman card list me naam kaise jode",
    "ayushman vay vandana card apply online",
    "ayushman vay vandana card 70 plus registration",
    "70 saal se upar ayushman card online apply",
    "beneficiary nha gov in senior citizen 70 plus",
    "सीनियर सिटीजन आयुष्मान कार्ड ऑनलाइन अप्लाई",
    "70 वर्ष से अधिक आयुष्मान कार्ड कैसे बनाएं",
    "आयुष्मान कार्ड में नाम कैसे जोड़ें",
    "आयुष्मान वय वंदना कार्ड ऑनलाइन रजिस्ट्रेशन",
    "70 saal ke bujurg ka ayushman card kaise banaye",
    "ayushman card 70 years age limit",
    "ayushman card add new family member online",
    "ayushman 5 lakh free treatment for senior citizens"
  ],
  "metaDescription_en": "Step-by-step guide to apply for Ayushman Vay Vandana Card for seniors 70+. Check ₹5 lakh coverage rules, Aadhaar e-KYC steps, and helpline 14555. Verified Nov 2026.",
  "metaDescription_hi": "70 वर्ष से अधिक उम्र के वरिष्ठ नागरिकों हेतु आयुष्मान वय वंदना कार्ड ऑनलाइन आवेदन, ₹5 लाख अतिरिक्त कवर नियम और हेल्पलाइन 14555। सत्यापित नवंबर 2026."
},
  {
    id: 'guruji-student-credit-card-jharkhand',
    slug: 'guruji-student-credit-card-jharkhand',
    title_en: 'Guruji Student Credit Card (GSCC): ₹15 Lakh Loan Limit, Eligibility & Apply Online',
    title_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड (GSCC): ₹15 लाख लोन सीमा, पात्रता व ऑनलाइन आवेदन',
    seoTitle_en: 'Guruji Student Credit Card: ₹15 Lakh Loan & Apply Online',
    seoTitle_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड: ₹15 लाख लोन और ऑनलाइन आवेदन',
    shortTitle_en: 'Guruji Student Credit Card (GSCC)',
    shortTitle_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड',
    lastChecked_en: 'Last checked: December 2026',
    lastChecked_hi: 'आखिरी बार जाँचा गया: दिसंबर 2026',
    category: 'students',
    state: 'jharkhand',
    stateLabel_en: 'Jharkhand State',
    stateLabel_hi: 'झारखंड राज्य',
    status: 'Active',
    lastVerified: 'December 7, 2026',

    benefitSummary_en: 'Collateral-free education loan up to ₹15 lakh (100% state credit guarantee) at 4% net simple interest, or 3% if interest is paid during study.',
    benefitSummary_hi: 'राज्य सरकार की 100% क्रेडिट गारंटी के साथ ₹15 लाख तक कोलैटरल-मुक्त शिक्षा लोन; शर्तों पर 4% (या पढ़ाई के दौरान ब्याज भरने पर 3%) प्रभावी साधारण ब्याज।',
    benefitAmount_en: '₹50,000 (calculator minimum) up to ₹15,00,000 (maximum limit)',
    benefitAmount_hi: 'न्यूनतम ₹50,000 (कैलकुलेटर अनुसार) से अधिकतम ₹15,00,000',
    whoCanApply_en: 'Students holding a valid Jharkhand Local Residence Certificate, or passing Class 10 (diploma) / Class 10 and 12 or diploma (degree+) from Jharkhand institutions, aged up to 40 years, admitted to an eligible institution.',
    whoCanApply_hi: 'झारखंड का वैध स्थानीय निवास प्रमाण पत्र रखने वाले, या झारखंड से 10वीं (डिप्लोमा) अथवा 10वीं व 12वीं/डिप्लोमा (डिग्री व उच्च शिक्षा) पास छात्र, आयु 40 वर्ष तक, पात्र संस्थान में प्रवेशित।',
    applicationMode: 'Online via gscc.jharkhand.gov.in; scrutiny and tripartite agreement via selected empanelled bank branch.',
    applicationMode_hi: 'gscc.jharkhand.gov.in पर ऑनलाइन आवेदन; चयनित सूचीबद्ध बैंक शाखा द्वारा सत्यापन व त्रिपक्षीय समझौता।',
    bannerImage: '/images/schemes/guruji-student-credit-card-jharkhand.webp',

    whatIsThis_en: 'The Guruji Student Credit Card (GSCC) Scheme is a State Government-supported education term loan programme operated by the Department of Higher and Technical Education (DHTE), Government of Jharkhand. It connects eligible students with 10 empanelled Member Lending Institutions (banks) through a tripartite agreement signed by the student and co-applicant, the bank, and the department.',
    whatIsThis_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड (GSCC) झारखंड सरकार के उच्च एवं तकनीकी शिक्षा विभाग द्वारा संचालित एक राज्य-समर्थित टर्म एजुकेशन लोन योजना है। इसमें छात्र, सह-आवेदक (माता-पिता/अभिभावक), बैंक और विभाग के बीच त्रिपक्षीय समझौता (TPA) होता है।',

    benefitsList_en: [
      'Institutional Expenses (70% to 100% of sanctioned loan): Remitted directly to the educational institution’s bank account covering tuition fees, institutional hostel and mess charges, caution/refundable deposits, examination/library/laboratory fees, and books, computers, laptops or tablets in the fee structure.',
      'One-Time First Semester / First Year Fee Reimbursement: Claimable on the portal within 6 months of payment with valid receipts under the 21 October 2026 Gazette rules.',
      'Non-Institutional Expenses (up to 30% of sanctioned loan): Credited to the student’s registered bank account for PG/rented accommodation, outside mess/food, approved study tours/conferences, travel, medical aids for specially-abled students, and childcare expenses for women students with children aged 0 to 5 years.'
    ],
    benefitsList_hi: [
      'संस्थागत खर्च (कुल लोन का 70% से 100%): कॉलेज के शुल्क ढाँचे के अनुसार सीधे संस्थान के बैंक खाते में ट्यूशन फीस, कॉलेज हॉस्टल/मेस, कॉशन मनी, परीक्षा/लाइब्रेरी/लैब शुल्क और निर्धारित किताबें या लैपटॉप।',
      'पहले सेमेस्टर / पहले वर्ष की फीस प्रतिपूर्ति: 21 अक्टूबर 2026 के राजपत्र के तहत भुगतान की तारीख से 6 महीने के भीतर रसीद के साथ पोर्टल पर एक बार क्लेम।',
      'गैर-संस्थागत खर्च (कुल लोन का अधिकतम 30%): छात्र के पंजीकृत बैंक खाते में बाहर रहने या PG किराया, भोजन, शैक्षणिक यात्रा, घर-कॉलेज यात्रा, दिव्यांग छात्रों के सहायक उपकरण और 0–5 वर्ष के बच्चों वाली छात्राओं के लिए चाइल्ड-केयर खर्च।'
    ],

    eligibility: {
      eligibleIf_en: [
        'You hold a valid Local Residence Certificate of Jharkhand issued by a competent authority, OR passed Class 10 from a recognised school in Jharkhand (for Diploma courses), OR passed both Class 10 and Class 12 (or Diploma) from a recognised school, college or university in Jharkhand (for Degree and higher courses).',
        'You are not more than 40 years old on the date of application.',
        'You have secured admission to an eligible course in an approved institution under the scheme.',
        'You apply jointly with a parent or legal guardian as co-applicant (co-applicant income proof is not required).'
      ],
      eligibleIf_hi: [
        'आपके पास सक्षम प्राधिकारी से जारी झारखंड का वैध स्थानीय निवास प्रमाण पत्र हो, या डिप्लोमा के लिए झारखंड से 10वीं, या डिग्री व उच्च कोर्स के लिए झारखंड से 10वीं और 12वीं/डिप्लोमा पास किया हो।',
        'आवेदन की तारीख को उम्र 40 वर्ष से अधिक न हो।',
        'सूचीबद्ध पात्र संस्थान में मान्यता प्राप्त कोर्स में दाखिला पक्का हो चुका हो।',
        'माता-पिता या कानूनी अभिभावक के साथ संयुक्त आवेदन हो (सह-आवेदक की आय प्रमाण आवश्यक नहीं)।'
      ],
      notEligibleIf_en: [
        'You have already received a loan under the Guruji Student Credit Card Scheme.',
        'You are over 40 years of age on the application date.',
        'You already hold an active education loan from a bank for the same course without a No Objection Certificate (NOC) proving foreclosure.',
        'Your admission is in an institution outside the scheme’s eligibility categories.'
      ],
      notEligibleIf_hi: [
        'आप पहले ही गुरुजी स्टूडेंट क्रेडिट कार्ड योजना का लाभ ले चुके हैं।',
        'आवेदन के समय आपकी आयु 40 वर्ष से अधिक है।',
        'आपने उसी कोर्स के लिए किसी बैंक से पहले से शिक्षा लोन ले रखा है और उसे बंद करने का अनापत्ति प्रमाण पत्र (NOC) नहीं है।',
        'आपका कॉलेज योजना की पात्र श्रेणियों में नहीं आता।'
      ]
    },

    requiredDocuments_en: [
      'Photos and Signatures (JPEG/JPG): Colour photographs (20–50 KB) and signatures (10–50 KB) of both the student and the co-applicant. Black-and-white photos are not accepted.',
      'Identity and Address (PDF, 50–400 KB): Aadhaar card of student and co-applicant (mobile linked to Aadhaar for OTP), co-applicant address proof, and student PAN card (if applicable).',
      'Academic and Admission Records (PDF, 50–400 KB): Class 10 marksheet and certificate, Class 12 marksheet and certificate (or Diploma), proof of admission or admission receipt, and official fee structure or prospectus from the institution showing tuition, hostel, exam and other fees.',
      'Banking and Prior Loan Documents: Front page of bank passbook or cancelled cheque for both student and co-applicant, plus a foreclosure NOC if you had a prior education loan.',
      'Domicile and Caste Certificates: Official portal FAQs confirm you do not need to furnish domicile or caste certificates while filling the form. [Source 4] Keep your Local Residence Certificate ready if qualifying strictly through residence rather than Jharkhand schooling. [Source 2] Hard-copy submission by post is not required. [Source 4]'
    ],
    requiredDocuments_hi: [
      'रंगीन फोटो और हस्ताक्षर (JPEG/JPG): छात्र और सह-आवेदक दोनों की रंगीन फोटो (20–50 KB) और हस्ताक्षर (10–50 KB)। ब्लैक-एंड-व्हाइट फोटो मान्य नहीं हैं।',
      'पहचान और पता (PDF, 50–400 KB): छात्र और सह-आवेदक का Aadhaar कार्ड (OTP के लिए चालू मोबाइल नंबर लिंक हो), सह-आवेदक का पता प्रमाण और छात्र का PAN कार्ड (यदि उपलब्ध हो)।',
      'शैक्षणिक व प्रवेश कागज़ (PDF, 50–400 KB): 10वीं व 12वीं की अंकतालिका व प्रमाण पत्र, प्रवेश रसीद/ऑफर लेटर और संस्थान का आधिकारिक शुल्क विवरण।',
      'बैंक विवरण व NOC: छात्र और सह-आवेदक की बैंक पासबुक का पहला पन्ना या कैंसल्ड चेक, तथा पुराना लोन बंद करने पर NOC।',
      'निवास/जाति प्रमाण: पोर्टल FAQ के अनुसार फॉर्म भरते समय जाति या निवास प्रमाण अपलोड करना अनिवार्य नहीं है। यदि आप झारखंड निवास के आधार पर पात्रता ले रहे हैं तो स्थानीय निवास प्रमाण पत्र साथ रखें। [Source 2] [Source 4] डाक से हार्ड कॉपी भेजने की ज़रूरत नहीं है। [Source 4]'
    ],

    howToApply_en: [
      'Step 1. Check eligibility and institution status. Confirm your age, Jharkhand schooling or residence qualification, and verify that your college and your preferred bank branch appear on gscc.jharkhand.gov.in. [Source 2] [Source 6]',
      'Step 2. Register on the student portal. Open the registration page at gscc.jharkhand.gov.in and verify your mobile number and email ID via OTP. Confirmation is sent by SMS and email. [Source 1] [Source 4]',
      'Step 3. Select your lending bank and branch. Log in and choose one of the 10 empanelled banks (SBI, Bank of India, HDFC Bank, ICICI Bank, Axis Bank, Canara Bank, Indian Bank, Punjab National Bank, Jharkhand Gramin Bank or Dhanbad Central Cooperative Bank) within the district of your permanent residence. [Source 4] [Source 6]',
      'Step 4. Fill in academic and loan breakup details. Enter Class 10 and 12 details, course duration, institution fee schedule, and split your requested amount (₹50,000–₹15,00,000) into institutional (70%–100%) and non-institutional (up to 30%) portions. [Source 2] [Source 4]',
      'Step 5. Upload scanned documents. Upload colour photos, signatures, Aadhaar, marksheets, admission letter, fee structure and passbooks in the exact file-size limits. [Source 4]',
      'Step 6. Review and submit. Verify every entry before final submission, because the portal does not allow editing after submission. [Source 4] Save or print your digital registration card and application reference number. [Source 4]'
    ],
    howToApply_hi: [
      'चरण 1. पात्रता व कॉलेज जाँचें। gscc.jharkhand.gov.in पर अपने कॉलेज और अपने स्थायी निवास जिले की सूचीबद्ध बैंक शाखा की पुष्टि करें। [Source 2] [Source 6]',
      'चरण 2. पोर्टल पर पंजीकरण करें। पंजीकरण पृष्ठ पर मोबाइल नंबर और ईमेल ID के OTP सत्यापन से खाता बनाएं। पुष्टि SMS और ईमेल से आती है। [Source 1] [Source 4]',
      'चरण 3. बैंक शाखा चुनें। लॉग इन करके अपने स्थायी निवास जिले की 10 सूचीबद्ध बैंकों (SBI, Bank of India, HDFC Bank, ICICI Bank, Axis Bank, Canara Bank, Indian Bank, Punjab National Bank, झारखंड ग्रामीण बैंक या धनबाद सेंट्रल कोऑपरेटिव बैंक) में से पसंदीदा शाखा चुनें। [Source 4] [Source 6]',
      'चरण 4. कोर्स व राशि का विवरण भरें। 10वीं/12वीं के अंक, कोर्स अवधि, फीस विवरण और संस्थागत व गैर-संस्थागत खर्च का विभाजन भरें। [Source 2] [Source 4]',
      'चरण 5. दस्तावेज़ अपलोड करें। सभी फोटो, हस्ताक्षर, Aadhaar, अंकतालिका, प्रवेश रसीद व पासबुक तय साइज़ में अपलोड करें। [Source 4]',
      'चरण 6. सत्यापित कर जमा करें। अंतिम जमा करने से पहले सभी विवरण जाँच लें, क्योंकि जमा होने के बाद संशोधन नहीं हो सकता। [Source 4] डिजिटल कार्ड और रेफरेंस नंबर सुरक्षित रखें। [Source 4]'
    ],

    statusCheckGuide_en: 'Visit the Track Application Status page on gscc.jharkhand.gov.in and enter your application reference number, registered mobile number or registered email ID. Verify using the 6-digit OTP sent to your registered email ID and captcha to see which of the four tracked stages (Submitted, Bank scrutiny, TPA or Disbursement) your file is currently at.',
    statusCheckGuide_hi: 'gscc.jharkhand.gov.in के Track Application Status पृष्ठ पर जाएं और आवेदन रेफरेंस नंबर, पंजीकृत मोबाइल नंबर या ईमेल ID दर्ज करें। ईमेल पर आए 6-अंकीय OTP और कैप्चा से सत्यापन करने पर चार चरण (Submitted, Bank scrutiny, TPA, Disbursement) में आपकी फाइल की स्थिति दिख जाती है।',
    officialStatusUrl: 'https://gscc.jharkhand.gov.in/Home/TrackStatus',

    commonProblems_en: [
      {
        problem: 'College meets criteria but is missing from the portal list',
        solution: 'Email the institution’s latest Accreditation Certificate or Ranking Proof to highereducationjharkhand@gmail.com with CC to nepdhte.jharkhand@gmail.com using subject line: Inclusion of University / College under the Guruji Student Credit Card Scheme.'
      },
      {
        problem: 'Bank branch delays or refuses the application',
        solution: 'Contact the bank’s District Nodal Officer listed on gscc.jharkhand.gov.in/Home/ContactUs, raise a tracked grievance inside student login, or call toll-free 1800-569-3311.'
      }
    ],
    commonProblems_hi: [
      {
        problem: 'कॉलेज पात्रता पूरी करता है पर पोर्टल सूची में नहीं है',
        solution: 'नवीनतम मान्यता या रैंकिंग प्रमाण पत्र highereducationjharkhand@gmail.com पर और CC में nepdhte.jharkhand@gmail.com को "Inclusion of University / College under the Guruji Student Credit Card Scheme" विषय के साथ ईमेल करें।'
      },
      {
        problem: 'बैंक शाखा आवेदन में देरी या इनकार करे',
        solution: 'gscc.jharkhand.gov.in/Home/ContactUs पर दिए बैंक के District Nodal Officer से संपर्क करें, छात्र लॉगिन में Grievance दर्ज करें, या टोल-फ्री 1800-569-3311 पर कॉल करें।'
      }
    ],

    faqs_en: [
      {
        q: 'What is the maximum and minimum loan under the Guruji Student Credit Card Scheme?',
        a: 'The maximum loan limit is ₹15 lakh (₹15,00,000). [Source 2] [Source 5] While scheme notifications state only the ₹15 lakh ceiling, the official portal calculator enforces a minimum loan amount of ₹50,000. [Source 3]'
      },
      {
        q: 'Is collateral or parent income proof required?',
        a: 'No. Loans up to ₹15 lakh are collateral-free because the Government of Jharkhand provides a 100% credit guarantee to empanelled banks, and the official calculator confirms co-applicant income proof is not required. [Source 2] [Source 3]'
      },
      {
        q: 'Do I need to pay 5% margin money for a loan above ₹4 lakh?',
        a: 'Under the 21 October 2026 Gazette Amendment effective FY 2026-27, no margin money is charged up to ₹15,00,000. [Source 5] However, the portal\'s FAQ page still displays the older 5% rule above ₹4 lakh, so confirm the updated rule with your branch. [Source 4]'
      },
      {
        q: 'Is the GSCC loan interest-free or fixed at 4%?',
        a: 'No, it is not interest-free. Banks charge floating simple interest linked to SBI EBLR (EBLR + 1.5% for male students; EBLR + 1.0% in text or + 1.1% in calculator for female students), and the State Government subsidises the difference so the student\'s net rate is 4% p.a. simple interest, or 3% p.a. if full interest is paid monthly during study. [Source 2] [Source 3] [Source 4]'
      },
      {
        q: 'When do loan EMIs begin, and what is the maximum tenure?',
        a: 'Repayment starts 1 year after course completion or 6 months after getting employment, whichever is earlier, for a maximum tenure of 15 years including the moratorium period. [Source 3] [Source 4]'
      },
      {
        q: 'Can students who passed Class 10 and 12 from another state apply?',
        a: 'Eligibility requires either a valid Jharkhand Local Residence Certificate OR having passed Class 10 (for Diploma) or Class 10 and 12 or Diploma (for Degree and above) from recognised schools or colleges in Jharkhand. [Source 2]'
      },
      {
        q: 'Can I get reimbursement if I already paid my first-semester college fees?',
        a: 'Yes. Under the 21 October 2026 Gazette Amendment, one-time reimbursement of 1st-semester or 1st-year institutional fees paid by the student is permitted into the student\'s bank account if claimed on the portal within 6 months with valid payment proof. [Source 5]'
      },
      {
        q: 'Are Central Universities and colleges outside Jharkhand covered?',
        a: 'Yes, provided the institution inside India meets the scheme rules (NIRF Top 200 overall or Top 100 domain, NAAC \'A\' or above, Institutes of National Importance, IHM, NIFT, NID or GoI-notified Central Universities added in October 2026) and appears on the portal list. [Source 2] [Source 5]'
      },
      {
        q: 'What if my college meets the criteria but is not on the portal list?',
        a: 'Email the latest accreditation certificate or ranking proof to highereducationjharkhand@gmail.com with CC to nepdhte.jharkhand@gmail.com using the subject line "Inclusion of University / College under the Guruji Student Credit Card Scheme". [Source 6]'
      },
      {
        q: 'Is there any income limit or age limit to apply?',
        a: 'There is no family income ceiling. [Source 4] The applicant must not be older than 40 years on the date of application. [Source 2]'
      }
    ],
    faqs_hi: [
      {
        q: 'गुरुजी स्टूडेंट क्रेडिट कार्ड में न्यूनतम और अधिकतम कितना लोन मिलता है?',
        a: 'अधिकतम लोन सीमा ₹15 लाख (₹15,00,000) है। [Source 2] [Source 5] आधिकारिक पोर्टल कैलकुलेटर में न्यूनतम राशि ₹50,000 तय है। [Source 3]'
      },
      {
        q: 'क्या इसमें संपत्ति गिरवी (कोलैटरल) या अभिभावक की आय प्रमाण चाहिए?',
        a: 'नहीं। ₹15 लाख तक कोई कोलैटरल नहीं लगता क्योंकि राज्य सरकार बैंक को 100% क्रेडिट गारंटी देती है, और कैलकुलेटर नोट के अनुसार सह-आवेदक की आय प्रमाण भी नहीं माँगी जाती। [Source 2] [Source 3]'
      },
      {
        q: 'क्या ₹4 लाख से अधिक लोन पर 5% मार्जिन मनी देनी होगी?',
        a: '21 अक्टूबर 2026 के राजपत्र संशोधन के अनुसार वित्त वर्ष 2026-27 से ₹15,00,000 तक कोई मार्जिन मनी नहीं ली जाएगी। [Source 5] हालांकि पोर्टल FAQ में अभी भी 5% वाला पुराना नियम लिखा है, इसलिए अपनी बैंक शाखा से पुष्टि कर लें। [Source 4]'
      },
      {
        q: 'क्या यह ब्याज-मुक्त लोन है या ब्याज दर तय है?',
        a: 'यह ब्याज-मुक्त नहीं है। बैंक की दर SBI EBLR से जुड़ी परिवर्तनशील साधारण ब्याज दर है, जिस पर राज्य सरकार सब्सिडी देती है ताकि छात्र पर प्रभावी दर 4% (या पढ़ाई के दौरान मासिक ब्याज भरने पर 3%) रहे। [Source 2] [Source 3] [Source 4]'
      },
      {
        q: 'लोन की EMI कब शुरू होती है और अधिकतम समय कितना मिलता है?',
        a: 'कोर्स पूरा होने के 1 साल बाद या नौकरी लगने के 6 महीने बाद, जो पहले हो, तब EMI शुरू होती है और मोरेटोरियम सहित अधिकतम 15 वर्ष तक की अवधि मिलती है। [Source 3] [Source 4]'
      },
      {
        q: 'क्या झारखंड से बाहर पढ़ाई करने वाले छात्र भी पात्र हैं?',
        a: 'यदि आपके पास झारखंड का वैध स्थानीय निवास प्रमाण पत्र है या आपने पात्रता अनुसार झारखंड से 10वीं/12वीं की है, और दाखिला देश के किसी सूचीबद्ध पात्र संस्थान में हुआ है, तो आप आवेदन कर सकते हैं। [Source 2]'
      },
      {
        q: 'अगर मैंने पहले सेमेस्टर की फीस खुद भर दी है तो क्या पैसा वापस मिल सकता है?',
        a: 'हाँ। 21 अक्टूबर 2026 के राजपत्र संशोधन के अनुसार पहले सेमेस्टर या पहले वर्ष की जमा की गई संस्थागत फीस की एक बार प्रतिपूर्ति 6 महीने के भीतर रसीद के साथ क्लेम करने पर छात्र के बैंक खाते में मिल सकती है। [Source 5]'
      },
      {
        q: 'क्या केंद्रीय विश्वविद्यालय इस योजना में शामिल हैं?',
        a: 'हाँ, 21 अक्टूबर 2026 के राजपत्र संशोधन के ज़रिए भारत सरकार द्वारा अधिसूचित सभी केंद्रीय विश्वविद्यालयों को पात्र संस्थानों में जोड़ दिया गया है। [Source 5]'
      },
      {
        q: 'यदि मेरा कॉलेज सूची में नहीं है तो उसे कैसे जुड़वाएं?',
        a: 'नवीनतम मान्यता या रैंकिंग प्रमाण पत्र highereducationjharkhand@gmail.com पर और CC में nepdhte.jharkhand@gmail.com को "Inclusion of University / College under the Guruji Student Credit Card Scheme" विषय के साथ ईमेल करें। [Source 6]'
      },
      {
        q: 'क्या इस योजना में कोई आय सीमा या आयु सीमा है?',
        a: 'इसमें कोई पारिवारिक आय सीमा नहीं है। [Source 4] आवेदन के समय छात्र की आयु 40 वर्ष से अधिक नहीं होनी चाहिए। [Source 2]'
      }
    ],

    officialSources: [
      {
        name: 'Guruji Student Credit Card Scheme Official Portal',
        authority: 'Department of Higher and Technical Education, Government of Jharkhand',
        url: 'https://gscc.jharkhand.gov.in',
        verificationDate: 'December 7, 2026'
      },
      {
        name: 'About the GSCC Scheme (Eligibility, Loan & Interest, Workflow)',
        authority: 'DHTE, Government of Jharkhand',
        url: 'https://gscc.jharkhand.gov.in/Home/AboutUs',
        verificationDate: 'December 7, 2026'
      },
      {
        name: 'GSCC Official Loan & Interest Subsidy Calculator',
        authority: 'DHTE, Government of Jharkhand',
        url: 'https://gscc.jharkhand.gov.in/Home/Calculator',
        verificationDate: 'December 7, 2026'
      },
      {
        name: 'GSCC Frequently Asked Questions',
        authority: 'DHTE, Government of Jharkhand',
        url: 'https://gscc.jharkhand.gov.in/Home/FAQViewAll',
        verificationDate: 'December 7, 2026'
      },
      {
        name: 'Jharkhand Extraordinary Gazette No. 519 (21 October 2026)',
        authority: 'DHTE, Government of Jharkhand',
        url: 'https://gscc.jharkhand.gov.in/sample%20files/Amendment_to_Gazette_Notification_21_October_2026.pdf',
        verificationDate: 'December 7, 2026'
      },
      {
        name: 'GSCC Institution List, Bank List, Track Status & Contact',
        authority: 'DHTE, Government of Jharkhand',
        url: 'https://gscc.jharkhand.gov.in/Home/InstituteList',
        verificationDate: 'December 7, 2026'
      }
    ],
    keywords: [
      'guruji student credit card',
      'guru ji student credit card',
      'guruji student credit card apply online',
      'guruji credit card jharkhand',
      'guruji student credit card scheme',
      'jharkhand guruji credit card',
      'gscc jharkhand',
      'jharkhand student credit card',
      'student credit card jharkhand',
      'education loan in jharkhand',
      'गुरुजी स्टूडेंट क्रेडिट कार्ड'
    ],
    metaDescription_en: 'Collateral-free loan up to ₹15 lakh for Jharkhand students with 4% or 3% net simple interest via state support. Check eligibility, documents, and apply online.',
    metaDescription_hi: 'झारखंड के छात्रों के लिए ₹15 लाख तक का कोलैटरल-मुक्त शिक्षा लोन, शर्तों के साथ 4% या 3% प्रभावी साधारण ब्याज। पात्रता, दस्तावेज़ और ऑनलाइन आवेदन जानें।'
  },
  {
    id: 'jharkhand-ration-card',
    slug: 'jharkhand-ration-card',
    title_en: 'Jharkhand Ration Card (Aahar & JSFSS): Status Check, Pending at BSO Fix, 4 Card Types & Download',
    title_hi: 'झारखंड राशन कार्ड (आहार झारखंड): स्टेटस चेक, Pending at BSO समाधान, 4 कार्ड के फायदे व डाउनलोड',
    seoTitle_en: 'Jharkhand Ration Card 2026: Status Check, List & Download',
    seoTitle_hi: 'झारखंड राशन कार्ड स्टेटस चेक 2026: ERCMS लिस्ट, Pending at BSO उपाय व डाउनलोड',
    shortTitle_en: 'Jharkhand Ration Card (Aahar & JSFSS)',
    shortTitle_hi: 'झारखंड राशन कार्ड (आहार व ग्रीन कार्ड)',
    category: 'food',
    state: 'jharkhand',
    stateLabel_en: 'Jharkhand State',
    stateLabel_hi: 'झारखंड राज्य',
    status: 'Active',
    lastVerified: '11 Dec 2026',

    benefitSummary_en: 'Free monthly foodgrains across four Jharkhand ration card types (AAY Yellow 35 kg/family, PHH Pink/Red 5 kg/member, Green JSFSS 5 kg rice/member, White non-NFSA ID), plus 1 kg free Chana Dal and 1 kg free salt per card, ₹10 Sona Sobran dhoti-saree twice a year, and up to ₹15 lakh cashless health cover.',
    benefitSummary_hi: 'झारखंड के चारों राशन कार्ड प्रकारों (पीला AAY 35 kg/परिवार, गुलाबी/लाल PHH 5 kg/सदस्य, हरा JSFSS 5 kg चावल/सदस्य, सफेद गैर-NFSA पहचान) पर मुफ्त अनाज, प्रति कार्ड 1 kg मुफ्त चना दाल व 1 kg मुफ्त नमक, साल में दो बार ₹10 धोती-साड़ी और ₹15 लाख तक का स्वास्थ्य कवर।',
    benefitAmount_en: 'Up to 35 kg/family free grain + ₹15L health cover',
    benefitAmount_hi: '35 kg/परिवार मुफ्त अनाज + ₹15 लाख स्वास्थ्य कवर',
    whoCanApply_en: 'Permanent resident households of Jharkhand who do not fall under the Food Department exclusion criteria (no income tax payer, no regular government/PSU job, no four-wheeler, under 5 acres irrigated land).',
    whoCanApply_hi: 'झारखंड के स्थायी निवासी परिवार जो खाद्य विभाग के अपवर्जन मानक (आयकरदाता, नियमित सरकारी/PSU नौकरी, चार-पहिया वाहन, 5 एकड़ सिंचित भूमि आदि) में नहीं आते।',
    applicationMode: 'Online (aahar.jharkhand.gov.in / jsfss.jharkhand.gov.in) & Block Supply Office (BSO)',
    applicationMode_hi: 'ऑनलाइन (aahar.jharkhand.gov.in / jsfss.jharkhand.gov.in) व प्रखंड आपूर्ति कार्यालय (BSO)',
    bannerImage: '/images/schemes/jharkhand-ration-card.webp',

    whatIsThis_en: 'The Jharkhand Ration Card system is managed by the Department of Food, Public Distribution and Consumer Affairs through the Aahar Jharkhand portal (aahar.jharkhand.gov.in) and the Electronic Ration Card Management System (ERCMS). Depending on household eligibility, the state issues four distinct card types: Yellow (AAY — Antyodaya Anna Yojana), Pink/Red (PHH — Priority Household under NFSA), Green (JSFSS — Jharkhand State Food Security Scheme for poor families left out of NFSA), and White (Non-NFSA / ID and address proof). Active AAY, PHH, and Green cards also unlock linked state welfare benefits including Mukhyamantri Abua Swasthya Suraksha Yojana (up to ₹15 lakh annual health cover), Sona Sobran Dhoti-Saree (₹10 per piece twice a year), 1 kg free Chana Dal and 1 kg free salt per card each month. Note: new Yellow (AAY) and Pink/Red (PHH) cards are not open for fresh application right now — only Green and White cards are accepted online, and a Green card can be converted to NFSA if the family is found eligible.',
    whatIsThis_hi: 'झारखंड राशन कार्ड प्रणाली का संचालन खाद्य, सार्वजनिक वितरण एवं उपभोक्ता मामले विभाग द्वारा आहार झारखंड पोर्टल (aahar.jharkhand.gov.in) और ERCMS के माध्यम से किया जाता है। पात्रता के आधार पर राज्य में चार प्रकार के कार्ड जारी होते हैं: पीला (AAY — अंत्योदय), गुलाबी/लाल (PHH — प्राथमिकता परिवार), हरा (JSFSS — NFSA से छूटे गरीब परिवारों के लिए ग्रीन कार्ड), और सफेद (Non-NFSA / पहचान व पता प्रमाण)। सक्रिय AAY, PHH और ग्रीन कार्ड से मुख्यमंत्री अबुआ स्वास्थ्य सुरक्षा योजना (₹15 लाख तक इलाज), सोना सोबरन धोती-साड़ी (साल में दो बार ₹10 प्रति वस्त्र) और हर महीने प्रति कार्ड 1 kg मुफ्त चना दाल व 1 kg मुफ्त नमक जैसी योजनाएं भी मिलती हैं। ध्यान दें: नया पीला (AAY) और गुलाबी/लाल (PHH) कार्ड अभी नहीं बन रहा — ऑनलाइन आवेदन केवल हरा और सफेद कार्ड के लिए है, और पात्र पाए जाने पर हरा कार्ड NFSA में बदलवाया जा सकता है।',

    benefitsList_en: [
      'Yellow Card (AAY): 28 kg fortified rice + 7 kg wheat (35 kg) free per family per month under NFSA/PMGKAY, plus 1 kg free Chana Dal, 1 kg free salt, and 1 kg sugar at a subsidised rate.',
      'Pink / Red Card (PHH): 4 kg fortified rice + 1 kg wheat (5 kg) free per family member per month, plus 1 kg free Chana Dal and 1 kg free salt per card.',
      'Green Card (JSFSS): 5 kg rice per member per month, free, for eligible poor families not included in central NFSA quotas (state-funded).',
      'White Card (Non-NFSA): No subsidised foodgrains; acts as official residence and household identity proof across state offices.',
      'Linked Jharkhand Benefits (AAY, PHH & Green): Cashless treatment up to ₹15 lakh per family/year under Abua Swasthya Suraksha Yojana and 1 Dhoti/Lungi + 1 Saree at ₹10 each twice a year under Sona Sobran Yojana.'
    ],
    benefitsList_hi: [
      'पीला कार्ड (AAY): NFSA/PMGKAY के तहत प्रति परिवार 28 kg फोर्टिफाइड चावल + 7 kg गेहूं (35 kg) मुफ्त प्रति माह, 1 kg चना दाल व 1 kg नमक मुफ्त और 1 kg चीनी अनुदानित दर पर।',
      'गुलाबी / लाल कार्ड (PHH): प्रति सदस्य 4 kg फोर्टिफाइड चावल + 1 kg गेहूं (5 kg) मुफ्त प्रति माह, प्रति कार्ड 1 kg चना दाल व 1 kg नमक मुफ्त।',
      'हरा कार्ड (JSFSS ग्रीन कार्ड): केंद्रीय NFSA कोटे से छूटे पात्र गरीब परिवारों को प्रति सदस्य 5 kg चावल प्रति माह मुफ्त (राज्य वित्तपोषित)।',
      'सफेद कार्ड (Non-NFSA): इस पर सस्ता या मुफ्त राशन नहीं मिलता; यह निवास और पारिवारिक पहचान प्रमाण के रूप में काम आता है।',
      'अतिरिक्त राज्य लाभ (AAY, PHH व ग्रीन कार्ड): अबुआ स्वास्थ्य सुरक्षा योजना में ₹15 लाख तक मुफ्त इलाज और सोना सोबरन योजना में साल में दो बार ₹10 प्रति वस्त्र धोती/लुंगी व साड़ी।'
    ],

    eligibility: {
      eligibleIf_en: [
        'Permanent resident household of Jharkhand.',
        'For AAY (Yellow): Poorest-of-poor households — widows, abandoned women, transgender persons, elderly without support, persons with more than 40% disability, and Particularly Vulnerable Tribal Groups (PVTGs).',
        'For PHH (Pink/Red): Households meeting NFSA inclusion norms and not falling under any exclusion condition.',
        'For Green Card (JSFSS): Poor families in Jharkhand excluded from central NFSA quotas who clear the state exclusion checks (widows, abandoned women, transgender persons, PVTGs, persons with 40%+ disability, domestic workers, labourers, street vendors and the elderly are named in state criteria).',
        'All listed family members hold valid Aadhaar numbers and complete biometric or face e-KYC.'
      ],
      eligibleIf_hi: [
        'परिवार झारखंड राज्य का स्थायी निवासी हो।',
        'पीला कार्ड (AAY): अत्यंत गरीब परिवार — विधवा, परित्यक्ता महिला, ट्रांसजेंडर, असहाय वृद्ध, 40% से अधिक दिव्यांगता वाले सदस्य और आदिम जनजाति (PVTG) परिवार।',
        'गुलाबी/लाल कार्ड (PHH): NFSA पात्रता मानक पूरे करने वाले परिवार जो किसी अपवर्जन शर्त में न आते हों।',
        'हरा कार्ड (JSFSS): वे गरीब परिवार जो केंद्रीय NFSA सूची में नहीं आ पाए पर राज्य के अपवर्जन मानकों में पात्र हैं (विधवा, परित्यक्ता महिला, ट्रांसजेंडर, PVTG, 40%+ दिव्यांग, घरेलू कामगार, श्रमिक, रेहड़ी-पटरी वाले और बुजुर्ग राज्य के पात्रता मानकों में नामित हैं)।',
        'परिवार के सभी सदस्यों के पास वैध आधार नंबर हो और बायोमेट्रिक या फेस e-KYC पूर्ण हो।'
      ],
      notEligibleIf_en: [
        'Any household member is a regular/retired employee of Central/State Government, PSU, or autonomous body.',
        'Any household member pays Income Tax, Professional Tax, Service Tax, or GST.',
        'Household owns a motorised four-wheeler (car/jeep/tractor) or heavy vehicle.',
        'Household owns 5 acres or more of irrigated agricultural land.',
        'Household owns a pucca concrete house with more than 3 rooms (not allotted under a government housing scheme) or a government-registered non-agricultural enterprise.'
      ],
      notEligibleIf_hi: [
        'परिवार का कोई सदस्य केंद्र/राज्य सरकार, PSU या स्वायत्त निकाय में नियमित या सेवानिवृत्त कर्मचारी हो।',
        'परिवार का कोई सदस्य आयकर (Income Tax), प्रोफेशनल टैक्स या GST दाता हो।',
        'परिवार के पास चार-पहिया या उससे बड़ा मोटर वाहन (कार, जीप, ट्रैक्टर आदि) हो।',
        'परिवार के पास 5 एकड़ या उससे अधिक सिंचित कृषि भूमि हो।',
        'परिवार के पास सरकारी आवास योजना के बाहर 3 से अधिक पक्के कमरों वाला मकान या सरकार में पंजीकृत गैर-कृषि व्यवसाय हो।'
      ]
    },

    requiredDocuments_en: [
      'Aadhaar cards of all family members (head of family should be an adult woman aged 18+ where available)',
      'Jharkhand residence proof (Voter ID, electricity/water bill, Khatiyan/holding receipt, or Residential Certificate)',
      'Bank passbook front page of the female head of household (Aadhaar-seeded)',
      'Income certificate / Self-declaration form (Swaghoshana Patra) confirming non-exclusion status',
      'Passport-size photograph of the head of the family',
      'Surrender or Member Deletion form (needed if a member’s Aadhaar already sits on another ration card, or after marriage/relocation)',
      'Mobile number linked for ERCMS registration and status alerts'
    ],
    requiredDocuments_hi: [
      'परिवार के सभी सदस्यों का आधार कार्ड (जहाँ संभव हो, 18+ वयस्क महिला को परिवार की मुखिया बनाएं)',
      'झारखंड निवास प्रमाण (वोटर ID, बिजली/पानी बिल, खतियान/होल्डिंग रसीद या आवासीय प्रमाण पत्र)',
      'महिला मुखिया के बैंक खाते की पासबुक का पहला पन्ना (आधार से जुड़ा हुआ)',
      'आय प्रमाण पत्र व स्वघोषणा-पत्र (अपवर्जन मानक में न आने का घोषणा पत्र)',
      'परिवार के मुखिया की पासपोर्ट साइज रंगीन फोटो',
      'सरेंडर या सदस्य डिलीशन फॉर्म (यदि सदस्य का आधार पहले किसी दूसरे राशन कार्ड में जुड़ा है, या शादी/स्थान बदलने के बाद)',
      'ERCMS पंजीकरण व OTP/स्टेटस के लिए सक्रिय मोबाइल नंबर'
    ],

    howToApply_en: [
      'Step 1. Check which card is open. Right now only the Green (JSFSS) and White (non-NFSA) cards accept online applications; NFSA Yellow (AAY) and Pink/Red (PHH) have no vacancy.',
      'Step 2. Open jsfss.jharkhand.gov.in, click "Register to Apply for Rationcard", and enter the head of family details exactly as printed on Aadhaar.',
      'Step 3. Log in as a registered user, pick the card type (Green or White), and add the mapped PDS dealer, bank details, and every family member.',
      'Step 4. Upload Aadhaar copies, residence proof, bank passbook, self-declaration, and photo, then submit and save the Acknowledgement Number the portal generates.',
      'Step 5. Complete Aadhaar e-KYC (fingerprint, iris, or OTP) at your PDS dealer’s e-PoS machine with the Acknowledgement Number or Ration Card Number — it is free, and approval comes only after e-KYC.',
      'Step 6. Print the form and Acknowledgement Slip, submit self-attested copies at your Block Supply Office (BSO), and track the file at jsfss.jharkhand.gov.in → Check Application Status. A member added to an existing card gets ration from two months after the addition.'
    ],
    howToApply_hi: [
      'चरण 1. पहले देखें कौन सा कार्ड खुला है। अभी ऑनलाइन आवेदन केवल हरा (JSFSS) और सफेद (गैर-NFSA) कार्ड के लिए है; NFSA पीला (AAY) और गुलाबी/लाल (PHH) में रिक्ति नहीं है।',
      'चरण 2. jsfss.jharkhand.gov.in खोलें, "Register to Apply for Rationcard" पर क्लिक करें और मुखिया का विवरण आधार कार्ड के अनुसार भरें।',
      'चरण 3. पंजीकृत उपयोगकर्ता के रूप में लॉगिन करें, कार्ड प्रकार (हरा या सफेद) चुनें और राशन डीलर, बैंक खाता व सभी सदस्यों की जानकारी भरें।',
      'चरण 4. जिला, प्रखंड, गाँव/वार्ड, आधार, स्वघोषणा और फोटो अपलोड कर सबमिट करें, और पोर्टल जो Acknowledgement Number दे उसे सुरक्षित रखें।',
      'चरण 5. पोर्टल पर आधार कार्ड, निवास प्रमाण, बैंक पासबुक, स्वघोषणा और फोटो अपलोड करें; फिर डीलर की e-PoS मशीन पर Acknowledgement Number या राशन कार्ड नंबर से e-KYC पूरी कराएं (निःशुल्क) — e-KYC के बाद ही आवेदन स्वीकृत होता है।',
      'चरण 6. ऑनलाइन फॉर्म व Acknowledgement Slip का प्रिंट लेकर स्व-सत्यापित दस्तावेज़ों के साथ प्रखंड आपूर्ति कार्यालय (BSO) में जमा करें और jsfss.jharkhand.gov.in → Check Application Status पर स्टेटस देखें। जोड़े गए सदस्य को दो महीने बाद से राशन मिलता है।'
    ],

    statusCheckGuide_en: 'Open jsfss.jharkhand.gov.in → Check Application Status (ERCMS Search Details) and enter either the Rationcard No or the Acknowledgement No. The result shows District, Block, Dealer, Requested For, Status (Pending at Operator / Pending at BSO / Pending at DSO / Approved), and ekyc Status. If ekyc Status shows "Not Completed (To complete Application Ekyc is Mandatory) / In Complete Application", complete e-KYC at your PDS dealer e-PoS (free) or with Face Auth on the Mera eKYC app, then submit the printout at your BSO office.',
    statusCheckGuide_hi: 'jsfss.jharkhand.gov.in → Check Application Status (ERCMS Search Details) खोलें और Ration Card Number या Acknowledgement No में से कोई एक डालें। स्क्रीन पर District, Block, Dealer, Requested For, Status (Pending at Operator / Pending at BSO / Pending at DSO / Approved) और ekyc Status दिखेगा। यदि लाल अक्षरों में "Not Completed (To complete Application Ekyc is Mandatory) / In Complete Application" लिखा है, तो पहले PDS डीलर की e-PoS मशीन (निःशुल्क) या Mera eKYC ऐप के फेस ऑथेंटिकेशन से e-KYC पूरी कराएं और फिर हार्ड कॉपी BSO कार्यालय में जमा करें।',
    officialStatusUrl: 'https://jsfss.jharkhand.gov.in/NfsaCardholders/ercmsSearch',

    commonProblems_en: [
      {
        problem: 'Status shows "Pending at BSO" and red ekyc Status says "Not Completed (To complete Application Ekyc is Mandatory) / In Complete Application"',
        solution: 'Your file has reached the Block Supply Officer (BSO), not been rejected, but ERCMS marks it incomplete until e-KYC is done. Visit your mapped PDS dealer’s e-PoS machine (₹0 free) or use the Mera eKYC + AadhaarFaceRD apps for Face Auth e-KYC, then submit the printed Acknowledgement Slip and documents at your BSO office.'
      },
      {
        problem: 'Status stays stuck at "Pending at BSO" or "Pending at DSO" even after e-KYC',
        solution: 'Check if a family member’s Aadhaar is linked to another ration card (a deletion form is needed first), submit physical copies at the Block/District Supply Office, or file a complaint on pgms.dfcajharkhand.in / call 1967, 1800-212-5512, or the portal helpline 1800-345-6598. AGRS WhatsApp 9868200445 and IVRS 14457 also take ration complaints.'
      },
      {
        problem: 'Fingerprint mismatch on PDS e-PoS machine for senior citizens or manual workers',
        solution: 'Complete Aadhaar Face Authentication e-KYC through the official Mera eKYC app with AadhaarFaceRD installed, or ask a Pragya Kendra (CSC) / PDS dealer for face/iris authentication.'
      }
    ],
    commonProblems_hi: [
      {
        problem: 'Status "Pending at BSO" और लाल अक्षरों में ekyc Status "Not Completed (To complete Application Ekyc is Mandatory) / In Complete Application" दिख रहा है',
        solution: 'आपका आवेदन रद्द नहीं हुआ है, वह प्रखंड आपूर्ति पदाधिकारी (BSO) के पास है, लेकिन e-KYC अधूरी होने से ERCMS में अपूर्ण (Incomplete) दिख रहा है। पहले अपने मैप्ड PDS डीलर की e-PoS मशीन (निःशुल्क) या Mera eKYC + AadhaarFaceRD ऐप से e-KYC पूरी करें, फिर Acknowledgement Slip और कागज़ात BSO कार्यालय में जमा करें।'
      },
      {
        problem: 'e-KYC के बाद भी काफी दिनों तक "Pending at BSO" या "Pending at DSO" अटका है',
        solution: 'जांचें कि किसी सदस्य का आधार पहले किसी पुराने कार्ड में तो नहीं जुड़ा (Deletion Slip जरूरी है)। प्रिंटेड फॉर्म के साथ BSO/DSO कार्यालय में संपर्क करें या pgms.dfcajharkhand.in तथा हेल्पलाइन 1967 / 1800-212-5512 पर शिकायत दर्ज करें।'
      },
      {
        problem: 'बुजुर्ग या मजदूर सदस्य का e-PoS मशीन पर अंगूठा (फिंगरप्रिंट) नहीं आ रहा',
        solution: 'Mera eKYC और AadhaarFaceRD ऐप से फेस ऑथेंटिकेशन (चेहरे से e-KYC) पूरा करें या प्रज्ञा केंद्र (CSC) / डीलर से आइरिस/फेस सत्यापन कराएं।'
      }
    ],

    faqs_en: [
      {
        q: 'What does "Pending at BSO" mean in Jharkhand Ration Card status?',
        a: 'BSO stands for Block Supply Officer. "Pending at BSO" (often searched as "Pending with BSO") means your online ERCMS application has cleared initial submission and is awaiting verification and forwarding by your block supply office. It does not mean rejection. [Source 1]'
      },
      {
        q: 'Why does my status show "Pending at BSO" along with "Not Completed (To complete Application Ekyc is Mandatory) / In Complete Application"?',
        a: 'On the jsfss.jharkhand.gov.in "Check Application Status" (ERCMS Search Details) screen, this red e-KYC message means your file cannot be approved by the BSO until Aadhaar e-KYC is completed for the member or application. Visit your mapped PDS dealer’s e-PoS machine (free) or complete Face Auth on the Mera eKYC app, then submit your printed slip at the BSO office. [Source 1] [Source 3]'
      },
      {
        q: 'How many types/colors of ration cards exist in Jharkhand and what are their benefits?',
        a: 'Jharkhand has four card types: Yellow (AAY — 35 kg free grain/family/month: 28 kg fortified rice + 7 kg wheat), Pink/Red (PHH — 5 kg free grain/member/month: 4 kg rice + 1 kg wheat), Green (JSFSS — 5 kg free rice/member/month for poor families outside NFSA), and White (Non-NFSA — no foodgrain subsidy, used as ID/address proof). AAY, PHH and Green cards also get 1 kg free Chana Dal + 1 kg free salt per card each month, ₹10 Sona Sobran dhoti-saree twice a year, and up to ₹15 lakh health cover under Abua Swasthya Suraksha Yojana. [Source 3] [Source 4] [Source 5] [Source 10]'
      },
      {
        q: 'How do I check my Jharkhand Ration Card status and download my e-ration card?',
        a: 'Open jsfss.jharkhand.gov.in → Check Application Status (ERCMS Search Details) and enter the Rationcard No or Acknowledgement No to see the stage and ekyc Status. For card details and printing, open aahar.jharkhand.gov.in/secc-cardholders/search-ration with your Ration Card Number. The Mera Ration app also shows these details. [Source 1] [Source 2] [Source 3]'
      },
      {
        q: 'What is the official helpline number for Jharkhand Ration Card complaints?',
        a: 'Call the PGMS helpline 1967 or 1800-212-5512, the department portal helpline 1800-345-6598, send "Hi" on the AGRS WhatsApp number 9868200445 or call IVRS 14457, or lodge a ticket at pgms.dfcajharkhand.in. [Source 6]'
      },
      {
        q: 'Is a Ration Card mandatory to get an Ayushman Card in Jharkhand?',
        a: 'Not for everyone. Senior citizens aged 70 years and above across India qualify for the Ayushman Vaya Vandana Card (₹5 lakh/year) using only Aadhaar, with no ration card or income limit required. [Source 9] For citizens under 70, central PM-JAY covers families listed in SECC 2011 or holding an active NFSA Ration Card. [Source 9] In Jharkhand specifically, if your family is under 70 and not in SECC 2011, an active state Ration Card (Yellow, Pink/Red, or Green) is the main family document used to verify and link members on bis.jharkhand.gov.in under Mukhyamantri Abua Swasthya Suraksha Yojana (up to ₹15 lakh/year cover). [Source 5]'
      },
      {
        q: 'Which color Ration Card holders can apply for an Ayushman or Abua Swasthya Card in Jharkhand?',
        a: 'Yellow (AAY), Pink/Red (PHH), and Green (JSFSS) Ration Card holders in Jharkhand are all eligible — Yellow and Pink/Red qualify under central PM-JAY (₹5 lakh) and state Abua Swasthya Suraksha (up to ₹15 lakh), while Green Card holders are covered up to ₹15 lakh under Mukhyamantri Abua Swasthya Suraksha Yojana via bis.jharkhand.gov.in. [Source 5] [Source 9] White (Non-NFSA) Ration Card holders are not eligible for Ayushman/Abua Swasthya on the basis of their ration card alone, unless a family member separately qualifies under SECC 2011 or the universal 70+ Vaya Vandana category. [Source 5] [Source 9]'
      },
      {
        q: 'Can I apply for a new Yellow (AAY) or Pink (PHH) ration card in Jharkhand right now?',
        a: 'No. The department states that only Green (JSFSS) and White (non-NFSA) cards can be applied online at present, because NFSA Yellow (AAY) and Pink/Red (PHH) quotas have no vacancy. A family found eligible can later apply to convert its Green card to an NFSA card. [Source 3]'
      },
      {
        q: 'How much rice, dal and salt does a Green Card holder get in Jharkhand?',
        a: 'A Green card gives 5 kg rice per member per month plus 1 kg Chana Dal and 1 kg salt per card every month, all free, and one dhoti/lungi and one saree at ₹10 each twice a year. A member added to an existing card starts getting ration two months after the addition. [Source 3] [Source 10]'
      },
      {
        q: 'Can I change my ration dealer (Fair Price Shop) in Jharkhand?',
        a: 'Yes. A cardholder can request a change of dealer in the ERCMS portal or at the Block Supply Office, and the request moves to the new dealer for acceptance after the BSO verifies the card. Until the new dealer accepts it, collect your monthly quota from the old shop — a pending dealer-change request does not stop the entitlement. [Source 1] [Source 3]'
      },
      {
        q: 'Can I use my Jharkhand ration card in another state or draw ration after shifting?',
        a: 'An NFSA card (Yellow AAY or Pink/Red PHH) works at any e-PoS enabled Fair Price Shop in the country under One Nation One Ration Card, so a migrant worker can draw the family quota where he works. The Green (JSFSS) card is state funded and works only inside Jharkhand. [Source 3] [Source 4]'
      },
      {
        q: 'Is there a Jharkhand ration card download PDF?',
        a: 'There is no separate PDF card to download. Open aahar.jharkhand.gov.in/secc-cardholders/search-ration, enter your Ration Card Number, and the portal shows the cardholder record with every member listed — print it or save it as a PDF from the browser. The Mera Ration app also shows the e-ration card details. [Source 2] [Source 3]'
      },
      {
        q: 'Where can I fill the ration card form in Jharkhand?',
        a: 'The form is filled online at jsfss.jharkhand.gov.in → "Register to Apply for Rationcard". After you submit, the portal generates the filled form and an Acknowledgement Slip — print both, attach the self-declaration (Swaghoshana Patra) and self-attested copies of Aadhaar, residence proof and bank passbook, and submit the file at your Block Supply Office (BSO). [Source 1] [Source 3]'
      },
      {
        q: 'How do I check my name in the Jharkhand ration card list?',
        a: 'Open aahar.jharkhand.gov.in/secc-districts/districts, choose your district, block, panchayat/ward and Fair Price Shop dealer, and the monthly beneficiary list for that shop opens. To check only your own family, enter your Ration Card Number at aahar.jharkhand.gov.in/secc-cardholders/search-ration instead. [Source 2]'
      },
      {
        q: 'What photo is needed for a Jharkhand ration card?',
        a: 'The application asks for one passport-size colour photograph of the head of the family, as listed in the official document checklist. The photograph is uploaded with the online form. For e-KYC, the dealer verifies each member from Aadhaar on the e-PoS machine, so make sure the photo on the Aadhaar card is also clear and recent. [Source 1] [Source 3]'
      },
      {
        q: 'What is the Jharkhand Ration Card Management System (ERCMS)?',
        a: 'It is the state Electronic Ration Card Management System (ERCMS), run by the Department of Food, Public Distribution and Consumer Affairs. On the Aahar and JSFSS portals it handles the whole life of a ration card: new card applications, acknowledgement numbers, e-KYC status, district/block/dealer lists, transactions and dealer change. The public status page on jsfss.jharkhand.gov.in is the "ERCMS Search Details" page. [Source 1] [Source 2] [Source 3]'
      },
      {
        q: 'Is the physical ration card necessary, or can I show a digital copy at the shop?',
        a: 'The dealer authenticates the family on the e-PoS machine through Aadhaar, so a missing plastic card does not block the monthly quota — but the card number and a printout help at the counter. You can search the cardholder record with the ration card number on aahar.jharkhand.gov.in and keep a printout. If the card is lost, apply for a duplicate at the Block Supply Office with an FIR or lost-card declaration. [Source 2] [Source 3]'
      }
    ],
    faqs_hi: [
      {
        q: 'झारखंड राशन कार्ड स्टेटस में "Pending at BSO" का क्या मतलब है?',
        a: 'BSO का मतलब प्रखंड आपूर्ति पदाधिकारी (Block Supply Officer) होता है। "Pending at BSO" (जिसे लोग "Pending with BSO" भी सर्च करते हैं) का अर्थ है कि आपका ऑनलाइन आवेदन प्रखंड कार्यालय के सत्यापन स्तर पर लंबित है — यह आवेदन रद्द नहीं हुआ है। [Source 1]'
      },
      {
        q: '"Pending at BSO" के साथ लाल रंग में "Not Completed (To complete Application Ekyc is Mandatory) / In Complete Application" क्यों दिखता है?',
        a: 'jsfss.jharkhand.gov.in के "Check Application Status" (ERCMS Search Details) पेज पर यह लाल संदेश बताता है कि आवेदन की e-KYC अभी पूरी नहीं हुई है और बिना e-KYC के BSO इसे अप्रूव नहीं कर सकते। अपने मैप्ड PDS डीलर की e-PoS मशीन (निःशुल्क) या Mera eKYC ऐप के फेस ऑथेंटिकेशन से e-KYC कराएं और प्रिंटेड रसीद BSO कार्यालय में जमा करें। [Source 1] [Source 3]'
      },
      {
        q: 'झारखंड में कितने रंग के राशन कार्ड होते हैं और किस कार्ड पर क्या फायदा मिलता है?',
        a: 'झारखंड में चार प्रकार के कार्ड होते हैं: पीला (AAY — 35 kg मुफ्त अनाज/परिवार: 28 kg फोर्टिफाइड चावल + 7 kg गेहूं), गुलाबी/लाल (PHH — 5 kg मुफ्त अनाज/सदस्य: 4 kg चावल + 1 kg गेहूं), हरा (JSFSS — NFSA से बाहर के गरीब परिवारों को 5 kg चावल/सदस्य मुफ्त), और सफेद (Non-NFSA — अनाज नहीं, केवल पहचान व पता प्रमाण)। AAY, PHH व ग्रीन कार्ड पर हर महीने प्रति कार्ड 1 kg चना दाल व 1 kg नमक मुफ्त, साल में 2 बार ₹10 में धोती-साड़ी (सोना सोबरन योजना) और अबुआ स्वास्थ्य सुरक्षा योजना में ₹15 लाख तक इलाज भी मिलता है। [Source 3] [Source 4] [Source 5] [Source 10]'
      },
      {
        q: 'झारखंड राशन कार्ड स्टेटस चेक और डाउनलोड कैसे करें?',
        a: 'स्टेटस के लिए jsfss.jharkhand.gov.in → Check Application Status (ERCMS Search Details) पर राशन कार्ड नंबर या Acknowledgement No डालें। कार्ड विवरण व प्रिंट के लिए aahar.jharkhand.gov.in/secc-cardholders/search-ration पर अपना राशन कार्ड नंबर डालें। यही जानकारी Mera Ration ऐप में भी दिखती है। [Source 1] [Source 2] [Source 3]'
      },
      {
        q: 'झारखंड राशन कार्ड शिकायत के लिए आधिकारिक हेल्पलाइन नंबर क्या है?',
        a: 'PGMS हेल्पलाइन 1967 या 1800-212-5512, विभाग का पोर्टल हेल्पलाइन 1800-345-6598, अन्न सहायता WhatsApp 9868200445 पर "Hi" या IVRS 14457 पर कॉल करें, अथवा pgms.dfcajharkhand.in पर शिकायत दर्ज करें। [Source 6]'
      },
      {
        q: 'क्या आयुष्मान कार्ड बनवाने के लिए राशन कार्ड ज़रूरी है?',
        a: 'सभी के लिए ज़रूरी नहीं है। 70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिक बिना किसी राशन कार्ड या आय सीमा के केवल आधार से आयुष्मान वय वंदना कार्ड (₹5 लाख/वर्ष) बनवा सकते हैं। [Source 9] 70 वर्ष से कम उम्र वालों के लिए केंद्रीय PM-JAY में या तो SECC 2011 सूची में नाम होना चाहिए या सक्रिय NFSA राशन कार्ड होना चाहिए। [Source 9] झारखंड में यदि आपकी उम्र 70 से कम है और नाम SECC 2011 में नहीं है, तो मुख्यमंत्री अबुआ स्वास्थ्य सुरक्षा योजना (₹15 लाख/वर्ष तक कवर) का लाभ लेने के लिए सक्रिय पीला, गुलाबी/लाल या हरा राशन कार्ड होना मुख्य दस्तावेज़ है, जिससे bis.jharkhand.gov.in पर परिवार का सत्यापन होता है। [Source 5]'
      },
      {
        q: 'किस रंग के राशन कार्ड वाले आयुष्मान कार्ड / अबुआ स्वास्थ्य कार्ड के लिए आवेदन कर सकते हैं?',
        a: 'झारखंड में पीला (AAY), गुलाबी/लाल (PHH) और हरा (JSFSS ग्रीन कार्ड) — तीनों रंग के राशन कार्ड धारक पात्र हैं। पीला व गुलाबी/लाल कार्ड वाले केंद्रीय PM-JAY (₹5 लाख) और राज्य की अबुआ स्वास्थ्य सुरक्षा योजना (₹15 लाख तक) दोनों में आते हैं, जबकि ग्रीन कार्ड धारक bis.jharkhand.gov.in पर ₹15 लाख तक अबुआ स्वास्थ्य सुरक्षा कार्ड के लिए पात्र हैं। [Source 5] [Source 9] सफेद (Non-NFSA) राशन कार्ड के आधार पर आयुष्मान या अबुआ स्वास्थ्य कार्ड नहीं बनता — सफेद कार्ड वाले केवल तभी आवेदन कर सकते हैं जब परिवार SECC 2011 सूची में हो या सदस्य की आयु 70+ (वय वंदना श्रेणी) हो। [Source 5] [Source 9]'
      },
      {
        q: 'क्या झारखंड में अभी नया पीला (AAY) या गुलाबी (PHH) राशन कार्ड बनवाया जा सकता है?',
        a: 'नहीं। विभाग के अनुसार अभी ऑनलाइन आवेदन केवल हरा (JSFSS) और सफेद (गैर-NFSA) कार्ड के लिए होता है, क्योंकि NFSA पीला (AAY) और गुलाबी/लाल (PHH) कार्ड में रिक्ति नहीं है। पात्र पाए जाने पर हरा कार्ड बाद में NFSA कार्ड में बदलवाने के लिए आवेदन किया जा सकता है। [Source 3]'
      },
      {
        q: 'झारखंड में हरा कार्ड धारक को कितना चावल, दाल और नमक मिलता है?',
        a: 'हरा कार्ड पर प्रति सदस्य 5 kg चावल प्रति माह और प्रति कार्ड 1 kg चना दाल व 1 kg नमक प्रति माह मुफ्त मिलता है, तथा साल में दो बार ₹10 प्रति वस्त्र धोती/लुंगी व साड़ी मिलती है। पुराने कार्ड में जोड़े गए सदस्य को दो महीने बाद से राशन मिलता है। [Source 3] [Source 10]'
      },
      {
        q: 'क्या झारखंड में राशन डीलर (उचित दर दुकान) बदला जा सकता है?',
        a: 'हां। कार्डधारक ERCMS पोर्टल पर या प्रखंड आपूर्ति कार्यालय में डीलर बदलने का अनुरोध दे सकता है। BSO द्वारा कार्ड सत्यापित होने के बाद अनुरोध नए डीलर के पास स्वीकृति के लिए जाता है। जब तक नया डीलर स्वीकार न करे, पुरानी दुकान से ही महीने का कोटा लेते रहें — डीलर बदलने का लंबित अनुरोध राशन नहीं रोकता। [Source 1] [Source 3]'
      },
      {
        q: 'क्या झारखंड का राशन कार्ड दूसरे राज्य में चलेगा या स्थान बदलने पर राशन मिलेगा?',
        a: 'NFSA कार्ड (पीला AAY या गुलाबी/लाल PHH) वन नेशन वन राशन कार्ड के तहत देश की किसी भी e-PoS वाली उचित दर दुकान पर चलता है, इसलिए काम के लिए बाहर गया श्रमिक वहीं से परिवार का कोटा ले सकता है। हरा (JSFSS) कार्ड राज्य वित्तपोषित है और केवल झारखंड के भीतर चलता है। [Source 3] [Source 4]'
      },
      {
        q: 'क्या झारखंड राशन कार्ड का PDF डाउनलोड होता है?',
        a: 'कार्ड का अलग PDF डाउनलोड नहीं होता। aahar.jharkhand.gov.in/secc-cardholders/search-ration पर अपना राशन कार्ड नंबर डालें — पोर्टल पर परिवार के सभी सदस्यों वाला कार्डधारक रिकॉर्ड दिखेगा, जिसे प्रिंट करें या ब्राउज़र से PDF में सेव करें। Mera Ration ऐप में भी ई-राशन कार्ड की जानकारी दिखती है। [Source 2] [Source 3]'
      },
      {
        q: 'झारखंड में राशन कार्ड फॉर्म कहाँ भरता है?',
        a: 'फॉर्म ऑनलाइन jsfss.jharkhand.gov.in → "Register to Apply for Rationcard" पर भरा जाता है। सबमिट करने पर पोर्टल भरा हुआ फॉर्म और Acknowledgement Slip देता है — दोनों का प्रिंट लें, स्वघोषणा-पत्र (Swaghoshana Patra) व आधार, निवास प्रमाण और बैंक पासबुक की स्व-सत्यापित कॉपी लगाएं और फाइल प्रखंड आपूर्ति कार्यालय (BSO) में जमा करें। [Source 1] [Source 3]'
      },
      {
        q: 'झारखंड राशन कार्ड लिस्ट में अपना नाम कैसे देखें?',
        a: 'aahar.jharkhand.gov.in/secc-districts/districts खोलें, अपना जिला, प्रखंड, पंचायत/वार्ड और उचित दर दुकान (डीलर) चुनें — उस दुकान की मासिक पात्रता सूची खुल जाएगी। सिर्फ अपने परिवार का नाम देखने के लिए aahar.jharkhand.gov.in/secc-cardholders/search-ration पर राशन कार्ड नंबर डालें। [Source 2]'
      },
      {
        q: 'झारखंड राशन कार्ड के लिए कैसी फोटो चाहिए?',
        a: 'आधिकारिक दस्तावेज़ सूची के अनुसार परिवार के मुखिया की एक पासपोर्ट साइज रंगीन फोटो चाहिए, जिसे ऑनलाइन फॉर्म के साथ अपलोड किया जाता है। e-KYC में डीलर e-PoS मशीन पर आधार से सदस्य का सत्यापन करता है, इसलिए ध्यान रखें कि आधार कार्ड की फोटो भी साफ और नई हो। [Source 1] [Source 3]'
      },
      {
        q: 'झारखंड राशन कार्ड मैनेजमेंट सिस्टम (ERCMS) क्या है?',
        a: 'यह राज्य का Electronic Ration Card Management System (ERCMS) है, जिसे खाद्य, सार्वजनिक वितरण एवं उपभोक्ता मामले विभाग चलाता है। आहार और JSFSS पोर्टल पर यही सिस्टम राशन कार्ड का पूरा काम संभालता है — नए कार्ड का आवेदन, Acknowledgement Number, e-KYC स्टेटस, जिला/प्रखंड/डीलर सूची, लेन-देन और डीलर बदलना। jsfss.jharkhand.gov.in का स्टेटस पेज "ERCMS Search Details" कहलाता है। [Source 1] [Source 2] [Source 3]'
      },
      {
        q: 'क्या दुकान पर राशन लेने के लिए प्लास्टिक कार्ड जरूरी है या डिजिटल कॉपी चलेगी?',
        a: 'डीलर e-PoS मशीन पर आधार से परिवार सत्यापित करता है, इसलिए प्लास्टिक कार्ड न होने पर भी महीने का कोटा नहीं रुकता — पर काउंटर पर कार्ड नंबर और प्रिंटआउट मदद करता है। आहार झारखंड पोर्टल पर राशन कार्ड नंबर से कार्डधारक रिकॉर्ड खोजकर प्रिंट रखें। कार्ड खो जाने पर प्रखंड आपूर्ति कार्यालय में एफआईआर या कार्ड खोने की घोषणा के साथ डुप्लीकेट कार्ड के लिए आवेदन करें। [Source 2] [Source 3]'
      }
    ],

    officialSources: [
      {
        name: 'Aahar Jharkhand Official Portal (ERCMS & PDS)',
        authority: 'Department of Food, Public Distribution and Consumer Affairs, Government of Jharkhand',
        url: 'https://aahar.jharkhand.gov.in',
        verificationDate: 'December 11, 2026'
      },
      {
        name: 'Aahar Jharkhand Cardholder Search & Transaction Portal',
        authority: 'Department of Food, Public Distribution and Consumer Affairs, Government of Jharkhand',
        url: 'https://aahar.jharkhand.gov.in/secc-cardholders/search-ration',
        verificationDate: 'December 11, 2026'
      },
      {
        name: 'JSFSS Green Ration Card Official Portal',
        authority: 'Department of Food, Public Distribution and Consumer Affairs, Government of Jharkhand',
        url: 'https://jsfss.jharkhand.gov.in',
        verificationDate: 'December 11, 2026'
      },
      {
        name: 'National Food Security Portal (NFSA / PMGKAY)',
        authority: 'Department of Food and Public Distribution, Government of India',
        url: 'https://nfsa.gov.in',
        verificationDate: 'December 11, 2026'
      },
      {
        name: 'Mukhyamantri Abua Swasthya Suraksha Yojana Portal',
        authority: 'Jharkhand State Arogya Society (JSAS), Government of Jharkhand',
        url: 'https://bis.jharkhand.gov.in',
        verificationDate: 'December 11, 2026'
      },
      {
        name: 'Jharkhand Food Department PGMS Grievance Portal',
        authority: 'Department of Food, Public Distribution and Consumer Affairs, Government of Jharkhand',
        url: 'https://pgms.dfcajharkhand.in',
        verificationDate: 'December 11, 2026'
      },
      {
        name: 'Jharkhand Food Department FAQ (Card Entitlements, e-KYC, Eligibility & Helplines)',
        authority: 'Department of Food, Public Distribution and Consumer Affairs, Government of Jharkhand',
        url: 'https://aahar.jharkhand.gov.in/policy-temps/faq-pgms-aahar',
        verificationDate: 'December 11, 2026'
      },
      {
        name: 'ERCMS Application Status Search (Rationcard No / Acknowledgement No)',
        authority: 'Department of Food, Public Distribution and Consumer Affairs, Government of Jharkhand',
        url: 'https://jsfss.jharkhand.gov.in/NfsaCardholders/ercmsSearch',
        verificationDate: 'December 11, 2026'
      },
      {
        name: 'Sona Sobran Dhoti-Saari Vitran Yojna',
        authority: 'District Administration Seraikela Kharsawan, Government of Jharkhand',
        url: 'https://seraikela.nic.in/scheme/sona-sobran-dhoti-saari-vitran-yojna',
        verificationDate: 'December 11, 2026'
      },
      {
        name: 'Ayushman Bharat PM-JAY Beneficiary Portal',
        authority: 'National Health Authority (NHA), Government of India',
        url: 'https://beneficiary.nha.gov.in',
        verificationDate: 'December 11, 2026'
      }
    ],
    keywords: [
      'jharkhand ration card',
      'ration card download jharkhand',
      'ration card check jharkhand',
      'ration card form jharkhand',
      'jharkhand ration card photo',
      'jharkhand ration card management system',
      'jharkhand ration card list 2026',
      'झारखंड राशन कार्ड डाउनलोड',
      'झारखंड राशन कार्ड लिस्ट 2026',
      'झारखंड राशन कार्ड फॉर्म',
      'aahar jharkhand',
      'ration card status jharkhand',
      'ration card check status jharkhand',
      'jharkhand ration card download',
      'e ration card jharkhand',
      'aahar jharkhand gov in',
      'jharkhand ration card status check',
      'jharkhand ration card list',
      'ercms jharkhand',
      'jsfss jharkhand',
      'types of ration card in jharkhand',
      'jharkhand green ration card',
      'white ration card jharkhand',
      'jharkhand ration card online apply',
      'jharkhand ration card ekyc',
      'ration card add member jharkhand',
      'jharkhand ration card helpline number',
      'pending at bso jharkhand ration card',
      'pending with bso jharkhand ration card',
      'to complete application ekyc is mandatory jharkhand',
      'sona sobran dhoti saree ration card jharkhand',
      'abua swasthya suraksha yojana ration card',
      'आहार झारखंड',
      'झारखंड राशन कार्ड',
      'आहार झारखंड राशन कार्ड लिस्ट',
      'jharkhand ration card free rice',
      'jharkhand green card 5 kg rice',
      'jharkhand ration card new card kab banega',
      'jharkhand ration card 2 months member addition',
      'jharkhand ration card dealer change',
      'ration card onorc jharkhand other state',
      'jharkhand ration card duplicate card lost',
      'झारखंड राशन कार्ड मुफ्त चावल',
      'झारखंड ग्रीन कार्ड 5 किलो चावल'
    ],
    metaDescription_en: 'Check Jharkhand ration card status with Ration Card or Acknowledgement No, download list, apply online and fix Pending at BSO with e-KYC steps (2026).',
    metaDescription_hi: 'राशन कार्ड स्टेटस में “Pending at BSO” दिख रहा है? इसका मतलब क्या है और इसे कैसे ठीक करें, ERCMS लिस्ट व डाउनलोड का पूरा तरीका।'
  }
];

SCHEMES.push(BIHAR_UDYAMI_SCHEME);
SCHEMES.push(CHHATTISGARH_MAHTARI_VANDAN_SCHEME);
SCHEMES.push(UP_CM_KAMAL_SCHEME);
SCHEMES.push(UP_RLB_SCOOTY_SCHEME);
SCHEMES.push(ATAL_KRISHAK_SAMMAN_NIDHI_SCHEME);
SCHEMES.push(JOY_BANGLA_PENSION_SCHEME);
SCHEMES.push(BHAGINI_NIVEDITA_BRITTI_SCHEME);
SCHEMES.push(GOA_SEVA_GAURAV_SCHEME);
SCHEMES.push(JHEEL_YOJANA_SCHEME);
