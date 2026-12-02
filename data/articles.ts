import { Article } from '@/types';

export const ARTICLES: Article[] = [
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
    relatedSchemeSlug: 'pm-kisan-samman-nidhi',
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
    title_en: 'Jharkhand Government Schemes: Who Gets What, and How to Apply',
    title_hi: 'झारखंड सरकारी योजना लिस्ट: किसे क्या मिलता है और आवेदन कैसे करें',
    seoTitle_en: 'Jharkhand Government Schemes: Who Gets What, and How to Apply',
    seoTitle_hi: 'झारखंड सरकारी योजना लिस्ट: किसे क्या मिलता है और आवेदन कैसे करें',
    lastChecked_en: 'Last checked: December 2026',
    lastChecked_hi: 'आखिरी बार जाँचा गया: दिसंबर 2026',
    category: 'how-to',
    categoryLabel_en: 'Schemes',
    categoryLabel_hi: 'योजनाएं',
    publishedDate: 'November 13, 2026',
    updatedDate: 'December 2, 2026',
    lastVerified: 'December 2, 2026',
    readTime_en: '6 min read',
    readTime_hi: '6 मिनट पढ़ें',
    bannerImage: '/images/articles/jharkhand-government-schemes-list.jpg',
    summary_en: 'This page lists the main welfare schemes run by the Government of Jharkhand, with the same three things for each one: how much you get, who can apply, and where to apply. Every scheme here links to its own official portal, so you can check your own case instead of trusting a forwarded message.',
    summary_hi: 'इस पेज पर झारखंड सरकार की मुख्य कल्याणकारी योजनाएँ हैं, और हर योजना के साथ तीन ही बातें: कितना पैसा मिलता है, कौन आवेदन कर सकता है, और कहाँ आवेदन करना है। हर योजना के साथ उसका आधिकारिक पोर्टल दिया है, ताकि आप किसी फॉरवर्ड मैसेज पर भरोसा करने के बजाय अपना मामला खुद देख सकें।',
    metaDescription_en: "Jharkhand's main welfare schemes in one place: how much money each one gives, who can apply, and the official portal for each. No middlemen, no fees.",
    metaDescription_hi: 'झारखंड की मुख्य कल्याणकारी योजनाएँ एक जगह: किस योजना में कितना पैसा मिलता है, कौन आवेदन कर सकता है, और हर योजना का आधिकारिक पोर्टल।',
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
      }
    ]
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
        content_en: 'The portal displays one of three distinct status badges:\n• Approved (Green): Your e-KYC has been successfully matched and validated by the State Health Authority. The card is fully active, and you can download the PDF immediately.\n• Pending Approval (Yellow): Your application is submitted and undergoing automated matching or district verification. This usually resolves within 24 to 72 hours.\n• Action Required / e-KYC Pending (Red/Orange): Your Aadhaar e-KYC was not submitted or encountered an authentication error. You must click "e-KYC" to re-authenticate with live photo capture.',
        content_hi: 'सर्च परिणाम में तीन प्रकार के स्टेटस दिखाई देते हैं:\n• Approved (हरा): आपकी ई-केवाईसी पूरी तरह सही पाई गई है और कार्ड सक्रिय है। आप इसे तुरंत डाउनलोड कर सकते हैं।\n• Pending Approval (पीला): आवेदन जमा हो चुका है और सत्यापन प्रक्रिया में है। यह आमतौर पर 24 से 72 घंटों में अप्रूव हो जाता है।\n• Action Required / e-KYC Pending (लाल/नारंगी): ई-केवाईसी अधूरी है या फोटो/ओटीपी मिलान नहीं हो सका। आपको "e-KYC" बटन पर क्लिक करके दोबारा सत्यापन करना होगा।'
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
        a: 'Under the standard automated algorithm, approval is typically instant or processed within 24 to 48 hours. If pending longer than 7 days, check our troubleshooting guide or contact helpline 14555.'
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
        a: 'स्वचालित प्रणाली में कार्ड तुरंत या 24 से 48 घंटे में अप्रूव हो जाता है। यदि 7 दिनों से अधिक समय से पेंडिंग है, तो हमारा समस्या समाधान गाइड देखें या 14555 पर संपर्क करें।'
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
    title_en: 'Ayushman Card Pending or Rejected: Fix e-KYC Errors',
    title_hi: 'आयुष्मान कार्ड रिजेक्ट या पेंडिंग? e-KYC ऐसे सुधारें',
    category: 'problem-solution',
    categoryLabel_en: 'Fix Errors & Solutions',
    categoryLabel_hi: 'समस्या व समाधान',
    publishedDate: 'November 18, 2026',
    updatedDate: 'November 18, 2026',
    lastVerified: 'November 18, 2026',
    readTime_en: '6 min read',
    readTime_hi: '6 मिनट पढ़ें',
    summary_en: 'Solutions for failed Ayushman card e-KYC, Aadhaar photo/name mismatch, and prolonged pending approval status. Official grievance steps via helpline 14555 and CGRMS portal.',
    summary_hi: 'आयुष्मान कार्ड व 70+ वय वंदना आवेदन में e-KYC फेल, नाम व फोटो मिसमैच, या पेंडिंग अप्रूवल की समस्या का प्रमाणित समाधान। हेल्पलाइन 14555 व CGRMS पर शिकायत की विधि।',
    metaDescription_en: 'Ayushman application pending or e-KYC failed? Learn how to fix Aadhaar name mismatch, redo biometric verification, and file grievances on 14555 or CGRMS.',
    metaDescription_hi: 'आयुष्मान कार्ड e-KYC फेल, नाम मिसमैच या पेंडिंग अप्रूवल का समाधान। आधार री-वेरिफिकेशन और CGRMS / 14555 पर शिकायत दर्ज करने की आधिकारिक प्रक्रिया।',
    keywords: [
      'ayushman card 70 plus apply kiya par approve nahi hua',
      'ayushman vay vandana e-kyc fail',
      'ayushman card naam mismatch',
      'ayushman card pending approval',
      'ayushman card rejection reason',
      'ayushman card e-kyc problem solution',
      'cgrms pmjay grievance'
    ],
    bannerImage: '/images/schemes/ayushman-bharat-pmjay-health-card.png',
    problemHighlight_en: 'Applicants frequently encounter e-KYC photo matching failures, Aadhaar name mismatches, or status stuck in "Pending Approval" for weeks without knowing how to rectify the error.',
    problemHighlight_hi: 'आयुष्मान कार्ड या वय वंदना आवेदन के दौरान फोटो मिलान न होना, आधार व राशन कार्ड में नाम की स्पेलिंग में अंतर, या हफ्तों तक "Pending Approval" में फंसे रहने की समस्या आम है।',
    solutionSummary_en: 'Understand the root cause of rejection, redo facial authentication via the Aadhaar FaceRD app, update Aadhaar demographic details at a local enrolment center, or escalate via CGRMS and helpline 14555.',
    solutionSummary_hi: 'रिजेक्शन का कारण समझें, "Aadhaar FaceRD" ऐप से दोबारा सही रोशनी में फेस स्कैन करें, आधार सेवा केंद्र पर नाम सुधारें, अथवा 14555 और CGRMS पोर्टल पर आधिकारिक शिकायत दर्ज करें।',
    sections: [
      {
        heading_en: 'Common Reasons for Ayushman Card Application Rejection & Delays',
        heading_hi: 'आयुष्मान कार्ड पेंडिंग या रिजेक्ट होने के प्रमुख कारण',
        content_en: 'When applying for general PM-JAY or the 70+ Ayushman Vay Vandana Card, applications are typically flagged or held in pending status due to three core issues:\n1. Demographic Name Mismatch: The spelling of the beneficiary\'s name in the SECC/ration database differs significantly from the name in their Aadhaar card.\n2. Photo Match Score Below Threshold: The live photograph captured during mobile registration does not sufficiently match the historical biometric image stored in UIDAI records.\n3. Age Determination Below 70 Years: For Ayushman Vay Vandana, the Aadhaar birth year reflects 1957 or later, meaning the applicant has not yet officially completed 70 years.',
        content_hi: 'सामान्य आयुष्मान या 70+ वय वंदना कार्ड आवेदन के समय फॉर्म पेंडिंग रहने या रिजेक्ट होने के तीन मुख्य कारण होते हैं:\n1. नाम की स्पेलिंग में अंतर: सरकारी रिकॉर्ड (राशन कार्ड/एसईसीसी) में दर्ज नाम और आधार कार्ड के नाम में अंतर होना।\n2. फोटो मैच स्कोर कम होना: मोबाइल कैमरे से ली गई लाइव सेल्फी का आधार में दर्ज पुरानी फोटो से पर्याप्त मिलान न होना।\n3. आयु 70 वर्ष से कम होना: वय वंदना योजना में आधार में दर्ज जन्म वर्ष 1956 के बाद (जैसे 1957 या 1958) होने पर सिस्टम आवेदन स्वीकार नहीं करता।'
      },
      {
        heading_en: 'Fix 1: How to Resolve e-KYC Photo Mismatch & FaceRD Errors',
        heading_hi: 'समाधान 1: e-KYC फोटो मिसमैच व फेस आरडी (FaceRD) एरर कैसे ठीक करें',
        content_en: 'If your e-KYC fails with a photo mismatch error:\n• Install the official "Aadhaar FaceRD" app developed by UIDAI from Google Play Store alongside the "Ayushman App". Do not open FaceRD directly; it functions as a background verification service for the Ayushman App.\n• Position the applicant in a well-lit room facing natural daylight against a plain white or light-colored wall. Avoid shadows, hats, or dark spectacles.\n• When prompted during the camera scan, ensure the applicant blinks naturally to register liveliness.\n• If facial authentication continues to fail due to elderly facial changes, visit a Common Service Centre (CSC) or hospital Ayushman Mitra desk for Biometric Fingerprint or Iris authentication.',
        content_hi: 'यदि e-KYC के दौरान फोटो मिसमैच का एरर आता है:\n• गूगल प्ले स्टोर से UIDAI का आधिकारिक "Aadhaar FaceRD" ऐप इंस्टॉल करें। इसे अलग से खोलने की जरूरत नहीं है, यह आयुष्मान ऐप के बैकग्राउंड में काम करता है।\n• बुजुर्ग को अच्छी रोशनी वाले कमरे में सादे बैकग्राउंड के सामने बैठाएं। चेहरे पर परछाईं या चश्मा न हो।\n• कैमरा स्कैन के दौरान आंखें झपकाने (Blink) को कहें ताकि लाइवनेस डिटेक्ट हो सके।\n• यदि चेहरे से ऑथेंटिकेशन बार-बार फेल हो, तो नजदीकी प्रज्ञा केंद्र (CSC) या अस्पताल के आयुष्मान मित्र काउंटर पर जाकर फिंगरप्रिंट या आइरिस (आंखों की पुतली) से बायोमेट्रिक सत्यापन कराएं।'
      },
      {
        heading_en: 'Fix 2: Resolving Name and Date of Birth Differences with Aadhaar',
        heading_hi: 'समाधान 2: आधार में नाम और जन्मतिथि का अंतर कैसे सुधारें',
        content_en: 'The NHA portal algorithm pulls identity data directly from UIDAI. If an applicant is legally 70 years old but their Aadhaar records an incorrect birth year (e.g., 1958 instead of 1954), the portal will reject the Vay Vandana application automatically.\nTo rectify this: visit an official Aadhaar Seva Kendra with valid age documentation (such as a PAN card, voter ID, school leaving certificate, or birth certificate) to update the date of birth in UIDAI records. Once the updated Aadhaar is generated, re-apply on beneficiary.nha.gov.in.',
        content_hi: 'एनएचए पोर्टल सीधे आधार डेटाबेस से आयु पढ़ता है। यदि बुजुर्ग वास्तव में 70 वर्ष के हैं लेकिन आधार में जन्म वर्ष गलती से 1956 के बाद का दर्ज है, तो पोर्टल आवेदन तुरंत रोक देगा।\nइसे सुधारने के लिए: नजदीकी आधार सेवा केंद्र जाकर वैध दस्तावेज (पैन कार्ड, वोटर आईडी, या जन्म प्रमाण पत्र) देकर आधार में सही जन्मतिथि अपडेट कराएं। आधार अपडेट होते ही beneficiary.nha.gov.in पर दोबारा आवेदन करें।'
      },
      {
        heading_en: 'Fix 3: What to Do If Status Is Stuck in "Pending Approval"',
        heading_hi: 'समाधान 3: आवेदन कई दिनों से "Pending Approval" में अटका हो तो क्या करें',
        content_en: 'When a card displays "Pending Approval", it is waiting in the digital queue of the State Health Authority (SHA) or district verification officer. While most applications clear within 48 hours, high application volumes can cause backlogs of 7 to 14 days.\nIf your status remains pending beyond 7 business days:\n1. Log in to beneficiary.nha.gov.in and confirm no "Redo e-KYC" action alert is displayed.\n2. Call the National Health Authority toll-free helpline at 14555, provide your Aadhaar number, and request a status escalation.\n3. If unresolved, register a formal complaint on the official Central Grievance Redressal Management System (CGRMS) at cgrms.pmjay.gov.in.',
        content_hi: 'यदि स्टेटस "Pending Approval" दिखा रहा है, तो आवेदन राज्य स्वास्थ्य एजेंसी (SHA) या जिला सत्यापन अधिकारी के स्तर पर कतार में है। आमतौर पर 48 घंटे में अप्रूवल मिल जाता है, लेकिन भीड़ के समय 7 से 10 दिन लग सकते हैं।\nयदि 7 दिनों से अधिक समय से पेंडिंग रहे:\n1. beneficiary.nha.gov.in पर लॉगिन कर देखें कि कहीं "Redo e-KYC" का विकल्प तो नहीं आया है।\n2. राष्ट्रीय टोल-फ्री हेल्पलाइन 14555 पर कॉल करें, अपना आधार नंबर बताएं और शिकायत दर्ज कराएं।\n3. इसके अलावा आधिकारिक शिकायत पोर्टल cgrms.pmjay.gov.in पर जाकर ऑनलाइन ग्रीवेंस दर्ज करें।'
      },
      {
        heading_en: 'Cross-Verification & Related Guides',
        heading_hi: 'संबंधित सत्यापन व कार्ड गाइड',
        content_en: 'To check whether your application status has moved to approved, refer to our step-by-step check Vay Vandana card status and download guide. To review the universal eligibility and enrollment guidelines for senior citizens, see our Ayushman Vay Vandana Card for seniors 70+ hub. For general family coverage rules, read our Ayushman Bharat PM-JAY (general family cover) guide.',
        content_hi: 'अपना लाइव स्टेटस दोबारा जांचने हेतु हमारा आयुष्मान कार्ड स्टेटस चेक और आधार से PDF डाउनलोड गाइड देखें। 70+ बुजुर्गों के सार्वभौमिक नियमों के लिए 70+ बुजुर्गों के लिए आयुष्मान वय वंदना कार्ड हब देखें। परिवार के सामान्य कोटे की जानकारी हेतु आयुष्मान भारत PM-JAY (सामान्य योजना) पढ़ें।'
      }
    ],
    steps_en: [
      'Identify the error message on beneficiary.nha.gov.in (Photo mismatch, Name mismatch, or SHA pending).',
      'For photo issues: use Aadhaar FaceRD app in bright lighting or complete biometric verification at CSC.',
      'For date of birth issues: update birth year at an Aadhaar Seva Kendra prior to portal re-submission.',
      'If pending over 7 days: call NHA national helpline 14555 with your 12-digit Aadhaar number.',
      'File an online escalation ticket at cgrms.pmjay.gov.in if the application remains blocked.'
    ],
    steps_hi: [
      'beneficiary.nha.gov.in पर एरर का कारण जांचें (फोटो मिसमैच, नाम का अंतर या पेंडिंग अप्रूवल)।',
      'फोटो समस्या हेतु: दिन की रोशनी में Aadhaar FaceRD ऐप इस्तेमाल करें या CSC पर फिंगरप्रिंट सत्यापन कराएं।',
      'उम्र की गड़बड़ी हेतु: आधार सेवा केंद्र पर जन्म वर्ष सही कराने के बाद ही पुनः आवेदन करें।',
      '7 दिन से अधिक पेंडिंग होने पर: 14555 पर आधार नंबर देकर स्टेटस शिकायत दर्ज कराएं।',
      'समस्या न सुलझने पर cgrms.pmjay.gov.in पोर्टल पर आधिकारिक ऑनलाइन टिकट दर्ज करें।'
    ],
    faqs_en: [
      {
        q: 'Why does Ayushman Card e-KYC say "Photo Matching Failed"?',
        a: 'The portal requires an algorithmic match between your live captured selfie and your official Aadhaar database photograph. Poor lighting, shadows, or major physical changes can cause this. Retake in daylight against a white wall or visit a CSC for fingerprint authentication.'
      },
      {
        q: 'How can I fix a name spelling difference between my ration card and Aadhaar?',
        a: 'If the name difference is minor, the biometric e-KYC algorithm can often validate the record. If the spelling difference is substantial, update your name at an Aadhaar Seva Kendra or apply through a CSC operator where demographic override can be submitted with supporting documents.'
      },
      {
        q: 'What should I do if my 70+ Vay Vandana application shows rejected?',
        a: 'Check the rejection reason displayed on the portal. The most common cause is an Aadhaar birth year after 1956. Correct your birth year in Aadhaar or call 14555 for specific state nodal office instructions.'
      },
      {
        q: 'How do I lodge a complaint for a delayed Ayushman card?',
        a: 'Visit the official Central Grievance Redressal Management System at cgrms.pmjay.gov.in, select "Register Grievance AB-PMJAY", input your details, or call toll-free 14555.'
      },
      {
        q: 'Can I re-apply if my initial e-KYC was rejected?',
        a: 'Yes. You can re-open beneficiary.nha.gov.in at any time, log in with mobile OTP, and submit fresh e-KYC once demographic or photo issues are resolved.'
      },
      {
        q: 'Is there any fee to fix Ayushman e-KYC errors?',
        a: 'No. Enrolment and e-KYC correction on beneficiary.nha.gov.in and the official Ayushman App are completely free of cost.'
      }
    ],
    faqs_hi: [
      {
        q: 'आयुष्मान कार्ड e-KYC में "Photo Matching Failed" एरर क्यों आता है?',
        a: 'सिस्टम आपकी लाइव सेल्फी का आधार डेटाबेस की पुरानी फोटो से मिलान करता है। खराब रोशनी, परछाईं या उम्र के बदलाव से मिलान स्कोर कम हो सकता है। दिन की रोशनी में दोबारा फोटो लें या सीएससी पर फिंगरप्रिंट से कराएं।'
      },
      {
        q: 'राशन कार्ड और आधार में नाम की स्पेलिंग अलग होने पर क्या करें?',
        a: 'यदि अंतर मामूली है, तो बायोमेट्रिक ई-केवाईसी से सत्यापन हो जाता है। यदि अंतर ज्यादा है, तो आधार केंद्र जाकर नाम सुधरवाएं अथवा सीएससी पर संबंधित पहचान पत्र देकर फॉर्म अग्रसारित कराएं।'
      },
      {
        q: '70+ वय वंदना कार्ड रिजेक्ट होने पर क्या करना चाहिए?',
        a: 'पोर्टल पर रिजेक्शन का कारण देखें। इसका 95% कारण आधार में जन्म वर्ष 1956 के बाद का होना होता है। आधार में जन्मतिथि सही कराएं या 14555 पर शिकायत दर्ज कराएं।'
      },
      {
        q: 'आयुष्मान कार्ड बनने में देरी होने पर ऑनलाइन शिकायत कहां करें?',
        a: 'आधिकारिक निवारण पोर्टल cgrms.pmjay.gov.in पर जाकर "Register Grievance AB-PMJAY" चुनें या टोल-फ्री 14555 पर सीधे कॉल करें।'
      },
      {
        q: 'क्या रिजेक्ट होने के बाद दोबारा e-KYC की जा सकती है?',
        a: 'हाँ, बिल्कुल। आप beneficiary.nha.gov.in पर कभी भी लॉगिन करके दोबारा e-KYC सबमिट कर सकते हैं।'
      },
      {
        q: 'e-KYC त्रुटि सुधारने के लिए कोई सरकारी शुल्क लगता है?',
        a: 'नहीं। आधिकारिक पोर्टल और आयुष्मान ऐप पर e-KYC व कार्ड निर्माण पूर्णतः निःशुल्क (Free) है।'
      }
    ],
    relatedSchemeSlug: 'senior-citizen-ayushman-card-70-plus',
    officialLinks: [
      {
        title_en: 'Central Grievance Redressal Management System (CGRMS)',
        title_hi: 'केंद्रीय शिकायत निवारण प्रबंधन प्रणाली (CGRMS)',
        url: 'https://cgrms.pmjay.gov.in'
      },
      {
        title_en: 'Official NHA Beneficiary Verification Portal',
        title_hi: 'राष्ट्रीय स्वास्थ्य प्राधिकरण आधिकारिक लाभार्थी पोर्टल',
        url: 'https://beneficiary.nha.gov.in'
      }
    ]
  }
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
