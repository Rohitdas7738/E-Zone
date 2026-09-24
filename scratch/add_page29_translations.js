const fs = require('fs');

const localesPath = 'js/data/locales.js';
let content = fs.readFileSync(localesPath, 'utf8');

const bnTranslations = `
            // Aroma Plus Aero+ Page 29 Gang Boxes, Blocks, Cutting Boards & ABS Plates
            "Aroma Plus AERO+ Series [2531] 1 Way Surface Gang Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2531] ১ ওয়ে সারফেস গ্যাং বক্স",
            "Aroma Plus AERO+ Series [2532] 2 Way Surface Gang Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2532] ২ ওয়ে সারফেস গ্যাং বক্স",
            "Aroma Plus AERO+ Series [2533] 3 Way Surface Gang Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2533] ৩ ওয়ে সারফেস গ্যাং বক্স",
            "Aroma Plus AERO+ Series [2534] 4 Way Surface Gang Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2534] ৪ ওয়ে সারফেস গ্যাং বক্স",
            "Aroma Plus AERO+ Series [2535] 5 Way Surface Gang Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2535] ৫ ওয়ে সারফেস গ্যাং বক্স",
            "Aroma Plus AERO+ Series [2536] 6 Way Surface Gang Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2536] ৬ ওয়ে সারফেস গ্যাং বক্স",
            "Aroma Plus AERO+ Series [2537] 7 Way Surface Gang Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2537] ৭ ওয়ে সারফেস গ্যাং বক্স",
            "Aroma Plus AERO+ Series [2538] 8 Way Surface Gang Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2538] ৮ ওয়ে সারফেস গ্যাং বক্স",
            "Aroma Plus AERO+ Series [2539] 4\\"x 4\\" Square Block with Brass Part": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2539] ৪\\"x ৪\\" স্কোয়ার ব্লক উইথ ব্রাস পার্ট",
            "Aroma Plus AERO+ Series [2540] 4\\"x 4\\" Square Block": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2540] ৪\\"x ৪\\" স্কোয়ার ব্লক",
            "Aroma Plus AERO+ Series [2541] 4\\"x 4\\" Camera Box": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2541] ৪\\"x ৪\\" ক্যামেরা বক্স",
            "Aroma Plus AERO+ Series [2542] 4.5\\"x 4.5\\" Cutting Switch Board (White)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2542] ৪.৫\\"x ৪.৫\\" কাটিং সুইচ বোর্ড (সাদা)",
            "Aroma Plus AERO+ Series [2543] 4.5\\"x 7.5\\" Cutting Switch Board (White)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2543] ৪.৫\\"x ৭.৫\\" কাটিং সুইচ বোর্ড (সাদা)",
            "Aroma Plus AERO+ Series [2544] 6.5\\"x 8.5\\" Cutting Switch Board (White)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2544] ৬.৫\\"x ৮.৫\\" কাটিং সুইচ বোর্ড (সাদা)",
            "Aroma Plus AERO+ Series [2545] 8.5\\"x 10.5\\" Cutting Switch Board (White)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2545] ৮.৫\\"x ১০.৫\\" কাটিং সুইচ বোর্ড (সাদা)",
            "Aroma Plus AERO+ Series [2546] 10.5\\"x 12.5\\" Cutting Switch Board (White)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2546] ১০.৫\\"x ১২.৫\\" কাটিং সুইচ বোর্ড (সাদা)",
            "Aroma Plus AERO+ Series [2551] 4.5\\"x 4.5\\" ABS Plate Suitable for Wooden Boxes": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2551] ৪.৫\\"x ৪.৫\\" এবিএস প্লেট উডেন বক্সের জন্য উপযুক্ত",
            "Aroma Plus AERO+ Series [2552] 4.5\\"x 6.5\\" ABS Plate Suitable for Wooden Boxes": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2552] ৪.৫\\"x ৬.৫\\" এবিএস প্লেট উডেন বক্সের জন্য উপযুক্ত",
            "Aroma Plus AERO+ Series [2553] 4.5\\"x 7.5\\" ABS Plate Suitable for Wooden Boxes": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2553] ৪.৫\\"x ৭.৫\\" এবিএস প্লেট উডেন বক্সের জন্য উপযুক্ত",`;

const hiTranslations = `
            // Aroma Plus Aero+ Page 29 Gang Boxes, Blocks, Cutting Boards & ABS Plates
            "Aroma Plus AERO+ Series [2531] 1 Way Surface Gang Box": "अरोमा प्लस एरो+ सीरीज़ [2531] 1 वे सरफेस गैंग बॉक्स",
            "Aroma Plus AERO+ Series [2532] 2 Way Surface Gang Box": "अरोमा प्लस एरो+ सीरीज़ [2532] 2 वे सरफेस गैंग बॉक्स",
            "Aroma Plus AERO+ Series [2533] 3 Way Surface Gang Box": "अरोमा प्लस एरो+ सीरीज़ [2533] 3 वे सरफेस गैंग बॉक्स",
            "Aroma Plus AERO+ Series [2534] 4 Way Surface Gang Box": "अरोमा प्लस एरो+ सीरीज़ [2534] 4 वे सरफेस गैंग बॉक्स",
            "Aroma Plus AERO+ Series [2535] 5 Way Surface Gang Box": "अरोमा प्लस एरो+ सीरीज़ [2535] 5 वे सरफेस गैंग बॉक्स",
            "Aroma Plus AERO+ Series [2536] 6 Way Surface Gang Box": "अरोमा प्लस एरो+ सीरीज़ [2536] 6 वे सरफेस गैंग बॉक्स",
            "Aroma Plus AERO+ Series [2537] 7 Way Surface Gang Box": "अरोमा प्लस एरो+ सीरीज़ [2537] 7 वे सरफेस गैंग बॉक्स",
            "Aroma Plus AERO+ Series [2538] 8 Way Surface Gang Box": "अरोमा प्लस एरो+ सीरीज़ [2538] 8 वे सरफेस गैंग बॉक्स",
            "Aroma Plus AERO+ Series [2539] 4\\"x 4\\" Square Block with Brass Part": "अरोमा प्लस एरो+ सीरीज़ [2539] 4\\"x 4\\" स्क्वायर ब्लॉक ब्रास पार्ट सहित",
            "Aroma Plus AERO+ Series [2540] 4\\"x 4\\" Square Block": "अरोमा प्लस एरो+ सीरीज़ [2540] 4\\"x 4\\" स्क्वायर ब्लॉक",
            "Aroma Plus AERO+ Series [2541] 4\\"x 4\\" Camera Box": "अरोमा प्लस एरो+ सीरीज़ [2541] 4\\"x 4\\" कैमरा बॉक्स",
            "Aroma Plus AERO+ Series [2542] 4.5\\"x 4.5\\" Cutting Switch Board (White)": "अरोमा प्लस एरो+ सीरीज़ [2542] 4.5\\"x 4.5\\" कटिंग स्विच बोर्ड (सफेद)",
            "Aroma Plus AERO+ Series [2543] 4.5\\"x 7.5\\" Cutting Switch Board (White)": "अरोमा प्लस एरो+ सीरीज़ [2543] 4.5\\"x 7.5\\" कटिंग स्विच बोर्ड (सफेद)",
            "Aroma Plus AERO+ Series [2544] 6.5\\"x 8.5\\" Cutting Switch Board (White)": "अरोमा प्लस एरो+ सीरीज़ [2544] 6.5\\"x 8.5\\" कटिंग स्विच बोर्ड (सफेद)",
            "Aroma Plus AERO+ Series [2545] 8.5\\"x 10.5\\" Cutting Switch Board (White)": "अरोमा प्लस एरो+ सीरीज़ [2545] 8.5\\"x 10.5\\" कटिंग स्विच बोर्ड (सफेद)",
            "Aroma Plus AERO+ Series [2546] 10.5\\"x 12.5\\" Cutting Switch Board (White)": "अरोमा प्लस एरो+ सीरीज़ [2546] 10.5\\"x 12.5\\" कटिंग स्विच बोर्ड (सफेद)",
            "Aroma Plus AERO+ Series [2551] 4.5\\"x 4.5\\" ABS Plate Suitable for Wooden Boxes": "अरोमा प्लस एरो+ सीरीज़ [2551] 4.5\\"x 4.5\\" ABS प्लेट लकड़ी के बॉक्स हेतु",
            "Aroma Plus AERO+ Series [2552] 4.5\\"x 6.5\\" ABS Plate Suitable for Wooden Boxes": "अरोमा प्लस एरो+ सीरीज़ [2552] 4.5\\"x 6.5\\" ABS प्लेट लकड़ी के बॉक्स हेतु",
            "Aroma Plus AERO+ Series [2553] 4.5\\"x 7.5\\" ABS Plate Suitable for Wooden Boxes": "अरोमा प्लस एरो+ सीरीज़ [2553] 4.5\\"x 7.5\\" ABS प्लेट लकड़ी के बॉक्स हेतु",`;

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
console.log('Successfully added Page 29 translations to locales.js!');
