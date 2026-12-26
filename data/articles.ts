import { Article } from '@/types';
import { NSP_LAST_DATE_ARTICLE } from './nspLastDateArticle';
import { SAMAGRA_ID_ARTICLE } from './samagraIdArticle';
import { ATAL_KRISHAK_ARTICLE } from './atalKrishakArticle';
import { UP_BIJLI_OTS_ARTICLE } from './upBijliOtsArticle';
import { UP_RATION_CARD_ARTICLE } from './upRationCardArticle';

const BASE_ARTICLES: Article[] = [
  {
    id: 'aadhaar-bank-seeding-status',
    slug: 'aadhaar-bank-seeding-status',
    title_en: "Aadhaar Bank Seeding Status: Why Your DBT Money Didn't Arrive and How to Fix It",
    title_hi: 'आधार बैंक सीडिंग स्टेटस: DBT का पैसा क्यों नहीं आया और इसे कैसे ठीक करें',
    seoTitle_en: "Aadhaar Bank Seeding Status: Why DBT Money Didn't Come",
    seoTitle_hi: 'आधार बैंक सीडिंग स्टेटस: DBT का पैसा क्यों नहीं आया',
    lastChecked_en: 'Last checked: December 2026',
    lastChecked_hi: 'आखिरी बार जाँचा गया: दिसंबर 2026',
    category: 'problem-solution',
    categoryLabel_en: 'Articles',
    categoryLabel_hi: 'लेख',
    publishedDate: '2026-12-02',
    updatedDate: '2026-12-02',
    lastVerified: '2026-12-02',
    readTime_en: '6 min read',
    readTime_hi: '6 मिनट पढ़ें',
    summary_en: `Your neighbour got the PM Kisan installment. You didn't. The scheme portal says "payment processed". The bank says nothing came in.

This happens to a lot of people, and most of the time the scheme isn't the problem. The problem is which bank account your Aadhaar is pointing to.

This article explains what Aadhaar bank seeding actually is, how to check it in about two minutes, and what to do if it's wrong.`,
    summary_hi: `पड़ोसी के खाते में PM किसान की किस्त आ गई, आपके में नहीं आई। पोर्टल पर लिखा है "पेमेंट हो गया", और बैंक कहता है कोई पैसा नहीं आया।

ये बहुत लोगों के साथ होता है। ज़्यादातर मामलों में गड़बड़ योजना में नहीं होती। गड़बड़ ये होती है कि आपका आधार किस बैंक खाते से जुड़ा हुआ है।

इस लेख में हम बताएँगे कि आधार बैंक सीडिंग असल में क्या है, इसे दो मिनट में कैसे चेक करें, और अगर ये गलत हो तो क्या करें।`,
    metaDescription_en: "Your scheme money didn't arrive? Check if your Aadhaar is seeded with NPCI, which bank it points to, and how to fix it in a few steps.",
    metaDescription_hi: 'योजना का पैसा नहीं आया? देखें आपका आधार NPCI में किस बैंक से जुड़ा है, सीडिंग चालू है या नहीं, और इसे कैसे ठीक करें।',
    bannerImage: '/images/articles/aadhaar-bank-seeding-status.webp',
    keywords: [
      'aadhaar bank seeding status',
      'npci mapper status',
      'dbt payment not received',
      'myaadhaar bank seeding status',
      'आधार बैंक सीडिंग स्टेटस'
    ],
    sections: [
      {
        heading_en: 'Linking Aadhaar to your bank is not the same as seeding',
        heading_hi: 'बैंक से आधार लिंक होना और सीडिंग होना, दोनों अलग बातें हैं',
        content_en: `Most people get stuck here.

When you give your Aadhaar to your bank, the bank links it to your account for KYC. That's linking. It tells the bank who you are.

Seeding goes one step further. Your bank also sends your Aadhaar number to the NPCI mapper, the central list that government payment systems use. When the government sends DBT money, it doesn't use your account number. It uses your Aadhaar number, looks it up in the NPCI mapper, and sends the money to whichever bank is listed there.

So your Aadhaar can be linked to three bank accounts, and only one of them gets the government money: the one that's seeded in the NPCI mapper.

One more thing people don't know. If you open a new account and the new bank seeds your Aadhaar, the mapping moves to that bank. Your old account stops getting DBT payments, and nobody tells you. A lot of people "lose" their installments this way.`,
        content_hi: `ज़्यादातर लोग यहीं उलझते हैं।

जब आप बैंक में अपना आधार देते हैं, तो बैंक उसे KYC के लिए आपके खाते से जोड़ देता है। इसे लिंकिंग कहते हैं। इससे बैंक को पता चलता है कि खाता किसका है।

सीडिंग इससे एक कदम आगे की बात है। बैंक आपका आधार नंबर NPCI मैपर में भी भेजता है। ये एक सेंट्रल लिस्ट है जिसे सरकारी पेमेंट सिस्टम इस्तेमाल करते हैं। सरकार जब DBT का पैसा भेजती है, तो खाता नंबर नहीं देखती। वो आपका आधार नंबर लेकर NPCI मैपर में देखती है, और वहाँ जिस बैंक का नाम है, पैसा उसी में भेज देती है।

मतलब आपका आधार तीन बैंक खातों से लिंक हो सकता है, पर सरकारी पैसा सिर्फ एक में आएगा: उसमें जो NPCI मैपर में सीड है।

एक बात और, जो ज़्यादातर लोगों को पता नहीं होती। अगर आपने नया खाता खुलवाया और नए बैंक ने आपका आधार सीड कर दिया, तो मैपिंग उस बैंक में चली जाती है। पुराने खाते में DBT का पैसा आना बंद हो जाता है, और कोई आपको बताता भी नहीं। बहुत लोगों की किस्तें इसी वजह से "गायब" होती हैं।`
      },
      {
        heading_en: 'How to check your Aadhaar bank seeding status',
        heading_hi: 'आधार बैंक सीडिंग स्टेटस कैसे चेक करें',
        content_en: `You can check this yourself on the official UIDAI site. You need your Aadhaar number and the mobile number registered with Aadhaar, because you'll get an OTP.

1. Open [myaadhaar.uidai.gov.in](https://myaadhaar.uidai.gov.in).
2. Click Login and enter your Aadhaar number and the captcha.
3. Enter the OTP sent to your Aadhaar-registered mobile.
4. Find **Bank Seeding Status** in the services list.
5. You'll see the bank name, whether seeding is active or inactive, and the date it was last updated.

If you don't have the registered mobile with you, you can't check online. Go to your bank branch and ask them to check "Aadhaar NPCI mapper status" for you.

You can also check through NPCI's BASE service (Bharat Aadhaar Seeding Enabler). Go to [npci.org.in](https://npci.org.in), open the Consumer tab, and select Bharat Aadhaar Seeding Enabler (BASE). It shows your mapped status and your mapping history, so you can see if your Aadhaar moved from one bank to another.`,
        content_hi: `ये आप UIDAI की ऑफिशियल वेबसाइट पर खुद चेक कर सकते हैं। आपको आधार नंबर चाहिए और वो मोबाइल नंबर जो आधार से जुड़ा है, क्योंकि उस पर OTP आएगा।

1. [myaadhaar.uidai.gov.in](https://myaadhaar.uidai.gov.in) खोलें।
2. Login पर क्लिक करें, आधार नंबर और कैप्चा डालें।
3. आधार से जुड़े मोबाइल पर आया OTP डालें।
4. सर्विसेज़ में **Bank Seeding Status** ढूँढें।
5. यहाँ बैंक का नाम दिखेगा, सीडिंग Active है या Inactive, और आखिरी बार कब अपडेट हुई।

अगर आधार वाला मोबाइल नंबर आपके पास नहीं है, तो ऑनलाइन चेक नहीं हो पाएगा। अपनी बैंक ब्रांच जाएँ और उनसे "Aadhaar NPCI mapper status" चेक करने को कहें।

आप NPCI की BASE सर्विस (Bharat Aadhaar Seeding Enabler) से भी चेक कर सकते हैं। [npci.org.in](https://npci.org.in) पर जाएँ, Consumer टैब खोलें, और Bharat Aadhaar Seeding Enabler (BASE) चुनें। वहाँ आपका मैपिंग स्टेटस और मैपिंग हिस्ट्री दिखती है, यानी ये भी पता चल जाता है कि आपका आधार कभी एक बैंक से दूसरे बैंक में गया था या नहीं।`
      },
      {
        heading_en: 'What the result means',
        heading_hi: 'नतीजे का मतलब क्या है',
        content_en: `| What you see | What it means | What to do |
|---|---|---|
| Active, and it's the bank you expected | Seeding is fine | The problem is somewhere else. See the list below. |
| Active, but it's a different bank | Your DBT money is going to that bank | Check that account first. The money may already be there. |
| Inactive | Seeding was turned off or failed | Ask your bank to seed it again, or request it on BASE. |
| No bank shown | Aadhaar was never seeded | Get it seeded with the bank where you want the money. |`,
        content_hi: `| क्या दिख रहा है | मतलब | क्या करें |
|---|---|---|
| Active, और वही बैंक जो आप सोच रहे थे | सीडिंग ठीक है | दिक्कत कहीं और है, नीचे की लिस्ट देखें |
| Active, पर कोई दूसरा बैंक | DBT का पैसा उसी बैंक में जा रहा है | पहले वो खाता चेक करें, हो सकता है पैसा वहाँ आ चुका हो |
| Inactive | सीडिंग बंद हो गई या फेल हो गई | बैंक से दोबारा सीड करवाएँ, या BASE पर रिक्वेस्ट डालें |
| कोई बैंक नहीं दिख रहा | आधार कभी सीड ही नहीं हुआ | जिस बैंक में पैसा चाहिए, वहाँ सीडिंग करवाएँ |`
      },
      {
        heading_en: "Other reasons the money didn't arrive",
        heading_hi: 'पैसा न आने की बाकी वजहें',
        content_en: `If seeding looks fine, check these one by one.

**1. eKYC is pending on the scheme.** Schemes like [PM Kisan](/schemes/pm-kisan-samman-nidhi) require eKYC separately. Seeding being active doesn't mean your eKYC is done. Check on the scheme portal.

**2. Your name doesn't match.** If your name is spelled one way in Aadhaar and another way in your bank or scheme record, payments can fail. Small differences count, like a missing "Kumar" or a different spelling.

**3. The account is dormant or frozen.** If you haven't used the account for a long time, or your bank KYC has expired, the bank may reject incoming credits. Do a small deposit or withdrawal and ask the branch about re-KYC.

**4. The account was closed.** If the seeded account is closed, the money bounces back. You need to seed a working account.

**5. The scheme rejected your application.** This has nothing to do with the bank. It could be an eligibility check, land records not matching (common in PM Kisan), or a document problem. Check your beneficiary status on the scheme's own portal.

**6. The payment is still in process.** Government payments come in batches. If your neighbour got it today, yours may come in a few days. Wait about a week before you start running around. For PM Kisan, see our [latest installment status update](/updates/pm-kisan-installment-status).`,
        content_hi: `अगर सीडिंग ठीक है, तो ये बातें एक-एक करके चेक करें।

**1. योजना की eKYC बाकी है।** [PM किसान](/hi/schemes/pm-kisan-samman-nidhi) जैसी योजनाओं में eKYC अलग से करनी पड़ती है। सीडिंग Active होने का मतलब ये नहीं कि eKYC हो गई है। योजना के पोर्टल पर चेक करें।

**2. नाम मेल नहीं खा रहा।** अगर आधार में नाम एक तरह से लिखा है और बैंक या योजना के रिकॉर्ड में दूसरी तरह से, तो पेमेंट अटक सकता है। छोटा सा फर्क भी मायने रखता है, जैसे "कुमार" छूट जाना या स्पेलिंग अलग होना।

**3. खाता बंद पड़ा है या फ्रीज़ है।** अगर खाते में लंबे समय से लेन-देन नहीं हुआ, या बैंक की KYC पुरानी हो गई है, तो बैंक आने वाला पैसा लौटा सकता है। खाते में थोड़ा पैसा जमा करें या निकालें, और ब्रांच में री-KYC के बारे में पूछें।

**4. खाता बंद हो चुका है।** अगर सीड वाला खाता बंद है, तो पैसा वापस चला जाता है। आपको किसी चालू खाते में सीडिंग करवानी होगी।

**5. योजना ने आवेदन रिजेक्ट किया है।** इसका बैंक से कोई लेना-देना नहीं। पात्रता की जाँच, ज़मीन के रिकॉर्ड का मेल न खाना (PM किसान में आम है), या कागज़ों की दिक्कत हो सकती है। योजना के पोर्टल पर अपना लाभार्थी स्टेटस देखें।

**6. पेमेंट अभी प्रोसेस में है।** सरकारी पैसा बैच में आता है। पड़ोसी को आज मिला है तो आपको कुछ दिन बाद मिल सकता है। भाग-दौड़ शुरू करने से पहले करीब एक हफ्ता रुकें। PM किसान के लिए हमारा [किस्त स्टेटस का ताज़ा अपडेट](/hi/updates/pm-kisan-installment-status) देखें।`
      },
      {
        heading_en: 'How to fix seeding',
        heading_hi: 'सीडिंग कैसे ठीक करें',
        content_en: `**Option 1: At your bank branch.** This is the most reliable way. Take your Aadhaar card and passbook. Ask for "Aadhaar seeding for DBT" or the NPCI mapper consent form. Fill it in, sign it, and keep the acknowledgment slip. It usually takes a few working days to update.

**Option 2: Online through BASE.** On [npci.org.in](https://npci.org.in) → Consumer → BASE, you can request fresh seeding, move seeding to another account in the same bank, or move it to a different bank. Not every bank supports every option online. If yours doesn't, go to the branch.

**Option 3: India Post Payments Bank (IPPB).** If your bank keeps delaying, you can open an IPPB account through your local post office or postman. The account is opened with Aadhaar and is usually seeded for DBT at the same time. Many farmers have used this for PM Kisan.

After any change, wait a few days and check the status again on myAadhaar. Don't assume it's done until you see it there.`,
        content_hi: `**तरीका 1: बैंक ब्रांच में।** ये सबसे भरोसेमंद तरीका है। आधार कार्ड और पासबुक लेकर जाएँ। "DBT के लिए आधार सीडिंग" या NPCI मैपर का सहमति फॉर्म माँगें। फॉर्म भरें, साइन करें, और रसीद संभालकर रखें। अपडेट होने में आमतौर पर कुछ कामकाजी दिन लगते हैं।

**तरीका 2: BASE पर ऑनलाइन।** [npci.org.in](https://npci.org.in) → Consumer → BASE पर आप नई सीडिंग की रिक्वेस्ट डाल सकते हैं, उसी बैंक के दूसरे खाते में सीडिंग बदल सकते हैं, या किसी दूसरे बैंक में ले जा सकते हैं। हर बैंक हर ऑप्शन ऑनलाइन नहीं देता। अगर आपका बैंक नहीं देता, तो ब्रांच जाएँ।

**तरीका 3: इंडिया पोस्ट पेमेंट्स बैंक (IPPB)।** अगर आपका बैंक बार-बार टाल रहा है, तो पास के डाकघर या डाकिया से IPPB खाता खुलवा सकते हैं। ये खाता आधार से खुलता है और आमतौर पर उसी वक्त DBT के लिए सीड भी हो जाता है। PM किसान के लिए कई किसानों ने यही रास्ता अपनाया है।

कोई भी बदलाव करवाने के बाद कुछ दिन रुककर myAadhaar पर स्टेटस दोबारा चेक करें। जब तक वहाँ दिख न जाए, मान कर न चलें कि काम हो गया।`
      },
      {
        heading_en: 'Scheme by scheme: what else to check',
        heading_hi: 'योजना के हिसाब से और क्या चेक करें',
        content_en: `- **[PM Kisan](/schemes/pm-kisan-samman-nidhi):** Seeding active, eKYC done, and land records verified. Check "Know Your Status" on [pmkisan.gov.in](https://pmkisan.gov.in).
- **Pensions (old age, widow, disability):** Seeding active and annual life certificate submitted, if your state requires it.
- **[Scholarships](/schemes/national-scholarship-portal-nsp-guide):** Seeding should be on the student's own account, not a parent's. This is a common mistake.
- **LPG subsidy ([Ujjwala](/schemes/pm-ujjwala-yojana-free-gas-connection) and others):** Seeding active and your LPG connection linked with Aadhaar at your distributor.

Health cover under [Ayushman Bharat](/schemes/ayushman-bharat-pmjay-health-card) doesn't come as cash in your bank, so seeding doesn't affect it.`,
        content_hi: `- **[PM किसान](/hi/schemes/pm-kisan-samman-nidhi):** सीडिंग Active हो, eKYC पूरी हो, और ज़मीन के रिकॉर्ड वेरिफाई हों। [pmkisan.gov.in](https://pmkisan.gov.in) पर "Know Your Status" देखें।
- **पेंशन (वृद्धावस्था, विधवा, दिव्यांग):** सीडिंग Active हो, और अगर आपके राज्य में ज़रूरी है तो सालाना जीवन प्रमाण पत्र जमा हो।
- **[स्कॉलरशिप](/hi/schemes/national-scholarship-portal-nsp-guide):** सीडिंग छात्र के अपने खाते में होनी चाहिए, माता-पिता के खाते में नहीं। ये गलती बहुत होती है।
- **LPG सब्सिडी ([उज्ज्वला](/hi/schemes/pm-ujjwala-yojana-free-gas-connection) वगैरह):** सीडिंग Active हो और आपका गैस कनेक्शन डिस्ट्रीब्यूटर के पास आधार से जुड़ा हो।

[आयुष्मान भारत](/hi/schemes/ayushman-bharat-pmjay-health-card) का इलाज वाला कवर बैंक में पैसे की तरह नहीं आता, इसलिए उस पर सीडिंग का असर नहीं पड़ता।`
      },
      {
        heading_en: 'Before you go to anyone, keep these ready',
        heading_hi: 'किसी के पास जाने से पहले ये तैयार रखें',
        content_en: `- Aadhaar card and the mobile number registered with it
- Bank passbook of the account where you want the money
- Scheme registration number or beneficiary ID
- A screenshot of your Bank Seeding Status page

With these, one visit to the bank or CSC is usually enough instead of three.

**A word of caution:** Seeding status, eKYC and payment status are free to check on official sites. Nobody needs your OTP over the phone to "release" your installment. If someone asks for it, it's a fraud.`,
        content_hi: `- आधार कार्ड और उससे जुड़ा मोबाइल नंबर
- उस खाते की पासबुक जिसमें पैसा चाहिए
- योजना का रजिस्ट्रेशन नंबर या लाभार्थी ID
- Bank Seeding Status पेज का स्क्रीनशॉट

ये सब साथ हो तो बैंक या CSC के तीन चक्कर की जगह एक में काम हो जाता है।

**ध्यान रखें:** सीडिंग स्टेटस, eKYC और पेमेंट स्टेटस ऑफिशियल वेबसाइट पर मुफ्त में चेक होते हैं। आपकी किस्त "रिलीज़" करवाने के लिए किसी को फोन पर आपका OTP नहीं चाहिए। अगर कोई माँगे, तो वो धोखाधड़ी है।`
      }
    ],
    faqs_en: [
      {
        q: 'Can my Aadhaar be seeded to two bank accounts for DBT?',
        a: 'No. For DBT, the NPCI mapper holds only one bank per Aadhaar. The most recent seeding replaces the old one.'
      },
      {
        q: 'I opened a new bank account. Will my scheme money go there now?',
        a: 'Only if the new bank seeded your Aadhaar with NPCI. Check Bank Seeding Status on myAadhaar to see which bank is active.'
      },
      {
        q: 'How long does seeding take after I submit the form?',
        a: 'Usually a few working days, but it depends on the bank. Check the status again after about a week.'
      },
      {
        q: 'Can I check seeding status without the registered mobile number?',
        a: 'Not online, because you need the OTP. Your bank branch can check it for you.'
      },
      {
        q: 'My status is active, but I still didn\'t get the money. What now?',
        a: 'Check eKYC, name match and the account status, then look at your beneficiary status on the scheme portal. Most remaining cases come from the scheme side.'
      },
      {
        q: 'Is there a fee for Aadhaar seeding?',
        a: 'Banks generally don\'t charge for seeding your Aadhaar. If someone asks for money to "do seeding", confirm with your branch first.'
      }
    ],
    faqs_hi: [
      {
        q: 'क्या DBT के लिए आधार दो बैंक खातों में सीड हो सकता है?',
        a: 'नहीं। DBT के लिए NPCI मैपर में एक आधार पर एक ही बैंक रहता है। जो सीडिंग सबसे आखिर में हुई, वही पुरानी को हटा देती है।'
      },
      {
        q: 'मैंने नया बैंक खाता खुलवाया है। क्या अब योजना का पैसा उसमें आएगा?',
        a: 'तभी, जब नए बैंक ने आपका आधार NPCI में सीड किया हो। myAadhaar पर Bank Seeding Status देखकर पता करें कि कौन सा बैंक Active है।'
      },
      {
        q: 'फॉर्म जमा करने के बाद सीडिंग में कितना समय लगता है?',
        a: 'आमतौर पर कुछ कामकाजी दिन, पर ये बैंक पर निर्भर करता है। करीब एक हफ्ते बाद स्टेटस दोबारा चेक करें।'
      },
      {
        q: 'क्या आधार वाले मोबाइल नंबर के बिना सीडिंग स्टेटस चेक हो सकता है?',
        a: 'ऑनलाइन नहीं, क्योंकि OTP चाहिए। आपकी बैंक ब्रांच ये आपके लिए चेक कर सकती है।'
      },
      {
        q: 'स्टेटस Active है, फिर भी पैसा नहीं आया। अब क्या करूँ?',
        a: 'eKYC, नाम का मिलान और खाते का स्टेटस चेक करें, फिर योजना के पोर्टल पर लाभार्थी स्टेटस देखें। बाकी ज़्यादातर मामले योजना की तरफ से अटके होते हैं।'
      },
      {
        q: 'क्या आधार सीडिंग के लिए कोई फीस लगती है?',
        a: 'बैंक आमतौर पर आधार सीडिंग का पैसा नहीं लेते। अगर कोई "सीडिंग करने" के पैसे माँगे, तो पहले अपनी ब्रांच से पूछ लें।'
      }
    ]
  },
  {
    id: 'bank-account-aadhaar-npci-link-dbt-status-check-online',
    slug: 'bank-account-aadhaar-npci-link-dbt-status-check-online',
    title_en: 'How to Link Aadhaar NPCI / DBT with Bank Account: Step-by-Step Guide, Form PDF & Status Check',
    title_hi: 'बैंक खाते में आधार NPCI / DBT लिंक कैसे करें? ऑनलाइन स्टेटस चेक, ऑफलाइन फॉर्म व समाधान',
    seoTitle_en: 'Link Aadhaar NPCI / DBT with Bank Account: Form & Status',
    seoTitle_hi: 'बैंक खाते में आधार NPCI / DBT लिंक करें: फॉर्म व स्टेटस',
    category: 'problem-solution',
    categoryLabel_en: 'Fix Errors & Solutions',
    categoryLabel_hi: 'समस्या व समाधान',
    publishedDate: 'November 13, 2026',
    updatedDate: 'November 13, 2026',
    lastVerified: 'November 13, 2026',
    readTime_en: '6 min read',
    readTime_hi: '6 मिनट पढ़ें',
    summary_en: 'Complete citizen guide on how to link your bank account with Aadhaar NPCI mapper for Direct Benefit Transfer (DBT). Resolve PM Kisan, Ladli Behna, Maiya Samman, and scholarship payment failures with step-by-step online status check and offline mandate form.',
    summary_hi: 'सरकारी योजनाओं (पीएम किसान, लाड़ली बहना, मंईयां सम्मान, छात्रवृत्ति) का पैसा बैंक खाते में न आने का 90% कारण "Aadhaar NPCI Link" न होना होता है। जानिए बैंक खाते में आधार डीबीटी कैसे लिंक करें, ऑनलाइन स्टेटस कैसे जांचें और रिजेक्शन को 24 घंटे में कैसे ठीक करें।',
    metaDescription_en: '✅ Bank Account Aadhaar NPCI Link & DBT Status Check 2026: Resolve DBT payment pending or failure. How to link bank account with NPCI mapper online & offline form.',
    metaDescription_hi: '✅ बैंक खाते में आधार NPCI / DBT लिंक कैसे करें? जानिए ऑनलाइन स्टेटस चेक करने का तरीका, आधार सीडिंग फॉर्म और डीबीटी पेमेंट रिजेक्शन का 24 घंटे में समाधान।',
    keywords: [
      'bank account me aadhar npci link kaise kare',
      'npci aadhar link bank account status check',
      'dbt link bank account status',
      'aadhaar npci seeding form pdf download',
      'pm kisan dbt not enabled problem solution',
      'bank account aadhar card link online',
      'myaadhaar uidai bank seeding status',
      'how to link aadhar with npci mapper',
      'बैंक खाते में आधार एनपीसीआई लिंक कैसे करें',
      'डीबीटी एक्टिव कैसे करें',
      'आधार बैंक सीडिंग स्टेटस चेक ऑनलाइन'
    ],
    bannerImage: '/images/articles/bank-account-aadhaar-npci-link-dbt-guide.webp',
    problemHighlight_en: 'Why is government scheme money not credited despite an approved application? Because having an Aadhaar linked for bank KYC is NOT the same as NPCI Seeding for government DBT transfers.',
    problemHighlight_hi: 'योजना में नाम स्वीकृत होने के बाद भी किस्त खाते में क्यों नहीं आती? क्योंकि बैंक में सिर्फ आधार देना (KYC) और सरकारी डीबीटी के लिए NPCI मैपर में खाता सीड होना—दोनों बिल्कुल अलग प्रक्रियाएं हैं।',
    solutionSummary_en: 'Check your active status in 1 minute on myaadhaar.uidai.gov.in. If inactive, submit the 1-page Aadhaar Seeding Mandate at your bank or open an instant IPPB (India Post Payments Bank) account for 24-hour DBT activation.',
    solutionSummary_hi: 'myaadhaar.uidai.gov.in पर 1 मिनट में बैंक सीडिंग स्टेटस चेक करें। यदि इनएक्टिव है, तो बैंक में 1 पेज का आधार सीडिंग फॉर्म जमा करें अथवा पोस्ट ऑफिस (IPPB) में 10 मिनट में डीबीटी खाता खुलवाएं।',
    sections: [
      {
        heading_en: '1. What is the Difference Between Aadhaar Linking and NPCI DBT Seeding?',
        heading_hi: '1. आधार लिंकिंग और आधार NPCI सीडिंग में क्या बड़ा अंतर है?',
        content_en: `Many citizens believe that because their bank passbook shows their Aadhaar number, they are ready to receive government scheme benefits. This is a common misconception:

1. **Aadhaar Linking (KYC):** This merely verifies your identity with the bank for account operations and cash withdrawals.
2. **NPCI DBT Seeding (Aadhaar Payment Bridge):** This links your bank account to the National Payments Corporation of India (NPCI) central server. Whenever the Central or State Government sends funds via DBT (Direct Benefit Transfer) using your Aadhaar number, the money automatically flows into the specific bank account mapped on the NPCI server.

*Rule:* You can link Aadhaar for KYC in multiple bank accounts, but **only ONE bank account can be NPCI-seeded for DBT benefits** at any given time.`,
        content_hi: `लाखों नागरिक यह समझते हैं कि उनके बैंक खाते में आधार जुड़ा हुआ है (या वे आधार से अंगूठा लगाकर पैसे निकाल लेते हैं), तो उन्हें सरकारी योजनाओं का पैसा मिल जाएगा। यहीं सबसे बड़ी चूक होती है:

1. **आधार लिंकिंग (KYC):** यह सिर्फ बैंक खाते की पहचान सत्यापित करने के लिए होता है ताकि आपका खाता चालू रहे।
2. **आधार NPCI सीडिंग (DBT):** यह आपके खाते को भारतीय राष्ट्रीय भुगतान निगम (NPCI) के केंद्रीय सर्वर से जोड़ता है। जब भी केंद्र या राज्य सरकार आधार नंबर डालकर डीबीटी का पैसा भेजती है, तो पैसा सीधे उसी खाते में जाता है जो NPCI सर्वर पर मैप होता है।

*महत्वपूर्ण नियम:* आधार कार्ड कई बैंक खातों में लिंक हो सकता है, लेकिन **सरकारी डीबीटी के लिए पूरे देश में सिर्फ एक ही बैंक खाता NPCI से सीड हो सकता है।**`
      },
      {
        heading_en: '2. How to Check Your Bank Aadhaar NPCI Link Status Online (Step-by-Step)',
        heading_hi: '2. आपका खाता NPCI से लिंक है या नहीं? ऑनलाइन स्टेटस कैसे चेक करें (स्टेप-बाय-स्टेप)',
        content_en: `You can verify which bank account is currently receiving your DBT installments directly on the official UIDAI portal:

1. Visit the official portal: **myaadhaar.uidai.gov.in**.
2. Click on **"Login"** and enter your 12-digit Aadhaar number and captcha.
3. Enter the 6-digit OTP sent to your Aadhaar-registered mobile number.
4. On the user dashboard, locate and click on **"Bank Seeding Status"**.
5. The screen will instantly display:
   - **Bank Name:** The name of the bank currently mapped for DBT.
   - **Bank Seeding Status:** Active (Green) or Inactive.
   - **Last Updated Date:** Date on which the seeding was processed.

*Troubleshooting:* If it displays "No Bank Linked" or "Inactive", government scheme payments will automatically fail. Follow the steps below immediately.`,
        content_hi: `आपका कौन सा बैंक खाता डीबीटी के लिए सक्रिय है, यह आप 1 मिनट में यूआईडीएआई (UIDAI) के आधिकारिक पोर्टल से जांच सकते हैं:

1. आधिकारिक पोर्टल **myaadhaar.uidai.gov.in** पर जाएं।
2. **"Login"** बटन पर क्लिक करें और अपना 12 अंकों का आधार नंबर व कैप्चा भरें।
3. आधार से जुड़े मोबाइल पर आया 6 अंकों का ओटीपी दर्ज करके लॉगिन करें।
4. डैशबोर्ड पर **"Bank Seeding Status" (बैंक सीडिंग स्थिति)** विकल्प पर क्लिक करें।
5. स्क्रीन पर तुरंत विवरण आ जाएगा:
   - **Bank Name:** जिस बैंक में आपका डीबीटी पैसा जाएगा (उदा. SBI, PNB, BoB, आदि)।
   - **Bank Seeding Status:** Active (सक्रिय - हरा रंग) अथवा Inactive।
   - **Last Updated Date:** सीडिंग होने की अंतिम तारीख।

*नोट:* यदि स्टेटस "Inactive" या "No Bank Found" दिखता है, तो किसी भी योजना का पैसा आपके खाते में नहीं आ पाएगा। तुरंत नीचे दिया गया समाधान करें।`
      },
      {
        heading_en: '3. How to Link NPCI Offline at Your Bank Branch (Form Guide)',
        heading_hi: '3. बैंक शाखा में जाकर NPCI कैसे लिंक कराएं? (ऑफलाइन फॉर्म भरने की विधि)',
        content_en: `If your status is inactive or you want to change your DBT bank account:

1. Visit the home branch of the bank where you hold an active savings account.
2. Ask the helpdesk or counter officer for the **"Application for Linking / Seeding Aadhaar Number and Receiving DBT Benefits into Bank Account (NPCI Mandate Form)"**.
3. Fill in your Name, Account Number, and 12-digit Aadhaar number.
4. Tick the checkbox: *"I wish to seed my account with NPCI mapper for receiving DBT benefits directly."*
5. Attach a self-attested photocopy of your Aadhaar card and the first page of your bank passbook.
6. Submit the form and demand an acknowledgment slip / seal.
7. Banks typically update the NPCI server within **2 to 3 working days**.`,
        content_hi: `यदि आपका स्टेटस इनएक्टिव है या आप अपना डीबीटी खाता बदलना चाहते हैं:

1. अपने उस बैंक की शाखा में जाएं जहां आपका बचत खाता चालू है।
2. काउंटर से **"Aadhaar NPCI Seeding / DBT Mandate Form"** प्राप्त करें (यह सभी बैंकों में निशुल्क उपलब्ध होता है)।
3. फॉर्म में अपना नाम, बैंक खाता संख्या और 12 अंकों का आधार नंबर भरें।
4. विकल्प पर टिक करें: *"मैं अपने इस खाते को NPCI मैपर में डीबीटी लाभ प्राप्त करने हेतु सीड करना चाहता/चाहती हूँ।"*
5. फॉर्म के साथ अपने आधार कार्ड की स्व-हस्ताक्षरित फोटोकॉपी और पासबुक के पहले पन्ने की प्रति संलग्न करें।
6. बैंक अधिकारी को फॉर्म जमा करें और रसीद (पावती) अवश्य लें।
7. बैंक द्वारा सामान्यतः **2 से 3 कार्यदिवसों** के भीतर NPCI सर्वर पर आपका खाता मैप कर दिया जाता है।`
      },
      {
        heading_en: '4. The Fastest 10-Minute Alternative: Open an IPPB DBT Account',
        heading_hi: '4. सबसे तेज 10 मिनट का समाधान: डाकघर (IPPB) में डीबीटी खाता खुलवाएं',
        content_en: `If your commercial or regional rural bank is taking weeks, refusing assistance, or repeatedly failing to update the NPCI mapper, there is an official guaranteed solution:

Visit your local Post Office or meet the local Gramin Dak Sevak (Postman) with your Aadhaar card and smartphone.
Open an **India Post Payments Bank (IPPB) Premium / Savings Account** using paperless biometric fingerprint authentication.
During account opening, explicitly instruct the postman/officer to select: **"Agree to receive DBT into this IPPB account."**
Because IPPB uses a real-time digital API directly integrated with NPCI, the DBT mapping is completed within **24 to 48 hours**. Millions of farmers and women beneficiaries have used this method to instantly restore blocked PM-Kisan and Ladli Behna payments.`,
        content_hi: `यदि आपका स्थानीय बैंक टालमटोल कर रहा है, फॉर्म जमा करने के बाद भी हफ्तों तक लिंक नहीं कर रहा, तो इसका सबसे तेज व सरकारी समाधान यह है:

अपने नजदीकी डाकघर (Post Office) जाएं या अपने गांव/मोहल्ले के डाकिया (Gramin Dak Sevak) से मिलें।
सिर्फ आधार कार्ड और मोबाइल से बायोमेट्रिक (अंगूठा लगाकर) 10 मिनट में **इंडिया पोस्ट पेमेंट्स बैंक (IPPB)** का बचत खाता खुलवाएं।
खाता खुलवाते समय डाकिया से कहें कि **"डीबीटी (DBT) इसी खाते में आना चाहिए"** का विकल्प चुनें।
IPPB का सीधा डिजिटल कनेक्शन NPCI सर्वर से होने के कारण मात्र **24 से 48 घंटे के भीतर** आपका डीबीटी सक्रिय हो जाता है। देश भर के करोड़ों किसानों और लाड़ली बहनों ने इस तरीके से अपनी रुकी हुई किस्तों को चालू कराया है।`
      }
    ],
    steps_en: [
      'Check current status on myaadhaar.uidai.gov.in under "Bank Seeding Status".',
      'If Inactive, download or collect the NPCI Aadhaar Seeding Mandate Form from your bank.',
      'Submit the completed form along with self-attested Aadhaar photocopy at your bank branch.',
      'Demand an acknowledgment seal/receipt from the branch officer.',
      'Re-check myaadhaar.uidai.gov.in after 48-72 hours to verify that the status has changed to green "Active".',
      'If the bank delays, open an instant IPPB DBT account at your local post office for 24-hour resolution.'
    ],
    steps_hi: [
      'myaadhaar.uidai.gov.in पर जाकर "Bank Seeding Status" में अपनी वर्तमान स्थिति जांचें।',
      'यदि स्थिति इनएक्टिव है, तो अपने बैंक से आधार एनपीसीआई सीडिंग फॉर्म लें।',
      'फॉर्म भरकर आधार कार्ड की फोटोकॉपी के साथ बैंक शाखा में जमा करें।',
      'बैंक कर्मचारी से फॉर्म जमा करने की मुहर लगी पावती (Acknowledgment Slip) अवश्य प्राप्त करें।',
      '48 से 72 घंटे बाद myaadhaar पोर्टल पर दोबारा स्थिति जांचें कि हरा "Active" दिख रहा है या नहीं।',
      'यदि बैंक में देरी हो, तो तुरंत डाकघर (IPPB) में नया खाता खुलवाकर 24 घंटे में डीबीटी चालू करवाएं।'
    ],
    faqs_en: [
      {
        q: 'Can I have NPCI DBT linked in two bank accounts at the same time?',
        a: 'No. While your Aadhaar can be linked to multiple bank accounts for KYC, the central NPCI mapper allows only ONE designated bank account to receive government DBT payments at a time. The latest seeded bank account automatically overrides earlier mappings.'
      },
      {
        q: 'How many days does it take for bank account NPCI linking to reflect on government scheme portals?',
        a: 'Once the bank updates the NPCI mapper (24–72 hours), it typically takes 3 to 7 days to synchronize across scheme-specific databases like PM-KISAN (PFMS), NSP, or State Social Welfare portals.'
      },
      {
        q: 'Why does PM Kisan show "Aadhaar Bank Account Status: No" even after submitting bank form?',
        a: 'This occurs when the bank updated Aadhaar for KYC only but forgot to check the NPCI DBT flag in their core banking system. Request the bank branch to specifically perform "NPCI Mapping / PFMS Seeding" or open an IPPB DBT account.'
      }
    ],
    faqs_hi: [
      {
        q: 'क्या एक साथ दो बैंक खातों में आधार NPCI लिंक हो सकता है?',
        a: 'नहीं। आधार कार्ड कई खातों में सामान्य केवाईसी के लिए जुड़ सकता है, लेकिन सरकारी डीबीटी के लिए पूरे देश में सिर्फ एक ही खाता NPCI से लिंक हो सकता है। नए खाते में सीडिंग कराते ही पुराना खाता स्वतः हट जाता है।'
      },
      {
        q: 'बैंक में फॉर्म जमा करने के कितने दिन बाद डीबीटी सक्रिय होता है?',
        a: 'बैंक द्वारा फॉर्म प्रोसेस करने के 24 से 72 घंटे के भीतर NPCI सर्वर पर खाता अपडेट हो जाता है। इसके बाद पीएम किसान या राज्य सरकार के पोर्टल पर हरा "Active" दिखने में 3 से 7 दिन लग सकते हैं।'
      },
      {
        q: 'पीएम किसान या मंईयां सम्मान में "DBT Not Active" क्यों आता है?',
        a: 'यह तब होता है जब बैंक ने सिर्फ सामान्य केवाईसी कर दी हो और एनपीसीआई मैपर में टिक न लगाया हो। बैंक जाकर स्पष्ट कहें कि "NPCI मैपर में डीबीटी सीडिंग" करनी है।'
      }
    ],
    officialLinks: [
      {
        title_en: 'UIDAI Official MyAadhaar Portal (Check Bank Seeding Status)',
        title_hi: 'यूआईडीएआई MyAadhaar पोर्टल (बैंक सीडिंग स्टेटस चेक करें)',
        url: 'https://myaadhaar.uidai.gov.in'
      },
      {
        title_en: 'NPCI Official Consumer Aadhaar Mapper Directory',
        title_hi: 'एनपीसीआई आधिकारिक आधार मैपर जानकारी',
        url: 'https://www.npci.org.in'
      },
      {
        title_en: 'India Post Payments Bank (IPPB) DBT Account Services',
        title_hi: 'इंडिया पोस्ट पेमेंट्स बैंक (IPPB) डीबीटी खाता सेवा',
        url: 'https://www.ippbonline.com'
      }
    ],
    downloadablePdfs: [
      {
        title_en: 'Official Aadhaar NPCI Seeding Mandate Form (Annexure-I)',
        title_hi: 'आधिकारिक आधार NPCI सीडिंग सहमति फॉर्म (Annexure-I PDF)',
        description_en: 'Standard 1-page bank consent and mandate form issued by DBT Bharat / NPCI for submission at any bank branch (SBI, PNB, BOB, Gramin Bank) with bank acknowledgement receipt.',
        description_hi: 'डीबीटी भारत एवं एनपीसीआई द्वारा जारी आधिकारिक 1-पेज का बैंक सहमति फॉर्म, जिसे भरकर बैंक शाखा में जमा करना होता है। इसमें बैंक की मुहर वाली पावती रसीद शामिल है।',
        fileSize: '265 KB',
        fileUrl: '/downloads/aadhaar-npci-bank-seeding-mandate-form.pdf',
        isOfficialGovt: true,
        officialSourceLabel: 'DBT Bharat (Government of India) & NPCI'
      }
    ]
  },
  {
    id: 'jharkhand-government-schemes-list-pdf-download',
    slug: 'jharkhand-government-schemes-list-pdf-download',
    title_en: 'Jharkhand Government Schemes List 2026: Amount, Eligibility & How to Apply',
    title_hi: 'झारखंड सरकारी योजना लिस्ट 2026: कितना पैसा, कौन पात्र, आवेदन कैसे करें',
    seoTitle_en: 'Jharkhand Government Schemes List 2026: Amount, Eligibility & How to Apply',
    seoTitle_hi: 'झारखंड सरकारी योजना लिस्ट 2026: कितना पैसा, कौन पात्र, आवेदन कैसे करें',
    lastChecked_en: 'Last checked: December 18, 2026',
    lastChecked_hi: 'आखिरी बार जाँचा गया: 18 दिसंबर 2026',
    category: 'how-to',
    categoryLabel_en: 'Schemes',
    categoryLabel_hi: 'योजनाएं',
    publishedDate: 'November 13, 2026',
    updatedDate: 'December 18, 2026',
    lastVerified: 'December 18, 2026',
    readTime_en: '9 min read',
    readTime_hi: '9 मिनट पढ़ें',
    bannerImage: '/images/articles/jharkhand-government-schemes-list.jpg',
    summary_en: 'Jharkhand government schemes in one place, with the amount, who can apply, the documents to carry and the official portal for each: Maiya Samman ₹2,500 a month, Abua Awas ₹2 lakh, Sarvjan Pension ₹1,000 a month, Guruji Student Credit Card up to ₹15 lakh, Krishi Rin Mafi up to ₹2 lakh, and more. Every fact is checked against the official portal.',
    summary_hi: 'झारखंड सरकार की योजनाएँ एक जगह, हर एक की राशि, पात्रता, दस्तावेज़ और आधिकारिक पोर्टल के साथ: मंईयां सम्मान ₹2,500 प्रति माह, अबुआ आवास ₹2 लाख, सर्वजन पेंशन ₹1,000 प्रति माह, गुरुजी स्टूडेंट क्रेडिट कार्ड ₹15 लाख तक, कृषि ऋण माफी ₹2 लाख तक, और भी। हर जानकारी आधिकारिक पोर्टल से जाँची गई है।',
    metaDescription_en: 'Jharkhand government schemes list 2026: Maiya Samman ₹2,500/month, Abua Awas ₹2 lakh, Sarvjan Pension ₹1,000, Guruji loan up to ₹15 lakh. Eligibility, documents and official portals.',
    metaDescription_hi: 'झारखंड सरकारी योजना लिस्ट 2026: मंईयां सम्मान ₹2,500/माह, अबुआ आवास ₹2 लाख, सर्वजन पेंशन ₹1,000, गुरुजी लोन ₹15 लाख तक। पात्रता, दस्तावेज़ और आधिकारिक पोर्टल।',
    keywords: [
      'jharkhand government schemes',
      'maiya samman yojana jharkhand',
      'abua awas yojana jharkhand',
      'sarvjan pension yojana jharkhand',
      'guruji student credit card jharkhand',
      'krishi rin mafi yojana jharkhand',
      'birsa fasal bima yojana jharkhand',
      'savitribai phule kishori samriddhi yojana',
      'mukhyamantri kanyadan yojana jharkhand',
      'green ration card jharkhand',
      'ekalyan jharkhand scholarship',
      'jharsewa jharkhand',
      'झारखंड सरकारी योजना लिस्ट',
      'मंईयां सम्मान योजना झारखंड',
      'अबुआ आवास योजना झारखंड',
      'सर्वजन पेंशन योजना झारखंड',
      'गुरुजी स्टूडेंट क्रेडिट कार्ड योजना'
    ],
    sections: [],
    faqs_en: [
      {
        q: 'Where do I get a residential, caste or income certificate?',
        a: 'From jharsewa.jharkhand.gov.in, or from your nearest Pragya Kendra. You can track the application on the same portal with the reference number on your receipt.'
      },
      {
        q: 'How much loan can a student get under the Guruji Student Credit Card?',
        a: "Up to ₹15 lakh, without collateral. After the state's interest support the rate works out to 4 per cent, or 3 per cent if you pay the interest during your study period."
      },
      {
        q: 'What is the age limit for the Guruji Student Credit Card?',
        a: 'You must not be more than 40 years old on the date you apply.'
      },
      {
        q: 'My college is not in the Guruji Student Credit Card list. What now?',
        a: 'If your college meets the criteria, the portal asks you to email its accreditation certificate or ranking proof to highereducationjharkhand@gmail.com, with a copy to nepdhte.jharkhand@gmail.com.'
      },
      {
        q: 'Who can apply for Maiya Samman Yojana?',
        a: 'A woman who lives in Jharkhand, has completed 18 years and is under 50 at the time of applying, has an Aadhaar card and an Aadhaar-linked single bank account, and whose family holds a yellow, pink, white K-Oil or green ration card.'
      },
      {
        q: 'The scheme says payment is done but my account is empty. What do I do?',
        a: 'Check which bank account your Aadhaar is seeded with for DBT. If it points to an old or closed account, the payment will not reach you even when the scheme shows it as paid.'
      },
      {
        q: 'How much pension does Sarvjan Pension Yojana pay and who is eligible?',
        a: '₹1,000 a month, paid into the bank account by DBT. It covers residents aged 60 or above, destitute women aged 18 or above, single women aged 45 or above, persons with 40% or more disability, and people living with HIV/AIDS. The applicant or spouse must not be a government employee or pensioner, and the family must not pay income tax.'
      },
      {
        q: 'How much does Mukhyamantri Kanyadan Yojana give?',
        a: '₹30,000, paid once into the bride\'s bank account. The bride must be 18 or older and the groom 21 or older on the marriage date. Apply at the CDPO or Block office within one year of the marriage.'
      },
      {
        q: 'How much does Savitribai Phule Kishori Samriddhi Yojana pay in total?',
        a: 'Up to ₹40,000 from Class 8 to Class 12: ₹2,500 each in Class 8 and 9, ₹5,000 each in Class 10, 11 and 12, and a one-time ₹20,000 when the girl is 18 to 19.'
      },
      {
        q: 'How much does Abua Awas Yojana give?',
        a: '₹2,00,000 to build a three-room pucca house with a kitchen of about 31 square metres, plus up to 95 days of unskilled wages under MGNREGA. The money comes in instalments as the house is built.'
      }
    ],
    faqs_hi: [
      {
        q: 'आवासीय, जाति और आय प्रमाण पत्र कहाँ से बनेगा?',
        a: 'jharsewa.jharkhand.gov.in से, या अपने नज़दीकी प्रज्ञा केंद्र से। रसीद पर लिखे रेफरेंस नंबर से उसी पोर्टल पर स्थिति भी देख सकते हैं।'
      },
      {
        q: 'गुरुजी स्टूडेंट क्रेडिट कार्ड में कितना ऋण मिलता है?',
        a: '₹15 लाख तक, बिना कुछ गिरवी रखे। राज्य सरकार की ब्याज सहायता के बाद दर 4 प्रतिशत बैठती है, और पढ़ाई के दौरान ब्याज भरने पर 3 प्रतिशत।'
      },
      {
        q: 'गुरुजी स्टूडेंट क्रेडिट कार्ड के लिए उम्र सीमा क्या है?',
        a: 'आवेदन की तारीख को उम्र 40 वर्ष से अधिक नहीं होनी चाहिए।'
      },
      {
        q: 'मेरा कॉलेज गुरुजी स्टूडेंट क्रेडिट कार्ड की सूची में नहीं है, अब क्या करूँ?',
        a: 'अगर आपका कॉलेज शर्तें पूरी करता है, तो पोर्टल के अनुसार उसका मान्यता प्रमाण पत्र या रैंकिंग प्रमाण highereducationjharkhand@gmail.com पर, और कॉपी nepdhte.jharkhand@gmail.com पर भेजें।'
      },
      {
        q: 'मंईयां सम्मान योजना के लिए कौन आवेदन कर सकता है?',
        a: 'वह महिला जो झारखंड की निवासी हो, आवेदन के समय 18 वर्ष पूरे कर चुकी हो और 50 वर्ष से कम उम्र की हो, जिसके पास आधार कार्ड और आधार लिंक्ड सिंगल बैंक खाता हो, और जिसका परिवार पीला, गुलाबी, सफेद K-Oil या हरा राशन कार्ड रखता हो।'
      },
      {
        q: 'योजना में भुगतान दिख रहा है पर खाते में पैसा नहीं आया, क्या करें?',
        a: 'देखें कि DBT के लिए आपका आधार किस बैंक खाते से सीड है। अगर वह पुराने या बंद खाते की ओर है, तो योजना में "भुगतान हो गया" दिखने पर भी पैसा आप तक नहीं पहुँचेगा।'
      },
      {
        q: 'सर्वजन पेंशन योजना में कितनी पेंशन मिलती है और कौन पात्र है?',
        a: '₹1,000 प्रति माह, जो DBT से बैंक खाते में आती है। इसमें 60 वर्ष या अधिक उम्र के निवासी, 18 वर्ष या अधिक की निराश्रित महिलाएँ, 45 वर्ष या अधिक की एकल महिलाएँ, 40 प्रतिशत या अधिक दिव्यांगता वाले व्यक्ति और HIV/AIDS पीड़ित लोग शामिल हैं। आवेदक या जीवनसाथी सरकारी कर्मचारी या पेंशनभोगी न हो, और परिवार आयकर न देता हो।'
      },
      {
        q: 'मुख्यमंत्री कन्यादान योजना में कितना पैसा मिलता है?',
        a: '₹30,000, जो एक बार वधू के बैंक खाते में दिया जाता है। शादी की तारीख को वधू की उम्र 18 वर्ष या अधिक और वर की 21 वर्ष या अधिक होनी चाहिए। शादी के एक साल के भीतर CDPO या प्रखंड कार्यालय में आवेदन करें।'
      },
      {
        q: 'सावित्रीबाई फुले किशोरी समृद्धि योजना में कुल कितना पैसा मिलता है?',
        a: 'कक्षा 8 से 12 तक कुल ₹40,000 तक: कक्षा 8 और 9 में ₹2,500-₹2,500, कक्षा 10, 11 और 12 में ₹5,000-₹5,000-₹5,000, और 18 से 19 साल की उम्र में एक बार ₹20,000।'
      },
      {
        q: 'अबुआ आवास योजना में कितना पैसा मिलता है?',
        a: 'तीन कमरे और रसोई वाला लगभग 31 वर्ग मीटर का पक्का घर बनाने के लिए ₹2,00,000, और MGNREGA के तहत 95 दिन तक की अकुशल मज़दूरी। पैसा घर बनने के साथ किस्तों में दिया जाता है।'
      }
    ],
    relatedStateId: 'jharkhand',
  },
  {
    id: 'ayushman-card-status-check-download-online',
    slug: 'ayushman-card-status-check-download-online',
    title_en: 'Ayushman Card Status Check & PDF Download (Aadhaar)',
    title_hi: 'आयुष्मान कार्ड स्टेटस चेक और आधार से PDF डाउनलोड',
    category: 'status-guide',
    categoryLabel_en: 'Status & Download',
    categoryLabel_hi: 'स्टेटस व डाउनलोड',
    publishedDate: 'November 18, 2026',
    updatedDate: 'November 18, 2026',
    lastVerified: 'November 18, 2026',
    readTime_en: '5 min read',
    readTime_hi: '5 मिनट पढ़ें',
    summary_en: 'Step-by-step citizen guide to check your Ayushman Card and Ayushman Vay Vandana Card application status online using your Aadhaar number at beneficiary.nha.gov.in and download the verified PDF card.',
    summary_hi: 'beneficiary.nha.gov.in पोर्टल पर आधार नंबर से आयुष्मान भारत व 70+ वय वंदना कार्ड का स्टेटस ऑनलाइन चेक करने और अप्रूव्ड गोल्डन कार्ड पीडीएफ डाउनलोड करने की पूरी प्रक्रिया।',
    metaDescription_en: 'How to check your Ayushman card or Vay Vandana status and download the PDF using your Aadhaar number at beneficiary.nha.gov.in. National helpline: 14555.',
    metaDescription_hi: 'beneficiary.nha.gov.in पर आधार नंबर से आयुष्मान भारत व वय वंदना कार्ड का स्टेटस चेक करें और ओरिजिनल PDF डाउनलोड करें। हेल्पलाइन 14555 पर संपर्क करें।',
    keywords: [
      'ayushman vay vandana card status check',
      'ayushman card status check',
      'ayushman card download aadhaar number se',
      'ayushman card pdf download',
      'ayushman card application status kaise dekhe',
      'ayushman card download online',
      'beneficiary nha gov in card status'
    ],
    bannerImage: '/images/articles/ayushman-card-status-check-download-online.webp',
    problemHighlight_en: 'Many applicants apply for Ayushman Card or 70+ Vay Vandana Card but do not know how to track whether their e-KYC was approved by the State Health Authority or how to save the final PDF card.',
    problemHighlight_hi: 'कई नागरिक व 70+ बुजुर्ग आयुष्मान या वय वंदना कार्ड हेतु आवेदन करने के बाद यह नहीं जान पाते कि उनका कार्ड अप्रूव हुआ या पेंडिंग है, और मूल डिजिटल कार्ड कैसे डाउनलोड करें।',
    solutionSummary_en: 'Log in to beneficiary.nha.gov.in with mobile OTP, search by Aadhaar number, verify your card status badge (Approved / Pending / Action Required), and click the download icon to save the verified PDF card.',
    solutionSummary_hi: 'beneficiary.nha.gov.in पर मोबाइल ओटीपी से लॉगिन करें, आधार नंबर से सर्च कर स्टेटस (Approved / Pending) देखें और डाउनलोड आइकन पर क्लिक कर ओरिजिनल पीडीएफ कार्ड सेव करें।',
    sections: [
      {
        heading_en: 'Official Portal for Ayushman Card Status Check & Download',
        heading_hi: 'आयुष्मान कार्ड स्टेटस चेक और डाउनलोड का आधिकारिक पोर्टल',
        content_en: 'The National Health Authority (NHA) operates the unified Beneficiary Portal at beneficiary.nha.gov.in for both general Ayushman Bharat PM-JAY and the newly launched Ayushman Vay Vandana Card for senior citizens aged 70+. You do not need to visit any government office or cyber cafe to check whether your card is generated; the entire verification and PDF download process is free and accessible on any smartphone or computer.',
        content_hi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA) द्वारा सामान्य आयुष्मान भारत (PM-JAY) और 70+ वरिष्ठ नागरिकों के "आयुष्मान वय वंदना कार्ड" दोनों के लिए साझा आधिकारिक पोर्टल beneficiary.nha.gov.in संचालित किया जाता है। कार्ड बना या नहीं, यह जांचने के लिए किसी ब्लॉक या सरकारी कार्यालय जाने की आवश्यकता नहीं है; यह पूरी प्रक्रिया स्मार्टफोन या कंप्यूटर से घर बैठे निःशुल्क की जा सकती है।'
      },
      {
        heading_en: 'How to Check Card Status Using Aadhaar Number (Step-by-Step)',
        heading_hi: 'आधार नंबर से आयुष्मान कार्ड स्टेटस कैसे चेक करें (क्रमबद्ध प्रक्रिया)',
        content_en: '1. Visit beneficiary.nha.gov.in on your web browser or open the official "Ayushman App".\n2. On the login screen, select "Beneficiary", enter your 10-digit mobile number, and enter the OTP received via SMS.\n3. In the search dashboard, choose your State, Scheme (select PMJAY or PMJAY-VAYU VANDANA for 70+ seniors), and District.\n4. Under "Search By", select "Aadhaar Number" and input the 12-digit Aadhaar number of the beneficiary.\n5. Click the search magnifying glass icon. The system will display the beneficiary details along with their real-time card status.',
        content_hi: '1. अपने ब्राउज़र में beneficiary.nha.gov.in खोलें या "Ayushman App" इस्तेमाल करें।\n2. लॉगिन विंडो पर "Beneficiary" (लाभार्थी) विकल्प चुनें, अपना मोबाइल नंबर दर्ज करें और ओटीपी भरें।\n3. राज्य, योजना (सामान्य हेतु PMJAY या 70+ बुजुर्गों हेतु VAYU VANDANA) और अपना जिला चुनें।\n4. "Search By" में "Aadhaar Number" चुनें और 12 अंकों का आधार नंबर दर्ज करें।\n5. सर्च आइकन पर क्लिक करें। स्क्रीन पर लाभार्थी का नाम और कार्ड का लाइव स्टेटस दिखाई देगा।'
      },
      {
        heading_en: 'Understanding Status Badges: Approved, Pending, or Action Required',
        heading_hi: 'स्टेटस का मतलब समझें: Approved, Pending या Action Required',
        content_en: 'The portal displays one of three distinct status badges:\n• Approved (Green): Your e-KYC has been successfully matched and validated by the State Health Authority. The card is fully active, and you can download the PDF immediately.\n• Pending Approval (Yellow): Your application is submitted and is in automated matching or district verification. NHA has not published a fixed approval time; do not treat any number you read elsewhere as a deadline.\n• Action Required / e-KYC Pending (Red/Orange): Your Aadhaar e-KYC was not submitted or encountered an authentication error. You must click "e-KYC" to re-authenticate with live photo capture.',
        content_hi: 'सर्च परिणाम में तीन प्रकार के स्टेटस दिखाई देते हैं:\n• Approved (हरा): आपकी ई-केवाईसी पूरी तरह सही पाई गई है और कार्ड सक्रिय है। आप इसे तुरंत डाउनलोड कर सकते हैं।\n• Pending Approval (पीला): आवेदन जमा हो चुका है और सत्यापन प्रक्रिया में है। NHA ने अप्रूवल का कोई तय समय प्रकाशित नहीं किया है, इसलिए कहीं पढ़ा कोई भी समय-दावा पक्का न मानें।\n• Action Required / e-KYC Pending (लाल/नारंगी): ई-केवाईसी अधूरी है या फोटो/ओटीपी मिलान नहीं हो सका। आपको "e-KYC" बटन पर क्लिक करके दोबारा सत्यापन करना होगा।'
      },
      {
        heading_en: 'How to Download the Official PDF Golden Card',
        heading_hi: 'आधिकारिक डिजिटल पीडीएफ कार्ड कैसे डाउनलोड करें',
        content_en: 'Once your status displays "Approved", look at the far right column in the table labeled "Action". You will see an arrow icon pointing downward (Download Card). Clicking this will prompt a one-time Aadhaar OTP authentication for security. Upon entering the OTP, your authentic Golden Ayushman Card PDF featuring the official QR code will download directly to your device.',
        content_hi: 'जब स्टेटस "Approved" दिखे, तो टेबल के आखिरी कॉलम (Action) में नीचे की तरफ तीर वाला डाउनलोड आइकन दिखाई देगा। सुरक्षा कारणों से इसपर क्लिक करने पर एक बार आधार ओटीपी सत्यापन मांगा जाता है। ओटीपी दर्ज करते ही विशिष्ट क्यूआर कोड युक्त ओरिजिनल गोल्डन आयुष्मान कार्ड पीडीएफ आपके फोन या कंप्यूटर में डाउनलोड हो जाएगा।'
      },
      {
        heading_en: 'Related Health Coverage Guides & Assistance',
        heading_hi: 'संबंधित स्वास्थ्य योजनाएं एवं सहायता',
        content_en: 'If you are applying for a senior citizen aged 70 or older, refer to our comprehensive Ayushman Vay Vandana Card for seniors 70+ guide for complete income-free application steps. For family health insurance details under the regular scheme, visit our Ayushman Bharat PM-JAY (general family cover) pillar. If your status has been pending for over 7 days or rejected, read our if your application is not approved troubleshooting guide.',
        content_hi: 'यदि आप 70 वर्ष या उससे अधिक आयु के बुजुर्ग हेतु आवेदन कर रहे हैं, तो संपूर्ण नियमों के लिए हमारा 70+ बुजुर्गों के लिए आयुष्मान वय वंदना कार्ड विशेष गाइड देखें। परिवार के 70 वर्ष से कम उम्र के सदस्यों के मुफ्त इलाज हेतु आयुष्मान भारत PM-JAY (सामान्य योजना) देखें। यदि कार्ड रिजेक्ट हो गया है या अप्रूवल नहीं मिल रहा, तो आवेदन अप्रूव न होने पर समाधान गाइड पढ़ें।'
      }
    ],
    steps_en: [
      'Open beneficiary.nha.gov.in and log in with your mobile number via OTP.',
      'Select your State, Scheme (PMJAY or Vay Vandana), District, and Search by Aadhaar Number.',
      'Check the status column: verify if it displays green "Approved".',
      'Click the "Download Card" icon located next to the beneficiary name.',
      'Authenticate with Aadhaar OTP to download the secure PDF with verified QR code.'
    ],
    steps_hi: [
      'beneficiary.nha.gov.in खोलें और मोबाइल ओटीपी से "Beneficiary" मोड में लॉगिन करें।',
      'राज्य, योजना (PMJAY या वय वंदना), जिला चुनें और आधार नंबर दर्ज करें।',
      'स्टेटस कॉलम में देखें कि हरा "Approved" बैज दिख रहा है या नहीं।',
      'नाम के सामने दिख रहे "Download Card" आइकन पर क्लिक करें।',
      'आधार ओटीपी सत्यापित कर सुरक्षित क्यूआर कोड युक्त पीडीएफ कार्ड डाउनलोड करें।'
    ],
    faqs_en: [
      {
        q: 'Can I check my Ayushman Card status without a ration card?',
        a: 'Yes. On beneficiary.nha.gov.in, you can search directly using your 12-digit Aadhaar Number or Family PMJAY ID without needing a physical ration card.'
      },
      {
        q: 'How long does it take for Ayushman card approval after e-KYC?',
        a: 'NHA has not published a fixed approval time. If the match score is above the auto-approval mark, the card can be downloaded at once. If the request goes to an authority for approval, keep the reference ID and call helpline 14555 if it stays stuck.'
      },
      {
        q: 'Is the downloaded PDF card valid for cashless hospital admission?',
        a: 'Yes. The downloaded digital Ayushman Card contains an official verified QR code that empanelled hospital Ayushman Mitra desks scan for cashless admission without requiring a physical PVC card.'
      },
      {
        q: 'How can senior citizens check Vay Vandana card status?',
        a: 'Senior citizens aged 70+ follow the exact same portal flow at beneficiary.nha.gov.in by selecting the scheme and searching by their Aadhaar number.'
      },
      {
        q: 'What should I do if the portal shows "No Records Found"?',
        a: 'Ensure you selected the correct State and Scheme name. For general PM-JAY, your family must be in SECC 2011 or NFSA records. For 70+ seniors, ensure the senior\'s birth year in Aadhaar is 1956 or earlier.'
      },
      {
        q: 'What is the official helpline for card download issues?',
        a: 'Call the National Health Authority toll-free helpline at 14555 or 1800-11-0770 for assistance with status tracking and portal technical errors.'
      }
    ],
    faqs_hi: [
      {
        q: 'क्या बिना राशन कार्ड के केवल आधार नंबर से आयुष्मान कार्ड स्टेटस चेक किया जा सकता है?',
        a: 'हाँ, बिल्कुल। beneficiary.nha.gov.in पर "Search By" में आधार नंबर (Aadhaar Number) चुनकर बिना राशन कार्ड के सीधे स्टेटस देखा जा सकता है।'
      },
      {
        q: 'e-KYC करने के बाद आयुष्मान कार्ड कितने समय में अप्रूव होता है?',
        a: 'NHA ने अप्रूवल का कोई तय समय प्रकाशित नहीं किया है। मैच स्कोर ऑटो-अप्रूवल से ऊपर हो तो कार्ड तुरंत डाउनलोड हो जाता है। अप्रूवल के लिए भेजा गया आवेदन अटके तो रेफरेंस ID संभालें और 14555 पर संपर्क करें।'
      },
      {
        q: 'क्या मोबाइल से डाउनलोड किया गया पीडीएफ कार्ड अस्पताल में इलाज हेतु मान्य है?',
        a: 'हाँ। डाउनलोड किए गए डिजिटल आयुष्मान कार्ड पर आधिकारिक क्यूआर कोड होता है, जिसे अस्पताल के आयुष्मान मित्र काउंटर पर स्कैन करके सीधे कैशलेस भर्ती की जाती है।'
      },
      {
        q: '70+ बुजुर्ग अपने वय वंदना कार्ड का स्टेटस कैसे जांचें?',
        a: '70 वर्ष या उससे अधिक उम्र के वरिष्ठ नागरिक भी beneficiary.nha.gov.in पर जाकर अपने आधार नंबर से वय वंदना कार्ड का स्टेटस देख और डाउनलोड कर सकते हैं।'
      },
      {
        q: 'पोर्टल पर "No Records Found" आने का क्या कारण है?',
        a: 'जांचें कि आपने सही राज्य चुना है। सामान्य योजना हेतु परिवार का नाम राशन कार्ड या एसईसीसी में होना आवश्यक है। 70+ बुजुर्गों हेतु आधार में जन्म वर्ष 1956 या उससे पूर्व होना अनिवार्य है।'
      },
      {
        q: 'कार्ड डाउनलोड न होने पर सहायता हेतु कहां संपर्क करें?',
        a: 'राष्ट्रीय स्वास्थ्य प्राधिकरण की 24x7 टोल-फ्री हेल्पलाइन 14555 अथवा 1800-11-0770 पर कॉल करके तकनीकी सहायता प्राप्त कर सकते हैं।'
      }
    ],
    relatedSchemeSlug: 'senior-citizen-ayushman-card-70-plus',
    officialLinks: [
      {
        title_en: 'Official NHA Beneficiary Status & Download Portal',
        title_hi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA) आधिकारिक लाभार्थी पोर्टल',
        url: 'https://beneficiary.nha.gov.in'
      },
      {
        title_en: 'National Health Authority (NHA) Official Website',
        title_hi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण आधिकारिक वेबसाइट',
        url: 'https://nha.gov.in'
      }
    ]
  },
  {
    id: 'ayushman-card-pending-rejection-ekyc-solution',
    slug: 'ayushman-card-pending-rejection-ekyc-solution',
    title_en: 'Ayushman Card e-KYC Pending or Not Matching? Reasons and How to Fix It',
    title_hi: 'आयुष्मान कार्ड e-KYC Pending या Details Match नहीं हो रही? कारण और समाधान',
    seoTitle_en: 'Ayushman Card e-KYC Pending or Not Matching? Fix It',
    seoTitle_hi: 'आयुष्मान कार्ड e-KYC पेंडिंग 2026: कार्ड क्यों नहीं बना? 5 कारण व समाधान',
    category: 'problem-solution',
    categoryLabel_en: 'Fix Errors & Solutions',
    categoryLabel_hi: 'समस्या व समाधान',
    publishedDate: 'November 18, 2026',
    updatedDate: 'December 14, 2026',
    lastVerified: 'December 14, 2026',
    readTime_en: '8 min read',
    readTime_hi: '8 मिनट पढ़ें',
    summary_en: `Your e-KYC was submitted, but the card did not come. Or the portal says your details do not match. Both problems have the same root: e-KYC is not one step. It is authentication, then a score, then approval.

This guide uses National Health Authority documents to explain what each status means, which field causes the mismatch, and the exact steps that fix it. Where NHA has not published an answer, it says so instead of guessing.`,
    summary_hi: `e-KYC जमा कर दिया, पर कार्ड नहीं आया। या पोर्टल कह रहा है कि डिटेल्स मैच नहीं हो रहीं। दोनों की जड़ एक है — e-KYC एक स्टेप नहीं, तीन स्टेप हैं: पहले पहचान सत्यापन, फिर स्कोर, फिर अप्रूवल।

यह गाइड राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA) के दस्तावेज़ों के आधार पर हर स्टेटस का मतलब, मिसमैच की असली वजह और सुधार का क्रम बताती है। जहाँ NHA ने कुछ प्रकाशित नहीं किया, वहाँ यह साफ़ लिखा गया है।`,
    metaDescription_en: 'Ayushman Card e-KYC pending or details not matching? Verified reasons, the four e-KYC methods, correction steps and official helpline 14555. No agent needed.',
    metaDescription_hi: 'आयुष्मान कार्ड फिर भी पेंडिंग है? नाम या जन्म वर्ष मैच न होने के 5 सत्यापित कारण, 4 e-KYC तरीके और सुधार के स्टेप — कार्ड क्यों नहीं बना, यहां समझें।',
    keywords: [
      'ayushman card e-kyc pending',
      'ayushman card e-kyc not matching',
      'ayushman card pending approval',
      'ayushman card e-kyc rejected',
      'ayushman card naam mismatch',
      'pmjay e-kyc problem solution',
      'ayushman card aadhaar authentication failed',
      'ayushman card e-kyc kaise theek kare',
      'आयुष्मान कार्ड e-KYC पेंडिंग',
      'आयुष्मान कार्ड ई-केवाईसी पेंडिंग',
      'आयुष्मान कार्ड नाम मैच नहीं',
      'आयुष्मान कार्ड e-KYC रिजेक्ट',
      'आयुष्मान कार्ड आधार ऑथेंटिकेशन फेल'
    ],
    bannerImage: '/images/articles/ayushman-ekyc-pending-hero.webp',
    problemHighlight_en: 'e-KYC pending is not the same as rejection. The portal compares your Aadhaar name, year of birth and gender with the scheme record. A gender mismatch gives a score of zero; other gaps send the request to the state health agency for approval.',
    problemHighlight_hi: 'e-KYC पेंडिंग का मतलब रिजेक्शन नहीं है। पोर्टल आधार के नाम, जन्म वर्ष और लिंग को सरकारी रिकॉर्ड से मिलाता है। लिंग गलत हो तो स्कोर शून्य हो जाता है; बाकी अंतर पर आवेदन राज्य स्वास्थ्य एजेंसी के पास अप्रूवल के लिए जाता है।',
    solutionSummary_en: 'Find the wrong field, correct it at its source (Aadhaar if Aadhaar is wrong, an operator if the scheme record is wrong), then use Redo e-KYC. If the record stays stuck or is rejected, call 14555 or file a CGRMS grievance with the reference ID.',
    solutionSummary_hi: 'गलत फ़ील्ड पहचानें, उसे जड़ से सुधारें (आधार गलत है तो आधार, सरकारी रिकॉर्ड गलत है तो ऑपरेटर के ज़रिए), फिर Redo e-KYC इस्तेमाल करें। रिकॉर्ड अटका रहे या रिजेक्ट हो जाए तो रेफरेंस ID के साथ 14555 या CGRMS पर शिकायत दर्ज करें।',
    sections: [
      {
        heading_en: 'Why is Ayushman Card e-KYC pending?',
        heading_hi: 'आयुष्मान कार्ड की e-KYC पेंडिंग क्यों रहती है?',
        content_en: `PM-JAY does not decide eligibility from your form. Your family is already on a government list — SECC 2011 or a state list. e-KYC only proves that the person at the screen is the person on that list. [Source 1]

The portal does that with a match score. **The score uses three fields: your Aadhaar name, year of birth and gender.** [Source 1]

| Match score | What happens | What you get |
|---|---|---|
| Above 80% | Auto-approved | You can download the card at once |
| 80% or below | Sent to the ISA, then the SHA, for approval | A reference ID for the request |

So these are the verified reasons a card sits pending.

1. **The score did not cross 80%.** Most often a name spelling difference or a wrong year of birth.
2. **Gender does not match.** NHA's manual is blunt: gender carries the highest weight, and a gender mismatch makes the score zero.
3. **Aadhaar authentication failed.** OTP, fingerprint, iris or face did not go through, so the request never reached scoring.
4. **The request is with a human approver.** ISA and SHA officers review the record and approve or reject it.
5. **e-KYC was never submitted for that member.** Every family member needs their own e-KYC.

**What is not a verified reason:** a photo match score. Many pages say the live photo is scored and rejected. NHA's [BIS 2.0 manual](https://sha.kerala.gov.in/wp-content/uploads/2025/12/BIS-2.0-Web-Usermanual_English_ver7.0.pdf) scores name, year of birth and gender. Your photo is captured, but no photo threshold is published. [Source 1]

**Why e-KYC exists at all:** NHA verifies beneficiaries through Aadhaar e-KYC when the card is created, and authenticates them again when they take treatment. [Source 4]`,
        content_hi: `PM-JAY आपके फॉर्म से पात्रता तय नहीं करता। आपका परिवार पहले से किसी सरकारी सूची में होता है — SECC 2011 या राज्य की सूची। e-KYC सिर्फ़ यह साबित करता है कि स्क्रीन के सामने जो व्यक्ति है, वही सूची में दर्ज व्यक्ति है। [Source 1]

यह काम पोर्टल मैच स्कोर से करता है। **स्कोर तीन फ़ील्ड से बनता है: आधार का नाम, जन्म वर्ष और लिंग।** [Source 1]

| मैच स्कोर | क्या होता है | आपको क्या मिलता है |
|---|---|---|
| 80% से ऊपर | ऑटो-अप्रूव | कार्ड तुरंत डाउनलोड कर सकते हैं |
| 80% या कम | ISA, फिर SHA के पास अप्रूवल हेतु | आवेदन का रेफरेंस ID |

इसलिए पेंडिंग के ये कारण सत्यापित हैं।

1. **स्कोर 80% तक नहीं पहुँचा।** ज़्यादातर नाम की स्पेलिंग या जन्म वर्ष का फ़र्क़।
2. **लिंग मेल नहीं खा रहा।** NHA का मैनुअल कहता है: सबसे ज़्यादा वेटेज लिंग का है, और लिंग गलत होने पर स्कोर शून्य हो जाता है।
3. **आधार ऑथेंटिकेशन फेल।** OTP, फिंगरप्रिंट, आइरिस या फेस पास नहीं हुआ, तो रिकॉर्ड स्कोरिंग तक पहुँचा ही नहीं।
4. **आवेदन किसी अधिकारी के पास है।** ISA और SHA के अधिकारी रिकॉर्ड देखकर अप्रूव या रिजेक्ट करते हैं।
5. **उस सदस्य की e-KYC हुई ही नहीं।** परिवार के हर सदस्य की e-KYC अलग होती है।

**जो कारण सत्यापित नहीं है:** फोटो मैच स्कोर। कई पेज लिखते हैं कि लाइव फोटो का स्कोर कम होने पर रिजेक्शन होता है। NHA का [BIS 2.0 मैनुअल](https://sha.kerala.gov.in/wp-content/uploads/2025/12/BIS-2.0-Web-Usermanual_English_ver7.0.pdf) नाम, जन्म वर्ष और लिंग पर स्कोर बताता है। फोटो ली जाती है, पर उसका कोई थ्रेशोल्ड प्रकाशित नहीं है। [Source 1]

**e-KYC है क्यों:** NHA कार्ड बनते समय आधार e-KYC से लाभार्थी सत्यापित करता है, और इलाज के समय दोबारा आधार ऑथेंटिकेशन कराता है। [Source 4]`
      },
      {
        heading_en: 'What does pending status actually mean?',
        heading_hi: '"पेंडिंग" स्टेटस का असल मतलब क्या है?',
        content_en: `Four different situations get called "pending" by users. They need four different actions. This table uses NHA's own vocabulary. [Source 1]

| What the system is doing | What it means | What you do |
|---|---|---|
| e-KYC not done for a member | No e-KYC exists for that person | Complete e-KYC |
| Aadhaar authentication failed | UIDAI did not confirm identity | Retry, or use another method |
| Completed, request sent for approval | Score below the auto-approval mark, or the record needs review | Keep the reference ID, then escalate if stuck |
| Approved | The card can be downloaded | Download the card |
| Rejected | A reviewer found a mismatch in the e-KYC details | Get the reason, fix the field, redo e-KYC |
| No records found | The person is not in the list for that state and scheme, or the search field was wrong | Search by another field, then call 14555 |

The formal chain is in NHA's manual: the request is auto-approved above the match threshold; otherwise it goes to the ISA, and the ISA either approves it or recommends rejection to the SHA, which takes the final decision. [Source 1]

That is why pending is not a verdict. It is a queue.`,
        content_hi: `लोग चार अलग हालतों को "पेंडिंग" कहते हैं। चारों का इलाज अलग है। नीचे NHA की शब्दावली के हिसाब से टेबल है। [Source 1]

| सिस्टम क्या कर रहा है | मतलब | आपको क्या करना है |
|---|---|---|
| सदस्य की e-KYC हुई नहीं | उस व्यक्ति का कोई e-KYC रिकॉर्ड नहीं | e-KYC पूरी करें |
| आधार ऑथेंटिकेशन फेल | UIDAI ने पहचान कन्फ़र्म नहीं की | दोबारा या दूसरा तरीका |
| e-KYC पूरी, आवेदन अप्रूवल हेतु भेजा | स्कोर ऑटो-अप्रूवल से कम, या समीक्षा बाकी | रेफरेंस ID संभालें, अटके तो आगे बढ़ाएँ |
| अप्रूव्ड | कार्ड डाउनलोड हो सकता है | कार्ड डाउनलोड करें |
| रिजेक्टेड | अधिकारी ने e-KYC डिटेल्स में मिसमैच पाया | कारण जानें, फ़ील्ड सुधारें, e-KYC दोबारा करें |
| कोई रिकॉर्ड नहीं मिला | उस राज्य-योजना की सूची में नाम नहीं, या सर्च फ़ील्ड गलत | दूसरे फ़ील्ड से खोजें, फिर 14555 |

पूरी चेन NHA के मैनुअल में है: थ्रेशोल्ड से ऊपर होने पर आवेदन ऑटो-अप्रूव, वरना ISA के पास जाता है। ISA या तो अप्रूव करता है या SHA को रिजेक्शन की सिफ़ारिश भेजता है, और अंतिम फ़ैसला SHA का होता है। [Source 1]

इसीलिए पेंडिंग कोई फ़ैसला नहीं, बस कतार है।`
      },
      {
        heading_en: 'Ayushman Card e-KYC not matching – the real reasons',
        heading_hi: 'आयुष्मान कार्ड e-KYC में डिटेल्स मैच न होने के असली कारण',
        content_en: `Check these five things in this order. They cover almost every mismatch case.

1. **Name spelling.** "Sunita Devi" and "Sunita Devi Yadav" are not the same string. A missing surname, a transposed letter or an extra middle name lowers the score. Short names suffer more, because one wrong letter is a bigger share of the string.
2. **Year of birth.** The system compares the year, not the full date. If Aadhaar says 1958 and the list says 1954, that is a mismatch even when the day and month are right.
3. **Gender.** This is the hard stop. A male record marked female in Aadhaar — or the reverse — scores zero, and retrying will not change that. The field itself has to be corrected. [Source 1]
4. **Aadhaar is not linked to a mobile number.** The Aadhaar OTP goes to the mobile number registered with UIDAI, not to any number you type. No linked mobile means no OTP. [Source 11]
5. **Wrong state, scheme or search field.** The portal asks for state, scheme, sub-scheme and district before you search. A family listed in one state will not appear under another. For the 70+ card, choose the senior-citizen scheme, not the family scheme. [Source 1] [Source 3]

A sixth case is common and is not a mismatch at all: the person is a genuine family member but is **missing from the record**. An operator can add a member to an existing family with documents — birth certificate, marriage certificate, ration card or a government-certified member list. A beneficiary cannot add a member on their own login. [Source 1]`,
        content_hi: `इन पाँच चीज़ों को इसी क्रम में देखें। लगभग हर मिसमैच इन्हीं में से एक होता है।

1. **नाम की स्पेलिंग।** "सुनीता देवी" और "सुनीता देवी यादव" एक नहीं हैं। सरनेम छूटना, एक अक्षर आगे-पीछे होना या बीच में नाम जुड़ना स्कोर घटा देता है। छोटे नामों पर एक अक्षर का असर ज़्यादा पड़ता है।
2. **जन्म वर्ष।** सिस्टम साल मिलाता है, पूरी तारीख़ नहीं। आधार में 1958 और सूची में 1954, तो दिन-महीना सही होने पर भी मिसमैच रहेगा।
3. **लिंग।** यहाँ कोई समझौता नहीं। आधार में पुरुष के बदले महिला (या उलटा) दर्ज हो, तो स्कोर शून्य हो जाता है, बार-बार कोशिश से कुछ नहीं बदलेगा। फ़ील्ड ही सुधारना पड़ेगा। [Source 1]
4. **आधार से मोबाइल जुड़ा नहीं।** आधार OTP उसी नंबर पर जाता है जो UIDAI में आधार से रजिस्टर्ड है। नंबर जुड़ा नहीं तो OTP नहीं आएगा। [Source 11]
5. **राज्य, योजना या सर्च फ़ील्ड गलत।** पोर्टल पहले राज्य, योजना, सब-स्कीम और ज़िला पूछता है। एक राज्य की सूची दूसरे राज्य में नहीं दिखेगी। 70+ कार्ड के लिए सीनियर सिटीज़न योजना चुनें, परिवार वाली नहीं। [Source 1] [Source 3]

छठा मामला आम है और मिसमैच है ही नहीं: व्यक्ति परिवार का असली सदस्य है, पर **रिकॉर्ड में नहीं है**। ऑपरेटर दस्तावेज़ों के साथ सदस्य जोड़ सकता है — जन्म प्रमाण पत्र, विवाह प्रमाण पत्र, राशन कार्ड या सरकार से सत्यापित सदस्य सूची। लाभार्थी अपने लॉगिन से सदस्य नहीं जोड़ सकता। [Source 1]`,
        image: {
          src: '/images/articles/ayushman-ekyc-match-score.webp',
          alt_en: 'An Aadhaar card next to a government family register, with a finger pointing at the name column',
          alt_hi: 'आधार कार्ड और सरकारी परिवार रजिस्टर साथ रखे, उँगली नाम वाले खाने पर',
          caption_en: 'The portal compares name, year of birth and gender. One wrong field is enough to hold the card.',
          caption_hi: 'पोर्टल नाम, जन्म वर्ष और लिंग मिलाता है। एक गलत फ़ील्ड भी कार्ड रोक देता है।',
        }
      },
      {
        heading_en: 'How to fix e-KYC not matching (step by step)',
        heading_hi: 'e-KYC मिसमैच कैसे ठीक करें: स्टेप बाय स्टेप',
        content_en: `Do these steps in order. Stop as soon as the status changes.

1. **Find out which field is wrong.** Log in at [beneficiary.nha.gov.in](https://beneficiary.nha.gov.in) as a beneficiary with your mobile OTP. Choose state, scheme and district, then search by Aadhaar number, Family ID or ration card. Open the member's row and compare the e-KYC details with the Aadhaar card in your hand. Note which of the three fields differs. [Source 1] [Source 2]
2. **Redo e-KYC if the portal allows it.** The beneficiary portal has a **Redo e-KYC** feature. NHA describes its purpose as updating the latest photo and address. Use it after any correction, in good light and against a plain background. [Source 2]
3. **Change the authentication method.** If Aadhaar OTP fails again and again, do not keep pressing the same button. NHA accepts four methods: Aadhaar OTP, fingerprint, iris scan and face authentication. [Source 1] Fingerprint and iris need an authorised operator with a registered device — a Common Service Centre (CSC) or a hospital's Ayushman Mitra desk. Face authentication works on your own phone through the Ayushman App, with UIDAI's Aadhaar Face RD app installed. [Source 12]
4. **Correct the wrong document at its source.** If Aadhaar itself is wrong, PM-JAY cannot fix it. Correct the name, year of birth or gender at an Aadhaar Seva Kendra or through UIDAI, then redo e-KYC on the PM-JAY portal. The Aadhaar update rules are UIDAI's, not NHA's.
5. **Ask an operator to add a missing member.** Only an operator can add a family member, and only with supporting documents. [Source 1] Go to a CSC or an empanelled hospital with the documents and the family's ration card.
6. **If it is still rejected, use the grievance route.** Do not start from zero. Register the case with the reference ID so an officer can open the actual record.

**Do not pay anyone for e-KYC or approval.** NHA's own manual says the card is free of cost. [Source 1] Since 1 March 2021, service agents have been told not to charge beneficiaries for the PVC card. [Source 14] Overcharging for card issue is a listed grievance, and so is charging money to print a card. [Source 5]

**Do not share an OTP with any caller, agent or WhatsApp number.** The OTP reaches your own phone for your own authentication. [Source 1]`,
        content_hi: `यह क्रम अपनाएँ। स्टेटस बदलते ही रुक जाएँ।

1. **पता करें कौन-सा फ़ील्ड गलत है।** [beneficiary.nha.gov.in](https://beneficiary.nha.gov.in) पर Beneficiary के रूप में मोबाइल OTP से लॉगिन करें। राज्य, योजना और ज़िला चुनकर आधार नंबर, Family ID या राशन कार्ड से खोजें। सदस्य की लाइन खोलें और e-KYC डिटेल्स को हाथ में रखे आधार कार्ड से मिलाएँ। तीन में से कौन-सा फ़ील्ड अलग है, लिख लें। [Source 1] [Source 2]
2. **पोर्टल इजाज़त दे तो e-KYC दोबारा करें।** लाभार्थी पोर्टल में **Redo e-KYC** सुविधा है। NHA के मुताबिक़ इसका काम नई फोटो और पता अपडेट करना है। सुधार के बाद इसे अच्छी रोशनी और सादे बैकग्राउंड में इस्तेमाल करें। [Source 2]
3. **ऑथेंटिकेशन का तरीका बदलें।** आधार OTP बार-बार फेल हो तो वही बटन दबाते न रहें। NHA चार तरीके मानता है: आधार OTP, फिंगरप्रिंट, आइरिस स्कैन और फेस ऑथेंटिकेशन। [Source 1] फिंगरप्रिंट और आइरिस के लिए अधिकृत ऑपरेटर और रजिस्टर्ड डिवाइस चाहिए — CSC या अस्पताल का आयुष्मान मित्र डेस्क। फेस ऑथेंटिकेशन अपने फोन पर आयुष्मान ऐप से होता है, साथ में UIDAI का Aadhaar Face RD ऐप होना चाहिए। [Source 12]
4. **गलत दस्तावेज़ जड़ से सुधारें।** आधार ही गलत है तो PM-JAY उसे नहीं बदल सकता। नाम, जन्म वर्ष या लिंग आधार सेवा केंद्र या UIDAI के ज़रिए सुधारें, फिर PM-JAY पोर्टल पर e-KYC दोबारा करें। आधार अपडेट के नियम UIDAI के हैं, NHA के नहीं।
5. **छूटे सदस्य के लिए ऑपरेटर से जोड़ें।** सदस्य सिर्फ़ ऑपरेटर जोड़ सकता है, और वह भी दस्तावेज़ों के साथ। [Source 1] राशन कार्ड और कागज़ात लेकर CSC या सूचीबद्ध अस्पताल जाएँ।
6. **रिजेक्ट हुआ तो शिकायत का रास्ता लें।** शून्य से शुरू न करें। रेफरेंस ID के साथ शिकायत दर्ज करें ताकि अधिकारी असली रिकॉर्ड खोल सके।

**e-KYC या अप्रूवल के लिए किसी को पैसा न दें।** NHA का मैनुअल कहता है कार्ड मुफ़्त है। [Source 1] 1 मार्च 2021 से सर्विस एजेंट को PVC कार्ड के पैसे न लेने का निर्देश है। [Source 14] कार्ड बनाने में ज़्यादा पैसा वसूलना और कार्ड प्रिंट के पैसे माँगना, दोनों शिकायत-सूची में हैं। [Source 5]

**OTP किसी कॉलर, एजेंट या WhatsApp नंबर को न बताएँ।** OTP आपके ऑथेंटिकेशन के लिए आपके फोन पर आता है। [Source 1]`
      },
      {
        heading_en: 'How to complete PM-JAY e-KYC',
        heading_hi: 'PM-JAY e-KYC कैसे पूरी करें',
        content_en: `Four authentication methods are supported, and all of them feed the same e-KYC record. [Source 1]

| Method | Who can use it | What it needs |
|---|---|---|
| Aadhaar OTP | You, on the portal or app; also an operator | Mobile number registered with Aadhaar |
| Fingerprint | Operator-assisted only | Authorised operator and registered fingerprint device |
| Iris scan | Operator-assisted only | Authorised operator and iris device |
| Face authentication | You, in the Ayushman App; also an operator | Smartphone camera and the Aadhaar Face RD app |

What happens during e-KYC, in the manual's own order: authenticate with Aadhaar; match the source details against Aadhaar data; capture a live photo; fill relation, pin code, district and rural or urban; submit; read the score. [Source 1]

Two practical points decide success.

- **Operator-assisted e-KYC uses two OTPs.** One goes to the beneficiary's Aadhaar-linked mobile and one to the operator's own mobile, for dual verification. If either phone is unavailable, the transaction will not complete. [Source 1]
- **Face authentication needs the right app and phone.** UIDAI requires two applications: the requesting app and UIDAI's Aadhaar Face RD. UIDAI's stated minimum is Android 9 and above, 4 GB RAM, a 5.5-inch or larger display and a 13 MP or better camera. [Source 12]

For senior citizens aged 70 and above, Aadhaar-based e-KYC is mandatory for enrolment and card issue, and Aadhaar is the only document needed. [Source 3] If both parents are 70+, the second one is added through the **Add Member** feature, not a fresh enrolment. [Source 3] NHA also publishes e-KYC and card-download videos in English and Hindi on the [official PM-JAY site](https://pmjay.gov.in/). [Source 13]`,
        content_hi: `चार ऑथेंटिकेशन तरीके मान्य हैं, और चारों एक ही e-KYC रिकॉर्ड में जाते हैं। [Source 1]

| तरीका | कौन कर सकता है | क्या चाहिए |
|---|---|---|
| आधार OTP | आप, पोर्टल या ऐप पर; ऑपरेटर भी | आधार से जुड़ा मोबाइल नंबर |
| फिंगरप्रिंट | सिर्फ़ ऑपरेटर के ज़रिए | अधिकृत ऑपरेटर और रजिस्टर्ड डिवाइस |
| आइरिस स्कैन | सिर्फ़ ऑपरेटर के ज़रिए | अधिकृत ऑपरेटर और आइरिस डिवाइस |
| फेस ऑथेंटिकेशन | आप, आयुष्मान ऐप में; ऑपरेटर भी | स्मार्टफोन कैमरा और Aadhaar Face RD ऐप |

मैनुअल के क्रम में e-KYC ऐसे होती है: आधार से ऑथेंटिकेशन; सरकारी रिकॉर्ड की डिटेल्स को आधार डेटा से मिलाना; लाइव फोटो; रिश्ता, पिन कोड, ज़िला और ग्रामीण/शहरी भरना; सबमिट; स्कोर देखना। [Source 1]

दो व्यावहारिक बातें सफलता तय करती हैं।

- **ऑपरेटर वाली e-KYC में दो OTP लगते हैं।** एक लाभार्थी के आधार वाले मोबाइल पर, दूसरा ऑपरेटर के मोबाइल पर — डुअल वेरिफिकेशन के लिए। एक फोन भी उपलब्ध न हो तो प्रक्रिया पूरी नहीं होगी। [Source 1]
- **फेस ऑथेंटिकेशन के लिए सही ऐप और फोन चाहिए।** UIDAI के मुताबिक़ दो ऐप चाहिए — जिस ऐप से e-KYC हो रही है, और UIDAI का Aadhaar Face RD। UIDAI का न्यूनतम: Android 9 या ऊपर, 4 GB RAM, 5.5 इंच या बड़ी स्क्रीन, 13 MP या बेहतर कैमरा। [Source 12]

70 वर्ष और उससे ऊपर के बुजुर्गों के लिए आधार आधारित e-KYC अनिवार्य है, और आधार ही एकमात्र दस्तावेज़ है। [Source 3] माता-पिता दोनों 70+ हों तो दूसरे को **Add Member** से जोड़ा जाता है, नई रजिस्ट्रेशन की ज़रूरत नहीं। [Source 3] NHA ने [आधिकारिक PM-JAY साइट](https://pmjay.gov.in/) पर e-KYC और कार्ड डाउनलोड के वीडियो हिंदी और अंग्रेज़ी में दिए हैं। [Source 13]`,
        image: {
          src: '/images/articles/ayushman-ekyc-csc-operator.webp',
          alt_en: 'A CSC operator helping an elderly couple complete biometric e-KYC at a desk',
          alt_hi: 'CSC ऑपरेटर डेस्क पर बुजुर्ग दंपती की बायोमेट्रिक e-KYC में मदद करता हुआ',
          caption_en: 'Fingerprint and iris e-KYC need an authorised operator, usually at a CSC or a hospital help desk.',
          caption_hi: 'फिंगरप्रिंट और आइरिस e-KYC के लिए अधिकृत ऑपरेटर चाहिए — आमतौर पर CSC या अस्पताल के डेस्क पर।',
        }
      },
      {
        heading_en: 'e-KYC pending for a long time – what to do',
        heading_hi: 'e-KYC बहुत दिनों से पेंडिंग है — अब क्या करें?',
        content_en: `There is no official "wait this many days" rule, so this is a sequence, not a deadline. Move through it in order and keep a record of each step.

1. **Re-check the status, do not re-submit.** Log in and look for the member's current status and any reference ID. Submitting e-KYC again and again does not speed up a record that is already in the approval queue.
2. **Confirm nothing is waiting on you.** A "Redo e-KYC" prompt, an unfinished OTP, or a member with no e-KYC at all will hold the family back while looking like a system delay.
3. **Call 14555.** This is NHA's 24x7 toll-free call centre. Keep your Aadhaar number, the family's ration card or Family ID, and the reference ID ready. [Source 6] [Source 7]
4. **Use Ayushman Sarathi on WhatsApp.** NHA launched this chatbot on 29 June 2026. Send "Hi" to **+91 72908 23838**. It runs 24x7 and gives API-based access to PM-JAY services. [Source 8]
5. **Visit an Ayushman Mitra desk or a CSC.** An operator can see the same record, redo e-KYC on the spot with a different method, and add a missing member. [Source 1]
6. **Register a grievance on CGRMS.** This is the formal step, and it creates a tracked case. Use [cgrms.pmjay.gov.in](https://cgrms.pmjay.gov.in). You get a Unique Grievance Number, plus SMS and email updates. [Source 5]
7. **Know the escalation clock.** Grievance timelines are published, unlike e-KYC timelines. The District Grievance Nodal Officer is expected to resolve within **15 days**. If not, the case moves to the District or State Grievance Redressal Committee, which has **30 days**. If the officer takes no action within 15 days, the system auto-escalates to the State Grievance Nodal Officer. [Source 5]

One caution about CGRMS: the portal asks beneficiaries to confirm the family exists in the 2011 SECC data before filing an e-card grievance. If the family is genuinely on no list, a grievance cannot create eligibility — that needs the state's list correction route. [Source 5]`,
        content_hi: `e-KYC अप्रूवल के लिए कोई आधिकारिक "इतने दिन रुकें" नियम नहीं है। इसलिए यहाँ समय-सीमा नहीं, क्रम है। क्रम से आगे बढ़ें और हर स्टेप का रिकॉर्ड रखें।

1. **स्टेटस दोबारा देखें, बार-बार सबमिट न करें।** लॉगिन कर सदस्य का मौजूदा स्टेटस और रेफरेंस ID देखें। जो रिकॉर्ड अप्रूवल कतार में है, उसे बार-बार सबमिट करने से तेज़ी नहीं आएगी।
2. **देखें कि कहीं कुछ आपसे रुका तो नहीं।** "Redo e-KYC" का नोटिस, अधूरा OTP, या कोई सदस्य जिसकी e-KYC हुई ही नहीं — ये सिस्टम की देरी जैसे दिखते हैं, पर आपकी तरफ़ से बाकी हैं।
3. **14555 पर कॉल करें।** यह NHA का 24x7 टोल-फ्री कॉल सेंटर है। आधार नंबर, राशन कार्ड या Family ID और रेफरेंस ID साथ रखें। [Source 6] [Source 7]
4. **WhatsApp पर आयुष्मान सारथी आज़माएँ।** NHA ने यह चैटबॉट 29 जून 2026 को शुरू किया। **+91 72908 23838** पर "Hi" भेजें। यह 24x7 चलता है। [Source 8]
5. **आयुष्मान मित्र डेस्क या CSC जाएँ।** ऑपरेटर वही रिकॉर्ड देख सकता है, मौक़े पर दूसरे तरीक़े से e-KYC कर सकता है, और छूटा सदस्य जोड़ सकता है। [Source 1]
6. **CGRMS पर शिकायत दर्ज करें।** यह औपचारिक स्टेप है और ट्रैक होने वाला केस बनता है। [cgrms.pmjay.gov.in](https://cgrms.pmjay.gov.in) पर जाएँ। यूनिक ग्रीवांस नंबर मिलता है, साथ में SMS और ईमेल अपडेट। [Source 5]
7. **एस्केलेशन की समय-सीमा जानें।** शिकायत की समय-सीमा प्रकाशित है, e-KYC की नहीं। ज़िला ग्रीवांस नोडल अधिकारी से **15 दिन** में समाधान अपेक्षित है। न हो तो मामला ज़िला या राज्य ग्रीवांस कमेटी के पास जाता है, जिसके पास **30 दिन** हैं। अधिकारी 15 दिन में कुछ न करे तो सिस्टम खुद राज्य नोडल अधिकारी को एस्केलेट कर देता है। [Source 5]

CGRMS पर एक बात: पोर्टल ई-कार्ड शिकायत से पहले पुष्टि करने को कहता है कि परिवार 2011 की SECC सूची में है। परिवार किसी सूची में है ही नहीं, तो शिकायत से पात्रता नहीं बनेगी — उसके लिए राज्य की सूची-सुधार प्रक्रिया चाहिए। [Source 5]`
      },
      {
        heading_en: 'e-KYC rejected – how to resolve it',
        heading_hi: 'e-KYC रिजेक्ट हो गई — कैसे सुधारें?',
        content_en: `A rejection is a decision on the e-KYC details, not a ban on the family. NHA's workflow: the ISA reviews the captured e-KYC against the source record and either approves it or recommends rejection; the SHA then approves or rejects. Rejection happens when the review finds the e-KYC details do not match. [Source 1]

1. **Get the reason, in writing if you can.** Ask the CSC, hospital desk or helpline which field was flagged — name, year of birth, gender, or the document used for a member addition. Without that, you are guessing.
2. **Fix the field at its source.** Aadhaar errors go to UIDAI. A missing or wrong family member goes to the operator's Add Member flow with documents. [Source 1]
3. **Redo e-KYC after the correction.** The portal's Redo e-KYC exists for exactly this. [Source 2]
4. **If you believe the rejection is wrong, escalate with evidence.** Register on CGRMS with the reference ID, the Aadhaar number and a copy of the rejection message. A card-eligibility grievance is handled by the District Grievance Nodal Officer, with a 15-day target and a committee appeal after that. [Source 5]

NHA's own FAQ for 70+ beneficiaries shows how ordinary a redo is: a man over 70 in an existing Ayushman family is eligible for the additional top-up, but "he will need to redo his Aadhaar eKYC". [Source 3] Redoing e-KYC is a normal step, not a failure.`,
        content_hi: `रिजेक्शन e-KYC डिटेल्स पर लिया गया फ़ैसला है, परिवार पर रोक नहीं। NHA का क्रम: ISA ऑपरेटर द्वारा भरी e-KYC को सरकारी रिकॉर्ड से मिलाकर अप्रूव करता है या रिजेक्शन की सिफ़ारिश करता है; फिर SHA अप्रूव या रिजेक्ट करता है। डिटेल्स मेल न खाने पर रिजेक्शन होता है। [Source 1]

1. **कारण लिखित में लें।** CSC, अस्पताल डेस्क या हेल्पलाइन से पूछें कि कौन-सा फ़ील्ड पकड़ा गया — नाम, जन्म वर्ष, लिंग, या सदस्य जोड़ने वाला दस्तावेज़। कारण के बिना आप अंदाज़े लगा रहे हैं।
2. **फ़ील्ड जड़ से सुधारें।** आधार की गलती UIDAI के पास जाती है। परिवार का छूटा या गलत सदस्य ऑपरेटर के Add Member फ़्लो में दस्तावेज़ों के साथ जुड़ता है। [Source 1]
3. **सुधार के बाद e-KYC दोबारा करें।** पोर्टल की Redo e-KYC इसी के लिए है। [Source 2]
4. **रिजेक्शन गलत लगे तो सबूत के साथ आगे बढ़ाएँ।** रेफरेंस ID, आधार नंबर और रिजेक्शन मैसेज की कॉपी के साथ CGRMS पर शिकायत दर्ज करें। कार्ड-पात्रता की शिकायत ज़िले का ग्रीवांस नोडल अधिकारी देखता है, 15 दिन का लक्ष्य और उसके बाद कमेटी में अपील। [Source 5]

NHA का 70+ FAQ दिखाता है कि दोबारा e-KYC कितनी आम बात है: पहले से आयुष्मान परिवार में शामिल 70+ व्यक्ति को अतिरिक्त टॉप-अप मिलता है, पर "उसे आधार eKYC दोबारा करनी होगी"। [Source 3] दोबारा e-KYC विफलता नहीं, सामान्य स्टेप है।`
      },
      {
        heading_en: 'How to check Ayushman Card application status',
        heading_hi: 'आयुष्मान कार्ड आवेदन का स्टेटस कैसे चेक करें',
        content_en: `1. Open [beneficiary.nha.gov.in](https://beneficiary.nha.gov.in), or the Ayushman App from the National Health Authority. [Source 2] [Source 3]
2. Choose **Beneficiary** and log in with your 10-digit mobile number and OTP.
3. Select state, scheme and district. Choose the right scheme — the 70+ card is a separate scheme. [Source 1] [Source 3]
4. Search by Aadhaar number, Family ID, ration card number or PM-JAY ID.
5. Open the member's row and read the status. **Check Status** is a listed portal feature, and so are **Redo e-KYC** and **Link Aadhaar**. [Source 2]

If the portal shows no record, try a second search field before concluding anything. A family can be reachable by Family ID but not by a name search. For the download steps, see our [status check and PDF download guide](/articles/ayushman-card-status-check-download-online).`,
        content_hi: `1. [beneficiary.nha.gov.in](https://beneficiary.nha.gov.in) खोलें, या राष्ट्रीय स्वास्थ्य प्राधिकरण का आयुष्मान ऐप। [Source 2] [Source 3]
2. **Beneficiary** चुनें और 10 अंकों के मोबाइल नंबर व OTP से लॉगिन करें।
3. राज्य, योजना और ज़िला चुनें। सही योजना चुनें — 70+ कार्ड अलग योजना है। [Source 1] [Source 3]
4. आधार नंबर, Family ID, राशन कार्ड नंबर या PM-JAY ID से खोजें।
5. सदस्य की लाइन खोलकर स्टेटस पढ़ें। **Check Status** पोर्टल की सूचीबद्ध सुविधा है, और **Redo e-KYC** तथा **Link Aadhaar** भी। [Source 2]

कोई रिकॉर्ड न दिखे तो नतीजा मानने से पहले दूसरे फ़ील्ड से खोजें। कई परिवार Family ID से मिल जाते हैं, नाम से नहीं। डाउनलोड के स्टेप हमारी [स्टेटस चेक व PDF डाउनलोड गाइड](/hi/articles/ayushman-card-status-check-download-online) में हैं।`
      },
      {
        heading_en: 'Where to get help for PM-JAY e-KYC problems',
        heading_hi: 'PM-JAY e-KYC की समस्या में कहाँ मदद मिलेगी',
        content_en: `| Channel | What it is for | Detail |
|---|---|---|
| 14555 | NHA's 24x7 toll-free call centre: eligibility, card, hospital issues, complaints | [Source 6] |
| 1800-11-1565 | Second helpline number listed by PM-JAY technical support | [Source 7] |
| 1800-011-770 | Missed call number for the Ayushman Vay Vandana Card (70+) | [Source 6] |
| +91 72908 23838 | Ayushman Sarathi WhatsApp chatbot, 24x7, launched 29 June 2026 | [Source 8] |
| cgrms.pmjay.gov.in | Formal grievance with a tracking number | [Source 5] |
| Ayushman Mitra desk | In-person help inside an empanelled hospital; can redo e-KYC | [Source 1] |
| CSC | Operator-assisted e-KYC with fingerprint or iris; can add members | [Source 1] |
| State Health Agency | The authority that approves or rejects e-KYC in your state | [Source 1] |

Government answers in Parliament confirm that grievances can be filed through CGRMS, the 14555 call centre, the Ayushman App and the Ayushman Sarathi chatbot. [Source 9] Enrolment runs all year through the app, the portal, an empanelled hospital or a CSC. [Source 10]`,
        content_hi: `| माध्यम | किस काम के लिए | जानकारी |
|---|---|---|
| 14555 | NHA का 24x7 टोल-फ्री कॉल सेंटर: पात्रता, कार्ड, अस्पताल, शिकायत | [Source 6] |
| 1800-11-1565 | PM-JAY तकनीकी सहायता का दूसरा हेल्पलाइन नंबर | [Source 7] |
| 1800-011-770 | आयुष्मान वय वंदना कार्ड (70+) के लिए मिस्ड कॉल नंबर | [Source 6] |
| +91 72908 23838 | आयुष्मान सारथी WhatsApp चैटबॉट, 24x7, 29 जून 2026 से | [Source 8] |
| cgrms.pmjay.gov.in | ट्रैकिंग नंबर वाली औपचारिक शिकायत | [Source 5] |
| आयुष्मान मित्र डेस्क | सूचीबद्ध अस्पताल में मौक़े पर मदद; e-KYC दोबारा | [Source 1] |
| CSC | ऑपरेटर से फिंगरप्रिंट या आइरिस e-KYC; सदस्य जोड़ना | [Source 1] |
| राज्य स्वास्थ्य एजेंसी | आपके राज्य में e-KYC अप्रूव या रिजेक्ट करने वाली संस्था | [Source 1] |

संसद में दिए सरकारी जवाब पुष्टि करते हैं कि शिकायत CGRMS, 14555 कॉल सेंटर, आयुष्मान ऐप और आयुष्मान सारथी से दर्ज हो सकती है। [Source 9] नामांकन सालभर ऐप, पोर्टल, सूचीबद्ध अस्पताल या CSC से चलता है। [Source 10]`
      },
      {
        heading_en: 'Is there an official approval timeline?',
        heading_hi: 'क्या अप्रूवल की कोई आधिकारिक समय-सीमा है?',
        content_en: `**No universal timeline is published.** This is worth saying plainly, because many pages invent one.

We checked NHA's BIS manual, the NHA senior-citizen FAQ, the PM-JAY portal, the PM-JAY technical support site and the CGRMS guidelines. None of them states how many hours or days an e-KYC approval takes. The manual says only that a non-auto-approved request goes to the competent authority and the beneficiary awaits approval. [Source 1]

What is published are grievance timelines: 15 days at nodal-officer level, 30 days at committee level, and automatic escalation if the officer does not act. [Source 5] Use those numbers as your escalation clock, not as an approval promise.

If any website tells you "approval in 24 to 72 hours", ask it for the NHA document that says so. We could not find one.

**What we could not verify.** NHA does not publish a single list of the exact status labels and colours shown on the portal. This article therefore describes statuses by meaning. Some state portals and the Ayushman App may show different wording for the same state of the record.`,
        content_hi: `**कोई सार्वभौमिक समय-सीमा प्रकाशित नहीं है।** यह साफ़ कहना ज़रूरी है, क्योंकि बहुत सी वेबसाइटें मनगढ़ंत समय लिखती हैं।

हमने NHA का BIS मैनुअल, NHA का सीनियर सिटीज़न FAQ, PM-JAY पोर्टल, PM-JAY तकनीकी सहायता साइट और CGRMS गाइडलाइन देखी। किसी में नहीं लिखा है कि e-KYC अप्रूवल में कितने घंटे या दिन लगते हैं। मैनुअल सिर्फ़ कहता है कि ऑटो-अप्रूव न होने पर आवेदन सक्षम अधिकारी के पास जाता है और लाभार्थी को मंज़ूरी का इंतज़ार करना होता है। [Source 1]

जो प्रकाशित है वह शिकायत की समय-सीमा है: नोडल अधिकारी स्तर पर 15 दिन, कमेटी स्तर पर 30 दिन, और कार्य न करने पर स्वतः एस्केलेशन। [Source 5] इन्हें अपनी एस्केलेशन घड़ी मानें, अप्रूवल का वादा नहीं।

कोई वेबसाइट कहे "24 से 72 घंटे में अप्रूवल", तो उससे NHA का वह दस्तावेज़ माँगें जिसमें यह लिखा हो। हमें वह नहीं मिला।

**जो सत्यापित नहीं हो सका।** NHA पोर्टल पर दिखने वाले सभी स्टेटस लेबल और उनके रंगों की एक सूची प्रकाशित नहीं करता। इसलिए यह लेख स्टेटस को उनके अर्थ से समझाता है। कुछ राज्य पोर्टल और आयुष्मान ऐप एक ही स्थिति के लिए अलग शब्द दिखा सकते हैं।`
      },
      {
        heading_en: 'Official sources and references',
        heading_hi: 'आधिकारिक स्रोत और संदर्भ',
        content_en: `Numbers in square brackets, such as [Source 1], point to this list. Click one to jump to the matching item. Each item also says what it supports.

1. [Beneficiary Identification System (BIS) 2.0 Web User Manual, version 7.0](https://sha.kerala.gov.in/wp-content/uploads/2025/12/BIS-2.0-Web-Usermanual_English_ver7.0.pdf) — National Health Authority. **Used for:** Match score fields, 80% auto-approval, gender zero score, four methods, ISA and SHA flow, reference ID, Redo e-KYC, free card.
2. [PM-JAY Beneficiary Portal](https://beneficiary.nha.gov.in) — National Health Authority. **Used for:** Link Aadhaar, Add Member, Redo e-KYC, Check Status.
3. [FAQs on benefits for senior citizens under AB-PMJAY](https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf) — National Health Authority. **Used for:** Aadhaar e-KYC mandatory, Add Member route, redo e-KYC for the 70+ top-up.
4. [Measures taken to prevent misuse of AB-PMJAY](https://www.mohfw.gov.in/?q=en/pressrelease-195) — Ministry of Health and Family Welfare, 6 February 2025. **Used for:** Aadhaar e-KYC at card creation and Aadhaar authentication at treatment.
5. [AB PM-JAY Grievance Redressal Guidelines (CGRMS)](https://cgrms.nha.gov.in/images/d3e874c5064b96e58d3f.pdf) — National Health Authority, December 2021. **Used for:** Grievance modes, tracking number, 15-day and 30-day timelines, auto-escalation, overcharging complaints.
6. [Contact Us](https://nha.gov.in/Contact-Us) — National Health Authority. **Used for:** 14555; 1800-011-770 for the Vay Vandana Card.
7. [PM-JAY Technical Support Centre](https://support.pmjay.gov.in/) — helpline 14555 / 1800-11-1565, 24x7 tickets. **Used for:** raising a technical ticket when e-KYC or the portal fails.
8. [Ayushman Sarathi — PM-JAY WhatsApp Chatbot launched](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2278994) — Press Information Bureau, 29 June 2026. **Used for:** the Ayushman Sarathi WhatsApp number +91 72908 23838 and its helpline.
9. [Rajya Sabha Starred Question No. 245, 11 August 2026](https://sansad.in/getFile/annex/271/AS245_uQPv7w.pdf?source=pqars) — Ministry of Health and Family Welfare. **Used for:** Grievance channels.
10. [Lok Sabha Unstarred Question No. 3633, 21 March 2025](https://sansad.in/getFile/loksabhaquestions/annex/184/AU3633_Ii2GRc.pdf?source=pqals) — Ministry of Health and Family Welfare. **Used for:** Enrolment channels and self-registration.
11. [Aadhaar Authentication — FAQs](https://uidai.gov.in/authentication) — UIDAI. **Used for:** Face authentication is 1:1; OTP goes to the UIDAI-registered mobile.
12. [Authentication User Agencies — FAQs](https://uidai.gov.in/en/ecosystem/authentication-ecosystem/authentication-user-agencies.html) — UIDAI. **Used for:** Aadhaar Face RD app and device minimums.
13. [Ayushman Bharat PM-JAY official website](https://pmjay.gov.in/) — National Health Authority. **Used for:** Official e-KYC and download videos; advisory on fake websites.
14. [Ayushman Bharat eCard (BIS)](https://www.pmjay.utiitsl.com/) — UTIITSL. **Used for:** No charge to beneficiaries from 1 March 2021; PVC card free.

JanLabh is an independent information website and is not affiliated with the National Health Authority or any government department. We have not checked any individual beneficiary's application.`,
        content_hi: `वर्ग कोष्ठक में दिए नंबर, जैसे [Source 1], इस सूची की ओर इशारा करते हैं। किसी पर क्लिक करें और सीधे उसी स्रोत पर पहुँचें। हर आइटम के आगे लिखा है कि वह किस काम का है।

1. [Beneficiary Identification System (BIS) 2.0 Web User Manual, version 7.0](https://sha.kerala.gov.in/wp-content/uploads/2025/12/BIS-2.0-Web-Usermanual_English_ver7.0.pdf) — राष्ट्रीय स्वास्थ्य प्राधिकरण। **किसके लिए:** मैच स्कोर के फ़ील्ड, 80% ऑटो-अप्रूवल, लिंग पर शून्य स्कोर, चार तरीके, ISA और SHA चेन, रेफरेंस ID, Redo e-KYC, कार्ड मुफ़्त।
2. [PM-JAY लाभार्थी पोर्टल](https://beneficiary.nha.gov.in) — राष्ट्रीय स्वास्थ्य प्राधिकरण। **किसके लिए:** Link Aadhaar, Add Member, Redo e-KYC, Check Status।
3. [AB-PMJAY में वरिष्ठ नागरिकों के लाभ — FAQ](https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf) — राष्ट्रीय स्वास्थ्य प्राधिकरण। **किसके लिए:** आधार e-KYC अनिवार्य, Add Member, 70+ टॉप-अप के लिए दोबारा e-KYC।
4. [AB-PMJAY के दुरुपयोग को रोकने के उपाय](https://www.mohfw.gov.in/?q=en/pressrelease-195) — स्वास्थ्य एवं परिवार कल्याण मंत्रालय, 6 फ़रवरी 2025। **किसके लिए:** कार्ड बनते समय आधार e-KYC और इलाज के समय आधार ऑथेंटिकेशन।
5. [AB PM-JAY शिकायत निवारण दिशानिर्देश (CGRMS)](https://cgrms.nha.gov.in/images/d3e874c5064b96e58d3f.pdf) — राष्ट्रीय स्वास्थ्य प्राधिकरण, दिसंबर 2021। **किसके लिए:** शिकायत के माध्यम, ट्रैकिंग नंबर, 15 और 30 दिन की समय-सीमा, स्वतः एस्केलेशन, ज़्यादा पैसा वसूलने की शिकायतें।
6. [Contact Us](https://nha.gov.in/Contact-Us) — राष्ट्रीय स्वास्थ्य प्राधिकरण। **किसके लिए:** 14555; वय वंदना कार्ड के लिए 1800-011-770।
7. [PM-JAY तकनीकी सहायता केंद्र](https://support.pmjay.gov.in/) — हेल्पलाइन 14555 / 1800-11-1565, 24x7 टिकट। **किसके लिए:** e-KYC या पोर्टल फेल होने पर तकनीकी टिकट दर्ज करना।
8. [आयुष्मान सारथी — PM-JAY WhatsApp चैटबॉट शुरू](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2278994) — पत्र सूचना कार्यालय, 29 जून 2026। **किसके लिए:** आयुष्मान सारथी WhatsApp नंबर +91 72908 23838 और हेल्पलाइन।
9. [राज्यसभा तारांकित प्रश्न संख्या 245, 11 अगस्त 2026](https://sansad.in/getFile/annex/271/AS245_uQPv7w.pdf?source=pqars) — स्वास्थ्य एवं परिवार कल्याण मंत्रालय। **किसके लिए:** शिकायत के माध्यम।
10. [लोकसभा अतारांकित प्रश्न संख्या 3633, 21 मार्च 2025](https://sansad.in/getFile/loksabhaquestions/annex/184/AU3633_Ii2GRc.pdf?source=pqals) — स्वास्थ्य एवं परिवार कल्याण मंत्रालय। **किसके लिए:** नामांकन के माध्यम और सेल्फ-रजिस्ट्रेशन।
11. [आधार ऑथेंटिकेशन — FAQ](https://uidai.gov.in/authentication) — UIDAI। **किसके लिए:** फेस ऑथेंटिकेशन 1:1; OTP UIDAI में रजिस्टर्ड मोबाइल पर।
12. [Authentication User Agencies — FAQ](https://uidai.gov.in/en/ecosystem/authentication-ecosystem/authentication-user-agencies.html) — UIDAI। **किसके लिए:** Aadhaar Face RD ऐप और डिवाइस की न्यूनतम जानकारी।
13. [आयुष्मान भारत PM-JAY आधिकारिक वेबसाइट](https://pmjay.gov.in/) — राष्ट्रीय स्वास्थ्य प्राधिकरण। **किसके लिए:** e-KYC और डाउनलोड वीडियो; नकली वेबसाइटों पर चेतावनी।
14. [आयुष्मान भारत eCard (BIS)](https://www.pmjay.utiitsl.com/) — UTIITSL। **किसके लिए:** 1 मार्च 2021 से लाभार्थियों से कोई शुल्क नहीं; PVC कार्ड मुफ़्त।

JanLabh एक स्वतंत्र सूचना वेबसाइट है। इसका राष्ट्रीय स्वास्थ्य प्राधिकरण या किसी सरकारी विभाग से कोई संबंध नहीं है। हमने किसी लाभार्थी का आवेदन खुद जाँचा नहीं है।`
      }
    ],
    steps_en: [
      'Check which of the three fields is wrong: Aadhaar name, year of birth or gender.',
      'If Aadhaar is wrong, correct it at an Aadhaar Seva Kendra first, then return to the PM-JAY portal.',
      'Use Redo e-KYC on beneficiary.nha.gov.in after the correction, in good light.',
      'If Aadhaar OTP fails, use fingerprint or iris at a CSC or hospital Ayushman Mitra desk, or face authentication in the Ayushman App.',
      'If the record stays stuck, call 14555 or message Ayushman Sarathi on +91 72908 23838 with your reference ID.',
      'If it is still unresolved, file a CGRMS grievance and keep the grievance number for escalation.'
    ],
    steps_hi: [
      'तीन में से कौन-सा फ़ील्ड गलत है, पहले वह देखें: आधार का नाम, जन्म वर्ष या लिंग।',
      'आधार गलत है तो पहले आधार सेवा केंद्र पर सुधारें, फिर PM-JAY पोर्टल पर लौटें।',
      'सुधार के बाद beneficiary.nha.gov.in पर Redo e-KYC इस्तेमाल करें, अच्छी रोशनी में।',
      'आधार OTP फेल हो तो CSC या अस्पताल के आयुष्मान मित्र डेस्क पर फिंगरप्रिंट/आइरिस, या आयुष्मान ऐप में फेस ऑथेंटिकेशन करें।',
      'रिकॉर्ड अटका रहे तो रेफरेंस ID के साथ 14555 पर कॉल करें या +91 72908 23838 पर आयुष्मान सारथी को मैसेज करें।',
      'फिर भी हल न हो तो CGRMS पर शिकायत दर्ज करें और ग्रीवांस नंबर एस्केलेशन के लिए संभालें।'
    ],
    faqs_en: [
      {
        q: 'Why is my Ayushman Card e-KYC pending?',
        a: 'Because the match score did not cross the auto-approval mark, or the record is waiting with an approver. The score uses your Aadhaar name, year of birth and gender. A gender mismatch scores zero; other gaps send the request to the ISA and SHA for approval.'
      },
      {
        q: 'How long does Ayushman Card e-KYC approval take?',
        a: 'NHA has not published a fixed approval time. Grievance timelines are published (15 days at district nodal-officer level, 30 days at committee level), but those are complaint deadlines, not e-KYC deadlines.'
      },
      {
        q: 'What should I do if my e-KYC details are not matching?',
        a: 'Compare three fields — name, year of birth, gender. Correct the wrong field at its source. If Aadhaar is wrong, correct Aadhaar at an Aadhaar Seva Kendra, then redo e-KYC. If the scheme record is wrong or a member is missing, an operator must fix it with documents.'
      },
      {
        q: 'Can I complete Ayushman Card e-KYC again?',
        a: 'Yes. The beneficiary portal has a Redo e-KYC feature, and NHA\'s own 70+ FAQ tells existing beneficiaries to redo Aadhaar e-KYC when they claim the senior top-up.'
      },
      {
        q: 'Can I correct my Aadhaar details after submission?',
        a: 'PM-JAY cannot edit Aadhaar. Demographic corrections happen at UIDAI\'s Aadhaar Seva Kendra. After the Aadhaar is updated, redo e-KYC on the PM-JAY portal so the new data is captured.'
      },
      {
        q: 'What happens if Ayushman Card e-KYC is rejected?',
        a: 'The request is closed as rejected, not the family\'s eligibility. Ask which field was flagged, correct it, and redo e-KYC. If the rejection looks wrong, file a CGRMS grievance with the reference ID.'
      },
      {
        q: 'How can I check my PM-JAY e-KYC status?',
        a: 'Log in at beneficiary.nha.gov.in as a beneficiary with mobile OTP, choose state, scheme and district, search by Aadhaar number, Family ID or ration card, and open the member\'s row.'
      },
      {
        q: 'Can I complete e-KYC without visiting a hospital?',
        a: 'Yes. Enrolment is application-based and runs all year through the Ayushman App, the beneficiary portal, an empanelled hospital or a CSC. Self-registration is available on the app and portal.'
      },
      {
        q: 'Is Aadhaar OTP mandatory for e-KYC?',
        a: 'No. NHA lists four methods: Aadhaar OTP, fingerprint, iris and face authentication. Aadhaar OTP is the method the web portal uses for self e-KYC, so if your mobile is not linked to Aadhaar, a CSC or hospital operator with a fingerprint or iris device is your route.'
      },
      {
        q: 'Where can I complain about an Ayushman Card verification problem?',
        a: 'Call 14555, message the Ayushman Sarathi WhatsApp chatbot on +91 72908 23838, or register on cgrms.pmjay.gov.in and keep the grievance number.'
      }
    ],
    faqs_hi: [
      {
        q: 'मेरी आयुष्मान कार्ड e-KYC पेंडिंग क्यों है?',
        a: 'क्योंकि मैच स्कोर ऑटो-अप्रूवल की सीमा तक नहीं पहुँचा, या रिकॉर्ड किसी अप्रूवर के पास बाकी है। स्कोर आधार के नाम, जन्म वर्ष और लिंग से बनता है। लिंग गलत हो तो शून्य; बाकी अंतर पर आवेदन ISA और SHA के पास जाता है।'
      },
      {
        q: 'आयुष्मान कार्ड e-KYC अप्रूवल में कितना समय लगता है?',
        a: 'NHA ने कोई निश्चित समय प्रकाशित नहीं किया। शिकायत की समय-सीमा प्रकाशित है (ज़िला नोडल अधिकारी स्तर पर 15 दिन, कमेटी स्तर पर 30 दिन), पर वे शिकायत की सीमाएँ हैं, e-KYC की नहीं।'
      },
      {
        q: 'डिटेल्स मैच नहीं हो रहीं, तो क्या करें?',
        a: 'तीन फ़ील्ड देखें — नाम, जन्म वर्ष, लिंग। जो गलत है उसे जड़ से सुधारें। आधार गलत है तो आधार सेवा केंद्र पर सुधारें, फिर e-KYC दोबारा करें। सरकारी रिकॉर्ड गलत है या सदस्य छूटा है, तो ऑपरेटर दस्तावेज़ों के साथ सुधारेगा।'
      },
      {
        q: 'क्या मैं आयुष्मान कार्ड e-KYC दोबारा कर सकता हूँ?',
        a: 'हाँ। लाभार्थी पोर्टल में Redo e-KYC सुविधा है, और NHA का 70+ FAQ भी पुराने लाभार्थियों से आधार e-KYC दोबारा करने को कहता है।'
      },
      {
        q: 'सबमिट करने के बाद आधार की डिटेल्स सुधार सकते हैं?',
        a: 'PM-JAY आधार नहीं बदल सकता। जनसांख्यिकीय सुधार UIDAI के आधार सेवा केंद्र पर होते हैं। आधार अपडेट होने के बाद PM-JAY पोर्टल पर e-KYC दोबारा करें।'
      },
      {
        q: 'e-KYC रिजेक्ट हो गई तो क्या होगा?',
        a: 'आवेदन रिजेक्ट बंद होता है, परिवार की पात्रता नहीं। पूछें कौन-सा फ़ील्ड पकड़ा गया, उसे सुधारें और e-KYC दोबारा करें। रिजेक्शन गलत लगे तो रेफरेंस ID के साथ CGRMS पर शिकायत डालें।'
      },
      {
        q: 'PM-JAY e-KYC स्टेटस कैसे देखें?',
        a: 'beneficiary.nha.gov.in पर मोबाइल OTP से Beneficiary लॉगिन करें, राज्य-योजना-ज़िला चुनें, आधार नंबर/Family ID/राशन कार्ड से खोजें और सदस्य की लाइन खोलें।'
      },
      {
        q: 'अस्पताल जाए बिना e-KYC हो सकती है?',
        a: 'हाँ। नामांकन आवेदन-आधारित और सालभर चलने वाला है — आयुष्मान ऐप, लाभार्थी पोर्टल, सूचीबद्ध अस्पताल या CSC से। ऐप और पोर्टल पर सेल्फ-रजिस्ट्रेशन उपलब्ध है।'
      },
      {
        q: 'क्या आधार OTP e-KYC के लिए अनिवार्य है?',
        a: 'नहीं। NHA चार तरीके मानता है: आधार OTP, फिंगरप्रिंट, आइरिस और फेस ऑथेंटिकेशन। वेब पोर्टल पर सेल्फ e-KYC आधार OTP से होती है, इसलिए आधार से मोबाइल जुड़ा न हो तो CSC या अस्पताल का ऑपरेटर फिंगरप्रिंट/आइरिस से करेगा।'
      },
      {
        q: 'आयुष्मान कार्ड वेरिफिकेशन की शिकायत कहाँ करें?',
        a: '14555 पर कॉल करें, +91 72908 23838 पर आयुष्मान सारथी WhatsApp चैटबॉट को मैसेज करें, या cgrms.pmjay.gov.in पर शिकायत दर्ज कर ग्रीवांस नंबर संभालें।'
      }
    ],
    relatedSchemeSlug: 'ayushman-bharat-pmjay-health-card',
    officialLinks: [
      {
        title_en: 'Official NHA Beneficiary Portal (e-KYC, status, download)',
        title_hi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण आधिकारिक लाभार्थी पोर्टल (e-KYC, स्टेटस, डाउनलोड)',
        url: 'https://beneficiary.nha.gov.in'
      },
      {
        title_en: 'Central Grievance Redressal Management System (CGRMS)',
        title_hi: 'केंद्रीय शिकायत निवारण प्रबंधन प्रणाली (CGRMS)',
        url: 'https://cgrms.pmjay.gov.in'
      },
      {
        title_en: 'NHA FAQ for senior citizens (70+ card)',
        title_hi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण FAQ — वरिष्ठ नागरिक (70+ कार्ड)',
        url: 'https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf'
      },
      {
        title_en: 'NHA BIS 2.0 User Manual (e-KYC rules and match score)',
        title_hi: 'NHA BIS 2.0 यूज़र मैनुअल (e-KYC नियम और मैच स्कोर)',
        url: 'https://sha.kerala.gov.in/wp-content/uploads/2025/12/BIS-2.0-Web-Usermanual_English_ver7.0.pdf'
      }
    ]
  }
];

export const ARTICLES: Article[] = [...BASE_ARTICLES, NSP_LAST_DATE_ARTICLE, SAMAGRA_ID_ARTICLE, ATAL_KRISHAK_ARTICLE, UP_BIJLI_OTS_ARTICLE, UP_RATION_CARD_ARTICLE];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
