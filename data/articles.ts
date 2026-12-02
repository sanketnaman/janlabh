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
    title_en: 'Jharkhand Government Schemes: Complete 25+ Yojana List, Eligibility & PDF Form Guide',
    title_hi: 'झारखंड सरकारी योजना लिस्ट PDF: सभी 26+ कल्याणकारी योजनाओं की सूची, पात्रता व फॉर्म गाइड',
    seoTitle_en: 'Jharkhand Government Schemes: 25+ Yojana List & PDF Forms',
    seoTitle_hi: 'झारखंड सरकारी योजना लिस्ट PDF: 26+ योजनाएं व पात्रता',
    category: 'documents',
    categoryLabel_en: 'Documents & PDFs',
    categoryLabel_hi: 'दस्तावेज़ व पीडीएफ',
    publishedDate: 'November 13, 2026',
    updatedDate: 'November 23, 2026',
    lastVerified: 'November 23, 2026',
    readTime_en: '10 min read',
    readTime_hi: '10 मिनट पढ़ें',
    summary_en: 'Complete 2026 master directory to all 26+ welfare schemes launched by the Government of Jharkhand. Explore cash benefits, exact eligibility rules, official portal links, Jharsewa tracking procedures, and PDF form instructions for Maiya Samman, Abua Awas, Guruji Student Credit Card, Krishi Rin Mafi, and Sarvajan Pension.',
    summary_hi: 'झारखंड सरकार द्वारा राज्य के नागरिकों के लिए संचालित सभी 26+ प्रमुख कल्याणकारी योजनाओं (मंईयां सम्मान, अबुआ आवास, गुरुजी स्टूडेंट क्रेडिट कार्ड, सर्वजन पेंशन, कृषि ऋण माफी, बिरसा फसल बीमा आदि) की संपूर्ण मास्टर सूची, पात्रता मानदंड, लाभ राशि, झारसेवा पोर्टल ट्रैकिंग और आधिकारिक पीडीएफ फॉर्म डाउनलोड गाइड।',
    metaDescription_en: '✅ List of Government Schemes in Jharkhand 2026 PDF: Complete master directory of 26+ state welfare schemes. Check eligibility, ₹15L education loan, ₹2L farmer debt waiver, ₹2L housing grant, application forms & official portals.',
    metaDescription_hi: '✅ झारखंड सरकारी योजना लिस्ट 2026 PDF: मंईयां सम्मान, अबुआ आवास, सर्वजन पेंशन, गुरुजी क्रेडिट कार्ड सहित सभी 26+ योजनाओं की सूची, लाभ राशि, पात्रता, झारसेवा ट्रैकिंग व फॉर्म डाउनलोड की पूरी जानकारी।',
    keywords: [
      'list of government schemes in jharkhand pdf',
      'jharkhand government schemes list 2026',
      'jharkhand all yojana list in hindi pdf',
      'jharkhand sarkar ki yojana list 2026',
      'jharkhand sarkari yojana form download pdf',
      'jharkhand government welfare schemes directory 2026',
      'maiya samman yojana jharkhand status check online',
      'maiya samman yojana self declaration form pdf download',
      'maiya samman yojana 2500 per month installment date jharkhand',
      'abua awas yojana jharkhand beneficiary list pdf',
      'abua awas yojana form download jharkhand pdf',
      'abua awas yojana status check online jharkhand',
      'guruji student credit card yojana jharkhand apply online',
      'guruji student credit card eligibility and interest rate',
      'guruji student credit card guidelines pdf download',
      'ekalyan jharkhand scholarship status check 2026',
      'sarvajan pension yojana jharkhand online apply form',
      'sarvajan pension yojana 50 years age relaxation rules jharkhand',
      'jharkhand krishi rin mafi yojana beneficiary list 2026',
      'krishi rin mafi yojana jharkhand 2 lakh waiver status',
      'mukhyamantri pashudhan vikas yojana jharkhand form pdf',
      'birsa fasal bima yojana jharkhand apply online',
      'jharsewa tracking caste certificate',
      'jharsewa jharkhand residential certificate download online',
      'झारखंड सरकारी योजना लिस्ट 2026 pdf',
      'झारखंड की सभी योजनाएं 2026',
      'मंईयां सम्मान योजना फॉर्म डाउनलोड पीडीएफ झारखंड',
      'अबुआ आवास योजना लिस्ट झारखंड 2026',
      'सर्वजन पेंशन योजना झारखंड ऑनलाइन आवेदन फॉर्म',
      'झारखंड कृषि ऋण माफी योजना लाभार्थी सूची',
      'गुरुजी स्टूडेंट क्रेडिट कार्ड योजना ऑनलाइन आवेदन'
    ],
    bannerImage: '/images/articles/jharkhand-government-schemes-list-2026-pdf.webp',
    problemHighlight_en: 'Citizens across Jharkhand frequently struggle to discover all eligible state-sponsored cash benefits and welfare programs scattered across multiple department portals and local offices.',
    problemHighlight_hi: 'झारखंड के नागरिकों को अक्सर यह पता नहीं चल पाता कि राज्य सरकार उनके वर्ग (महिला, किसान, युवा, बुजुर्ग) के लिए कौन-कौन सी योजनाएं चला रही है, आधिकारिक फॉर्म कहां से मिलता है और पात्रता कैसे जांची जाती है।',
    solutionSummary_en: 'This comprehensive 2026 master directory classifies every active Jharkhand scheme with an interactive 26-scheme quick matrix, exact financial benefit amounts, Jharsewa certificate requirements, official portal links, and verified PDF form downloads.',
    solutionSummary_hi: 'यह प्रमाणित मास्टर डायरेक्टरी झारखंड की सभी 26+ सक्रिय योजनाओं को एक इंटरेक्टिव त्वरित तुलना तालिका, सटीक आर्थिक सहायता राशि, झारसेवा प्रमाण पत्र प्रक्रिया और सीधे आधिकारिक पीडीएफ फॉर्म लिंक के साथ प्रस्तुत करती है।',
    
    // Master 26-Scheme Quick Comparison Matrix
    schemesMatrix: [
      {
        id: 1,
        name_en: 'Mukhyamantri Maiya Samman Yojana (JMMSY)',
        name_hi: 'मुख्यमंत्री मंईयां सम्मान योजना (JMMSY)',
        category_en: 'Women Welfare',
        category_hi: 'महिला कल्याण',
        benefit_en: '₹1,000 / month (₹12,000/yr via DBT) · ₹2,500/mo revision approved',
        benefit_hi: '₹1,000 प्रति माह (₹12,000 सालाना DBT) · ₹2,500/माह संशोधन प्रस्तावित',
        eligibility_en: 'Resident women aged 18 to 50 years in non-taxpayer ration card families',
        eligibility_hi: '18 से 50 वर्ष की झारखंड निवासी महिलाएं (गैर-करदाता राशन कार्ड परिवार)',
        portalName: 'mmmsy.jharkhand.gov.in',
        portalUrl: 'https://mmmsy.jharkhand.gov.in',
        slug: 'jharkhand-mukhyamantri-maiya-samman-yojana'
      },
      {
        id: 2,
        name_en: 'Savitribai Phule Kishori Samriddhi Yojana (SPKSY)',
        name_hi: 'सावित्रीबाई फुले किशोरी समृद्धि योजना',
        category_en: 'Girl Child Welfare',
        category_hi: 'बालिका कल्याण',
        benefit_en: 'Up to ₹40,000 total grant across Classes 8-12 + ₹20,000 at age 18-19',
        benefit_hi: 'कक्षा 8 से 12 तक कुल ₹40,000 की सहायता + 18-19 वर्ष पूर्ण होने पर ₹20,000',
        eligibility_en: 'School-going girl students in government/recognized schools',
        eligibility_hi: 'सरकारी व मान्यता प्राप्त विद्यालयों में अध्ययनरत किशोरियां',
        portalName: 'jharsewa.jharkhand.gov.in',
        portalUrl: 'https://jharsewa.jharkhand.gov.in'
      },
      {
        id: 3,
        name_en: 'Mukhyamantri Kanyadan Yojana',
        name_hi: 'मुख्यमंत्री कन्यादान योजना',
        category_en: 'Women Welfare',
        category_hi: 'महिला कल्याण',
        benefit_en: '₹30,000 one-time marriage assistance directly into bride bank account',
        benefit_hi: 'विवाह हेतु ₹30,000 की एकमुश्त सहायता राशि सीधे बैंक खाते में',
        eligibility_en: 'Girls aged 18+ years belonging to BPL / low-income families',
        eligibility_hi: '18+ वर्ष की कन्याएं जिनके परिवार की वार्षिक आय गरीबी रेखा के अधीन है',
        portalName: 'swd.jharkhand.gov.in',
        portalUrl: 'https://swd.jharkhand.gov.in'
      },
      {
        id: 4,
        name_en: 'Tejaswini Yojana',
        name_hi: 'तेजस्विनी योजना',
        category_en: 'Women Skill & Livelihood',
        category_hi: 'महिला कौशल व आजीविका',
        benefit_en: 'Free market-linked vocational training + ₹10,000 business asset grant',
        benefit_hi: 'निःशुल्क व्यावसायिक कौशल प्रशिक्षण + ₹10,000 का व्यवसाय उपकरण अनुदान',
        eligibility_en: 'Adolescent girls & young women aged 14 to 24 years in 17 project districts',
        eligibility_hi: '14 से 24 वर्ष की किशोरियां व युवतियां (झारखंड के 17 चयनित जिले)',
        portalName: 'wcd.jharkhand.gov.in',
        portalUrl: 'https://wcd.jharkhand.gov.in'
      },
      {
        id: 5,
        name_en: 'Abua Awas Yojana (AAY)',
        name_hi: 'अबुआ आवास योजना (AAY)',
        category_en: 'Housing & Shelter',
        category_hi: 'आवास एवं पुनर्वास',
        benefit_en: '₹2,00,000 grant in 4 installments (3 rooms + kitchen) + 95 days MGNREGA wages',
        benefit_hi: '₹2,00,000 का अनुदान (4 किस्तों में 3 कमरा + रसोईघर) + 95 दिन मनरेगा मजदूरी',
        eligibility_en: 'Rural families living in kutcha/dilapidated houses excluded from PM Awas',
        eligibility_hi: 'कच्चे या जर्जर घरों में रहने वाले ग्रामीण परिवार जो पीएम आवास से वंचित रहे',
        portalName: 'aay.jharkhand.gov.in',
        portalUrl: 'https://aay.jharkhand.gov.in'
      },
      {
        id: 6,
        name_en: 'Birsa Awas Yojana',
        name_hi: 'बिरसा आवास योजना',
        category_en: 'Housing (Tribal)',
        category_hi: 'आदिम जनजाति आवास',
        benefit_en: '100% state-funded permanent pucca houses with solar lighting & drinking water',
        benefit_hi: '100% सरकारी खर्च पर पक्का आवास, सौर ऊर्जा प्रकाश व पेयजल सुविधा',
        eligibility_en: 'Families belonging to Particularly Vulnerable Tribal Groups (PVTG)',
        eligibility_hi: 'झारखंड के विशेष रूप से कमजोर जनजातीय समूह (PVTG / आदिम जनजाति)',
        portalName: 'rural.jharkhand.gov.in',
        portalUrl: 'https://rural.jharkhand.gov.in'
      },
      {
        id: 7,
        name_en: 'Baba Saheb Bhimrao Ambedkar Awas Yojana',
        name_hi: 'बाबा साहेब भीमराव आंबेडकर आवास योजना',
        category_en: 'Housing (Widows)',
        category_hi: 'विधवा आवास योजना',
        benefit_en: '₹1,30,000 housing grant for rural widows and natural disaster victims',
        benefit_hi: 'ग्रामीण विधवा महिलाओं एवं प्राकृतिक आपदा प्रभावितों को ₹1,30,000 का पक्का मकान',
        eligibility_en: 'Rural widows living in kutcha houses without any pucca house in family',
        eligibility_hi: 'कच्चे मकानों में रहने वाली ग्रामीण विधवा महिलाएं जिनके परिवार में पक्का घर नहीं है',
        portalName: 'rural.jharkhand.gov.in',
        portalUrl: 'https://rural.jharkhand.gov.in'
      },
      {
        id: 8,
        name_en: 'Mukhyamantri Gram Gaadi Yojana',
        name_hi: 'मुख्यमंत्री ग्राम गाड़ी योजना',
        category_en: 'Rural Mobility',
        category_hi: 'ग्रामीण परिवहन',
        benefit_en: '100% free bus travel across rural-to-block transit routes',
        benefit_hi: 'ग्रामीण क्षेत्रों से प्रखंड/जिला मुख्यालय तक बसों में 100% निःशुल्क यात्रा',
        eligibility_en: 'Senior citizens (60+), students, widows, persons with disabilities, freedom fighters',
        eligibility_hi: 'वरिष्ठ नागरिक (60+), छात्र-छात्राएं, विधवाएं, दिव्यांगजन व स्वतंत्रता सेनानी',
        portalName: 'transport.jharkhand.gov.in',
        portalUrl: 'https://transport.jharkhand.gov.in'
      },
      {
        id: 9,
        name_en: 'Jharkhand Krishi Rin Mafi Yojana (JKRMY)',
        name_hi: 'झारखंड कृषि ऋण माफी योजना (JKRMY)',
        category_en: 'Agriculture & Debt Relief',
        category_hi: 'कृषि एवं ऋण माफी',
        benefit_en: '100% bank loan waiver up to ₹2,00,000 (enhanced from ₹50,000 in 2026)',
        benefit_hi: 'KCC बैंक ऋण पर ₹2,00,000 तक की 100% कर्ज माफी (सीमा ₹50,000 से बढ़ाई गई)',
        eligibility_en: 'Resident farmers holding standard KCC loan accounts issued prior to 31 March 2020',
        eligibility_hi: '31 मार्च 2020 से पूर्व निर्गत मानक KCC ऋण धारक झारखंड के किसान',
        portalName: 'jkrmy.jharkhand.gov.in',
        portalUrl: 'https://jkrmy.jharkhand.gov.in'
      },
      {
        id: 10,
        name_en: 'Birsa Fasal Bima Yojana (BFRBY)',
        name_hi: 'बिरसा फसल बीमा योजना (BFRBY)',
        category_en: 'Crop Insurance',
        category_hi: 'फसल बीमा व राहत',
        benefit_en: 'Comprehensive crop loss compensation against drought/flood at ₹1 token premium',
        benefit_hi: 'सूखा व अतिवृष्टि पर फसल नुकसान का पूरा मुआवजा मात्र ₹1 टोकन प्रीमियम पर',
        eligibility_en: 'All small, marginal farmers and registered sharecroppers (bataidars)',
        eligibility_hi: 'राज्य के सभी रैयत एवं गैर-रैयत (बटाईदार) किसान',
        portalName: 'bfrby.jharkhand.gov.in',
        portalUrl: 'https://bfrby.jharkhand.gov.in'
      },
      {
        id: 11,
        name_en: 'Mukhyamantri Pashudhan Vikas Yojana',
        name_hi: 'मुख्यमंत्री पशुधन विकास योजना',
        category_en: 'Livestock & Dairy',
        category_hi: 'पशुधन एवं दुग्ध विकास',
        benefit_en: '50% to 90% capital subsidy on milch cattle, goats, pigs, and poultry sheds',
        benefit_hi: 'दुधारू गाय, बकरी, सुकर व पोल्ट्री शेड पर 50% से 90% तक का सरकारी अनुदान',
        eligibility_en: 'Small and marginal farmers, rural women SHG members, and unorganized youth',
        eligibility_hi: 'लघु व सीमांत किसान, स्वयं सहायता समूह (SHG) की महिलाएं व बेरोजगार युवा',
        portalName: 'pashudhan.jharkhand.gov.in',
        portalUrl: 'https://pashudhan.jharkhand.gov.in'
      },
      {
        id: 12,
        name_en: 'Jharkhand Solar Pump Set Yojana (JREDA)',
        name_hi: 'झारखंड सोलर पंप सेट योजना (JREDA)',
        category_en: 'Irrigation & Energy',
        category_hi: 'सिंचाई एवं सौर ऊर्जा',
        benefit_en: 'Up to 90% subsidy on installing 2 HP to 5 HP standalone solar water pumps',
        benefit_hi: '2 HP से 5 HP तक के स्टैंडअलोन सोलर वाटर पंप लगाने पर 90% तक अनुदान',
        eligibility_en: 'Farmers having cultivable land with borewell/water source and no grid power',
        eligibility_hi: 'कृषि भूमि व जलस्रोत रखने वाले किसान जहां नियमित बिजली उपलब्ध नहीं है',
        portalName: 'jreda.jharkhand.gov.in',
        portalUrl: 'https://jreda.jharkhand.gov.in'
      },
      {
        id: 13,
        name_en: 'Guruji Student Credit Card (GSCC)',
        name_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड योजना (GSCC)',
        category_en: 'Higher Education Loan',
        category_hi: 'उच्च शिक्षा ऋण',
        benefit_en: 'Collateral-free loan up to ₹15,00,000 @ 4% simple interest with 1-yr moratorium',
        benefit_hi: 'बिना किसी बंधक के ₹15,00,000 तक शिक्षा ऋण मात्र 4% साधारण ब्याज पर',
        eligibility_en: '10th/12th passed Jharkhand students pursuing Engineering, Medical, Law, MBA',
        eligibility_hi: 'मान्यता प्राप्त संस्थानों से उच्च शिक्षा प्राप्त कर रहे 10वीं/12वीं पास झारखंडी छात्र',
        portalName: 'gscc.jharkhand.gov.in',
        portalUrl: 'https://gscc.jharkhand.gov.in'
      },
      {
        id: 14,
        name_en: 'E-Kalyan Post-Matric Scholarship',
        name_hi: 'ई-कल्याण पोस्ट-मैट्रिक छात्रवृत्ति योजना',
        category_en: 'Student Scholarships',
        category_hi: 'छात्रवृत्ति',
        benefit_en: '100% college tuition fee reimbursement + annual maintenance stipend via DBT',
        benefit_hi: 'कॉलेज शिक्षण शुल्क की 100% प्रतिपूर्ति + वार्षिक निर्वाह भत्ता सीधे खाते में',
        eligibility_en: 'Post-Matric SC, ST, and OBC students whose family annual income is under ₹2.5 Lakh',
        eligibility_hi: 'वार्षिक पारिवारिक आय ₹2.5 लाख से कम वाले SC, ST एवं OBC वर्ग के छात्र',
        portalName: 'ekalyan.cgg.gov.in',
        portalUrl: 'https://ekalyan.cgg.gov.in'
      },
      {
        id: 15,
        name_en: 'Manki Munda Scholarship Scheme',
        name_hi: 'मानकी मुंडा छात्रवृत्ति योजना',
        category_en: 'Girls Technical Education',
        category_hi: 'बालिका तकनीकी शिक्षा',
        benefit_en: '₹15,000/year for Diploma and ₹30,000/year for B.Tech/Engineering degrees',
        benefit_hi: 'डिप्लोमा छात्राओं हेतु ₹15,000/वर्ष एवं बी.टेक/इंजीनियरिंग हेतु ₹30,000/वर्ष',
        eligibility_en: 'Girl students enrolled in state government or AICTE-recognized engineering colleges',
        eligibility_hi: 'राज्य के सरकारी या एआईसीटीई मान्यता प्राप्त तकनीकी कॉलेजों की छात्राएं',
        portalName: 'jharkhand.gov.in',
        portalUrl: 'https://jharkhand.gov.in'
      },
      {
        id: 16,
        name_en: 'Marang Gomke Jaipal Singh Munda Overseas Scholarship',
        name_hi: 'मरांग गोमके जयपाल सिंह मुंडा पारदेशीय छात्रवृत्ति',
        category_en: 'Overseas Higher Education',
        category_hi: 'विदेश अध्ययन छात्रवृत्ति',
        benefit_en: '100% full-ride sponsorship covering tuition, airfare, and living costs in UK/Ireland',
        benefit_hi: 'ब्रिटेन व आयरलैंड के शीर्ष विश्वविद्यालयों में पूरी ट्यूशन फीस, हवाई टिकट व रहने का खर्च',
        eligibility_en: 'Meritorious SC, ST, Minority, and OBC students holding bachelor degrees',
        eligibility_hi: 'स्नातक उत्तीर्ण SC, ST, अल्पसंख्यक एवं OBC वर्ग के मेधावी छात्र',
        portalName: 'maranggomke.jharkhand.gov.in',
        portalUrl: 'https://maranggomke.jharkhand.gov.in'
      },
      {
        id: 17,
        name_en: 'Mukhyamantri Rojgar Srijan Yojana (CMEGP)',
        name_hi: 'मुख्यमंत्री रोजगार सृजन योजना (CMEGP)',
        category_en: 'Self-Employment Loan',
        category_hi: 'स्वरोजगार एवं व्यापार ऋण',
        benefit_en: 'Subsidized business loans up to ₹25,00,000 with 40% government subsidy (up to ₹5 Lakh)',
        benefit_hi: '₹25,00,000 तक का व्यापारिक ऋण, जिस पर 40% (अधिकतम ₹5 लाख) सरकारी अनुदान',
        eligibility_en: 'Resident youth aged 18 to 45 years belonging to SC, ST, Minorities, OBC, and Divyang',
        eligibility_hi: '18 से 45 वर्ष के SC, ST, अल्पसंख्यक, पिछड़ा वर्ग व दिव्यांग युवा',
        portalName: 'jharsewa.jharkhand.gov.in',
        portalUrl: 'https://jharsewa.jharkhand.gov.in'
      },
      {
        id: 18,
        name_en: 'Mukhyamantri Sarathi Yojana (B-SEED)',
        name_hi: 'मुख्यमंत्री सारथी योजना',
        category_en: 'Skill & Free Coaching',
        category_hi: 'कौशल विकास व निःशुल्क कोचिंग',
        benefit_en: 'Free residential employment-linked skill training + ₹1,000 monthly transport allowance',
        benefit_hi: 'निःशुल्क आवासीय कौशल प्रशिक्षण + गैर-आवासीय छात्रों को ₹1,000/माह भत्ता',
        eligibility_en: 'Unemployed youth aged 18 to 35 years seeking industrial vocational skills',
        eligibility_hi: '18 से 35 वर्ष के बेरोजगार युवक-युवतियां',
        portalName: 'hunar.jharkhand.gov.in',
        portalUrl: 'https://hunar.jharkhand.gov.in'
      },
      {
        id: 19,
        name_en: 'Sarvajan Old Age Pension Yojana',
        name_hi: 'सर्वजन वृद्धावस्था पेंशन योजना',
        category_en: 'Universal Social Security',
        category_hi: 'सार्वभौमिक वृद्धावस्था पेंशन',
        benefit_en: '₹1,000 guaranteed monthly lifelong pension via Aadhaar DBT (BPL ceiling eliminated)',
        benefit_hi: '₹1,000 प्रति माह आजीवन पेंशन (BPL कोटा सीमा समाप्त, सभी पात्रों को गारंटी)',
        eligibility_en: 'Age 60+ yrs (General/OBC); Age reduced to 50+ yrs for all ST, SC, and women',
        eligibility_hi: 'सामान्य/OBC हेतु 60+ वर्ष; ST, SC एवं महिलाओं हेतु आयु सीमा घटाकर 50 वर्ष',
        portalName: 'jharsewa.jharkhand.gov.in',
        portalUrl: 'https://jharsewa.jharkhand.gov.in'
      },
      {
        id: 20,
        name_en: 'Sarvajan Widow / Single Woman Pension',
        name_hi: 'सर्वजन विधवा एवं एकल नारी पेंशन योजना',
        category_en: 'Social Security',
        category_hi: 'विधवा एवं निराश्रित पेंशन',
        benefit_en: '₹1,000 monthly social security pension credited directly to beneficiary bank account',
        benefit_hi: '₹1,000 प्रति माह सामाजिक सुरक्षा पेंशन सीधे बैंक खाते में',
        eligibility_en: 'Widows, abandoned, destitute, or unmarried women aged 18 years and above',
        eligibility_hi: '18 वर्ष या अधिक आयु की सभी विधवा, परित्यक्ता, निराश्रित या अविवाहित महिलाएं',
        portalName: 'jharsewa.jharkhand.gov.in',
        portalUrl: 'https://jharsewa.jharkhand.gov.in'
      },
      {
        id: 21,
        name_en: 'Sarvajan Divyang Pension Yojana',
        name_hi: 'सर्वजन दिव्यांग पेंशन योजना',
        category_en: 'Disability Pension',
        category_hi: 'दिव्यांग पेंशन',
        benefit_en: '₹1,000 monthly pension for all certified persons with disabilities regardless of quota',
        benefit_hi: '₹1,000 प्रति माह आजीवन पेंशन सहायता सीधे बैंक खाते में',
        eligibility_en: 'Citizens holding 40% or higher disability certificate verified by Civil Surgeon',
        eligibility_hi: '40% या उससे अधिक दिव्यांगता प्रमाण पत्र धारक राज्य के सभी नागरिक',
        portalName: 'swd.jharkhand.gov.in',
        portalUrl: 'https://swd.jharkhand.gov.in'
      },
      {
        id: 22,
        name_en: 'Swami Vivekananda Nishakt Swalamban Protsahan',
        name_hi: 'स्वामी विवेकानंद नि:शक्त स्वावलंबन प्रोत्साहन',
        category_en: 'Assistive Aid & Grants',
        category_hi: 'सहायक उपकरण व प्रोत्साहन',
        benefit_en: 'Free motorized tricycles, hearing aids, wheelchairs, and self-employment startup aid',
        benefit_hi: 'मोटराइज्ड ट्राईसाइकिल, श्रवण यंत्र, व्हीलचेयर एवं स्वरोजगार स्थापना अनुदान',
        eligibility_en: 'Certified persons with disabilities residing permanently in Jharkhand',
        eligibility_hi: 'झारखंड के स्थायी निवासी प्रमाणित दिव्यांग नागरिक',
        portalName: 'swd.jharkhand.gov.in',
        portalUrl: 'https://swd.jharkhand.gov.in'
      },
      {
        id: 23,
        name_en: 'Jharkhand State Food Security Scheme (Green Ration Card)',
        name_hi: 'झारखंड राज्य खाद्य सुरक्षा योजना (हरा राशन कार्ड)',
        category_en: 'Subsidized Foodgrains',
        category_hi: 'सब्सिडीयुक्त खाद्यान्न',
        benefit_en: '5 kg rice/wheat per family member per month at nominal rate of ₹1 per kg',
        benefit_hi: 'प्रति सदस्य 5 किलोग्राम अनाज (चावल/गेहूं) प्रति माह मात्र ₹1 प्रति किलो पर',
        eligibility_en: 'Low-income and needy families excluded from the National Food Security Act (NFSA)',
        eligibility_hi: 'राष्ट्रीय खाद्य सुरक्षा कानून (NFSA) से छूटे राज्य के 20 लाख जरूरतमंद परिवार',
        portalName: 'aahar.jharkhand.gov.in',
        portalUrl: 'https://aahar.jharkhand.gov.in'
      },
      {
        id: 24,
        name_en: 'Sona Sobran Dhoti-Saree-Lungi Yojana',
        name_hi: 'सोना सोबरन धोती-साड़ी-लुंगी योजना',
        category_en: 'Clothing Relief',
        category_hi: 'वस्त्र वितरण सहायता',
        benefit_en: 'Standard quality Dhoti/Lungi at ₹10 and Sari at ₹10 distributed twice a year',
        benefit_hi: 'वर्ष में दो बार मात्र ₹10 में धोती/लुंगी एवं ₹10 में साड़ी का सार्वजनिक वितरण',
        eligibility_en: 'Antyodaya and priority BPL ration card holder households across all 24 districts',
        eligibility_hi: 'अंत्योदय एवं प्राथमिकता प्राप्त (PH) राशन कार्ड धारक गरीब परिवार',
        portalName: 'aahar.jharkhand.gov.in',
        portalUrl: 'https://aahar.jharkhand.gov.in'
      },
      {
        id: 25,
        name_en: 'Abua Swasthya Suraksha Yojana',
        name_hi: 'अबुआ स्वास्थ्य सुरक्षा योजना',
        category_en: 'Cashless Healthcare',
        category_hi: 'कैशलेस चिकित्सा बीमा',
        benefit_en: 'Cashless inpatient medical treatment up to ₹15,00,000 per family per year',
        benefit_hi: 'प्रति परिवार प्रति वर्ष ₹15,00,000 (15 लाख रुपए) तक का कैशलेस इलाज',
        eligibility_en: 'Over 33 Lakh Jharkhand families holding state ration cards not covered by Ayushman PM-JAY',
        eligibility_hi: 'आयुष्मान भारत से छूटे राज्य के लगभग 33 लाख राशन कार्डधारी परिवार',
        portalName: 'health.jharkhand.gov.in',
        portalUrl: 'https://health.jharkhand.gov.in'
      },
      {
        id: 26,
        name_en: 'Mukhyamantri Gambhir Bimari Upchar Yojana',
        name_hi: 'मुख्यमंत्री गंभीर बीमारी उपचार योजना',
        category_en: 'Critical Illness Relief',
        category_hi: 'गंभीर बीमारी चिकित्सा अनुदान',
        benefit_en: 'Direct medical relief grant up to ₹10,00,000 for treating Cancer, Kidney, and Heart surgeries',
        benefit_hi: 'कैंसर, किडनी ट्रांसप्लांट, हार्ट सर्जरी आदि हेतु ₹10,00,000 तक का प्रत्यक्ष सरकारी अनुदान',
        eligibility_en: 'Resident patients whose total family annual income is under ₹8,00,000',
        eligibility_hi: '₹8 लाख से कम वार्षिक पारिवारिक आय वाले राज्य के गंभीर रूप से पीड़ित नागरिक',
        portalName: 'health.jharkhand.gov.in',
        portalUrl: 'https://health.jharkhand.gov.in'
      }
    ],

    // Structured Article Body Sections
    sections: [
      {
        heading_en: '1. Women & Girl Child Welfare Schemes in Jharkhand (4 Schemes)',
        heading_hi: '1. महिला एवं बालिका कल्याणकारी योजनाएं (4 प्रमुख योजनाएं)',
        content_en: `The Government of Jharkhand prioritizes women empowerment through guaranteed direct cash assistance and educational milestones:

1. **Mukhyamantri Maiya Samman Yojana (JMMSY):**
   - **Benefit:** ₹1,000 per month (₹12,000 annually) transferred directly via Aadhaar DBT. The state cabinet has approved revising this benefit to ₹2,500 per month (₹30,000 annually) to bolster rural household economic independence.
   - **Eligibility:** Resident women aged 18 to 50 years belonging to non-income-taxpaying ration card households. Applicants must maintain an active single bank account with NPCI DBT seeding.
   - **Status Check & Application:** Applications are processed through camp modes and the official portal (mmmsy.jharkhand.gov.in). Applicants can track approval status using their Aadhaar number or Application Reference ID.

2. **Savitribai Phule Kishori Samriddhi Yojana (SPKSY):**
   - **Benefit:** Structured milestone assistance totaling ₹40,000: ₹2,500 in Class 8; ₹2,500 in Class 9; ₹5,000 in Class 10; ₹5,000 in Class 11; ₹5,000 in Class 12; and a final lump-sum grant of ₹20,000 upon reaching 18–19 years.
   - **Eligibility:** Girl students studying in government and recognized schools across Jharkhand.
   - **Official Portal:** jharsewa.jharkhand.gov.in

3. **Mukhyamantri Kanyadan Yojana:**
   - **Benefit:** One-time financial grant of ₹30,000 credited directly into the bride bank account to prevent debt cycles during daughter marriages.
   - **Eligibility:** Resident brides aged 18+ years belonging to BPL or recognized economically weaker families.
   - **Official Portal:** swd.jharkhand.gov.in

4. **Tejaswini Yojana:**
   - **Benefit:** Market-aligned vocational skill training along with a ₹10,000 business asset establishment grant.
   - **Eligibility:** Adolescent girls and young women aged 14 to 24 years residing in 17 project districts of Jharkhand.
   - **Official Portal:** wcd.jharkhand.gov.in`,
        content_hi: `झारखंड सरकार महिलाओं और बेटियों को आर्थिक रूप से सशक्त, आत्मनिर्भर और सुरक्षित बनाने के लिए प्रत्यक्ष नकद सहायता और छात्रवृत्ति योजनाएं चला रही है:

1. **मुख्यमंत्री मंईयां सम्मान योजना (JMMSY):**
   - **लाभ:** ₹1,000 प्रति माह (₹12,000 सालाना) सीधे आधार डीबीटी द्वारा बैंक खाते में। राज्य सरकार द्वारा इस राशि को बढ़ाकर ₹2,500 प्रति माह (₹30,000 सालाना) करने का निर्णय लिया गया है।
   - **पात्रता:** 18 से 50 वर्ष की झारखंड निवासी महिलाएं, जिनके परिवार का कोई सदस्य आयकरदाता नहीं है और जिनके पास राशन कार्ड उपलब्ध है।
   - **आवेदन व स्टेटस चेक:** आवेदन विशेष पंचायत शिविरों एवं आधिकारिक पोर्टल (mmmsy.jharkhand.gov.in) के माध्यम से जमा होते हैं। आवेदन की स्वीकृति स्थिति आधार नंबर या पावती रसीद से ऑनलाइन जांची जा सकती है।

2. **सावित्रीबाई फुले किशोरी समृद्धि योजना (SPKSY):**
   - **लाभ:** कक्षा 8 से 12वीं तक कुल ₹40,000 की वित्तीय सहायता: कक्षा 8 में ₹2,500; कक्षा 9 में ₹2,500; कक्षा 10 में ₹5,000; कक्षा 11 में ₹5,000; कक्षा 12 में ₹5,000; तथा 18-19 वर्ष पूर्ण होने पर ₹20,000 एकमुश्त।
   - **पात्रता:** झारखंड के सरकारी या मान्यता प्राप्त विद्यालयों में अध्ययनरत छात्राएं।
   - **आधिकारिक पोर्टल:** jharsewa.jharkhand.gov.in

3. **मुख्यमंत्री कन्यादान योजना:**
   - **लाभ:** गरीब कन्याओं के विवाह हेतु ₹30,000 की एकमुश्त आर्थिक सहायता सीधे दुल्हन के बैंक खाते में।
   - **पात्रता:** 18 वर्ष या अधिक आयु की कन्याएं जिनके परिवार की वार्षिक आय गरीबी रेखा के अधीन है।
   - **आधिकारिक पोर्टल:** swd.jharkhand.gov.in

4. **तेजस्विनी योजना:**
   - **लाभ:** बाजार-उन्मुख व्यावसायिक कौशल प्रशिक्षण तथा अपना रोजगार शुरू करने हेतु ₹10,000 का व्यवसाय उपकरण अनुदान।
   - **पात्रता:** 14 से 24 वर्ष की किशोरियां व युवतियां (झारखंड के 17 चयनित जिले)।
   - **आधिकारिक पोर्टल:** wcd.jharkhand.gov.in`
      },
      {
        heading_en: '2. Housing & Rural Infrastructure Schemes (4 Schemes)',
        heading_hi: '2. आवास एवं ग्रामीण पुनर्वास योजनाएं (4 प्रमुख योजनाएं)',
        content_en: `Flagship state-funded housing programs delivering pucca dwellings and essential rural mobility:

5. **Abua Awas Yojana (AAY):**
   - **Benefit:** ₹2,00,000 (2 Lakh Rupees) financial grant released in 4 transparent milestone installments to construct a spacious 3-room permanent pucca house with a dedicated clean kitchen:
     - *Stage 1 (Plinth Level):* ₹30,000
     - *Stage 2 (Lintel Level):* ₹50,000
     - *Stage 3 (Roof Casting):* ₹1,00,000
     - *Stage 4 (Completion & Painting):* ₹20,000
     - *Additional Benefit:* 95 days of guaranteed unskilled wage labor under MGNREGS (approx. ₹23,000 extra) plus clean toilet construction under SBM.
   - **Eligibility:** Rural families living in kutcha/dilapidated homes who were left out of PM Awas Yojana (Gramin) waiting lists. Beneficiaries must not own any 3-room pucca house anywhere in India.
   - **Beneficiary List Verification:** Gram Sabha verified village priority lists are accessible on aay.jharkhand.gov.in.

6. **Birsa Awas Yojana:**
   - **Benefit:** 100% government-financed disaster-resilient pucca houses equipped with off-grid solar home lighting units and piped drinking water connections.
   - **Eligibility:** Families belonging to Particularly Vulnerable Tribal Groups (PVTG) such as Asur, Birhor, Birjia, Korwa, Mal Paharia, and Sauria Paharia.
   - **Official Portal:** rural.jharkhand.gov.in

7. **Baba Saheb Bhimrao Ambedkar Awas Yojana:**
   - **Benefit:** Housing grant of ₹1,30,000 along with MGNREGA wages to construct durable homes.
   - **Eligibility:** Rural widows living in kutcha shelters and families whose houses were damaged due to natural calamities.
   - **Official Portal:** rural.jharkhand.gov.in

8. **Mukhyamantri Gram Gaadi Yojana:**
   - **Benefit:** 100% fare waiver on designated state transport and private stage-carriage buses connecting remote villages to block headquarters and district hospitals.
   - **Eligibility:** Senior citizens aged 60+, school and college students, widows, certified persons with disabilities, and recognized state agitationists / freedom fighters.
   - **Official Portal:** transport.jharkhand.gov.in`,
        content_hi: `राज्य के गरीब, बेघर और ग्रामीण नागरिकों को पक्का छत और आवागमन की सुगम सुविधा देने वाली योजनाएं:

5. **अबुआ आवास योजना (AAY):**
   - **लाभ:** ₹2,00,000 (2 लाख रुपए) की प्रत्यक्ष आर्थिक सहायता, जो 4 पारदर्शी किस्तों में 3 कमरा व रसोईघर युक्त पक्का मकान बनाने हेतु दी जाती है:
     - *प्रथम किस्त (प्लिंथ स्तर):* ₹30,000
     - *द्वितीय किस्त (लिंटेल स्तर):* ₹50,000
     - *तृतीय किस्त (ढलाई / छत स्तर):* ₹1,00,000
     - *चतुर्थ किस्त (पूर्णता व रंगाई):* ₹20,000
     - *अतिरिक्त लाभ:* 95 दिनों की मनरेगा अकुशल मजदूरी (लगभग ₹23,000) तथा स्वच्छ भारत मिशन के तहत शौचालय निर्माण राशि।
   - **पात्रता:** कच्चे या जर्जर मकानों में रहने वाले ग्रामीण परिवार, जो प्रधानमंत्री आवास योजना (ग्रामीण) की प्रतीक्षा सूची में शामिल नहीं हो पाए थे।
   - **लाभार्थी सूची जांच:** ग्राम सभा द्वारा अनुमोदित पंचायतवार सूची aay.jharkhand.gov.in पर जांची जा सकती है।

6. **बिरसा आवास योजना:**
   - **लाभ:** 100% राज्य पोषित पक्का मकान, जिसमें सोलर होम लाइटिंग सिस्टम तथा नल से जल की व्यवस्था शामिल है।
   - **पात्रता:** झारखंड के आदिम जनजातीय (PVTG) समुदाय (असुर, बिरहोर, बिरजिया, कोरवा, माल पहाड़िया आदि) के परिवार।
   - **आधिकारिक पोर्टल:** rural.jharkhand.gov.in

7. **बाबा साहेब भीमराव आंबेडकर आवास योजना:**
   - **लाभ:** ₹1,30,000 का पक्का आवास अनुदान।
   - **पात्रता:** कच्चे घरों में रहने वाली ग्रामीण विधवा महिलाएं और प्राकृतिक आपदा से प्रभावित परिवार।
   - **आधिकारिक पोर्टल:** rural.jharkhand.gov.in

8. **मुख्यमंत्री ग्राम गाड़ी योजना:**
   - **लाभ:** दूरदराज के गांवों से प्रखंड व जिला मुख्यालय तक चलने वाली बसों में 100% निःशुल्क यात्रा।
   - **पात्रता:** 60 वर्ष से अधिक आयु के वरिष्ठ नागरिक, विद्यार्थी, विधवाएं, दिव्यांगजन एवं मान्यता प्राप्त झारखंड आंदोलनकारी।
   - **आधिकारिक पोर्टल:** transport.jharkhand.gov.in`
      },
      {
        heading_en: '3. Agriculture, Farmer & Livestock Schemes (4 Schemes)',
        heading_hi: '3. कृषि, किसान एवं पशुधन कल्याण योजनाएं (4 प्रमुख योजनाएं)',
        content_en: `Financial safety nets, massive loan waivers, and asset building for Jharkhand farmers:

9. **Jharkhand Krishi Rin Mafi Yojana (JKRMY):**
   - **Benefit:** 100% waiver of outstanding Kisan Credit Card (KCC) agricultural loans up to ₹2,00,000 (2 Lakh Rupees). In 2026, the state government raised this debt relief ceiling from the previous ₹50,000 limit, freeing thousands of farmers from debt traps.
   - **Eligibility:** Resident farmers holding standard KCC loans issued by commercial banks, regional rural banks (JRGB), or cooperative banks on or before 31 March 2020.
   - **Tracking & Verification:** Farmers can verify loan waiver settlement status using their Aadhaar or KCC bank account on jkrmy.jharkhand.gov.in upon paying a token verification fee of ₹1 at local CSCs.

10. **Birsa Fasal Bima Yojana (BFRBY):**
    - **Benefit:** 100% coverage against crop failure caused by drought, unseasonal heavy rainfall, pest attacks, and hail. Farmers pay only a symbolic token premium of ₹1 per crop season, while the entire remaining insurance premium is underwritten by the state government.
    - **Eligibility:** All landowning farmers (raiyats) and registered tenant farmers/sharecroppers (non-raiyats).
    - **Official Portal:** bfrby.jharkhand.gov.in

11. **Mukhyamantri Pashudhan Vikas Yojana:**
    - **Benefit:** High capital subsidies ranging from 50% to 90% for establishing dairy units (2 to 5 high-yield milch cows), goat rearing (5 females + 1 buck), pig breeding, and poultry/duckery sheds.
    - **Eligibility:** Small and marginal farmers, women Self-Help Group (SHG) members, and unemployed rural youth.
    - **Official Portal:** pashudhan.jharkhand.gov.in

12. **Jharkhand Solar Pump Set Yojana (JREDA):**
    - **Benefit:** Up to 90% government subsidy on installing 2 HP, 3 HP, and 5 HP standalone solar submersible and surface irrigation pumps, eliminating diesel pump recurring costs.
    - **Eligibility:** Small and marginal farmers who own cultivable land with an available open well, borewell, or surface water source.
    - **Official Portal:** jreda.jharkhand.gov.in`,
        content_hi: `झारखंड के किसानों को कर्ज मुक्त करने, फसल सुरक्षा देने और अतिरिक्त आय के साधन उपलब्ध कराने वाली प्रमुख योजनाएं:

9. **झारखंड कृषि ऋण माफी योजना (JKRMY):**
   - **लाभ:** किसान क्रेडिट कार्ड (KCC) बैंक ऋण पर ₹2,00,000 (2 लाख रुपए) तक की 100% कर्ज माफी। राज्य सरकार ने ऋण माफी की सीमा ₹50,000 से बढ़ाकर ₹2,00,000 कर दी है।
   - **पात्रता:** 31 मार्च 2020 तक जारी मानक KCC ऋण खाते रखने वाले झारखंड के रैयत एवं गैर-रैयत किसान।
   - **स्टेटस व लिस्ट:** किसान अपने प्रज्ञा केंद्र या बैंक शाखा में मात्र ₹1 टोकन शुल्क देकर आधार ई-केवाईसी द्वारा jkrmy.jharkhand.gov.in पर ऋण मुक्ति प्रमाणपत्र डाउनलोड कर सकते हैं।

10. **बिरसा फसल बीमा योजना (BFRBY):**
    - **लाभ:** सूखा, बाढ़ या कीट प्रकोप से फसल क्षति पर शत-प्रतिशत मुआवजा। किसानों को मात्र ₹1 का टोकन प्रीमियम देना होता है, शेष समस्त बीमा प्रीमियम राज्य सरकार वहन करती है।
    - **पात्रता:** राज्य के सभी रैयत एवं पंजीकृत बटाईदार किसान।
    - **आधिकारिक पोर्टल:** bfrby.jharkhand.gov.in

11. **मुख्यमंत्री पशुधन विकास योजना:**
    - **लाभ:** दुधारू गाय (2 से 5 गाय), बकरी पालन, सुकर पालन एवं कुक्कुट/बत्तख पालन शेड निर्माण पर 50% से लेकर 90% तक की भारी सरकारी सब्सिडी।
    - **पात्रता:** लघु व सीमांत किसान, स्वयं सहायता समूह (SHG) की दीदियां एवं बेरोजगार ग्रामीण युवा।
    - **आधिकारिक पोर्टल:** pashudhan.jharkhand.gov.in

12. **झारखंड सोलर पंप सेट योजना (JREDA):**
    - **लाभ:** 2 HP से 5 HP तक के स्टैंडअलोन सोलर पंप लगाने पर 90% तक सरकारी अनुदान, जिससे डीजल इंजन के खर्च से हमेशा के लिए मुक्ति मिलती है।
    - **पात्रता:** कृषि योग्य भूमि व जलस्रोत रखने वाले किसान जहां बिजली ग्रिड उपलब्ध नहीं है।
    - **आधिकारिक पोर्टल:** jreda.jharkhand.gov.in`
      },
      {
        heading_en: '4. Youth, Education & Employment Schemes (6 Schemes)',
        heading_hi: '4. युवा, शिक्षा, छात्रवृत्ति एवं स्वरोजगार योजनाएं (6 प्रमुख योजनाएं)',
        content_en: `Affordable higher education loans, state scholarships, overseas study grants, and entrepreneurial seed capital:

13. **Guruji Student Credit Card Scheme (GSCC):**
    - **Benefit:** Collateral-free, zero-guarantor education loans up to ₹15,00,000 (15 Lakh Rupees) at an ultra-low simple interest rate of just 4% per annum. Students are entitled to a full 1-year moratorium period following course completion before loan repayment commences over a flexible 15-year tenure.
    - **Eligibility:** Students who completed 10th or 12th standard from any recognized school in Jharkhand, admitted to recognized higher educational institutions (IITs, IIMs, AIIMS, NLUs, central/state universities) for technical, professional, or general degree programs.
    - **Official Portal:** gscc.jharkhand.gov.in

14. **E-Kalyan Post-Matric Scholarship Scheme:**
    - **Benefit:** Full tuition fee waiver plus monthly maintenance allowances (ranging from ₹19,000 up to ₹1,00,000 annually) transferred directly via DBT into student accounts.
    - **Eligibility:** Post-Matric students belonging to SC, ST, and OBC categories whose annual family income is below ₹2.50 Lakhs.
    - **Official Portal:** ekalyan.cgg.gov.in

15. **Manki Munda Scholarship Scheme:**
    - **Benefit:** Annual merit-cum-means scholarship of ₹15,000 per year for female students pursuing technical Diploma courses and ₹30,000 per year for B.Tech / Engineering degree courses.
    - **Eligibility:** Female students who passed Class 10th/12th from Jharkhand institutions and are enrolled in state polytechnics or engineering colleges.
    - **Official Portal:** jharkhand.gov.in

16. **Marang Gomke Jaipal Singh Munda Overseas Scholarship:**
    - **Benefit:** 100% state-funded foreign scholarship covering all academic tuition fees, international airfares, visa fees, health insurance, and comprehensive monthly living stipends for pursuing master degrees and M.Phil programs at premier universities in the United Kingdom and Republic of Ireland.
    - **Eligibility:** Domicile residents of Jharkhand belonging to ST, SC, Minority, and OBC communities holding graduate degrees.
    - **Official Portal:** maranggomke.jharkhand.gov.in

17. **Mukhyamantri Rojgar Srijan Yojana (CMEGP):**
    - **Benefit:** Low-interest enterprise and vehicle purchase loans up to ₹25,00,000 with a 40% government capital subsidy (capped at ₹5,00,000). Loans up to ₹50,000 require zero third-party guarantee.
    - **Eligibility:** Unemployed resident youth aged 18 to 45 years belonging to SC, ST, Backward Classes, Minorities, and Divyangjan.
    - **Official Portal:** jharsewa.jharkhand.gov.in

18. **Mukhyamantri Sarathi Yojana (B-SEED):**
    - **Benefit:** Free residential industry-aligned skill training along with a ₹1,000 monthly transport allowance for non-residential trainees, complemented by post-placement retention stipends.
    - **Eligibility:** Unemployed youth aged 18 to 35 years seeking vocational certifications.
    - **Official Portal:** hunar.jharkhand.gov.in`,
        content_hi: `उच्च शिक्षा हेतु रियायती ऋण, शत-प्रतिशत छात्रवृत्ति, विदेश अध्ययन सहायता और स्वरोजगार पूंजी उपलब्ध कराने वाली योजनाएं:

13. **गुरुजी स्टूडेंट क्रेडिट कार्ड योजना (GSCC):**
    - **लाभ:** बिना किसी बंधक या गारंटर के ₹15,00,000 (15 लाख रुपए) तक का शिक्षा ऋण मात्र 4% साधारण वार्षिक ब्याज पर। कोर्स पूरा होने के बाद 1 वर्ष का मोराटोरियम (अवकाश) मिलता है, जिसके बाद 15 वर्षों में आसान किस्तों में ऋण चुकाया जा सकता है।
    - **पात्रता:** झारखंड से 10वीं/12वीं उत्तीर्ण छात्र, जो इंजीनियरिंग, मेडिकल, लॉ, प्रबंधन या अन्य व्यावसायिक उच्च शिक्षा में नामांकित हैं।
    - **आधिकारिक पोर्टल:** gscc.jharkhand.gov.in

14. **ई-कल्याण पोस्ट-मैट्रिक छात्रवृत्ति योजना:**
    - **लाभ:** कॉलेज ट्यूशन फीस की पूरी प्रतिपूर्ति एवं वार्षिक निर्वाह भत्ता (₹19,000 से लेकर ₹1,00,000 तक) सीधे बैंक खाते में।
    - **पात्रता:** अनुसूचित जाति (SC), अनुसूचित जनजाति (ST) एवं पिछड़ा वर्ग (OBC) के छात्र, जिनके परिवार की वार्षिक आय ₹2.50 लाख से कम है।
    - **आधिकारिक पोर्टल:** ekalyan.cgg.gov.in

15. **मानकी मुंडा छात्रवृत्ति योजना:**
    - **लाभ:** छात्राओं को तकनीकी डिप्लोमा हेतु ₹15,000 प्रति वर्ष एवं बी.टेक/इंजीनियरिंग डिग्री हेतु ₹30,000 प्रति वर्ष की विशेष प्रोत्साहन छात्रवृत्ति।
    - **पात्रता:** राज्य के मान्यता प्राप्त तकनीकी शिक्षण संस्थानों में नामांकित छात्राएं।
    - **आधिकारिक पोर्टल:** jharkhand.gov.in

16. **मरांग गोमके जयपाल सिंह मुंडा पारदेशीय छात्रवृत्ति:**
    - **लाभ:** ब्रिटेन (UK) और आयरलैंड के प्रतिष्ठित विश्वविद्यालयों में मास्टर्स और एम.फिल करने हेतु पूरी ट्यूशन फीस, हवाई यात्रा और रहने का शत-प्रतिशत खर्च राज्य सरकार द्वारा वहन।
    - **पात्रता:** SC, ST, अल्पसंख्यक एवं पिछड़ा वर्ग के स्नातक पास मेधावी छात्र।
    - **आधिकारिक पोर्टल:** maranggomke.jharkhand.gov.in

17. **मुख्यमंत्री रोजगार सृजन योजना (CMEGP):**
    - **लाभ:** अपना नया व्यवसाय, दुकान या वाणिज्यिक वाहन खरीदने हेतु ₹25,00,000 तक का रियायती ऋण, जिस पर 40% (अधिकतम ₹5 लाख) सरकारी सब्सिडी देय है। ₹50,000 तक के ऋण पर किसी गारंटर की आवश्यकता नहीं होती।
    - **पात्रता:** 18 से 45 वर्ष के SC, ST, अल्पसंख्यक, पिछड़ा वर्ग व दिव्यांग युवा।
    - **आधिकारिक पोर्टल:** jharsewa.jharkhand.gov.in

18. **मुख्यमंत्री सारथी योजना:**
    - **लाभ:** निःशुल्क आवासीय कौशल प्रशिक्षण तथा गैर-आवासीय छात्रों को ₹1,000 प्रति माह आवागमन भत्ता और रोजगार मिलने पर अतिरिक्त प्रोत्साहन राशि।
    - **पात्रता:** 18 से 35 वर्ष के बेरोजगार युवक-युवतियां।
    - **आधिकारिक पोर्टल:** hunar.jharkhand.gov.in`
      },
      {
        heading_en: '5. Social Security & Universal Pension Schemes (4 Schemes)',
        heading_hi: '5. सामाजिक सुरक्षा एवं सर्वजन पेंशन योजनाएं (4 प्रमुख योजनाएं)',
        content_en: `Universal, guaranteed monthly cash pensions delivering lifelong dignity to senior citizens, widows, and persons with disabilities:

19. **Sarvajan Old Age Pension Yojana:**
    - **Benefit:** Guaranteed ₹1,00, monthly cash pension (₹12,000 annually) credited directly via Aadhaar DBT. The government of Jharkhand permanently removed the 18% BPL quota ceiling, transforming pension from a discretionary quota into a universal statutory citizen right.
    - **Eligibility & Landmark Age Relaxation:** 
      - *General and OBC Citizens:* Age requirement is 60+ years.
      - *Historic Age Relaxation:* **For all Scheduled Tribe (ST), Scheduled Caste (SC), and women residents of Jharkhand, the qualifying pension age has been reduced from 60 to 50 years.**
    - **Official Portal:** jharsewa.jharkhand.gov.in

20. **Sarvajan Widow / Single Woman Pension Scheme:**
    - **Benefit:** ₹1,000 monthly lifelong social security pension credited directly via DBT.
    - **Eligibility:** Widows, abandoned, separated, destitute, or unmarried single women aged 18 years and above residing in Jharkhand without any mandatory BPL condition.
    - **Official Portal:** jharsewa.jharkhand.gov.in

21. **Sarvajan Divyang Pension Yojana:**
    - **Benefit:** Guaranteed ₹1,000 monthly cash assistance regardless of family economic status or age.
    - **Eligibility:** Resident citizens verified with 40% or higher physical or intellectual disability certificate issued by a government Medical Board.
    - **Official Portal:** swd.jharkhand.gov.in

22. **Swami Vivekananda Nishakt Swalamban Protsahan:**
    - **Benefit:** Free state provision of motorized battery-operated tricycles, hearing aids, braille kits, artificial limbs, and self-employment business subsidies.
    - **Eligibility:** Certified persons with disabilities holding valid UDID cards in Jharkhand.
    - **Official Portal:** swd.jharkhand.gov.in`,
        content_hi: `बुजुर्गों, विधवाओं और दिव्यांगजनों को जीवनपर्यन्त सम्मान और आर्थिक सुरक्षा देने वाली सर्वजन पेंशन योजनाएं:

19. **सर्वजन वृद्धावस्था पेंशन योजना:**
    - **लाभ:** ₹1,000 प्रति माह (सालाना ₹12,000) की आजीवन गारंटीड पेंशन सीधे बैंक खाते में। झारखंड सरकार ने बीपीएल कोटे की 18% बाध्यता को पूरी तरह समाप्त कर पेंशन को सार्वभौमिक अधिकार बना दिया है।
    - **ऐतिहासिक आयु सीमा छूट:**
      - *सामान्य व ओबीसी वर्ग हेतु:* आयु 60 वर्ष या अधिक।
      - *विशेष छूट:* **झारखंड के सभी अनुसूचित जनजाति (ST), अनुसूचित जाति (SC) एवं महिलाओं के लिए पेंशन पात्रता आयु घटाकर 50 वर्ष कर दी गई है।**
    - **आधिकारिक पोर्टल:** jharsewa.jharkhand.gov.in

20. **सर्वजन विधवा / एकल नारी पेंशन योजना:**
    - **लाभ:** ₹1,000 प्रति माह सामाजिक सुरक्षा पेंशन।
    - **पात्रता:** 18 वर्ष या अधिक आयु की सभी विधवा, परित्यक्ता, निराश्रित या अविवाहित महिलाएं (बीपीएल कोटे की बाध्यता समाप्त)।
    - **आधिकारिक पोर्टल:** jharsewa.jharkhand.gov.in

21. **सर्वजन दिव्यांग पेंशन योजना:**
    - **लाभ:** ₹1,000 प्रति माह आजीवन पेंशन सहायता सीधे खाते में।
    - **पात्रता:** 40% या अधिक दिव्यांगता प्रमाण पत्र धारक राज्य के सभी नागरिक (आयु व आय की कोई बाध्यता नहीं)।
    - **आधिकारिक पोर्टल:** swd.jharkhand.gov.in

22. **स्वामी विवेकानंद नि:शक्त स्वावलंबन प्रोत्साहन:**
    - **लाभ:** दिव्यांगजनों को मोटराइज्ड ट्राईसाइकिल, श्रवण यंत्र, व्हीलचेयर, सहायक उपकरण व स्वरोजगार प्रोत्साहन अनुदान।
    - **पात्रता:** राज्य के प्रमाणित दिव्यांग नागरिक जिनके पास वैध यूडीआईडी (UDID) कार्ड है।
    - **आधिकारिक पोर्टल:** swd.jharkhand.gov.in`
      },
      {
        heading_en: '6. Food Security, Healthcare & Essential Relief Schemes (4 Schemes)',
        heading_hi: '6. खाद्य सुरक्षा, स्वास्थ्य एवं राहत योजनाएं (4 प्रमुख योजनाएं)',
        content_en: `Vital welfare schemes ensuring universal nutrition, high-value cashless hospitalization, and subsidized clothing:

23. **Jharkhand State Food Security Scheme (Green Ration Card):**
    - **Benefit:** 5 kg of subsidized foodgrains (rice/wheat) per family member per month at just ₹1 per kg, distributed via Fair Price Shops (PDS).
    - **Eligibility:** Needy low-income families residing in Jharkhand who could not be covered under the central National Food Security Act (NFSA).
    - **Official Portal:** aahar.jharkhand.gov.in

24. **Sona Sobran Dhoti-Saree-Lungi Yojana:**
    - **Benefit:** Distribution of one standard-quality Dhoti or Lungi at ₹10 and one Sari at ₹10 twice every year (total 2 Dhotis/Lungi and 2 Saris annually per family).
    - **Eligibility:** Antyodaya Anna Yojana (AAY) and Priority Household (PHH) ration cardholder families.
    - **Official Portal:** aahar.jharkhand.gov.in

25. **Abua Swasthya Suraksha Yojana:**
    - **Benefit:** Cashless medical treatment coverage up to ₹15,00,000 (15 Lakh Rupees) per family per year in empaneled government and private superspecialty hospitals across Jharkhand.
    - **Eligibility:** Over 33 Lakh Jharkhand families possessing state ration cards who were left uncovered by the Central Ayushman Bharat PM-JAY scheme.
    - **Official Portal:** health.jharkhand.gov.in

26. **Mukhyamantri Gambhir Bimari Upchar Yojana:**
    - **Benefit:** Direct government healthcare grant up to ₹10,00,000 (10 Lakhs) for treating catastrophic life-threatening diseases including advanced cancer, kidney failure/dialysis, bone marrow transplants, and complex open-heart surgeries.
    - **Eligibility:** Resident patients whose total family annual income is below ₹8,00,000.
    - **Official Portal:** health.jharkhand.gov.in`,
        content_hi: `गरीब परिवारों को पौष्टिक खाद्यान्न, ₹15 लाख तक कैशलेस चिकित्सा और आवश्यक वस्त्र प्रदान करने वाली योजनाएं:

23. **झारखंड राज्य खाद्य सुरक्षा योजना (हरा राशन कार्ड):**
    - **लाभ:** मात्र ₹1 प्रति किलो की दर से प्रति व्यक्ति 5 किलोग्राम अनाज (चावल/गेहूं) प्रति माह जन वितरण प्रणाली (PDS) दुकानों से।
    - **पात्रता:** राष्ट्रीय खाद्य सुरक्षा अधिनियम (NFSA) से छूटे राज्य के 20 लाख गरीब व वंचित परिवार।
    - **आधिकारिक पोर्टल:** aahar.jharkhand.gov.in

24. **सोना सोबरन धोती-साड़ी-लुंगी योजना:**
    - **लाभ:** वर्ष में दो बार मात्र ₹10 में धोती/लुंगी एवं ₹10 में साड़ी का सार्वजनिक वितरण।
    - **पात्रता:** अंत्योदय एवं प्राथमिकता प्राप्त (PH) राशन कार्ड धारक परिवार।
    - **आधिकारिक पोर्टल:** aahar.jharkhand.gov.in

25. **अबुआ स्वास्थ्य सुरक्षा योजना:**
    - **लाभ:** प्रति परिवार प्रति वर्ष ₹15,00,000 (15 लाख रुपए) तक का कैशलेस इलाज सूचीबद्ध सरकारी एवं निजी अस्पतालों में।
    - **पात्रता:** आयुष्मान भारत योजना से छूटे राज्य के लगभग 33 लाख राशन कार्डधारी परिवार।
    - **आधिकारिक पोर्टल:** health.jharkhand.gov.in

26. **मुख्यमंत्री गंभीर बीमारी उपचार योजना:**
    - **लाभ:** कैंसर, किडनी ट्रांसप्लांट, हार्ट सर्जरी, लिवर सिरोसिस जैसी गंभीर बीमारियों के इलाज हेतु ₹10,00,000 तक का प्रत्यक्ष सरकारी अनुदान।
    - **पात्रता:** ₹8 लाख से कम वार्षिक पारिवारिक आय वाले झारखंड के स्थायी निवासी नागरिक।
    - **आधिकारिक पोर्टल:** health.jharkhand.gov.in`
      },
      {
        heading_en: '7. Jharsewa & Pragya Kendra Digital Compliance Guide',
        heading_hi: '7. झारसेवा एवं प्रज्ञा केंद्र डिजिटल प्रमाण पत्र व आवेदन गाइड',
        content_en: `Every state-funded scheme in Jharkhand requires digital certificate authentication and active bank linkage:

1. **Digital Residential (Niwas) Certificate via Jharsewa:**
   - Domicile proof is mandatory for state schemes. Apply online at jharsewa.jharkhand.gov.in or visit the nearest Pragya Kendra (CSC). Required documents include Khatiyan land record / municipal rent receipt and Aadhaar card.
   - Processing time is typically 14 to 21 working days with a digital QR-coded certificate issued by the Circle Officer (CO).

2. **Income & Caste Certificate Issuance:**
   - E-Kalyan scholarships, Guruji Credit Card, and CMEGP require valid income and caste certificates. Ensure income certificates are renewed every financial year.

3. **Tracking Certificate Application Status on Jharsewa:**
   - Visit jharsewa.jharkhand.gov.in, click on "Tracking", enter your Application Reference Number, select the verification date, and check real-time progress across Revenue Inspector (CI) and CO approval stages.

4. **Aadhaar-NPCI Bank Seeding Mandate:**
   - All DBT welfare disbursements (Maiya Samman, Sarvajan Pension, Scholarships) route exclusively through the Aadhaar Payment Bridge (APB). Ensure your bank account shows active NPCI seeding, not merely basic KYC linkage.`,
        content_hi: `झारखंड सरकार की किसी भी योजना का लाभ लेने के लिए डिजिटल प्रमाण पत्र और बैंक खाता सीडिंग की प्रक्रिया:

1. **झारसेवा से डिजिटल स्थानीय आवासीय प्रमाण पत्र (Niwas Praman Patra):**
   - राज्य की सभी योजनाओं हेतु झारखंड का स्थानीय निवासी होना अनिवार्य है। jharsewa.jharkhand.gov.in पर ऑनलाइन आवेदन करें या नजदीकी प्रज्ञा केंद्र जाएं। आवश्यक दस्तावेज: खतियान / राजस्व रसीद एवं आधार कार्ड।
   - अंचल अधिकारी (CO) स्तर से 14 से 21 दिनों में डिजिटल क्यूआर-कोड युक्त प्रमाण पत्र निर्गत होता है।

2. **जाति एवं आय प्रमाण पत्र का नवीनीकरण:**
   - ई-कल्याण छात्रवृत्ति, गुरुजी क्रेडिट कार्ड एवं CMEGP हेतु जाति व आय प्रमाण पत्र अनिवार्य हैं। आय प्रमाण पत्र वित्तीय वर्ष के अनुसार नवीनीकृत होना आवश्यक है।

3. **झारसेवा पोर्टल पर आवेदन की स्थिति कैसे ट्रैक करें (Jharsewa Tracking):**
   - jharsewa.jharkhand.gov.in पर जाएं, "Know Status of Your Application" पर क्लिक करें, अपना एप्लीकेशन रेफरेंस नंबर (Application Reference Number) दर्ज करें और कर्मचारी/सीओ स्तर पर प्रगति की जांच करें।

4. **आधार-एनपीसीआई (NPCI) बैंक खाता सीडिंग अनिवार्य:**
   - मंईयां सम्मान, सर्वजन पेंशन व छात्रवृत्ति की राशि केवल आधार-सीडेड बैंक खाते में ही क्रेडिट होती है। सुनिश्चित करें कि आपका खाता एनपीसीआई मैपर में सक्रिय रूप से लिंक है।`
      }
    ],

    // Step-by-Step Procedure Checklist
    steps_en: [
      'Identify the exact welfare scheme matching your demographic profile (Women, Housing, Student, Farmer, or Senior Citizen Pension).',
      'Verify that your Aadhaar card is linked to your active mobile number and your primary bank account has active NPCI DBT seeding.',
      'Obtain certified digital state documents (Residential Niwas Praman Patra, Caste, and Income Certificates) through jharsewa.jharkhand.gov.in or your nearest Pragya Kendra (CSC).',
      'Download the official scheme application form PDF or visit the designated departmental portal (e.g., mmmsy.jharkhand.gov.in for Maiya Samman, aay.jharkhand.gov.in for Abua Awas).',
      'Submit the completed form along with self-attested photocopies to your local Gram Panchayat camp, Pragya Kendra, or Block Development Office (BDO).',
      'Collect your formal stamped acknowledgement receipt containing your Application Tracking Reference Number to track clearance.'
    ],
    steps_hi: [
      'अपनी श्रेणी (महिला, आवास, किसान, छात्रवृत्ति या सर्वजन पेंशन) के अनुसार उपयुक्त सरकारी योजना का चयन करें।',
      'जांचें कि आपका आधार कार्ड सक्रिय मोबाइल नंबर से जुड़ा है और आपके बैंक खाते में एनपीसीआई डीबीटी (NPCI DBT) सीडिंग सक्रिय है।',
      'झारसेवा (jharsewa.jharkhand.gov.in) या प्रज्ञा केंद्र के माध्यम से वैध डिजिटल आवासीय, जाति एवं आय प्रमाण पत्र बनवाएं।',
      'संबंधित योजना का आधिकारिक पीडीएफ फॉर्म डाउनलोड करें या विभागीय पोर्टल (जैसे मंईयां सम्मान हेतु mmmsy.jharkhand.gov.in) पर जाएं।',
      'पूर्ण रूप से भरा हुआ फॉर्म और स्व-हस्ताक्षरित दस्तावेज अपनी ग्राम पंचायत शिविर, प्रज्ञा केंद्र या प्रखंड विकास पदाधिकारी (BDO) कार्यालय में जमा करें।',
      'पावती रसीद (Acknowledgement Receipt) प्राप्त करें, जिसमें दर्ज रेफरेंस नंबर से आप ऑनलाइन स्थिति ट्रैक कर सकेंगे।'
    ],

    // Frequently Asked Questions (Expanded from 3 to 8 High-Intent FAQs)
    faqs_en: [
      {
        q: 'Where can I download official Jharkhand government scheme forms in PDF format?',
        a: 'Official application forms and self-declaration gazettes are available free of charge on respective departmental portals (such as mmmsy.jharkhand.gov.in for Maiya Samman, aay.jharkhand.gov.in for Abua Awas, and ekalyan.cgg.gov.in for scholarships), as well as directly from verified download links on JanLabh.in and all local Pragya Kendras (CSCs).'
      },
      {
        q: 'What is the 50-year age relaxation rule under the Jharkhand Sarvajan Old Age Pension Yojana?',
        a: 'Under the landmark amendment to the Sarvajan Pension rules, the qualifying age for receiving the guaranteed ₹1,000 monthly old-age pension has been permanently lowered from 60 years to 50 years for all Scheduled Tribe (ST), Scheduled Caste (SC), and women residents of Jharkhand. General and OBC male applicants qualify at age 60.'
      },
      {
        q: 'How can I check the approval status and payment release date for Maiya Samman Yojana?',
        a: 'Visit mmmsy.jharkhand.gov.in, click on "Application Status", and enter your registered Aadhaar number or Application Reference Number. Approved beneficiaries receive monthly DBT SMS alerts directly from their bank when the funds credit.'
      },
      {
        q: 'Is a digital residential domicile certificate from Jharsewa mandatory for all state schemes?',
        a: 'Yes. All state-funded welfare schemes require proof of permanent residency in Jharkhand, verifiable via a digital QR-coded Residential Certificate (Niwas Praman Patra) issued through jharsewa.jharkhand.gov.in.'
      },
      {
        q: 'What are the key eligibility conditions and interest rates for Guruji Student Credit Card?',
        a: 'Jharkhand students who completed 10th or 12th standard from state institutions can secure education loans up to ₹15,00,000 at just 4% simple interest without providing any collateral security or third-party guarantee. Repayment begins 1 year after course completion.'
      },
      {
        q: 'Who qualifies for the ₹2 Lakh farm loan waiver under Jharkhand Krishi Rin Mafi Yojana?',
        a: 'Resident farmers holding active, standard Kisan Credit Card (KCC) loans issued on or before 31 March 2020 by commercial, rural, or cooperative banks in Jharkhand are eligible for a 100% waiver up to ₹2,00,000 upon paying a ₹1 e-KYC token fee.'
      },
      {
        q: 'How can I track my certificate application status on the Jharsewa portal?',
        a: 'Visit jharsewa.jharkhand.gov.in, navigate to "Know Status of Your Application", select "Through Application Reference Number", enter your unique tracking ID provided on your submission slip, and complete captcha verification to view approval stages.'
      },
      {
        q: 'Can residents of Jharkhand benefit simultaneously from both State and Central Government schemes?',
        a: 'Yes! Central Government flagship initiatives (such as PM Kisan ₹6,000/yr, PM Awas Yojana, and Ayushman Bharat ₹5 Lakh) operate concurrently with Jharkhand State schemes (such as Maiya Samman, Abua Awas, and Abua Swasthya Suraksha). Eligible families can receive both without any statutory conflict.'
      }
    ],
    faqs_hi: [
      {
        q: 'झारखंड सरकारी योजनाओं के आधिकारिक पीडीएफ फॉर्म कहां से डाउनलोड करें?',
        a: 'सभी योजनाओं के आधिकारिक आवेदन फॉर्म और स्व-घोषणा पत्र संबंधित विभागीय पोर्टलों (जैसे मंईयां सम्मान हेतु mmmsy.jharkhand.gov.in, अबुआ आवास हेतु aay.jharkhand.gov.in, छात्रवृत्ति हेतु ekalyan.cgg.gov.in), JanLabh.in के डाउनलोड सेक्शन तथा सभी स्थानीय प्रज्ञा केंद्रों व प्रखंड कार्यालयों में निःशुल्क उपलब्ध हैं।'
      },
      {
        q: 'झारखंड सर्वजन पेंशन योजना में 50 वर्ष की आयु छूट का क्या नियम है?',
        a: 'झारखंड सरकार द्वारा संशोधित सर्वजन पेंशन नियमावली के तहत, राज्य के सभी अनुसूचित जनजाति (ST), अनुसूचित जाति (SC) एवं महिलाओं के लिए वृद्धावस्था पेंशन की अर्हक आयु सीमा 60 वर्ष से घटाकर 50 वर्ष कर दी गई है। सामान्य व पिछड़ा वर्ग (OBC) के पुरुषों हेतु आयु सीमा 60 वर्ष है।'
      },
      {
        q: 'मंईयां सम्मान योजना का आवेदन स्टेटस और अगली किस्त कैसे चेक करें?',
        a: 'आधिकारिक पोर्टल mmmsy.jharkhand.gov.in पर जाएं, "आवेदन की स्थिति" (Application Status) पर क्लिक करें और अपना पंजीकृत आधार नंबर या पावती रसीद का रेफरेंस नंबर दर्ज करें। स्वीकृति उपरांत डीबीटी ट्रांसफर का एसएमएस सीधे आपके मोबाइल पर प्राप्त होता है।'
      },
      {
        q: 'क्या झारखंड की सभी सरकारी योजनाओं हेतु डिजिटल स्थानीय निवासी प्रमाण पत्र अनिवार्य है?',
        a: 'हाँ। झारखंड सरकार द्वारा वित्तपोषित सभी योजनाओं हेतु राज्य का स्थायी निवासी होना अनिवार्य है, जिसके प्रमाण के रूप में झारसेवा (jharsewa.jharkhand.gov.in) से अंचल अधिकारी द्वारा निर्गत डिजिटल क्यूआर-कोड युक्त आवासीय प्रमाण पत्र मान्य होता है।'
      },
      {
        q: 'गुरुजी स्टूडेंट क्रेडिट कार्ड योजना की पात्रता एवं ब्याज दर क्या है?',
        a: 'झारखंड से 10वीं/12वीं पास विद्यार्थी बिना किसी बंधक या थर्ड-पार्टी गारंटर के ₹15,00,000 तक का उच्च शिक्षा ऋण मात्र 4% साधारण ब्याज पर प्राप्त कर सकते हैं। कोर्स पूरा होने के 1 वर्ष बाद से 15 साल की आसान किस्तों में पुनर्भुगतान शुरू होता है।'
      },
      {
        q: 'झारखंड कृषि ऋण माफी योजना में ₹2 लाख तक का कर्ज माफ किसे मिलेगा?',
        a: '31 मार्च 2020 तक किसी भी वाणिज्यिक, ग्रामीण या सहकारी बैंक से जारी मानक KCC ऋण रखने वाले झारखंड के रैयत एवं गैर-रैयत किसान ₹2,00,000 तक की 100% कर्ज माफी के पात्र हैं। इसके लिए प्रज्ञा केंद्र पर ₹1 का टोकन शुल्क देकर ई-केवाईसी कराना होता है।'
      },
      {
        q: 'झारसेवा (Jharsewa) पोर्टल पर प्रमाण पत्र का स्टेटस कैसे ट्रैक करें?',
        a: 'jharsewa.jharkhand.gov.in पर जाएं, "अपने आवेदन की स्थिति जानें" पर क्लिक करें, अपनी पावती रसीद पर दर्ज एप्लीकेशन रेफरेंस नंबर (Reference Number) डालें और कैप्चा भरकर सबमिट करें। आप कर्मचारी, अंचल निरीक्षक (CI) और अंचलाधिकारी (CO) स्तर की प्रगति देख सकते हैं।'
      },
      {
        q: 'क्या झारखंड के निवासी राज्य और केंद्र दोनों की योजनाओं का एक साथ लाभ ले सकते हैं?',
        a: 'हाँ, बिल्कुल! केंद्र सरकार की योजनाएं (जैसे पीएम किसान ₹6,000/वर्ष, आयुष्मान भारत ₹5 लाख) और झारखंड राज्य सरकार की योजनाएं (जैसे मंईयां सम्मान, अबुआ आवास, अबुआ स्वास्थ्य सुरक्षा) दोनों स्वतंत्र रूप से संचालित होती हैं। पात्र नागरिक दोनों का लाभ एक साथ बिना किसी बाधा के ले सकते हैं।'
      }
    ],

    // Cross Links
    relatedStateId: 'jharkhand',
    relatedSchemeSlug: 'jharkhand-mukhyamantri-maiya-samman-yojana',
    officialLinks: [
      {
        title_en: 'Government of Jharkhand Official State Portal',
        title_hi: 'झारखंड सरकार का आधिकारिक राज्य पोर्टल',
        url: 'https://jharkhand.gov.in'
      },
      {
        title_en: 'Jharsewa Portal (Digital Certificates & Citizen Services)',
        title_hi: 'झारसेवा पोर्टल (डिजिटल जाति, आय, निवास प्रमाण पत्र)',
        url: 'https://jharsewa.jharkhand.gov.in'
      },
      {
        title_en: 'Mukhyamantri Maiya Samman Yojana Portal',
        title_hi: 'मुख्यमंत्री मंईयां सम्मान योजना आधिकारिक पोर्टल',
        url: 'https://mmmsy.jharkhand.gov.in'
      },
      {
        title_en: 'Abua Awas Yojana Official Portal',
        title_hi: 'अबुआ आवास योजना आधिकारिक राज्य पोर्टल',
        url: 'https://aay.jharkhand.gov.in'
      },
      {
        title_en: 'Guruji Student Credit Card Portal',
        title_hi: 'गुरुजी स्टूडेंट क्रेडिट कार्ड योजना पोर्टल',
        url: 'https://gscc.jharkhand.gov.in'
      },
      {
        title_en: 'Jharkhand Krishi Rin Mafi Yojana Portal',
        title_hi: 'झारखंड कृषि ऋण माफी योजना आधिकारिक पोर्टल',
        url: 'https://jkrmy.jharkhand.gov.in'
      }
    ],

    // Downloadable PDFs & Forms
    downloadablePdfs: [
      {
        title_en: 'Jharkhand All Schemes Directory 2026 (Printable PDF)',
        title_hi: 'झारखंड सरकारी योजना डायरेक्टरी 2026 (प्रिंटेबल लिस्ट PDF)',
        description_en: 'Complete categorized directory of 26+ Jharkhand welfare schemes with cash benefit amounts, eligibility criteria, department names, and official portal links for citizens and CSC centers.',
        description_hi: 'नागरिकों, छात्रों एवं प्रज्ञा केंद्र (CSC) संचालकों हेतु झारखंड की सभी 26+ कल्याणकारी योजनाओं की प्रमाणित समेकित सूची, लाभ राशि, पात्रता व पोर्टल लिंक।',
        fileSize: '67 KB',
        fileUrl: '/downloads/jharkhand-sarkari-yojana-directory-2026.pdf',
        isOfficialGovt: false,
        officialSourceLabel: 'JanLabh.in Verified Citizen Directory'
      },
      {
        title_en: 'Mukhyamantri Maiya Samman Yojana Official Form & Declaration (PDF)',
        title_hi: 'मुख्यमंत्री मंईयां सम्मान योजना - आधिकारिक आवेदन प्रपत्र व स्वघोषणा पत्र (PDF)',
        description_en: 'Official application form and self-declaration gazette issued by Women, Child Development & Social Security Department, Government of Jharkhand.',
        description_hi: 'महिला, बाल विकास एवं सामाजिक सुरक्षा विभाग (झारखंड सरकार) द्वारा जारी आधिकारिक आवेदन प्रपत्र व स्वघोषणा पत्र पीडीएफ।',
        fileSize: '3.1 MB',
        fileUrl: '/downloads/jharkhand-mukhyamantri-maiya-samman-yojana-form.pdf',
        isOfficialGovt: true,
        officialSourceLabel: 'Government of Jharkhand (jharkhand.gov.in)'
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
