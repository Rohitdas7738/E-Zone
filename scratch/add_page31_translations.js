const fs = require('fs');

const localesPath = 'js/data/locales.js';
let content = fs.readFileSync(localesPath, 'utf8');

const bnTranslations = `
            // Aroma Plus Aero+ Page 31 Plugs, Connectors, Lamp Holders & Modular Ceiling Rose
            "Aroma Plus AERO+ Series [2561] 2 Pin Top (PC)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2561] ২ পিন টপ (পিসি)",
            "Aroma Plus AERO+ Series [2562] Male Female (PC)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2562] মেল ফিমেল (পিসি)",
            "Aroma Plus AERO+ Series [2563] Fancy 2 Pin Top": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2563] ফ্যান্সি ২ পিন টপ",
            "Aroma Plus AERO+ Series [2564] Fancy Male Female": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2564] ফ্যান্সি মেল ফিমেল",
            "Aroma Plus AERO+ Series [2565] 2 Pin Top": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2565] ২ পিন টপ",
            "Aroma Plus AERO+ Series [2566] Male Female": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2566] মেল ফিমেল",
            "Aroma Plus AERO+ Series [2565A] 2 Pin Top (Heavy)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2565A] ২ পিন টপ (হেভি)",
            "Aroma Plus AERO+ Series [2566A] Male Female (Heavy)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2566A] মেল ফিমেল (হেভি)",
            "Aroma Plus AERO+ Series [2567] PC White Pendent Holder (Ring)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2567] পিসি হোয়াইট পেন্ডেন্ট হোল্ডার (রিং)",
            "Aroma Plus AERO+ Series [2568] PC Black Pendent Holder (Ring)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2568] পিসি ব্ল্যাক পেন্ডেন্ট হোল্ডার (রিং)",
            "Aroma Plus AERO+ Series [2569] Skirt Pendent Holder (White)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2569] স্কার্ট পেন্ডেন্ট হোল্ডার (সাদা)",
            "Aroma Plus AERO+ Series [2570] Angle Holder (Ring)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2570] অ্যাঙ্গেল হোল্ডার (রিং)",
            "Aroma Plus AERO+ Series [2571] Batten Holder (Ring)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2571] ব্যাটেন হোল্ডার (রিং)",
            "Aroma Plus AERO+ Series [2572] Aexo Angle Holder (Ring)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2572] এইক্সো অ্যাঙ্গেল হোল্ডার (রিং)",
            "Aroma Plus AERO+ Series [2573] Aexo Batten Holder (Ring)": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2573] এইক্সো ব্যাটেন হোল্ডার (রিং)",
            "Aroma Plus AERO+ Series [2576] Orange Angle Holder": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2576] অরেঞ্জ অ্যাঙ্গেল হোল্ডার",
            "Aroma Plus AERO+ Series [2577] Orange Batten Holder": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2577] অরেঞ্জ ব্যাটেন হোল্ডার",
            "Aroma Plus AERO+ Series [2578] 4.5\\"x 4.5\\" Angle Holder": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2578] ৪.৫\\"x ৪.৫\\" অ্যাঙ্গেল হোল্ডার",
            "Aroma Plus AERO+ Series [2579] 4.5\\"x 4.5\\" Batten Holder": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2579] ৪.৫\\"x ৪.৫\\" ব্যাটেন হোল্ডার",
            "Aroma Plus AERO+ Series [2580] Modular Angle Holder": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2580] মডুলার অ্যাঙ্গেল হোল্ডার",
            "Aroma Plus AERO+ Series [2581] Modular Batten Holder": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2581] মডুলার ব্যাটেন হোল্ডার",
            "Aroma Plus AERO+ Series [2582] Modular Ceiling Rose": "অ্যারোমা প্লাস অ্যারো+ সিরিজ [2582] মডুলার সিলিং রোজ",`;

const hiTranslations = `
            // Aroma Plus Aero+ Page 31 Plugs, Connectors, Lamp Holders & Modular Ceiling Rose
            "Aroma Plus AERO+ Series [2561] 2 Pin Top (PC)": "अरोमा प्लस एरो+ सीरीज़ [2561] 2 पिन टॉप (पीसी)",
            "Aroma Plus AERO+ Series [2562] Male Female (PC)": "अरोमा प्लस एरो+ सीरीज़ [2562] मेल फीमेल (पीसी)",
            "Aroma Plus AERO+ Series [2563] Fancy 2 Pin Top": "अरोमा प्लस एरो+ सीरीज़ [2563] फैंसी 2 पिन टॉप",
            "Aroma Plus AERO+ Series [2564] Fancy Male Female": "अरोमा प्लस एरो+ सीरीज़ [2564] फैंसी मेल फीमेल",
            "Aroma Plus AERO+ Series [2565] 2 Pin Top": "अरोमा प्लस एरो+ सीरीज़ [2565] 2 पिन टॉप",
            "Aroma Plus AERO+ Series [2566] Male Female": "अरोमा प्लस एरो+ सीरीज़ [2566] मेल फीमेल",
            "Aroma Plus AERO+ Series [2565A] 2 Pin Top (Heavy)": "अरोमा प्लस एरो+ सीरीज़ [2565A] 2 पिन टॉप (हैवी)",
            "Aroma Plus AERO+ Series [2566A] Male Female (Heavy)": "अरोमा प्लस एरो+ सीरीज़ [2566A] मेल फीमेल (हैवी)",
            "Aroma Plus AERO+ Series [2567] PC White Pendent Holder (Ring)": "अरोमा प्लस एरो+ सीरीज़ [2567] पीसी व्हाइट पेंडेंट होल्डर (रिंग)",
            "Aroma Plus AERO+ Series [2568] PC Black Pendent Holder (Ring)": "अरोमा प्लस एरो+ सीरीज़ [2568] पीसी ब्लैक पेंडेंट होल्डर (रिंग)",
            "Aroma Plus AERO+ Series [2569] Skirt Pendent Holder (White)": "अरोमा प्लस एरो+ सीरीज़ [2569] स्कर्ट पेंडेंट होल्डर (सफेद)",
            "Aroma Plus AERO+ Series [2570] Angle Holder (Ring)": "अरोमा प्लस एरो+ सीरीज़ [2570] एंगल होल्डर (रिंग)",
            "Aroma Plus AERO+ Series [2571] Batten Holder (Ring)": "अरोमा प्लस एरो+ सीरीज़ [2571] बैटन होल्डर (रिंग)",
            "Aroma Plus AERO+ Series [2572] Aexo Angle Holder (Ring)": "अरोमा प्लस एरो+ सीरीज़ [2572] एक्ज़ो एंगल होल्डर (रिंग)",
            "Aroma Plus AERO+ Series [2573] Aexo Batten Holder (Ring)": "अरोमा प्लस एरो+ सीरीज़ [2573] एक्ज़ो बैटन होल्डर (रिंग)",
            "Aroma Plus AERO+ Series [2576] Orange Angle Holder": "अरोमा प्लस एरो+ सीरीज़ [2576] ऑरेंज एंगल होल्डर",
            "Aroma Plus AERO+ Series [2577] Orange Batten Holder": "अरोमा प्लस एरो+ सीरीज़ [2577] ऑरेंज बैटन होल्डर",
            "Aroma Plus AERO+ Series [2578] 4.5\\"x 4.5\\" Angle Holder": "अरोमा प्लस एरो+ सीरीज़ [2578] 4.5\\"x 4.5\\" एंगल होल्डर",
            "Aroma Plus AERO+ Series [2579] 4.5\\"x 4.5\\" Batten Holder": "अरोमा प्लस एरो+ सीरीज़ [2579] 4.5\\"x 4.5\\" बैटन होल्डर",
            "Aroma Plus AERO+ Series [2580] Modular Angle Holder": "अरोमा प्लस एरो+ सीरीज़ [2580] मॉड्यूलर एंगल होल्डर",
            "Aroma Plus AERO+ Series [2581] Modular Batten Holder": "अरोमा प्लस एरो+ सीरीज़ [2581] मॉड्यूलर बैटन होल्डर",
            "Aroma Plus AERO+ Series [2582] Modular Ceiling Rose": "अरोमा प्लस एरो+ सीरीज़ [2582] मॉड्यूलर सीलिंग रोज़",`;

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
console.log('Successfully added Page 31 translations to locales.js!');
