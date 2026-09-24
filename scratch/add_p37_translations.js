const fs = require('fs');

const localesPath = 'js/data/locales.js';
let content = fs.readFileSync(localesPath, 'utf8');

const bnTranslations = `
            // Aroma Plus C Series MCBs (Single Pole, SPN, Double Pole, Three Pole)
            "Aroma Plus C Series [2701] Single Pole 6 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2701] সিঙ্গেল পোল ৬ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2702] Single Pole 10 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2702] সিঙ্গেল পোল ১০ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2703] Single Pole 16 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2703] সিঙ্গেল পোল ১৬ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2704] Single Pole 20 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2704] সিঙ্গেল পোল ২০ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2705] Single Pole 25 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2705] সিঙ্গেল পোল ২৫ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2706] Single Pole 32 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2706] সিঙ্গেল পোল ৩২ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2707] Single Pole 40 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2707] সিঙ্গেল পোল ৪০ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2708] Single Pole 63 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2708] সিঙ্গেল পোল ৬৩ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2709] Single Pole with Neutral (SPN) 6 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2709] সিঙ্গেল পোল উইথ নিউট্রাল (এসপিএন) ৬ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2710] Single Pole with Neutral (SPN) 10 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2710] সিঙ্গেল পোল উইথ নিউট্রাল (এসপিএন) ১০ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2711] Single Pole with Neutral (SPN) 16 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2711] সিঙ্গেল পোল উইথ নিউট্রাল (এসপিএন) ১৬ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2712] Single Pole with Neutral (SPN) 20 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2712] সিঙ্গেল পোল উইথ নিউট্রাল (এসপিএন) ২০ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2713] Single Pole with Neutral (SPN) 25 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2713] সিঙ্গেল পোল উইথ নিউট্রাল (এসপিএন) ২৫ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2714] Single Pole with Neutral (SPN) 32 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2714] সিঙ্গেল পোল উইথ নিউট্রাল (এসপিএন) ৩২ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2715] Single Pole with Neutral (SPN) 40 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2715] সিঙ্গেল পোল উইথ নিউট্রাল (এসপিএন) ৪০ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2716] Single Pole with Neutral (SPN) 63 Amp MCB": "অ্যারোমা প্লাস সি সিরিজ [2716] সিঙ্গেল পোল উইথ নিউট্রাল (এসপিএন) ৬৩ অ্যাম্পিয়ার এমসিবি",
            "Aroma Plus C Series [2717] Double Pole (DP) 6 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2717] ডাবল পোল (ডিপি) ৬ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2718] Double Pole (DP) 10 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2718] ডাবল পোল (ডিপি) ১০ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2719] Double Pole (DP) 16 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2719] ডাবল পোল (ডিপি) ১৬ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2720] Double Pole (DP) 20 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2720] ডাবল পোল (ডিপি) ২০ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2721] Double Pole (DP) 25 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2721] ডাবল পোল (ডিপি) ২৫ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2722] Double Pole (DP) 32 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2722] ডাবল পোল (ডিপি) ৩২ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2723] Double Pole (DP) 40 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2723] ডাবল পোল (ডিপি) ৪০ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2724] Double Pole (DP) 63 Amp MCB 240/415V": "অ্যারোমা প্লাস সি সিরিজ [2724] ডাবল পোল (ডিপি) ৬৩ অ্যাম্পিয়ার এমসিবি ২৪০/৪১৫V",
            "Aroma Plus C Series [2725] Three Pole (TP) 6 Amp MCB 415V": "অ্যারোমা প্লাস সি সিরিজ [2725] থ্রি পোল (টিপি) ৬ অ্যাম্পিয়ার এমসিবি ৪১৫V",
            "Aroma Plus C Series [2726] Three Pole (TP) 10 Amp MCB 415V": "অ্যারোমা প্লাস সি সিরিজ [2726] থ্রি পোল (টিপি) ১০ অ্যাম্পিয়ার এমসিবি ৪১৫V",
            "Aroma Plus C Series [2727] Three Pole (TP) 16 Amp MCB 415V": "অ্যারোমা প্লাস সি সিরিজ [2727] থ্রি পোল (টিপি) ১৬ অ্যাম্পিয়ার এমসিবি ৪১৫V",
            "Aroma Plus C Series [2728] Three Pole (TP) 20 Amp MCB 415V": "অ্যারোমা প্লাস সি সিরিজ [2728] থ্রি পোল (টিপি) ২০ অ্যাম্পিয়ার এমসিবি ৪১৫V",
            "Aroma Plus C Series [2729] Three Pole (TP) 25 Amp MCB 415V": "অ্যারোমা প্লাস সি সিরিজ [2729] থ্রি পোল (টিপি) ২৫ অ্যাম্পিয়ার এমসিবি ৪১৫V",
            "Aroma Plus C Series [2730] Three Pole (TP) 32 Amp MCB 415V": "অ্যারোমা প্লাস সি সিরিজ [2730] থ্রি পোল (টিপি) ৩২ অ্যাম্পিয়ার এমসিবি ৪১৫V",
            "Aroma Plus C Series [2731] Three Pole (TP) 40 Amp MCB 415V": "অ্যারোমা প্লাস সি সিরিজ [2731] থ্রি পোল (টিপি) ৪০ অ্যাম্পিয়ার এমসিবি ৪১৫V",
            "Aroma Plus C Series [2732] Three Pole (TP) 63 Amp MCB 415V": "অ্যারোমা প্লাস সি সিরিজ [2732] থ্রি পোল (টিপি) ৬৩ অ্যাম্পিয়ার এমসিবি ৪১৫V",`;

const hiTranslations = `
            // Aroma Plus C Series MCBs (Single Pole, SPN, Double Pole, Three Pole)
            "Aroma Plus C Series [2701] Single Pole 6 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2701] सिंगल पोल 6 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2702] Single Pole 10 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2702] सिंगल पोल 10 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2703] Single Pole 16 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2703] सिंगल पोल 16 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2704] Single Pole 20 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2704] सिंगल पोल 20 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2705] Single Pole 25 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2705] सिंगल पोल 25 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2706] Single Pole 32 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2706] सिंगल पोल 32 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2707] Single Pole 40 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2707] सिंगल पोल 40 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2708] Single Pole 63 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2708] सिंगल पोल 63 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2709] Single Pole with Neutral (SPN) 6 Amp MCB": "अरोमा प्लस सी सीरीज़ [2709] सिंगल पोल विद न्यूट्रल (एसपीएन) 6 एंपियर एमसीबी",
            "Aroma Plus C Series [2710] Single Pole with Neutral (SPN) 10 Amp MCB": "अरोमा प्लस सी सीरीज़ [2710] सिंगल पोल विद न्यूट्रल (एसपीएन) 10 एंपियर एमसीबी",
            "Aroma Plus C Series [2711] Single Pole with Neutral (SPN) 16 Amp MCB": "अरोमा प्लस सी सीरीज़ [2711] सिंगल पोल विद न्यूट्रल (एसपीएन) 16 एंपियर एमसीबी",
            "Aroma Plus C Series [2712] Single Pole with Neutral (SPN) 20 Amp MCB": "अरोमा प्लस सी सीरीज़ [2712] सिंगल पोल विद न्यूट्रल (एसपीएन) 20 एंपियर एमसीबी",
            "Aroma Plus C Series [2713] Single Pole with Neutral (SPN) 25 Amp MCB": "अरोमा प्लस सी सीरीज़ [2713] सिंगल पोल विद न्यूट्रल (एसपीएन) 25 एंपियर एमसीबी",
            "Aroma Plus C Series [2714] Single Pole with Neutral (SPN) 32 Amp MCB": "अरोमा प्लस सी सीरीज़ [2714] सिंगल पोल विद न्यूट्रल (एसपीएन) 32 एंपियर एमसीबी",
            "Aroma Plus C Series [2715] Single Pole with Neutral (SPN) 40 Amp MCB": "अरोमा प्लस सी सीरीज़ [2715] सिंगल पोल विद न्यूट्रल (एसपीएन) 40 एंपियर एमसीबी",
            "Aroma Plus C Series [2716] Single Pole with Neutral (SPN) 63 Amp MCB": "अरोमा प्लस सी सीरीज़ [2716] सिंगल पोल विद न्यूट्रल (एसपीएन) 63 एंपियर एमसीबी",
            "Aroma Plus C Series [2717] Double Pole (DP) 6 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2717] डबल पोल (डीपी) 6 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2718] Double Pole (DP) 10 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2718] डबल पोल (डीपी) 10 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2719] Double Pole (DP) 16 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2719] डबल पोल (डीपी) 16 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2720] Double Pole (DP) 20 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2720] डबल पोल (डीपी) 20 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2721] Double Pole (DP) 25 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2721] डबल पोल (डीपी) 25 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2722] Double Pole (DP) 32 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2722] डबल पोल (डीपी) 32 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2723] Double Pole (DP) 40 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2723] डबल पोल (डीपी) 40 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2724] Double Pole (DP) 63 Amp MCB 240/415V": "अरोमा प्लस सी सीरीज़ [2724] डबल पोल (डीपी) 63 एंपियर एमसीबी 240/415V",
            "Aroma Plus C Series [2725] Three Pole (TP) 6 Amp MCB 415V": "अरोमा प्लस सी सीरीज़ [2725] थ्री पोल (टीपी) 6 एंपियर एमसीबी 415V",
            "Aroma Plus C Series [2726] Three Pole (TP) 10 Amp MCB 415V": "अरोमा प्लस सी सीरीज़ [2726] थ्री पोल (टीपी) 10 एंपियर एमसीबी 415V",
            "Aroma Plus C Series [2727] Three Pole (TP) 16 Amp MCB 415V": "अरोमा प्लस सी सीरीज़ [2727] थ्री पोल (टीपी) 16 एंपियर एमसीबी 415V",
            "Aroma Plus C Series [2728] Three Pole (TP) 20 Amp MCB 415V": "अरोमा प्लस सी सीरीज़ [2728] थ्री पोल (टीपी) 20 एंपियर एमसीबी 415V",
            "Aroma Plus C Series [2729] Three Pole (TP) 25 Amp MCB 415V": "अरोमा प्लस सी सीरीज़ [2729] थ्री पोल (टीपी) 25 एंपियर एमसीबी 415V",
            "Aroma Plus C Series [2730] Three Pole (TP) 32 Amp MCB 415V": "अरोमा प्लस सी सीरीज़ [2730] थ्री पोल (टीपी) 32 एंपियर एमसीबी 415V",
            "Aroma Plus C Series [2731] Three Pole (TP) 40 Amp MCB 415V": "अरोमा प्लस सी सीरीज़ [2731] थ्री पोल (टीपी) 40 एंपियर एमसीबी 415V",
            "Aroma Plus C Series [2732] Three Pole (TP) 63 Amp MCB 415V": "अरोमा प्लस सी सीरीज़ [2732] थ्री पोल (टीपी) 63 एंपियर एमसीबी 415V",`;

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
console.log('Successfully added Page 37 MCB translations to locales.js!');
