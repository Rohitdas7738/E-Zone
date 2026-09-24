const fs = require('fs');

const localesPath = 'js/data/locales.js';
let content = fs.readFileSync(localesPath, 'utf8');

const bnTranslations = `
            // Aroma Plus Aero+ Page 34 Ceiling Plates, PVC Tape, Bells, Flex Boxes & Power Strips
            "Aroma Plus AERO+ Series [2620] 3.5\\" Round Ceiling Plate": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2620] ৩.৫\\" রাউন্ড সিলিং প্লেট",
            "Aroma Plus AERO+ Series [2621] 4\\" Round Ceiling Plate": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2621] ৪\\" রাউন্ড সিলিং প্লেট",
            "Aroma Plus AERO+ Series [2622] 6\\"x 6\\" Round Ceiling Plate": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2622] ৬\\"x ৬\\" রাউন্ড সিলিং প্লেট",
            "Aroma Plus AERO+ Series [2623] PVC Insulation Tape": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2623] পিভিসি ইনসুলেশন টেপ",
            "Aroma Plus AERO+ Series [2624] Smart Ding Dong Door Bell": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2624] স্মার্ট ডিং ডং ডোর বেল",
            "Aroma Plus AERO+ Series [2625] Cozy Silver Ding Dong Door Bell": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2625] কোজি সিলভার ডিং ডং ডোর বেল",
            "Aroma Plus AERO+ Series [2626] Cozy Red Ding Dong Door Bell": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2626] কোজি রেড ডিং ডং ডোর বেল",
            "Aroma Plus AERO+ Series [2627] Eco Ding Dong Door Bell": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2627] ইকো ডিং ডং ডোর বেল",
            "Aroma Plus AERO+ Series [2628] Water Tank Over Flow Alarm": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2628] ওয়াটার ট্যাঙ্ক ওভার ফ্লো অ্যালার্ম",
            "Aroma Plus AERO+ Series [2628A] Multi Tune Musical Door Bell": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2628A] মাল্টি টিউন মিউজিক্যাল ডোর বেল",
            "Aroma Plus AERO+ Series [2629] Parrot Bell": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2629] প্যারট বেল",
            "Aroma Plus AERO+ Series [2630] Neo Parrot Bell": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2630] নিও প্যারট বেল",
            "Aroma Plus AERO+ Series [2631] Wave Parrot Bell": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2631] ওয়েভ প্যারট বেল",
            "Aroma Plus AERO+ Series [2632] QUBA 2 Pin X 4 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2632] কুবা ২ পিন X ৪ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2633] QUBA 2 Pin X 8 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2633] কুবা ২ পিন X ৮ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2634] QUBA 3 Pin X 4 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2634] কুবা ৩ পিন X ৪ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2635] AXON 2 Pin X 4 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2635] অ্যাক্সন ২ পিন X ৪ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2636] AXON 2 Pin X 8 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2636] অ্যাক্সন ২ পিন X ৮ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2637] AXON 3 Pin X 4 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2637] অ্যাক্সন ৩ পিন X ৪ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2638] QUANTA 2 Pin X 4 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2638] কোয়ান্টা ২ পিন X ৪ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2639] QUANTA 2 Pin X 8 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2639] কোয়ান্টা ২ পিন X ৮ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2640] QUANTA 3 Pin X 4 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2640] কোয়ান্টা ৩ পিন X ৪ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2641] ORIO 2 Pin X 4 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2641] ওরিও ২ পিন X ৪ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2642] ORIO 2 Pin X 8 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2642] ওরিও ২ পিন X ৮ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2643] ORIO 3 Pin X 4 Mtrs. Flex Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2643] ওরিও ৩ পিন X ৪ মিটার ফ্লেক্স বক্স",
            "Aroma Plus AERO+ Series [2647] 1 Switch 4 Socket 1.5 Mtrs.": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2647] ১ সুইচ ৪ সকেট ১.৫ মিটার",
            "Aroma Plus AERO+ Series [2648] 1 Switch 4 Socket 3 Mtrs.": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2648] ১ সুইচ ৪ সকেট ৩ মিটার",
            "Aroma Plus AERO+ Series [2649] 1 Switch 4 Socket 5 Mtrs.": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2649] ১ সুইচ ৪ সকেট ৫ মিটার",
            "Aroma Plus AERO+ Series [2650] KOLITE 1 Switch 4 Socket 1.5 Mtrs.": "কোলাইট ১ সুইচ ৪ সকেট ১.৫ মিটার",
            "Aroma Plus AERO+ Series [2651] KOLITE 1 Switch 4 Socket 3 Mtrs.": "কোলাইট ১ সুইচ ৪ সকেট ৩ মিটার",
            "Aroma Plus AERO+ Series [2652] KOLITE 1 Switch 4 Socket 5 Mtrs.": "কোলাইট ১ সুইচ ৪ সকেট ৫ মিটার",`;

const hiTranslations = `
            // Aroma Plus Aero+ Page 34 Ceiling Plates, PVC Tape, Bells, Flex Boxes & Power Strips
            "Aroma Plus AERO+ Series [2620] 3.5\\" Round Ceiling Plate": "अरोमा प्लस एरो+ सीरीज़ [2620] 3.5\\" राउंड सीलिंग प्लेट",
            "Aroma Plus AERO+ Series [2621] 4\\" Round Ceiling Plate": "अरोमा प्लस एरो+ सीरीज़ [2621] 4\\" राउंड सीलिंग प्लेट",
            "Aroma Plus AERO+ Series [2622] 6\\"x 6\\" Round Ceiling Plate": "अरोमा प्लस एरो+ सीरीज़ [2622] 6\\"x 6\\" राउंड सीलिंग प्लेट",
            "Aroma Plus AERO+ Series [2623] PVC Insulation Tape": "अरोमा प्लस एरो+ सीरीज़ [2623] पीवीसी इंसुलेशन टेप",
            "Aroma Plus AERO+ Series [2624] Smart Ding Dong Door Bell": "अरोमा प्लस एरो+ सीरीज़ [2624] स्मार्ट डिंग डोंग डोर बेल",
            "Aroma Plus AERO+ Series [2625] Cozy Silver Ding Dong Door Bell": "अरोमा प्लस एरो+ सीरीज़ [2625] कोज़ी सिल्वर डिंग डोंग डोर बेल",
            "Aroma Plus AERO+ Series [2626] Cozy Red Ding Dong Door Bell": "अरोमा प्लस एरो+ सीरीज़ [2626] कोज़ी रेड डिंग डोंग डोर बेल",
            "Aroma Plus AERO+ Series [2627] Eco Ding Dong Door Bell": "अरोमा प्लस एरो+ सीरीज़ [2627] इको डिंग डोंग डोर बेल",
            "Aroma Plus AERO+ Series [2628] Water Tank Over Flow Alarm": "अरोमा प्लस एरो+ सीरीज़ [2628] वॉटर टैंक ओवर फ्लो अलार्म",
            "Aroma Plus AERO+ Series [2628A] Multi Tune Musical Door Bell": "अरोमा प्लस एरो+ सीरीज़ [2628A] मल्टी ट्यून म्यूज़िकल डोर बेल",
            "Aroma Plus AERO+ Series [2629] Parrot Bell": "अरोमा प्लस एरो+ सीरीज़ [2629] पैरट बेल",
            "Aroma Plus AERO+ Series [2630] Neo Parrot Bell": "अरोमा प्लस एरो+ सीरीज़ [2630] नियो पैरट बेल",
            "Aroma Plus AERO+ Series [2631] Wave Parrot Bell": "अरोमा प्लस एरो+ सीरीज़ [2631] वेव पैरट बेल",
            "Aroma Plus AERO+ Series [2632] QUBA 2 Pin X 4 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2632] क्यूबा 2 पिन X 4 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2633] QUBA 2 Pin X 8 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2633] क्यूबा 2 पिन X 8 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2634] QUBA 3 Pin X 4 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2634] क्यूबा 3 पिन X 4 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2635] AXON 2 Pin X 4 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2635] एक्सॉन 2 पिन X 4 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2636] AXON 2 Pin X 8 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2636] एक्सॉन 2 पिन X 8 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2637] AXON 3 Pin X 4 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2637] एक्सॉन 3 पिन X 4 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2638] QUANTA 2 Pin X 4 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2638] क्वांटा 2 पिन X 4 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2639] QUANTA 2 Pin X 8 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2639] क्वांटा 2 पिन X 8 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2640] QUANTA 3 Pin X 4 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2640] क्वांटा 3 पिन X 4 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2641] ORIO 2 Pin X 4 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2641] ओरियो 2 पिन X 4 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2642] ORIO 2 Pin X 8 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2642] ओरियो 2 पिन X 8 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2643] ORIO 3 Pin X 4 Mtrs. Flex Box": "अरोमा प्लस एरो+ सीरीज़ [2643] ओरियो 3 पिन X 4 मीटर फ्लेक्स बॉक्स",
            "Aroma Plus AERO+ Series [2647] 1 Switch 4 Socket 1.5 Mtrs.": "अरोमा प्लस एरो+ सीरीज़ [2647] 1 स्विच 4 सॉकेट 1.5 मीटर",
            "Aroma Plus AERO+ Series [2648] 1 Switch 4 Socket 3 Mtrs.": "अरोमा प्लस एरो+ सीरीज़ [2648] 1 स्विच 4 सॉकेट 3 मीटर",
            "Aroma Plus AERO+ Series [2649] 1 Switch 4 Socket 5 Mtrs.": "अरोमा प्लस एरो+ सीरीज़ [2649] 1 स्विच 4 सॉकेट 5 मीटर",
            "Aroma Plus AERO+ Series [2650] KOLITE 1 Switch 4 Socket 1.5 Mtrs.": "कोलाइट 1 स्विच 4 सॉकेट 1.5 मीटर",
            "Aroma Plus AERO+ Series [2651] KOLITE 1 Switch 4 Socket 3 Mtrs.": "कोलाइट 1 स्विच 4 सॉकेट 3 मीटर",
            "Aroma Plus AERO+ Series [2652] KOLITE 1 Switch 4 Socket 5 Mtrs.": "कोलाइट 1 स्विच 4 सॉकेट 5 मीटर",`;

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
console.log('Successfully added Page 34 translations to locales.js!');
