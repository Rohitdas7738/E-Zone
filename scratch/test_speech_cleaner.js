// Test cleanTextForSpeech function

function cleanTextForSpeech(raw) {
  if (!raw) return '';
  let str = String(raw);

  // 1. Remove HTML tags
  str = str.replace(/<[^>]+>/g, ' ');

  // 2. Decode common HTML entities
  str = str.replace(/&amp;/g, ' and ')
           .replace(/&lt;/g, ' ')
           .replace(/&gt;/g, ' ')
           .replace(/&quot;/g, ' ')
           .replace(/&#39;/g, "'")
           .replace(/&nbsp;/g, ' ');

  // 3. Remove product tags like [[PRODUCT:...]]
  str = str.replace(/\[\[PRODUCT:[^\]]+\]\]/gi, ' ');

  // 4. Remove code blocks ```...``` and inline code `...`
  str = str.replace(/```[\s\S]*?```/g, ' ');
  str = str.replace(/`([^`]+)`/g, '$1');

  // 5. Remove markdown image tags ![alt](url) and links [text](url) -> text
  str = str.replace(/!\[([^\]]*)\]\([^)]*\)/g, ' ');
  str = str.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');

  // 6. Remove markdown tables (lines starting and ending with | or containing table dividers)
  str = str.replace(/^\s*\|.*\|\s*$/gm, ' ');

  // 7. Remove markdown headers (#, ##, ###, etc.)
  str = str.replace(/^\s*#{1,6}\s+/gm, ' ');

  // 8. Remove horizontal rules (---, ***, ___)
  str = str.replace(/^\s*[-*_]{3,}\s*$/gm, ' ');

  // 9. Remove bold / italic markdown asterisks and underscores (**text**, *text*, ***text***, __text__, _text_)
  str = str.replace(/\*{1,3}([^*]+)\*{1,3}/g, '$1');
  str = str.replace(/_{1,3}([^_]+)_{1,3}/g, '$1');
  str = str.replace(/~~([^~]+)~~/g, '$1');

  // 10. Remove bullet markers at line starts (- item, * item, + item, • item)
  str = str.replace(/^\s*[-*+•]\s+/gm, ' ');
  str = str.replace(/^\s*\d+\.\s+/gm, ' ');

  // 11. Remove any stray asterisks, hashes, pipes, tildes, backticks, equal signs, brackets
  str = str.replace(/[*#|~`^=\\\[\]]+/g, ' ');

  // 12. Handle dashes: preserve standard hyphenated words like "E-ZONE" or "plug-and-play"
  // but strip repeated hyphens (-- or ---) and isolated dashes (" - ")
  str = str.replace(/[-–—]{2,}/g, ' ');
  str = str.replace(/\s+[-–—]+\s+/g, ', ');
  str = str.replace(/^\s*[-–—]+\s*/gm, '');

  // 13. Convert currency symbol ₹ to natural speech
  str = str.replace(/₹\s*(\d+)/g, '$1 rupees');

  // 14. Collapse whitespace
  str = str.replace(/\s+/g, ' ').trim();

  return str;
}

const tests = [
  "**Finolex 1.0 sq mm** Wire: \n- Lighting points\n- Price: ₹1999\n---\n*High durability*",
  "| Item | Size | Coil | Price |\n|---|---|---|---|\n| Light | 1.0 sq mm | 1 Coil | ₹1879 |",
  "***Special Offer***: 10*12 room - 4 coils needed -- 90m each",
  "**১০x১২ রুমের তারের হিসাব:**\n- ১.০ sq mm: লাইট ও ফ্যান\n- ১.৫ sq mm: সকেট\n---\nমোট ৩টি কয়েল লাগবে।",
  "**१०x१२ कमरे के लिए वायरिंग:**\n- १.० sq mm: लाइट और पंखे\n- १.५ sq mm: सॉकेट\n---\nकुल ३ कॉइल की आवश्यकता है।",
  "Here is the breakdown:\n* 1.0 mm for light\n* 1.5 mm for plug\n* 2.5 mm for AC\n--- end ---"
];

tests.forEach((t, i) => {
  console.log(`\n--- Test ${i + 1} ---`);
  console.log("Input:", JSON.stringify(t));
  const res = cleanTextForSpeech(t);
  console.log("Cleaned:", JSON.stringify(res));
  const hasStars = /[*#|~`]/.test(res);
  const hasDashes = /--/.test(res) || /\s-\s/.test(res);
  console.log("Has stars/pipes/hashes:", hasStars);
  console.log("Has isolated/double dashes:", hasDashes);
  if (hasStars || hasDashes) {
    console.error("FAIL: Contains unwanted characters!");
  } else {
    console.log("PASS: Clean speech text!");
  }
});
