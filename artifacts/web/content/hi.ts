/**
 * HINDI CONTENT — plain spoken Hindi, the way a person actually speaks, not
 * literary or Sanskritised Hindi. Loan terminology stays in common usage
 * (loan, EMI, CIBIL, salary slip, documents) rather than being translated
 * into terms nobody uses. Legal/compliance lines are rendered in Hindi with
 * the English original kept visible beneath — never translated alone.
 */
export const HI = {
  hero: {
    eyebrow: "लोन फैसिलिटेशन · DSA · भारत",
    h1: "एक आवेदन, सही तरीके से तैयार।",
    body: "ज़्यादातर लोन रिजेक्शन तैयारी की कमी की वजह से होते हैं, पात्रता की कमी की वजह से नहीं। हम आपके दस्तावेज़ जांचते और व्यवस्थित करते हैं, फिर आपकी प्रोफ़ाइल के हिसाब से सही Bank या NBFC को आवेदन भेजते हैं।",
    disclaimerHi: "हम बैंक नहीं हैं। हम NBFC नहीं हैं। हम खुद लोन नहीं देते।",
    disclaimerEn: "Not a bank. Not an NBFC. We do not lend.",
  },
  nav: {
    personalLoan: "पर्सनल लोन",
    businessLoan: "बिज़नेस लोन",
    process: "प्रक्रिया",
    eligibility: "पात्रता जांचें",
    talkToAdvisor: "सलाहकार से बात करें",
    whatsapp: "व्हाट्सऐप",
    switchToEnglish: "अंग्रेज़ी में देखें",
  },
  process: {
    title: "पूरी प्रक्रिया, प्रतिबद्ध होने से पहले।",
    stages: [
      { n: "01", title: "समझना", body: "दस्तावेज़ इकट्ठा करने से पहले हम समझते हैं कि आपको क्या चाहिए, आप क्या कमाते हैं और आपके पास क्या है।", duration: "1–2 दिन" },
      { n: "02", title: "तैयारी", body: "दस्तावेज़ों की जांच और व्यवस्था हर लेंडर की मौजूदा शर्तों के हिसाब से की जाती है। यही चरण रिजेक्शन रोकता है।", duration: "3–7 दिन" },
      { n: "03", title: "जमा करना", body: "आपकी फ़ाइल आपकी प्रोफ़ाइल के अनुसार उपयुक्त पार्टनर Bank या NBFC को भेजी जाती है।", duration: "1–2 दिन" },
      { n: "04", title: "सहायता", body: "मंज़ूरी मिलने तक हम पूछताछ, वैल्यूएशन और सैंक्शन के दौरान आपके साथ रहते हैं।", duration: "लेंडर के अनुसार अलग-अलग" },
    ],
    approvalHi: "हम आपका लोन मंज़ूर नहीं कर सकते। यह सिर्फ़ लेंडर तय करता है।",
    approvalEn:
      "Submitting an application through Loan Manager does not mean any partner lender will approve it, or approve it on the terms you requested. Approval, interest rate, tenure and all other loan terms are decided solely by the partner Bank or NBFC that reviews your application.",
  },
  personalLoan: {
    title: "पर्सनल लोन",
    statement:
      "व्यक्तिगत ज़रूरतों के लिए बिना गारंटी वाला लोन। कोई सिक्योरिटी नहीं दी जाती, इसलिए मूल्यांकन लगभग पूरी तरह आय और क्रेडिट व्यवहार पर आधारित होता है।",
    suits: [
      "आपकी नियमित और दर्ज़ आय है",
      "पिछले कुछ सालों में आपका क्रेडिट व्यवहार साफ़ रहा है",
      "ज़रूरत आपकी आय के हिसाब से सामान्य है",
    ],
    rewardTitle: "पर्सनल लोन पर हमारी तरफ़ से इनाम",
    rewardHi:
      "पर्सनल लोन के सफलतापूर्वक डिस्बर्समेंट पर, हम अपने facilitation payout में से आपको लोन राशि का 1% तक इनाम देते हैं — यह कभी भी लेंडर की तरफ़ से नहीं आता, और यह आपकी EMI या चुकौती को नहीं बढ़ाता।",
    rewardEn:
      "On successful disbursement of a Personal Loan facilitated through Loan Manager, we pay you a reward of up to 1% of the disbursed loan amount, funded entirely from our own payout — never from the lender, and never added to your loan.",
    faqs: [
      { q: "क्या ब्याज दर आप तय करते हैं?", a: "नहीं। ब्याज दर लेंडिंग संस्था तय करती है। हम कोई दर तय नहीं करते और न ही उसका वादा करते हैं।" },
      { q: "क्या आवेदन करने से मेरा क्रेडिट स्कोर प्रभावित होगा?", a: "एक औपचारिक आवेदन आपकी रिपोर्ट पर एक enquiry दर्ज करता है। इसीलिए हम एक बार सही तैयारी करके एक ही बार आवेदन भेजना बेहतर मानते हैं।" },
      { q: "क्या कोई फ़ीस लगती है?", a: "ग्राहकों पर कोई अनिवार्य फ़ीस नहीं है। पर्सनल लोन पर डिस्बर्समेंट के बाद हम अपनी तरफ़ से 1% तक का इनाम भी देते हैं।" },
    ],
    feeHi: "ग्राहकों पर कोई अनिवार्य फ़ैसिलिटेशन फ़ीस नहीं है।",
    feeEn: "There is no mandatory facilitation fee charged to customers.",
  },
  businessLoan: {
    title: "बिज़नेस लोन",
    statement:
      "वर्किंग कैपिटल, उपकरण और विस्तार के लिए। मुख्य रूप से व्यवसाय की सेहत और निरंतरता के आधार पर आंका जाता है, सिर्फ़ व्यक्तिगत आय पर नहीं।",
    suits: [
      "व्यवसाय का दर्ज़ संचालन इतिहास है",
      "बैंकिंग टर्नओवर वास्तविक कारोबार दिखाता है",
      "आपको एक तय व्यावसायिक उद्देश्य के लिए फंड चाहिए",
    ],
    faqs: [
      { q: "क्या कोलैटरल ज़रूरी है?", a: "यह राशि, प्रोडक्ट और लेंडिंग संस्था पर निर्भर करता है। सिक्योर्ड और अनसिक्योर्ड, दोनों तरह के ढांचे मौजूद हैं — लेंडर तय करता है कि उसे क्या चाहिए।" },
      { q: "फंड कितनी जल्दी मिल सकता है?", a: "हम पूरी फ़ाइल जल्दी तैयार और जमा कर सकते हैं। मूल्यांकन और डिस्बर्समेंट की समयसीमा लेंडर तय करता है, और हम कोई तारीख़ का वादा नहीं करते।" },
    ],
    feeHi: "ग्राहकों पर कोई अनिवार्य फ़ैसिलिटेशन फ़ीस नहीं है।",
    feeEn: "There is no mandatory facilitation fee charged to customers.",
  },
} as const;
