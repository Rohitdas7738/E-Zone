const parse = (code) => {
  if (!code) return { prefix: '', num: 0, suffix: '', raw: '' };
  // remove hyphens and spaces
  const clean = String(code).trim().toUpperCase().replace(/[-\s]/g, '');
  const match = clean.match(/^([A-Z]+)(\d+)(.*)$/);
  if (match) {
    return {
      prefix: match[1],
      num: parseInt(match[2], 10),
      suffix: match[3] || '',
      raw: code
    };
  }
  return { prefix: clean, num: 0, suffix: '', raw: code };
};

console.log('A1001:', parse('A1001'));
console.log('A-1015:', parse('A-1015'));
console.log('A1101-S:', parse('A1101-S'));
console.log('A1134A:', parse('A1134A'));
console.log('B1101-R:', parse('B1101-R'));
console.log('N1101:', parse('N1101'));
console.log('T1001:', parse('T1001'));
