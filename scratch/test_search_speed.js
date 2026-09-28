const fs = require('fs');
const content = fs.readFileSync('js/data/products.js', 'utf8');
const prods = eval(content.replace('const originalProducts =', ''));

const SEARCH_SYNONYMS = {
    'switch': ['switches', 'modular', 'gang', 'one-way', 'two-way', 'bell push', 'switch and sockets'],
    'switches': ['switch', 'modular', 'gang', 'switch and sockets'],
    'socket': ['sockets', 'plug', 'pin', 'multi socket', 'switch and sockets'],
    'sockets': ['socket', 'plug', 'switch and sockets'],
    'regulator': ['dimmer', 'fan step', 'regulators', 'dimmers and regulators'],
    'dimmer': ['regulator', 'dimmers and regulators'],
    'plate': ['plates', 'modular plates', 'cover plate', 'flat plate', 'gang plate', 'board'],
    'plates': ['plate', 'modular plates', 'board'],
    'board': ['plate', 'modular plates', 'box', 'gang box', 'surface box', 'gi box'],
    'box': ['boxes', 'gang box', 'gi boxes', 'surface box', 'modular box', 'pvc plastic items'],
    'boxes': ['box', 'gi boxes', 'modular box'],
    'light': ['lights', 'led', 'lamp', 'bulb', 'panel', 'cob', 'downlight', 'spot', 'flood', 'strip', 'decoratives light', 'lightings'],
    'lights': ['light', 'led', 'lamp', 'bulb', 'panel', 'cob', 'lightings'],
    'led': ['light', 'bulb', 'lamp', 'panel', 'cob', 'downlight'],
    'bulb': ['light', 'lamp', 'led', 'watt', 'b22'],
    'bulbs': ['bulb', 'light', 'led'],
    'fan': ['fans', 'ceiling fan', 'exhaust fan', 'cabin fan', 'tpw', 'bldc', 'motor', 'atomberg'],
    'fans': ['fan', 'ceiling fan', 'exhaust fan', 'atomberg', 'crompton', 'havells', 'orient'],
    'wire': ['wires', 'cable', 'cables', 'copper', 'fr', 'fhr', 'multicore', 'wires and cabiles', 'wiring items'],
    'wires': ['wire', 'cable', 'cables', 'wires and cabiles'],
    'cable': ['cables', 'wire', 'wires', 'wires and cabiles'],
    'cables': ['cable', 'wire', 'wires'],
    'mcb': ['breaker', 'isolator', 'circuit breaker', 'rccb', 'miniature', 'distribution'],
    'pipe': ['pvc', 'conduit', 'casing', 'capping', 'bends', 'pvc plastic items'],
    'pvc': ['pipe', 'conduit', 'junction', 'casing', 'capping', 'pvc plastic items'],
    'bell': ['door bell', 'door bells', 'calling bell', 'ding dong', 'buzzer']
};

const PHONETIC_MAP = {
    'pakha': 'fan',
    'paakha': 'fan',
    'taar': 'wire',
    'tar': 'wire',
    'swich': 'switch',
    'chabi': 'switch',
    'alo': 'light',
    'batti': 'light',
    'bijli': 'electric',
    'bijlee': 'electric',
    'panka': 'fan'
};

function normalize(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
}

function search(query) {
  let qNorm = normalize(query);
  const rawWords = qNorm.split(' ').map(w => PHONETIC_MAP[w] || w);
  qNorm = rawWords.join(' ');
  const qTokens = qNorm.split(' ').filter(Boolean);
  if (!qTokens.length) return { count: 0, top: [], time: 0 };
  const qClean = qNorm.replace(/[^a-z0-9]/g, '');

  const start = Date.now();
  const scored = [];

  for (let i = 0; i < prods.length; i++) {
    const p = prods[i];
    const nameNorm = normalize(p.name);
    const codeNorm = normalize(p.code);
    const codeClean = codeNorm.replace(/[^a-z0-9]/g, '');
    const brandNorm = normalize(p.brand);
    const catNorm = normalize(p.category);
    const specNorm = normalize(p.spec);

    let score = 0;
    let direct = false;

    // Code exact / prefix
    if (codeClean && qClean) {
      if (codeClean === qClean) {
        score += 80000;
        direct = true;
      } else if (codeClean.startsWith(qClean)) {
        score += 55000;
        direct = true;
      } else if (codeClean.includes(qClean)) {
        score += 35000;
        direct = true;
      }
    }

    // Exact full name match
    if (nameNorm === qNorm) {
      score += 45000;
      direct = true;
    } else if (nameNorm.startsWith(qNorm)) {
      score += 32000;
      direct = true;
    } else if (nameNorm.includes(qNorm)) {
      score += 22000;
      direct = true;
    }

    // Brand phrase
    if (brandNorm === qNorm) {
      score += 28000;
      direct = true;
    } else if (brandNorm && brandNorm.includes(qNorm)) {
      score += 18000;
      direct = true;
    }

    // Category phrase
    if (catNorm && catNorm.includes(qNorm)) {
      score += 16000;
      direct = true;
    }

    // Synonyms
    for (const qt of qTokens) {
      const syns = SEARCH_SYNONYMS[qt];
      if (syns) {
        for (const syn of syns) {
          if (catNorm.includes(syn) || nameNorm.includes(syn)) {
            score += 14000;
            direct = true;
            break;
          }
        }
      }
    }

    // Multi-token prefix check (customer typing in progress)
    let matchedTokenCount = 0;
    const combined = nameNorm + ' ' + brandNorm + ' ' + catNorm + ' ' + codeNorm + ' ' + specNorm;
    const fieldWords = combined.split(' ').filter(Boolean);

    for (let tIdx = 0; tIdx < qTokens.length; tIdx++) {
      const t = qTokens[tIdx];
      const isLast = (tIdx === qTokens.length - 1);
      
      let tokenHit = false;
      for (const fw of fieldWords) {
        if (fw === t) {
          tokenHit = true;
          score += 5000;
          break;
        } else if (isLast && fw.startsWith(t)) {
          tokenHit = true;
          score += 4000;
          break;
        } else if (fw.startsWith(t)) {
          tokenHit = true;
          score += 2500;
          break;
        }
      }
      if (tokenHit) matchedTokenCount++;
    }

    if (qTokens.length > 1) {
      if (matchedTokenCount === qTokens.length) {
        score += 30000;
        direct = true;
      } else {
        // Penalty if multiple tokens were typed but this product only matched a subset
        score -= (qTokens.length - matchedTokenCount) * 8000;
      }
    }

    if (direct || score > 500) {
      scored.push({ p, score, direct });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const time = Date.now() - start;
  return {
    count: scored.length,
    top: scored.slice(0, 3).map(s => (s.p.code ? '[' + s.p.code + '] ' : '') + s.p.name + ' (' + s.p.brand + ') - score:' + s.score),
    time
  };
}

const tests = ['101', 'A1133', 'havells w', 'fan', 'led bulb', 'modular', 'mcb', 'philips', 'pakha', 'taar'];
tests.forEach(t => {
  const res = search(t);
  console.log(`Query: "${t}" -> ${res.count} results in ${res.time}ms`);
  console.log('   Top:', res.top);
});
