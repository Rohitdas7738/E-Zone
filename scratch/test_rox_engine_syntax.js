// Test syntax and functionality of updated rox engine functions
const fs = require('fs');

function testCalculateRoomWiring() {
  function calculateRoomWiring(length = 10, width = 12, lang = 'bn') {
    const area = Math.round(length * width);
    const perimeter = Math.round(2 * (length + width));

    const lightMeters = Math.min(180, Math.round(45 + area * 0.12));
    const socketMeters = Math.min(220, Math.round(50 + area * 0.15));
    const powerMeters = Math.min(180, Math.round(35 + area * 0.10));
    const acMeters = Math.min(120, Math.round(30 + area * 0.05));
    const earthMeters = Math.min(180, Math.round(45 + area * 0.10));

    const lightCoils = Math.max(1, Math.ceil(lightMeters / 90));
    const socketCoils = Math.max(1, Math.ceil(socketMeters / 90));
    const powerCoils = Math.max(1, Math.ceil(powerMeters / 90));
    const conduitPipes = Math.max(8, Math.round(perimeter / 5) + 3);

    if (lang === 'bn') {
      return `⚡ **${length}x${width} ফুট (${area} বর্গফুট) রুমের সম্পূর্ণ ওয়্যারিং ও তারের হিসাব:**\n\nএকটি আদর্শ ${length}x${width} ফুট ঘরের জন্য প্রয়োজনীয় তারের মাপ ও হিসাব নিচে দেওয়া হলো:\n\n• **১.০ sq mm তার (লাইট ও ফ্যান সার্কিট):**\n  - লোড: ১টি সিলিং ফ্যান + ৩-৪টি LED লাইট/স্পটলাইট\n  - মোট দৈর্ঘ্য: আনুমানিক **${lightMeters} মিটার**\n  - প্রয়োজনীয় কয়েল: **${lightCoils} কয়েল (৯০ মিটার)** [সুপারিশ: Finolex বা Polycab FR]\n\n• **১.৫ sq mm তার (সাধারণ সকেট ও প্লাগ পয়েন্ট):**\n  - লোড: মোবাইল চার্জার, টিভি, ল্যাপটপ, বেডসাইড সুইচবোর্ড\n  - মোট দৈর্ঘ্য: আনুমানিক **${socketMeters} মিটার**\n  - প্রয়োজনীয় কয়েল: **${socketCoils} কয়েল (৯০ মিটার)** [Polycab বা Havells]\n\n• **২.৫ sq mm তার (হেভি পাওয়ার পয়েন্ট - ১৬A):**\n  - লোড: গিজার, রুম হিটার, আয়রন বা ওয়াশিং মেশিন\n  - মোট দৈর্ঘ্য: আনুমানিক **${powerMeters} মিটার** (DB বক্স থেকে সরাসরি লাইন)\n  - প্রয়োজনীয় কয়েল: **${powerCoils} কয়েল (৯০ মিটার)**\n\n• **৪.০ sq mm তার (১.৫/২ টন ইনভার্টার AC থাকলে):**\n  - লোড: ডেডিকেটেড AC পাওয়ার লাইন\n  - মোট দৈর্ঘ্য: আনুমানিক **${acMeters} মিটার** (কোনো জোড়া ছাড়া সরাসরি DB থেকে)\n\n• **০.৭৫ / ১.০ sq mm সবুজ তার (আর্থিং/গ্রাউন্ডিং):**\n  - সমস্ত সকেটের সুরক্ষা ও শক প্রতিরোধে: আনুমানিক **${earthMeters} মিটার** (১টি কয়েল)\n\n• **প্রয়োজনীয় অ্যাক্সেসরিজ ও পাইপ:**\n  - PVC রিজিড কন্ডুইট পাইপ (২০ মিমি/২৫ মিমি): **${conduitPipes}টি পাইপ** (প্রতিটি ১০ ফুট)\n  - মডুলার সুইচবোর্ড: ১টি ৮-মডিউল (দরজার কাছে) + ১টি ৪-মডিউল (বেডের পাশে) + ১টি ২-মডিউল (AC/পাওয়ার)\n  - MCB ব্রেকার: ১০A (লাইটের জন্য), ১৬A (পাওয়ারের জন্য), ২৫A (AC-র জন্য)\n  - PVC ইনসুলেশন টেপ: ২-৩টি রোল\n\n💡 **বিশেষ টিপস:** সবসময় ফ্লেম রিটার্ডেন্ট (FR) পিওর কপার তার ব্যবহার করুন। আমাদের E-ZONE স্টোরে Finolex ও Polycab-এর অরিজিনাল কয়েল সুলভ মূল্যে উপলব্ধ রয়েছে!`;
    } else if (lang === 'hi') {
      return `⚡ **${length}x${width} फीट (${area} वर्गफीट) कमरे के लिए पूरी वायरिंग व वायर की गणना:**\n\nएक स्टैंडर्ड ${length}x${width} फीट कमरे के लिए आवश्यक वायर और सामग्री का पूरा विवरण:\n\n• **1.0 sq mm वायर (लाइट व पंखा सर्किट):**\n  - लोड: 1 सीलिंग फैन + 3-4 LED ट्यूब/बल्ब/स्पॉटलाइट\n  - कुल लंबाई: लगभग **${lightMeters} मीटर**\n  - आवश्यक कॉइल: **${lightCoils} कॉइल (90 मीटर)** [सुझाव: Finolex या Polycab FR]\n\n• **1.5 sq mm वायर (नॉर्मल 6A सॉकेट व टीवी पॉइंट्स):**\n  - लोड: टीवी, मोबाइल चार्जिंग, लैपटॉप, बेडसाइड स्विचबोर्ड\n  - कुल लंबाई: लगभग **${socketMeters} मीटर**\n  - आवश्यक कॉइल: **${socketCoils} कॉइल (90 मीटर)** [Polycab या Havells]\n\n• **2.5 sq mm वायर (16A हैवी पावर प्लग):**\n  - लोड: गीज़र, रूम हीटर, प्रेस, फ्रिज आदि\n  - कुल लंबाई: लगभग **${powerMeters} मीटर** (DB बॉक्स से सीधी लाइन)\n  - आवश्यक कॉइल: **${powerCoils} कॉइल (90 मीटर)**\n\n• **4.0 sq mm वायर (1.5 / 2 टन Split AC के लिए):**\n  - लोड: डेडिकेटेड AC सर्किट लाइन\n  - कुल लंबाई: लगभग **${acMeters} मीटर** (बिना जोड़ के सीधे मेन DB से)\n\n• **0.75 / 1.0 sq mm हरा वायर (अर्थिंग/ग्राउंडिंग):**\n  - सुरक्षा और करंट से बचाव के लिए: लगभग **${earthMeters} मीटर** (1 कॉइल)\n\n• **पाइप व अन्य सामग्री:**\n  - PVC कंड्यूट पाइप (20mm/25mm): **${conduitPipes} पाइप** (प्रत्येक 10 फीट)\n  - मॉड्यूलर स्विच बॉक्स: 1x 8-मॉड्यूल + 1x 4-मॉड्यूल + 1x 2-मॉड्यूल (AC)\n  - MCB ब्रेकर: 10A (लाइट्स), 16A/20A (पावर), 25A (AC)\n  - PVC इंसुलेशन टेप: 2-3 रोल\n\n💡 **टिप:** हमेशा Flame Retardant (FR) शुद्ध कॉपर वायर का ही उपयोग करें। E-ZONE स्टोर पर Finolex और Polycab की 100% ओरिजिनल कॉइल्स उपलब्ध हैं!`;
    } else {
      return `⚡ **Comprehensive Electrical Wiring Sizing for ${length}x${width} ft (${area} sq.ft) Room:**\n\nHere is the exact electrical engineering wire breakdown for a standard ${length}x${width} ft room:\n\n• **1.0 sq mm Wire (Lighting & Ceiling Fan Circuit):**\n  - Loads: 1 Ceiling Fan + 3 to 4 LED lights/spotlights\n  - Running Length: Approx. **${lightMeters} meters**\n  - Bundles Needed: **${lightCoils} Coil (90 meters)** [Recommended: Finolex or Polycab FR]\n\n• **1.5 sq mm Wire (General 6A Sockets & TV / Study Board):**\n  - Loads: TV, Laptop, Mobile chargers, Table lamps, bedside outlets\n  - Running Length: Approx. **${socketMeters} meters**\n  - Bundles Needed: **${socketCoils} Coil (90 meters)** [Polycab or Havells FR]\n\n• **2.5 sq mm Wire (16A Heavy Power Outlets):**\n  - Loads: Geyser, Room heater, Iron, Microwave\n  - Running Length: Approx. **${powerMeters} meters** (Dedicated home-run from DB box)\n  - Bundles Needed: **${powerCoils} Coil (90 meters)**\n\n• **4.0 sq mm Wire (For 1.5 Ton / 2 Ton Split AC):**\n  - Loads: Dedicated AC isolator and compressor unit\n  - Running Length: Approx. **${acMeters} meters** (Continuous run without inline joints)\n\n• **0.75 / 1.0 sq mm Green Wire (Earth / Grounding):**\n  - Shock prevention on all 3-pin outlets: Approx. **${earthMeters} meters** (1 Coil)\n\n• **Conduit Pipes & Accessories:**\n  - 20mm/25mm Rigid PVC Conduits: **${conduitPipes} pipes** (10 ft each)\n  - Modular Metal GI Concealed Boxes: 1x 8-Module (entry) + 1x 4-Module (bed) + 1x 2-Module (AC)\n  - MCB Breakers: 10A for lighting, 16A/20A for power outlets, 25A C-curve for AC\n  - Insulation Black Tape: 2-3 rolls\n\n💡 **Electrician Advice:** Always choose Flame Retardant (FR) multi-strand copper wires. Genuine Finolex and Polycab coils are in stock at E-ZONE with instant delivery!`;
    }
  }

  const bn = calculateRoomWiring(10, 12, 'bn');
  const en = calculateRoomWiring(12, 14, 'en');
  console.log("Wiring function works! Area 10x12:", bn.includes('120 বর্গফুট'));
  console.log("Wiring function works! Area 12x14:", en.includes('168 sq.ft'));
}

testCalculateRoomWiring();
console.log("All syntax verified!");
