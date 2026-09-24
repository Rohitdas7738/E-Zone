const fs = require('fs');

const localesPath = 'js/data/locales.js';
let content = fs.readFileSync(localesPath, 'utf8');

const bnTranslations = `
            // Aroma Plus Page 38 MCB & Isolators (TPN, FP MCB, DP Isolator, FP Isolator)
            "Aroma Plus C Series [2733] Three Pole with Neutral (TPN) 6 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2733] থ্রি পোল উইথ নিউট্রাল (টিপিএন) ৬ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2734] Three Pole with Neutral (TPN) 10 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2734] থ্রি পোল উইথ নিউট্রাল (টিপিএন) ১০ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2735] Three Pole with Neutral (TPN) 16 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2735] থ্রি পোল উইথ নিউট্রাল (টিপিএন) ১৬ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2736] Three Pole with Neutral (TPN) 20 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2736] থ্রি পোল উইথ নিউট্রাল (টিপিএন) ২০ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2737] Three Pole with Neutral (TPN) 25 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2737] থ্রি পোল উইথ নিউট্রাল (টিপিএন) ২৫ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2738] Three Pole with Neutral (TPN) 32 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2738] থ্রি পোল উইথ নিউট্রাল (টিপিএন) ৩২ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2739] Three Pole with Neutral (TPN) 40 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2739] থ্রি পোল উইথ নিউট্রাল (টিপিএন) ৪০ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2740] Three Pole with Neutral (TPN) 63 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2740] থ্রি পোল উইথ নিউট্রাল (টিপিএন) ৬৩ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2741] Four Pole (FP) 6 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2741] ফোর পোল (এফপি) ৬ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2742] Four Pole (FP) 10 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2742] ফোর পোল (এফপি) ১০ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2743] Four Pole (FP) 16 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2743] ফোর পোল (এফপি) ১৬ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2744] Four Pole (FP) 20 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2744] ফোর পোল (এফপি) ২০ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2745] Four Pole (FP) 25 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2745] ফোর পোল (এফপি) ২৫ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2746] Four Pole (FP) 32 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2746] ফোর পোল (এফপি) ৩২ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2747] Four Pole (FP) 40 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2747] ফোর পোল (এফপি) ৪০ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2748] Four Pole (FP) 63 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2748] ফোর পোল (এফপি) ৬৩ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus [2749] Double Pole (DP) 40 Amp Isolator Switch 240/415V": "অ্যারোমা প্লাস [2749] ডাবল পোল (ডিপি) ৪০ অ্যাম্পিয়ার আইসোলেটর সুইচ ২৪০/৪১৫V",
            "Aroma Plus [2750] Double Pole (DP) 63 Amp Isolator Switch 240/415V": "অ্যারোমা প্লাস [2750] ডাবল পোল (ডিপি) ৬৩ অ্যাম্পিয়ার আইসোলেটর সুইচ ২৪০/৪১৫V",
            "Aroma Plus [2751] Double Pole (DP) 100 Amp Isolator Switch 240/415V": "অ্যারোমা প্লাস [2751] ডাবল পোল (ডিপি) ১০০ অ্যাম্পিয়ার আইসোলেটর সুইচ ২৪০/৪১৫V",
            "Aroma Plus [2752] Four Pole (FP) 40 Amp Isolator Switch 240/415V": "অ্যারোমা প্লাস [2752] ফোর পোল (এফপি) ৪০ অ্যাম্পিয়ার আইসোলেটর সুইচ ২৪০/৪১৫V",
            "Aroma Plus [2753] Four Pole (FP) 63 Amp Isolator Switch 240/415V": "অ্যারোমা প্লাস [2753] ফোর পোল (এফপি) ৬৩ অ্যাম্পিয়ার আইসোলেটর সুইচ ২৪০/৪১৫V",
            "Aroma Plus [2754] Four Pole (FP) 100 Amp Isolator Switch 240/415V": "অ্যারোমা প্লাস [2754] ফোর পোল (এফপি) ১০০ অ্যাম্পিয়ার আইসোলেটর সুইচ ২৪০/৪১৫V",`;

const hiTranslations = `
            // Aroma Plus Page 38 MCB & Isolators (TPN, FP MCB, DP Isolator, FP Isolator)
            "Aroma Plus C Series [2733] Three Pole with Neutral (TPN) 6 Amp MCB": "अरोमा प्लस सी सीरीज़ [2733] थ्री पोल विद न्यूट्रल (टीपीएन) 6 एंपियर एमसीबी",
            "Aroma Plus C Series [2734] Three Pole with Neutral (TPN) 10 Amp MCB": "अरोमा प्लस सी सीरीज़ [2734] थ्री पोल विद न्यूट्रल (टीपीएन) 10 एंपियर एमसीबी",
            "Aroma Plus C Series [2735] Three Pole with Neutral (TPN) 16 Amp MCB": "अरोमा प्लस सी सीरीज़ [2735] थ्री पोल विद न्यूट्रल (टीपीएन) 16 एंपियर एमसीबी",
            "Aroma Plus C Series [2736] Three Pole with Neutral (TPN) 20 Amp MCB": "अरोमा प्लस सी सीरीज़ [2736] थ्री पोल विद न्यूट्रल (टीपीएन) 20 एंपियर एमसीबी",
            "Aroma Plus C Series [2737] Three Pole with Neutral (TPN) 25 Amp MCB": "अरोमा प्लस सी सीरीज़ [2737] थ्री पोल विद न्यूट्रल (टीपीएन) 25 एंपियर एमसीबी",
            "Aroma Plus C Series [2738] Three Pole with Neutral (TPN) 32 Amp MCB": "अरोमा प्लस सी सीरीज़ [2738] थ्री पोल विद न्यूट्रल (टीपीएन) 32 एंपियर एमसीबी",
            "Aroma Plus C Series [2739] Three Pole with Neutral (TPN) 40 Amp MCB": "अरोमा प्लस सी सीरीज़ [2739] थ्री पोल विद न्यूट्रल (टीपीएन) 40 एंपियर एमसीबी",
            "Aroma Plus C Series [2740] Three Pole with Neutral (TPN) 63 Amp MCB": "अरोमा प्लस सी सीरीज़ [2740] थ्री पोल विद न्यूट्रल (टीपीएन) 63 एंपियर एमसीबी",
            "Aroma Plus C Series [2741] Four Pole (FP) 6 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2741] फोर पोल (एफपी) 6 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2742] Four Pole (FP) 10 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2742] फोर पोल (एफपी) 10 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2743] Four Pole (FP) 16 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2743] फोर पोल (एफपी) 16 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2744] Four Pole (FP) 20 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2744] फोर पोल (एफपी) 20 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2745] Four Pole (FP) 25 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2745] फोर पोल (एफपी) 25 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2746] Four Pole (FP) 32 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2746] फोर पोल (एफपी) 32 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2747] Four Pole (FP) 40 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2747] फोर पोल (एफपी) 40 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2748] Four Pole (FP) 63 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2748] फोर पोल (एफपी) 63 एंपियर एमसीबी 240/415V",
            "Aroma Plus [2749] Double Pole (DP) 40 Amp Isolator Switch 240/415V": "अरोमा प्लस [2749] डबल पोल (डीपी) 40 एंपियर आइसोलेटर स्विच 240/415V",
            "Aroma Plus [2750] Double Pole (DP) 63 Amp Isolator Switch 240/415V": "अरोमा प्लस [2750] डबल पोल (डीपी) 63 एंपियर आइसोलेटर स्विच 240/415V",
            "Aroma Plus [2751] Double Pole (DP) 100 Amp Isolator Switch 240/415V": "अरोमा प्लस [2751] डबल पोल (डीपी) 100 एंपियर आइसोलेटर स्विच 240/415V",
            "Aroma Plus [2752] Four Pole (FP) 40 Amp Isolator Switch 240/415V": "अरोमा प्लस [2752] फोर पोल (एफपी) 40 एंपियर आइसोलेटर स्विच 240/415V",
            "Aroma Plus [2753] Four Pole (FP) 63 Amp Isolator Switch 240/415V": "अरोमा प्लस [2753] फोर पोल (एफपी) 63 एंपियर आइसोलेटर स्विच 240/415V",
            "Aroma Plus [2754] Four Pole (FP) 100 Amp Isolator Switch 240/415V": "अरोमा प्लस [2754] फोर पोल (एफपी) 100 एंपियर आइसोलेटर स्विच 240/415V",`;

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
console.log('Successfully added Page 38 MCB & Isolator translations to locales.js!');
