const fs = require('fs');

const localesPath = 'js/data/locales.js';
let content = fs.readFileSync(localesPath, 'utf8');

const bnTranslations = `
            // Aroma Plus Aero+ Page 32 Ceiling Roses, 3 Pin Tops & Multi Plugs
            "Aroma Plus AERO+ Series [2583] Pilot Ceiling Rose": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2583] পাইলট সিলিং রোজ",
            "Aroma Plus AERO+ Series [2584] Jumbo Ceiling Rose": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2584] জাম্বো সিলিং রোজ",
            "Aroma Plus AERO+ Series [2585] Urea 6 Amp. 3 Pin Top": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2585] ইউরিয়া ৬ অ্যাম্পিয়ার ৩ পিন টপ",
            "Aroma Plus AERO+ Series [2586] Urea 16 Amp. 3 Pin Top": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2586] ইউরিয়া ১৬ অ্যাম্পিয়ার ৩ পিন টপ",
            "Aroma Plus AERO+ Series [2587] Orange 6 Amp. 3 Pin Top": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2587] অরেঞ্জ ৬ অ্যাম্পিয়ার ৩ পিন টপ",
            "Aroma Plus AERO+ Series [2588] Orange 16 Amp. 3 Pin Top": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2588] অরেঞ্জ ১৬ অ্যাম্পিয়ার ৩ পিন টপ",
            "Aroma Plus AERO+ Series [2591] 6 Amp. Mini Conversion Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2591] ৬ অ্যাম্পিয়ার মিনি কনভার্সন প্লাগ",
            "Aroma Plus AERO+ Series [2592] 6 to 16 Amp. 3 Pin Multi Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2592] ৬ থেকে ১৬ অ্যাম্পিয়ার ৩ পিন মাল্টি প্লাগ",
            "Aroma Plus AERO+ Series [2593] 6 Amp. 3 Pin Multi Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2593] ৬ অ্যাম্পিয়ার ৩ পিন মাল্টি প্লাগ",
            "Aroma Plus AERO+ Series [2594] 6 Amp. 3 Pin Conv. Multi Plug with 5 Way": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2594] ৬ অ্যাম্পিয়ার ৩ পিন কনভার্সন ৫ ওয়ে মাল্টি প্লাগ",
            "Aroma Plus AERO+ Series [2595] 2 Pin Conversion Multi Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2595] ২ পিন কনভার্সন মাল্টি প্লাগ",
            "Aroma Plus AERO+ Series [2596] 6 Amp. 3 Pin Multi Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2596] ৬ অ্যাম্পিয়ার ৩ পিন মাল্টি প্লাগ",
            "Aroma Plus AERO+ Series [2597] 3 Pin Travel Uni. Multi Plug": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2597] ৩ পিন ট্রাভেল ইউনিভার্সাল মাল্টি প্লাগ",
            "Aroma Plus AERO+ Series [2598] 3 Pin Travel Uni. Multi Plug with Indicator": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2598] ইন্ডিকেটর সহ ৩ পিন ট্রাভেল ইউনিভার্সাল মাল্টি প্লাগ",`;

const hiTranslations = `
            // Aroma Plus Aero+ Page 32 Ceiling Roses, 3 Pin Tops & Multi Plugs
            "Aroma Plus AERO+ Series [2583] Pilot Ceiling Rose": "अरोमा प्लस एरो+ सीरीज़ [2583] पायलट सीलिंग रोज़",
            "Aroma Plus AERO+ Series [2584] Jumbo Ceiling Rose": "अरोमा प्लस एरो+ सीरीज़ [2584] जंबो सीलिंग रोज़",
            "Aroma Plus AERO+ Series [2585] Urea 6 Amp. 3 Pin Top": "अरोमा प्लस एरो+ सीरीज़ [2585] यूरिया 6 एंपियर 3 पिन टॉप",
            "Aroma Plus AERO+ Series [2586] Urea 16 Amp. 3 Pin Top": "अरोमा प्लस एरो+ सीरीज़ [2586] यूरिया 16 एंपियर 3 पिन टॉप",
            "Aroma Plus AERO+ Series [2587] Orange 6 Amp. 3 Pin Top": "अरोमा प्लस एरो+ सीरीज़ [2587] ऑरेंज 6 एंपियर 3 पिन टॉप",
            "Aroma Plus AERO+ Series [2588] Orange 16 Amp. 3 Pin Top": "अरोमा प्लस एरो+ सीरीज़ [2588] ऑरेंज 16 एंपियर 3 पिन टॉप",
            "Aroma Plus AERO+ Series [2591] 6 Amp. Mini Conversion Plug": "अरोमा प्लस एरो+ सीरीज़ [2591] 6 एंपियर मिनी कन्वर्शन प्लग",
            "Aroma Plus AERO+ Series [2592] 6 to 16 Amp. 3 Pin Multi Plug": "अरोमा प्लस एरो+ सीरीज़ [2592] 6 से 16 एंपियर 3 पिन मल्टी प्लग",
            "Aroma Plus AERO+ Series [2593] 6 Amp. 3 Pin Multi Plug": "अरोमा प्लस एरो+ सीरीज़ [2593] 6 एंपियर 3 पिन मल्टी प्लग",
            "Aroma Plus AERO+ Series [2594] 6 Amp. 3 Pin Conv. Multi Plug with 5 Way": "अरोमा प्लस एरो+ सीरीज़ [2594] 6 एंपियर 3 पिन कन्वर्शन 5 वे मल्टी प्लग",
            "Aroma Plus AERO+ Series [2595] 2 Pin Conversion Multi Plug": "अरोमा प्लस एरो+ सीरीज़ [2595] 2 पिन कन्वर्शन मल्टी प्लग",
            "Aroma Plus AERO+ Series [2596] 6 Amp. 3 Pin Multi Plug": "अरोमा प्लस एरो+ सीरीज़ [2596] 6 एंपियर 3 पिन मल्टी प्लग",
            "Aroma Plus AERO+ Series [2597] 3 Pin Travel Uni. Multi Plug": "अरोमा प्लस एरो+ सीरीज़ [2597] 3 पिन ट्रैवल यूनिवर्सल मल्टी प्लग",
            "Aroma Plus AERO+ Series [2598] 3 Pin Travel Uni. Multi Plug with Indicator": "अरोमा प्लस एरो+ सीरीज़ [2598] इंडिकेटर सहित 3 पिन ट्रैवल यूनिवर्सल मल्टी प्लग",`;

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
console.log('Successfully added Page 32 translations to locales.js!');
