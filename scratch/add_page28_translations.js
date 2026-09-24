const fs = require('fs');

const localesPath = 'js/data/locales.js';
let content = fs.readFileSync(localesPath, 'utf8');

const bnTranslations = `
            // Aroma Plus Aero+ Page 28 Switches & Sockets
            "Aroma Plus AERO+ Series [2515] 16 Amp. 1 Way Switch": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2515] ১৬ অ্যাম্পিয়ার ১ ওয়ে সুইচ",
            "Aroma Plus AERO+ Series [2516] 16 Amp. 2 Way Switch": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2516] ১৬ অ্যাম্পিয়ার ২ ওয়ে সুইচ",
            "Aroma Plus AERO+ Series [2517] 6 & 16 Amp. Universal Socket": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2517] ৬ ও ১৬ অ্যাম্পিয়ার ইউনিভার্সাল সকেট",
            "Aroma Plus AERO+ Series [2518] 10 Amp. Kit Kat Fuse (PC)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2518] ১০ অ্যাম্পিয়ার কিট ক্যাট ফিউজ (পিসি)",
            "Aroma Plus AERO+ Series [2519] Double 6 & 16A. 3 In 1 with J. Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2519] ডাবল ৬ ও ১৬এ ৩ ইন ১ উইথ জাংশন বক্স",
            "Aroma Plus AERO+ Series [2520] 6 & 16 Amp. 3 In 1 Combined": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2520] ৬ ও ১৬ অ্যাম্পিয়ার ৩ ইন ১ কম্বাইন্ড",
            "Aroma Plus AERO+ Series [2521] 6 & 16 Amp. 3 In 1 with MCB": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2521] ৬ ও ১৬ অ্যাম্পিয়ার ৩ ইন ১ উইথ এমসিবি",
            "Aroma Plus AERO+ Series [2522] 6 & 16 Amp. 5 In 1 Combined": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2522] ৬ ও ১৬ অ্যাম্পিয়ার ৫ ইন ১ কম্বাইন্ড",
            "Aroma Plus AERO+ Series [2523] 6 & 16 Amp. 3 In 1 with J. Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2523] ৬ ও ১৬ অ্যাম্পিয়ার ৩ ইন ১ উইথ জাংশন বক্স",
            "Aroma Plus AERO+ Series [2524] 6 & 16A. 3 In 1 with MCB with J. Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2524] ৬ ও ১৬এ ৩ ইন ১ উইথ এমসিবি ও জাংশন বক্স",
            "Aroma Plus AERO+ Series [2525] 6 & 16 Amp. 5 In 1 with J. Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2525] ৬ ও ১৬ অ্যাম্পিয়ার ৫ ইন ১ উইথ জাংশন বক্স",
            "Aroma Plus AERO+ Series [2527] 32 A. Surface D. P. Switch (PC)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2527] ৩২ অ্যাম্পিয়ার সারফেস ডি.পি. সুইচ",
            "Aroma Plus AERO+ Series [2528] 32 A. Concealed D. P. Switch (PC)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2528] ৩২ অ্যাম্পিয়ার কনসিল্ড ডি.পি. সুইচ",
            "Aroma Plus AERO+ Series [2529] S. P. Tiny Trip (6A - 32A)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2529] এস.পি. টাইনি ট্রিপ এমসিবি (৬এ - ৩২এ)",
            "Aroma Plus AERO+ Series [2530] D. P. Tiny Trip (16A - 32A)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2530] ডি.পি. টাইনি ট্রিপ এমসিবি (১৬এ - ৩২এ)",`;

const hiTranslations = `
            // Aroma Plus Aero+ Page 28 Switches & Sockets
            "Aroma Plus AERO+ Series [2515] 16 Amp. 1 Way Switch": "अरोमा प्लस एरो+ सीरीज़ [2515] 16 एम्पियर 1 वे स्विच",
            "Aroma Plus AERO+ Series [2516] 16 Amp. 2 Way Switch": "अरोमा प्लस एरो+ सीरीज़ [2516] 16 एम्पियर 2 वे स्विच",
            "Aroma Plus AERO+ Series [2517] 6 & 16 Amp. Universal Socket": "अरोमा प्लस एरो+ सीरीज़ [2517] 6 और 16 एम्पियर यूनिवर्सल सॉकेट",
            "Aroma Plus AERO+ Series [2518] 10 Amp. Kit Kat Fuse (PC)": "अरोमा प्लस एरो+ सीरीज़ [2518] 10 एम्पियर किट कैट फ्यूज (पीसी)",
            "Aroma Plus AERO+ Series [2519] Double 6 & 16A. 3 In 1 with J. Box": "अरोमा प्लस एरो+ सीरीज़ [2519] डबल 6 और 16A 3 इन 1 जंक्शन बॉक्स सहित",
            "Aroma Plus AERO+ Series [2520] 6 & 16 Amp. 3 In 1 Combined": "अरोमा प्लस एरो+ सीरीज़ [2520] 6 और 16 एम्पियर 3 इन 1 कंबाइंड",
            "Aroma Plus AERO+ Series [2521] 6 & 16 Amp. 3 In 1 with MCB": "अरोमा प्लस एरो+ सीरीज़ [2521] 6 और 16 एम्पियर 3 इन 1 MCB सहित",
            "Aroma Plus AERO+ Series [2522] 6 & 16 Amp. 5 In 1 Combined": "अरोमा प्लस एरो+ सीरीज़ [2522] 6 और 16 एम्पियर 5 इन 1 कंबाइंड",
            "Aroma Plus AERO+ Series [2523] 6 & 16 Amp. 3 In 1 with J. Box": "अरोमा प्लस एरो+ सीरीज़ [2523] 6 और 16 एम्पियर 3 इन 1 जंक्शन बॉक्स सहित",
            "Aroma Plus AERO+ Series [2524] 6 & 16A. 3 In 1 with MCB with J. Box": "अरोमा प्लस एरो+ सीरीज़ [2524] 6 और 16A 3 इन 1 MCB और जंक्शन बॉक्स सहित",
            "Aroma Plus AERO+ Series [2525] 6 & 16 Amp. 5 In 1 with J. Box": "अरोमा प्लस एरो+ सीरीज़ [2525] 6 और 16 एम्पियर 5 इन 1 जंक्शन बॉक्स सहित",
            "Aroma Plus AERO+ Series [2527] 32 A. Surface D. P. Switch (PC)": "अरोमा प्लस एरो+ सीरीज़ [2527] 32 एम्पियर सरफेस डी.पी. स्विच",
            "Aroma Plus AERO+ Series [2528] 32 A. Concealed D. P. Switch (PC)": "अरोमा प्लस एरो+ सीरीज़ [2528] 32 एम्पियर कंसील्ड डी.पी. स्विच",
            "Aroma Plus AERO+ Series [2529] S. P. Tiny Trip (6A - 32A)": "अरोमा प्लस एरो+ सीरीज़ [2529] एस.पी. टाइनी ट्रिप MCB (6A - 32A)",
            "Aroma Plus AERO+ Series [2530] D. P. Tiny Trip (16A - 32A)": "अरोमा प्लस एरो+ सीरीज़ [2530] डी.पी. टाइनी ट्रिप MCB (16A - 32A)",`;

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
console.log('Successfully added Page 28 translations to locales.js!');
