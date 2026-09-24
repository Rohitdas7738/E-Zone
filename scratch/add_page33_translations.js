const fs = require('fs');

const localesPath = 'js/data/locales.js';
let content = fs.readFileSync(localesPath, 'utf8');

const bnTranslations = `
            // Aroma Plus Aero+ Page 33 Multi Plugs, Adaptors, Line Testers, Bed Switches & Metal Clad
            "Aroma Plus AERO+ Series [2599] 3 Pin Conversion Multi Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2599] ৩ পিন কনভার্সন মাল্টি প্লাগ",
            "Aroma Plus AERO+ Series [2600] 3 Pin Conversion Multi Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2600] ৩ পিন কনভার্সন মাল্টি প্লাগ",
            "Aroma Plus AERO+ Series [2601] 6 Amp. 3 Pin Conv. Multi Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2601] ৬ অ্যাম্পিয়ার ৩ পিন কনভার্সন মাল্টি প্লাগ",
            "Aroma Plus AERO+ Series [2602] International Multi Plug (Round)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2602] ইন্টারন্যাশনাল মাল্টি প্লাগ (গোল)",
            "Aroma Plus AERO+ Series [2603] 6 to 16 Amp. Multi Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2603] ৬ থেকে ১৬ অ্যাম্পিয়ার মাল্টি প্লাগ",
            "Aroma Plus AERO+ Series [2604] 16 Amp. Universal Multi Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2604] ১৬ অ্যাম্পিয়ার ইউনিভার্সাল মাল্টি প্লাগ",
            "Aroma Plus AERO+ Series [2605] Adaptor": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2605] অ্যাডাপ্টার",
            "Aroma Plus AERO+ Series [2609] BC Parallel Adapter Holder": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2609] বিসি প্যারালাল অ্যাডাপ্টার হোল্ডার",
            "Aroma Plus AERO+ Series [2610] 2 Pin Parallel Adapter Holder": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2610] ২ পিন প্যারালাল অ্যাডাপ্টার হোল্ডার",
            "Aroma Plus AERO+ Series [2611] Multi Pendent Holder": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2611] মাল্টি পেন্ডেন্ট হোল্ডার",
            "Aroma Plus AERO+ Series [2612] Greeno Line Tester": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2612] গ্রীনো লাইন টেস্টার",
            "Aroma Plus AERO+ Series [2613] Saathi Line Tester": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2613] সাথী লাইন টেস্টার",
            "Aroma Plus AERO+ Series [2614] Saathi Double Light Line Tester": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2614] সাথী ডাবল লাইট লাইন টেস্টার",
            "Aroma Plus AERO+ Series [2615] Pritam Line Tester": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2615] প্রীতম লাইন টেস্টার",
            "Aroma Plus AERO+ Series [2616] 1 Way Bed Switch": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2616] ১ ওয়ে বেড সুইচ",
            "Aroma Plus AERO+ Series [2617] Bell Push Bed Switch": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2617] বেল পুশ বেড সুইচ",
            "Aroma Plus AERO+ Series [2618] Metal Clad Protected Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2618] মেটাল ক্ল্যাড প্রোটেক্টেড প্লাগ",
            "Aroma Plus AERO+ Series [2619] Metal Clad Protected Socket": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2619] মেটাল ক্ল্যাড প্রোটেক্টেড সকেট",`;

const hiTranslations = `
            // Aroma Plus Aero+ Page 33 Multi Plugs, Adaptors, Line Testers, Bed Switches & Metal Clad
            "Aroma Plus AERO+ Series [2599] 3 Pin Conversion Multi Plug": "अरोमा प्लस एरो+ सीरीज़ [2599] 3 पिन कन्वर्शन मल्टी प्लग",
            "Aroma Plus AERO+ Series [2600] 3 Pin Conversion Multi Plug": "अरोमा प्लस एरो+ सीरीज़ [2600] 3 पिन कन्वर्शन मल्टी प्लग",
            "Aroma Plus AERO+ Series [2601] 6 Amp. 3 Pin Conv. Multi Plug": "अरोमा प्लस एरो+ सीरीज़ [2601] 6 एंपियर 3 पिन कन्वर्शन मल्टी प्लग",
            "Aroma Plus AERO+ Series [2602] International Multi Plug (Round)": "अरोमा प्लस एरो+ सीरीज़ [2602] इंटरनेशनल मल्टी प्लग (राउंड)",
            "Aroma Plus AERO+ Series [2603] 6 to 16 Amp. Multi Plug": "अरोमा प्लस एरो+ सीरीज़ [2603] 6 से 16 एंपियर मल्टी प्लग",
            "Aroma Plus AERO+ Series [2604] 16 Amp. Universal Multi Plug": "अरोमा प्लस एरो+ सीरीज़ [2604] 16 एंपियर यूनिवर्सल मल्टी प्लग",
            "Aroma Plus AERO+ Series [2605] Adaptor": "अरोमा प्लस एरो+ सीरीज़ [2605] एडाप्टर",
            "Aroma Plus AERO+ Series [2609] BC Parallel Adapter Holder": "अरोमा प्लस एरो+ सीरीज़ [2609] बीसी पैरेलल एडाप्टर होल्डर",
            "Aroma Plus AERO+ Series [2610] 2 Pin Parallel Adapter Holder": "अरोमा प्लस एरो+ सीरीज़ [2610] 2 पिन पैरेलल एडाप्टर होल्डर",
            "Aroma Plus AERO+ Series [2611] Multi Pendent Holder": "अरोमा प्लस एरो+ सीरीज़ [2611] मल्टी पेंडेंट होल्डर",
            "Aroma Plus AERO+ Series [2612] Greeno Line Tester": "अरोमा प्लस एरो+ सीरीज़ [2612] ग्रीनलाइन टेस्टर",
            "Aroma Plus AERO+ Series [2613] Saathi Line Tester": "अरोमा प्लस एरो+ सीरीज़ [2613] साथी लाइन टेस्टर",
            "Aroma Plus AERO+ Series [2614] Saathi Double Light Line Tester": "अरोमा प्लस एरो+ सीरीज़ [2614] साथी डबल लाइट लाइन टेस्टर",
            "Aroma Plus AERO+ Series [2615] Pritam Line Tester": "अरोमा प्लस एरो+ सीरीज़ [2615] प्रीतम लाइन टेस्टर",
            "Aroma Plus AERO+ Series [2616] 1 Way Bed Switch": "अरोमा प्लस एरो+ सीरीज़ [2616] 1 वे बेड स्विच",
            "Aroma Plus AERO+ Series [2617] Bell Push Bed Switch": "अरोमा प्लस एरो+ सीरीज़ [2617] बेल पुश बेड स्विच",
            "Aroma Plus AERO+ Series [2618] Metal Clad Protected Plug": "अरोमा प्लस एरो+ सीरीज़ [2618] मेटल क्लैड प्रोटेक्टेड प्लग",
            "Aroma Plus AERO+ Series [2619] Metal Clad Protected Socket": "अरोमा प्लस एरो+ सीरीज़ [2619] मेटल क्लैड प्रोटेक्टेड सॉकेट",`;

// Insert into translationsBn before "};"
const bnEnd = content.indexOf('const translationsHi = {');
if (bnEnd !== -1) {
  const lastBraceBeforeHi = content.lastIndexOf('};', bnEnd);
  content = content.slice(0, lastBraceBeforeHi) + bnTranslations + '\n        ' + content.slice(lastBraceBeforeHi);
}

// Insert into translationsHi before "};"
const hiEnd = content.indexOf('function getLocalizedProductName');
if (hiEnd !== -1) {
  const lastBraceBeforeFunc = content.lastIndexOf('};', hiEnd);
  content = content.slice(0, lastBraceBeforeFunc) + hiTranslations + '\n        ' + content.slice(lastBraceBeforeFunc);
}

fs.writeFileSync(localesPath, content, 'utf8');
console.log('Successfully added Page 33 translations to locales.js!');
