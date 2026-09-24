const fs = require('fs');

const localesPath = 'js/data/locales.js';
let content = fs.readFileSync(localesPath, 'utf8');

const bnTranslations = `
            // Aroma Plus Page 39 Changeover & RCCB
            "Aroma Plus [2755] Double Pole (DP) 40 Amp Changeover Switch 240/415V": "অ্যারোমা প্লাস [2755] ডাবল পোল (ডিপি) ৪০ অ্যাম্পিয়ার চেঞ্জওভার সুইচ ২৪০/৪১৫V",
            "Aroma Plus [2756] Double Pole (DP) 63 Amp Changeover Switch 240/415V": "অ্যারোমা প্লাস [2756] ডাবল পোল (ডিপি) ৬৩ অ্যাম্পিয়ার চেঞ্জওভার সুইচ ২৪০/৪১৫V",
            "Aroma Plus [2757] Four Pole (FP) 40 Amp Changeover Switch 240/415V": "অ্যারোমা প্লাস [2757] ফোর পোল (এফপি) ৪০ অ্যাম্পিয়ার চেঞ্জওভার সুইচ ২৪০/৪১৫V",
            "Aroma Plus [2758] Four Pole (FP) 63 Amp Changeover Switch 240/415V": "অ্যারোমা প্লাস [2758] ফোর পোল (এফপি) ৬৩ অ্যাম্পিয়ার চেঞ্জওভার সুইচ ২৪০/৪১৫V",
            "Aroma Plus [2759] Double Pole (DP) 25 Amp 30mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2759] ডাবল পোল (ডিপি) ২৫ অ্যাম্পিয়ার ৩০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2760] Double Pole (DP) 40 Amp 30mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2760] ডাবল পোল (ডিপি) ৪০ অ্যাম্পিয়ার ৩০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2761] Double Pole (DP) 63 Amp 30mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2761] ডাবল পোল (ডিপি) ৬৩ অ্যাম্পিয়ার ৩০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2762] Double Pole (DP) 25 Amp 100mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2762] ডাবল পোল (ডিপি) ২৫ অ্যাম্পিয়ার ১০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2763] Double Pole (DP) 40 Amp 100mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2763] ডাবল পোল (ডিপি) ৪০ অ্যাম্পিয়ার ১০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2764] Double Pole (DP) 63 Amp 100mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2764] ডাবল পোল (ডিপি) ৬৩ অ্যাম্পিয়ার ১০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2765] Double Pole (DP) 25 Amp 300mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2765] ডাবল পোল (ডিপি) ২৫ অ্যাম্পিয়ার ৩০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2766] Double Pole (DP) 40 Amp 300mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2766] ডাবল পোল (ডিপি) ৪০ অ্যাম্পিয়ার ৩০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2767] Double Pole (DP) 63 Amp 300mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2767] ডাবল পোল (ডিপি) ৬৩ অ্যাম্পিয়ার ৩০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2768] Four Pole (FP) 25 Amp 30mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2768] ফোর পোল (এফপি) ২৫ অ্যাম্পিয়ার ৩০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2769] Four Pole (FP) 40 Amp 30mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2769] ফোর পোল (এফপি) ৪০ অ্যাম্পিয়ার ৩০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2770] Four Pole (FP) 63 Amp 30mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2770] ফোর পোল (এফপি) ৬৩ অ্যাম্পিয়ার ৩০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2771] Four Pole (FP) 25 Amp 100mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2771] ফোর পোল (এফপি) ২৫ অ্যাম্পিয়ার ১০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2772] Four Pole (FP) 40 Amp 100mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2772] ফোর পোল (এফপি) ৪০ অ্যাম্পিয়ার ১০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2773] Four Pole (FP) 63 Amp 100mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2773] ফোর পোল (এফপি) ৬৩ অ্যাম্পিয়ার ১০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2774] Four Pole (FP) 25 Amp 300mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2774] ফোর পোল (এফপি) ২৫ অ্যাম্পিয়ার ৩০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2775] Four Pole (FP) 40 Amp 300mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2775] ফোর পোল (এফপি) ৪০ অ্যাম্পিয়ার ৩০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",
            "Aroma Plus [2776] Four Pole (FP) 63 Amp 300mA RCCB Earth Leakage Circuit Breaker": "অ্যারোমা প্লাস [2776] ফোর পোল (এফপি) ৬৩ অ্যাম্পিয়ার ৩০০mA আরসিসিবি আর্থ লিকেজ সার্কিট ব্রেকার",`;

const hiTranslations = `
            // Aroma Plus Page 39 Changeover & RCCB
            "Aroma Plus [2755] Double Pole (DP) 40 Amp Changeover Switch 240/415V": "अरोमा प्लस [2755] डबल पोल (डीपी) 40 एंपियर चेंजओवर स्विच 240/415V",
            "Aroma Plus [2756] Double Pole (DP) 63 Amp Changeover Switch 240/415V": "अरोमा प्लस [2756] डबल पोल (डीपी) 63 एंपियर चेंजओवर स्विच 240/415V",
            "Aroma Plus [2757] Four Pole (FP) 40 Amp Changeover Switch 240/415V": "अरोमा प्लस [2757] फोर पोल (एफपी) 40 एंपियर चेंजओवर स्विच 240/415V",
            "Aroma Plus [2758] Four Pole (FP) 63 Amp Changeover Switch 240/415V": "अरोमा प्लस [2758] फोर पोल (एफपी) 63 एंपियर चेंजओवर स्विच 240/415V",
            "Aroma Plus [2759] Double Pole (DP) 25 Amp 30mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2759] डबल पोल (डीपी) 25 एंपियर 30mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2760] Double Pole (DP) 40 Amp 30mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2760] डबल पोल (डीपी) 40 एंपियर 30mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2761] Double Pole (DP) 63 Amp 30mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2761] डबल पोल (डीपी) 63 एंपियर 30mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2762] Double Pole (DP) 25 Amp 100mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2762] डबल पोल (डीपी) 25 एंपियर 100mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2763] Double Pole (DP) 40 Amp 100mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2763] डबल पोल (डीपी) 40 एंपियर 100mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2764] Double Pole (DP) 63 Amp 100mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2764] डबल पोल (डीपी) 63 एंपियर 100mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2765] Double Pole (DP) 25 Amp 300mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2765] डबल पोल (डीपी) 25 एंपियर 300mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2766] Double Pole (DP) 40 Amp 300mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2766] डबल पोल (डीपी) 40 एंपियर 300mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2767] Double Pole (DP) 63 Amp 300mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2767] डबल पोल (डीपी) 63 एंपियर 300mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2768] Four Pole (FP) 25 Amp 30mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2768] फोर पोल (एफपी) 25 एंपियर 30mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2769] Four Pole (FP) 40 Amp 30mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2769] फोर पोल (एफपी) 40 एंपियर 30mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2770] Four Pole (FP) 63 Amp 30mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2770] फोर पोल (एफपी) 63 एंपियर 30mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2771] Four Pole (FP) 25 Amp 100mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2771] फोर पोल (एफपी) 25 एंपियर 100mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2772] Four Pole (FP) 40 Amp 100mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2772] फोर पोल (एफपी) 40 एंपियर 100mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2773] Four Pole (FP) 63 Amp 100mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2773] फोर पोल (एफपी) 63 एंपियर 100mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2774] Four Pole (FP) 25 Amp 300mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2774] फोर पोल (एफपी) 25 एंपियर 300mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2775] Four Pole (FP) 40 Amp 300mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2775] फोर पोल (एफपी) 40 एंपियर 300mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",
            "Aroma Plus [2776] Four Pole (FP) 63 Amp 300mA RCCB Earth Leakage Circuit Breaker": "अरोमा प्लस [2776] फोर पोल (एफपी) 63 एंपियर 300mA आरसीसीबी अर्थ लीकेज सर्किट ब्रेकर",`;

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
console.log('Successfully added Page 39 Changeover & RCCB translations to locales.js!');
