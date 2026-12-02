// ================================================================
// E-ZONE SEARCH ENGINE (VOICE SEARCH + FUZZY MATCHING)
// ================================================================
        /* ================= VOICE PRODUCT SEARCH — FAST + MOBILE OPTIMIZED ================= */
        (function initVoiceProductSearch(){
            const mic = document.getElementById('search-mic-btn');
            const input = document.getElementById('search-input');
            const status = document.getElementById('search-voice-status');
            if(!mic || !input) return;

            const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if(!Recognition){
                mic.title = 'Voice search is not supported in this browser';
                mic.setAttribute('aria-disabled','true');
                return;
            }

            const rec = new Recognition();
            let isListening = false;
            let finalHandled = false;
            let lastTranscript = '';
            let interimTimer = null;
            let restartTimer = null;

            /*
             * Mobile browsers can be more sensitive to repeated start() calls,
             * so keep one recognition instance and carefully manage its state.
             */
            rec.continuous = false;
            rec.interimResults = true;       // shows speech immediately instead of waiting for final text
            rec.maxAlternatives = 1;          // faster result selection

            function recognitionLang(){
                try{
                    if(typeof currentLang !== 'undefined'){
                        if(currentLang === 'bn') return 'bn-IN';
                        if(currentLang === 'hi') return 'hi-IN';
                        return 'en-IN';
                    }
                }catch(e){}
                return 'bn-IN';
            }

            function setMicState(listening){
                isListening = listening;
                mic.classList.toggle('listening', listening);
                mic.setAttribute('aria-pressed', listening ? 'true' : 'false');
                mic.innerHTML = listening
                    ? '<i class="fas fa-microphone-lines"></i>'
                    : '<i class="fas fa-microphone"></i>';
            }

            function setVoiceStatus(message){
                if(status) status.textContent = message || '';
            }

            function getPrompt(lang){
                if(lang === 'bn-IN') return 'বলুন, কোন product খুঁজছেন…';
                if(lang === 'hi-IN') return 'बोलिए, कौन सा product खोजना है…';
                return 'Speak the product you want to find…';
            }

            function getErrorText(lang){
                if(lang === 'bn-IN') return 'মাইক আবার চাপুন এবং পরিষ্কার করে বলুন।';
                if(lang === 'hi-IN') return 'माइक फिर दबाएँ और साफ़ बोलें।';
                return 'Tap the mic again and speak clearly.';
            }

            function clearTimers(){
                if(interimTimer){ clearTimeout(interimTimer); interimTimer = null; }
                if(restartTimer){ clearTimeout(restartTimer); restartTimer = null; }
            }

            function applyTranscript(text, isFinal){
                text = String(text || '').replace(/\s+/g, ' ').trim();
                if(!text) return;

                lastTranscript = text;
                input.value = text;
                input.dispatchEvent(new Event('input', {bubbles:true}));

                /*
                 * Render interim speech immediately so mobile feels responsive.
                 * Do not scroll repeatedly while the customer is still speaking.
                 */
                if(!isFinal){
                    clearTimeout(interimTimer);
                    interimTimer = setTimeout(function(){
                        try{ renderProducts(); }catch(e){}
                    }, 70);
                    setVoiceStatus(text);
                    return;
                }

                if(finalHandled) return;
                finalHandled = true;
                clearTimeout(interimTimer);
                setVoiceStatus('Voice search: ' + text);
                try{ triggerSearch(); }catch(e){
                    try{ renderProducts(); }catch(ignore){}
                }
            }

            mic.addEventListener('click', function(e){
                e.preventDefault();
                e.stopPropagation();
                clearTimers();

                /* If already listening, a second tap cleanly stops recognition. */
                if(isListening){
                    try{ rec.stop(); }catch(err){ try{ rec.abort(); }catch(ignore){} }
                    return;
                }

                finalHandled = false;
                lastTranscript = '';
                const lang = recognitionLang();

                try{
                    rec.lang = lang;
                    rec.continuous = false;
                    rec.interimResults = true;
                    rec.maxAlternatives = 1;
                    setMicState(true);
                    setVoiceStatus(getPrompt(lang));
                    rec.start();
                }catch(err){
                    setMicState(false);
                    setVoiceStatus(getErrorText(lang));
                    /* Some mobile engines need a tiny gap after a previous session. */
                    restartTimer = setTimeout(function(){
                        if(!isListening){
                            try{
                                rec.lang = lang;
                                setMicState(true);
                                setVoiceStatus(getPrompt(lang));
                                rec.start();
                            }catch(ignore){
                                setMicState(false);
                            }
                        }
                    }, 120);
                }
            }, {passive:false});

            rec.onstart = function(){
                setMicState(true);
                setVoiceStatus(getPrompt(rec.lang || recognitionLang()));
            };

            rec.onresult = function(event){
                let best = '';
                let gotFinal = false;

                /* Prefer the newest result; this prevents old interim fragments
                   from being unnecessarily concatenated on mobile. */
                for(let i = event.resultIndex || 0; i < event.results.length; i++){
                    const result = event.results[i];
                    const transcript = result && result[0] ? result[0].transcript : '';
                    if(transcript) best += (best ? ' ' : '') + transcript;
                    if(result && result.isFinal) gotFinal = true;
                }

                best = best.trim();
                if(best) applyTranscript(best, gotFinal);
            };

            rec.onspeechstart = function(){
                setVoiceStatus('Listening…');
            };

            rec.onspeechend = function(){
                /* Let the engine deliver its final result; do not force a delay. */
                setVoiceStatus(lastTranscript || 'Processing…');
            };

            rec.onerror = function(event){
                const code = event && event.error ? event.error : '';
                if(code === 'aborted') return;

                setMicState(false);
                clearTimers();

                if(code === 'not-allowed' || code === 'service-not-allowed'){
                    setVoiceStatus('মাইক্রোফোন permission দিন, তারপর আবার চেষ্টা করুন।');
                }else if(code === 'no-speech'){
                    setVoiceStatus(getErrorText(rec.lang || recognitionLang()));
                }else if(code === 'audio-capture'){
                    setVoiceStatus('মাইক্রোফোন পাওয়া যাচ্ছে না।');
                }else{
                    setVoiceStatus(getErrorText(rec.lang || recognitionLang()));
                }
            };

            rec.onnomatch = function(){
                setMicState(false);
                setVoiceStatus(getErrorText(rec.lang || recognitionLang()));
            };

            rec.onend = function(){
                clearTimeout(interimTimer);
                interimTimer = null;
                setMicState(false);

                /* If a final transcript was received, the search has already fired. */
                if(finalHandled && lastTranscript){
                    return;
                }
            };

            /* Mobile browsers may suspend speech recognition when the page changes
               visibility. Never auto-start on visibility change because browsers
               require microphone activation from a user gesture. */
            document.addEventListener('visibilitychange', function(){
                if(document.hidden && isListening){
                    try{ rec.abort(); }catch(e){}
                    setMicState(false);
                }
            }, {passive:true});
        })();

        function triggerSearch() {
            if (typeof renderProducts === 'function') {
                renderProducts();
            }
            const prodSec = document.getElementById('products-section');
            if(prodSec) {
                prodSec.scrollIntoView({ behavior: 'smooth' });
            }
        }

        /* ================================================================
         * PROFESSIONAL SEARCH ENGINE & LIVE RECOMMENDATIONS SYSTEM
         * Fast, intelligent multi-token search with phonetic/vernacular support,
         * code & model priority, synonym expansion, and interactive live dropdown.
         * ================================================================ */

        const SEARCH_SYNONYMS = {
            // Switches & Sockets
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

            // Lighting
            'light': ['lights', 'led', 'lamp', 'bulb', 'panel', 'cob', 'downlight', 'spot', 'flood', 'strip', 'decoratives light', 'lightings'],
            'lights': ['light', 'led', 'lamp', 'bulb', 'panel', 'cob', 'lightings'],
            'led': ['light', 'bulb', 'lamp', 'panel', 'cob', 'downlight'],
            'bulb': ['light', 'lamp', 'led', 'watt', 'b22'],
            'bulbs': ['bulb', 'light', 'led'],
            'cob': ['cob light', 'focus light', 'spot light', 'downlight'],
            'spot': ['spot light', 'cob', 'focus light'],
            'panel': ['panel light', 'slim panel', 'concealed light', 'downlight'],
            'flood': ['flood light', 'outdoor light', 'focus light'],

            // Fans
            'fan': ['fans', 'ceiling fan', 'exhaust fan', 'cabin fan', 'tpw', 'bldc', 'motor', 'atomberg'],
            'fans': ['fan', 'ceiling fan', 'exhaust fan', 'atomberg', 'crompton', 'havells', 'orient'],
            'exhaust': ['exhaust fan', 'ventilation', 'fan'],
            'ceiling': ['ceiling fan', 'fans', 'ceiling plates'],

            // Wires & Cables
            'metal concealed profile': ['metal concealed profile', 'concealed profile', 'profile light', '17mm profile', 'surface profile', 'led profile'],
            'profile': ['metal concealed profile', 'concealed profile', 'profile light', 'aluminum profile', 'surface profile', '17mm profile'],
            'profile light': ['metal concealed profile', 'concealed profile', 'profile light', 'aluminum profile', 'surface profile'],
            'strip connector': ['strip connector', 'strip connector with wire', 'wire connector', 'strip clip'],
            'rope controller': ['rope controller', 'rope controller 25 meter', 'led driver for rope light', 'rope driver', 'rope light driver'],
            'rope driver': ['rope controller', 'rope controller 25 meter', 'led driver for rope light'],
            'joint clip': ['joint clip', 'strip connector', 'corner connector', 'l-shape connector', '10mm connector', 'clip'],
            'clip': ['joint clip', 'connector', 'strip clip'],
            'connector': ['connector plus', 'plug to socket', 'power connector', 'strip connector', 'rope connector', 'adapter'],
            'connectors': ['connector plus', 'plug to socket', 'connector'],
            'wire': ['wires', 'cable', 'cables', 'copper', 'fr', 'fhr', 'multicore', 'wires and cabiles', 'wiring items'],
            'wires': ['wire', 'cable', 'cables', 'wires and cabiles'],
            'cable': ['cables', 'wire', 'wires', 'wires and cabiles'],
            'cables': ['cable', 'wire', 'wires'],

            // Circuit Protection / MCB
            'mcb': ['breaker', 'isolator', 'circuit breaker', 'rccb', 'miniature', 'distribution'],
            'breaker': ['mcb', 'isolator', 'circuit breaker'],
            'isolator': ['mcb', 'breaker', 'switch'],

            // Conduit & PVC
            'pipe': ['pvc', 'conduit', 'casing', 'capping', 'bends', 'pvc plastic items'],
            'pvc': ['pipe', 'conduit', 'junction', 'casing', 'capping', 'pvc plastic items'],
            'conduit': ['pipe', 'pvc', 'pvc plastic items'],

            // Bells & Accessories
            'bell': ['door bell', 'door bells', 'calling bell', 'ding dong', 'buzzer'],
            'bells': ['door bell', 'door bells', 'bell'],
            'buzzer': ['bell', 'door bell', 'indicator']
        };

        const PHONETIC_MAP = {
            'pakha': 'fan',
            'paakha': 'fan',
            'taar': 'wire',
            'tar': 'wire',
            'swich': 'switch',
            'rbg': 'rgb',
            'chabi': 'switch',
            'alo': 'light',
            'batti': 'light',
            'bijli': 'electric',
            'bijlee': 'electric',
            'panka': 'fan',
            'pankha': 'fan',
            'rbg': 'rgb'
        };

        const POPULAR_SEARCH_CHIPS = [
            { label: '⚡ Modular Switches', query: 'modular switch' },
            { label: '💡 LED Ceiling Lights', query: 'led light' },
            { label: '🌀 Ceiling Fans', query: 'ceiling fan' },
            { label: '🔌 Havells Wire', query: 'havells wire' },
            { label: '🛡️ MCB Breakers', query: 'mcb' },
            { label: '🔔 Calling Bells', query: 'door bell' },
            { label: '📦 Modular Boxes', query: 'modular box' },
            { label: '✨ COB Focus Lights', query: 'cob light' }
        ];

        const RECENT_SEARCHES_STORAGE_KEY = 'ezone_recent_searches';

        function getRecentSearches() {
            try {
                const stored = localStorage.getItem(RECENT_SEARCHES_STORAGE_KEY);
                return stored ? JSON.parse(stored) : [];
            } catch(e) {
                return [];
            }
        }

        function saveRecentSearch(query) {
            const clean = String(query || '').trim();
            if (!clean || clean.length < 2) return;
            try {
                let recents = getRecentSearches();
                recents = recents.filter(item => item.toLowerCase() !== clean.toLowerCase());
                recents.unshift(clean);
                if (recents.length > 6) recents = recents.slice(0, 6);
                localStorage.setItem(RECENT_SEARCHES_STORAGE_KEY, JSON.stringify(recents));
            } catch(e) {}
        }

        function removeRecentSearch(query, event) {
            if (event) {
                event.stopPropagation();
                event.preventDefault();
            }
            try {
                let recents = getRecentSearches();
                recents = recents.filter(item => item.toLowerCase() !== String(query).toLowerCase());
                localStorage.setItem(RECENT_SEARCHES_STORAGE_KEY, JSON.stringify(recents));
                const input = document.getElementById('search-input');
                if (input && !input.value.trim()) {
                    renderRecommendationsDropdown('');
                }
            } catch(e) {}
        }

        function clearAllRecentSearches(event) {
            if (event) {
                event.stopPropagation();
                event.preventDefault();
            }
            try {
                localStorage.removeItem(RECENT_SEARCHES_STORAGE_KEY);
                const input = document.getElementById('search-input');
                if (input && !input.value.trim()) {
                    renderRecommendationsDropdown('');
                }
            } catch(e) {}
        }

        function normalizeSearchText(value) {
            return String(value ?? '')
                .toLowerCase()
                .normalize('NFKC')
                .replace(/[₹,;:!?()[\]{}"'`~@#$%^&*_+=|<>\\/\-]+/g, ' ')
                .replace(/\s+/g, ' ')
                .trim();
        }

        function searchTokens(value) {
            return normalizeSearchText(value).split(' ').filter(Boolean);
        }

        function levenshteinDistance(a, b) {
            a = normalizeSearchText(a);
            b = normalizeSearchText(b);
            if (!a) return b.length;
            if (!b) return a.length;
            if (a === b) return 0;
            if (a.length > b.length) [a, b] = [b, a];
            let prev = Array.from({length: a.length + 1}, (_, i) => i);
            for (let j = 1; j <= b.length; j++) {
                const cur = [j];
                for (let i = 1; i <= a.length; i++) {
                    const cost = a[i - 1] === b[j - 1] ? 0 : 1;
                    cur[i] = Math.min(
                        cur[i - 1] + 1,
                        prev[i] + 1,
                        prev[i - 1] + cost
                    );
                }
                prev = cur;
            }
            return prev[a.length];
        }

        function getSearchMeta(product, query) {
            let queryNormalized = normalizeSearchText(query);
            if (!queryNormalized) {
                return { direct: false, score: 0, nameTokenHits: 0 };
            }

            // Phonetic vernacular mapping
            const rawTokens = queryNormalized.split(' ').map(w => PHONETIC_MAP[w] || w);
            queryNormalized = rawTokens.join(' ');
            const qTokens = queryNormalized.split(' ').filter(Boolean);
            const qClean = queryNormalized.replace(/[^a-z0-9]/g, '');

            const nameNorm = normalizeSearchText(product.name);
            const locName = (typeof getLocalizedProductName === 'function') ? normalizeSearchText(getLocalizedProductName(product.name)) : '';
            const codeNorm = normalizeSearchText(product.code || '');
            const codeClean = codeNorm.replace(/[^a-z0-9]/g, '');
            const brandNorm = normalizeSearchText(product.brand || '');
            const catNorm = normalizeSearchText(product.category || '');
            const specNorm = normalizeSearchText(product.spec || '');
            const descNorm = normalizeSearchText(product.description || '');
            const idNorm = normalizeSearchText(product.id || '');
            const variantText = product.subVariantPrices ? normalizeSearchText(Object.keys(product.subVariantPrices).join(' ')) : '';

            let score = 0;
            let direct = false;

            // 1. Exact & Prefix Code Match (Top Priority for Electricians / Shopkeepers)
            if (codeClean && qClean) {
                if (codeClean === qClean) {
                    score += 85000;
                    direct = true;
                } else if (codeClean.startsWith(qClean)) {
                    score += 58000;
                    direct = true;
                } else if (codeClean.includes(qClean)) {
                    score += 38000;
                    direct = true;
                }
            }

            // 2. Full Name & Product ID Matches
            if (nameNorm === queryNormalized || (locName && locName === queryNormalized)) {
                score += 48000;
                direct = true;
            } else if (idNorm && idNorm === queryNormalized) {
                score += 42000;
                direct = true;
            } else if (nameNorm.startsWith(queryNormalized) || (locName && locName.startsWith(queryNormalized))) {
                score += 34000;
                direct = true;
            } else if (nameNorm.includes(queryNormalized) || (locName && locName.includes(queryNormalized))) {
                score += 24000;
                direct = true;
            } else if (idNorm && idNorm.includes(queryNormalized)) {
                score += 20000;
                direct = true;
            }

            // 3. Brand Matching
            if (brandNorm && queryNormalized) {
                if (brandNorm === queryNormalized) {
                    score += 30000;
                    direct = true;
                } else if (brandNorm.startsWith(queryNormalized)) {
                    score += 22000;
                    direct = true;
                } else if (brandNorm.includes(queryNormalized)) {
                    score += 17000;
                    direct = true;
                }
            }

            // 4. Category Matching
            if (catNorm && queryNormalized) {
                if (catNorm === queryNormalized) {
                    score += 25000;
                    direct = true;
                } else if (catNorm.includes(queryNormalized)) {
                    score += 16000;
                    direct = true;
                }
            }

            // 5. Synonym & Intent Expansion (only mark direct for single-token intent queries)
            for (const qt of qTokens) {
                const syns = SEARCH_SYNONYMS[qt];
                if (syns) {
                    for (const syn of syns) {
                        if (catNorm.includes(syn) || nameNorm.includes(syn) || specNorm.includes(syn)) {
                            if (qTokens.length === 1) {
                                score += 15000;
                                direct = true;
                            } else {
                                score += 400;
                            }
                            break;
                        }
                    }
                }
            }

            // 6. Multi-token Prefix Search (While user is actively typing)
            const combined = `${nameNorm} ${locName} ${brandNorm} ${catNorm} ${codeNorm} ${specNorm} ${descNorm} ${variantText} ${idNorm}`;
            const fieldWords = combined.split(' ').filter(Boolean);

            let matchedTokenCount = 0;
            let nameTokenHits = 0;

            for (let tIdx = 0; tIdx < qTokens.length; tIdx++) {
                const t = qTokens[tIdx];
                const isLast = (tIdx === qTokens.length - 1);
                let hitFound = false;

                // Priority boost if token matches specifically in product name or code
                if (nameNorm.includes(t) || (locName && locName.includes(t))) {
                    nameTokenHits++;
                    score += 8500;
                    if (new RegExp('\\b' + t, 'i').test(nameNorm)) {
                        score += 5000;
                    }
                }
                if (codeClean && codeClean.includes(t)) {
                    score += 12000;
                }

                for (const fw of fieldWords) {
                    if (fw === t) {
                        hitFound = true;
                        score += 5500;
                        break;
                    } else if (isLast && t.length >= 2 && fw.startsWith(t)) {
                        // Incomplete word at the end of input
                        hitFound = true;
                        score += 4800;
                        break;
                    } else if (fw.startsWith(t)) {
                        hitFound = true;
                        score += 3200;
                        break;
                    } else if (t.length >= 4 && fw.length >= 4 && levenshteinDistance(t, fw) <= 1) {
                        hitFound = true;
                        score += 2500;
                        break;
                    }
                }
                if (hitFound) matchedTokenCount++;
            }

            if (qTokens.length > 1) {
                if (matchedTokenCount === qTokens.length) {
                    score += 32000;
                    direct = true;
                } else {
                    score -= (qTokens.length - matchedTokenCount) * 8000;
                }
            } else if (matchedTokenCount === 1 && qTokens[0].length >= 3) {
                score += 3500;
            }

            if (score > 1500) {
                direct = true;
            }

            return {
                direct,
                score,
                nameTokenHits,
                matchedTokens: matchedTokenCount
            };
        }

        function createSearchGroupHeading(text, count, type = 'main') {
            const wrapper = document.createElement('div');
            wrapper.className = 'col-span-full search-result-group-heading';
            wrapper.innerHTML = `
                <div class="flex items-center gap-3 py-2.5 px-3 rounded-xl border ${type === 'similar' ? 'border-amber-200 bg-amber-50/80' : 'border-teal-100 bg-white'} shadow-sm">
                    <span class="w-2 h-7 rounded-full ${type === 'similar' ? 'bg-amber-400' : 'bg-teal-600'}"></span>
                    <div class="min-w-0">
                        <div class="text-[11px] md:text-xs font-black uppercase tracking-[0.12em] ${type === 'similar' ? 'text-amber-800' : 'text-teal-900'}">${text}</div>
                        <div class="text-[9px] font-semibold ${type === 'similar' ? 'text-amber-700' : 'text-gray-500'}">${count} ${count === 1 ? 'result' : 'results'}</div>
                    </div>
                </div>`;
            return wrapper;
        }

        /* ================================================================
         * AUTOCOMPLETE SEARCH RECOMMENDATIONS (LIVE AS USER TYPES)
         * ================================================================ */
        let currentHighlightedRecIndex = -1;
        let currentRecItems = [];

        function escapeHtml(str) {
            return String(str || '').replace(/[<>&"']/g, ch => ({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[ch]));
        }

        function highlightMatch(text, query) {
            if (!text) return '';
            if (!query || !query.trim()) return escapeHtml(text);
            const safeText = escapeHtml(text);
            const cleanTokens = query.trim().split(/\s+/).map(t => t.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&')).filter(Boolean);
            if (!cleanTokens.length) return safeText;

            const patterns = cleanTokens.map((tok, idx) => {
                const isLast = (idx === cleanTokens.length - 1);
                if (isLast && tok.length >= 2) {
                    return `\\b${tok}[a-z0-9]*`;
                }
                return `\\b${tok}|${tok}`;
            });

            try {
                const fullRegex = new RegExp(`(${patterns.join('|')})`, 'gi');
                return safeText.replace(fullRegex, '<mark class="bg-amber-200 text-slate-950 font-black px-0.5 rounded shadow-2xs">$1</mark>');
            } catch(e) {
                return safeText;
            }
        }

        function clearSearchInput() {
            const input = document.getElementById('search-input');
            const clearBtn = document.getElementById('search-clear-btn');
            const box = document.getElementById('search-recommendations-box');
            if (input) {
                input.value = '';
                input.focus();
            }
            if (clearBtn) clearBtn.classList.add('hidden');
            if (box) box.classList.add('hidden');
            currentHighlightedRecIndex = -1;
            currentRecItems = [];
            if (typeof renderProducts === 'function') {
                renderProducts();
            }
        }

        function closeSearchRecommendations() {
            const box = document.getElementById('search-recommendations-box');
            if (box) box.classList.add('hidden');
            currentHighlightedRecIndex = -1;
        }

        function updateRecommendationsHighlight() {
            const listEl = document.getElementById('search-recommendations-list');
            if (!listEl) return;
            const items = listEl.querySelectorAll('.search-rec-item');
            items.forEach((el, idx) => {
                if (idx === currentHighlightedRecIndex) {
                    el.classList.add('bg-teal-50', 'border-teal-400', 'ring-2', 'ring-teal-500/40', 'shadow-xs');
                    el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                } else {
                    el.classList.remove('bg-teal-50', 'border-teal-400', 'ring-2', 'ring-teal-500/40', 'shadow-xs');
                }
            });
        }

        function applySearchSuggestion(term) {
            const input = document.getElementById('search-input');
            if (!input) return;
            input.value = term;
            input.focus();
            saveRecentSearch(term);
            renderRecommendationsDropdown(term);
            triggerSearch();
        }

        function renderRecommendationsDropdown(query) {
            const box = document.getElementById('search-recommendations-box');
            const clearBtn = document.getElementById('search-clear-btn');
            if (!box) return;

            const trimmedQuery = String(query || '').trim();
            if (clearBtn) {
                if (trimmedQuery) clearBtn.classList.remove('hidden');
                else clearBtn.classList.add('hidden');
            }

            // ==========================================
            // ZERO-STATE: User focused input without typing
            // ==========================================
            if (!trimmedQuery) {
                const recents = getRecentSearches();
                currentRecItems = [];
                currentHighlightedRecIndex = -1;

                box.innerHTML = `
                    <div class="p-3.5 space-y-3.5 max-h-[460px] overflow-y-auto">
                        ${recents.length > 0 ? `
                            <div>
                                <div class="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-slate-500 mb-2">
                                    <span class="flex items-center gap-1.5 text-teal-900"><i class="fas fa-clock-rotate-left text-teal-600 text-xs"></i> Recent Searches</span>
                                    <button type="button" onclick="clearAllRecentSearches(event)" class="text-[10px] text-rose-600 hover:text-rose-800 transition font-bold cursor-pointer">Clear All</button>
                                </div>
                                <div class="flex flex-wrap gap-1.5">
                                    ${recents.map(r => `
                                        <div onclick="applySearchSuggestion('${escapeHtml(r)}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-slate-700 hover:text-teal-950 text-xs font-bold transition cursor-pointer group">
                                            <i class="fas fa-history text-slate-400 group-hover:text-teal-600 text-[10px]"></i>
                                            <span>${escapeHtml(r)}</span>
                                            <button type="button" onclick="removeRecentSearch('${escapeHtml(r)}', event)" class="text-slate-400 hover:text-rose-500 text-[10px] ml-0.5 p-0.5" title="Remove"><i class="fas fa-times"></i></button>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}

                        <div>
                            <div class="text-[11px] font-black uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5 text-amber-900">
                                <i class="fas fa-fire-flame-curved text-amber-500 text-xs"></i> Popular Searches
                            </div>
                            <div class="flex flex-wrap gap-1.5">
                                ${POPULAR_SEARCH_CHIPS.map(chip => `
                                    <button type="button" onclick="applySearchSuggestion('${escapeHtml(chip.query)}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50/80 hover:bg-teal-100/80 border border-teal-200/80 hover:border-teal-400 text-teal-950 text-xs font-bold transition cursor-pointer active:scale-95">
                                        <span>${chip.label}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>

                        <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[10.5px] text-slate-400">
                            <span>Top Electrical Brands: <b>Havells • Philips • Atomberg • Pritam</b></span>
                            <span class="text-teal-700 font-bold hidden sm:inline">Kataganj Wholesale Shop</span>
                        </div>
                    </div>
                `;
                box.classList.remove('hidden');
                return;
            }

            // ==========================================
            // ACTIVE TYPING STATE: Rank & Display Results
            // ==========================================
            const prodList = window.products || (typeof products !== 'undefined' ? products : []);
            if (!prodList || !prodList.length) return;

            let scored = [];
            const catMap = new Map();
            const brandMap = new Map();

            prodList.forEach(p => {
                const meta = getSearchMeta(p, trimmedQuery);
                if (meta.score > 200 || meta.direct) {
                    scored.push({ product: p, score: meta.score, meta });
                    if (p.category) {
                        catMap.set(p.category, (catMap.get(p.category) || 0) + 1);
                    }
                    if (p.brand) {
                        brandMap.set(p.brand, (brandMap.get(p.brand) || 0) + 1);
                    }
                }
            });

            scored.sort((a, b) => b.score - a.score);
            currentRecItems = scored.slice(0, 8).map(s => s.product);

            // Extract top matching category and brand chips
            const topCats = [...catMap.entries()].sort((a,b) => b[1] - a[1]).slice(0, 2);
            const topBrands = [...brandMap.entries()].sort((a,b) => b[1] - a[1]).slice(0, 2);

            // Build Header with chips
            let chipsHtml = '';
            if (topCats.length || topBrands.length) {
                chipsHtml = `
                    <div class="px-3 py-1.5 bg-slate-50 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto text-[10px] whitespace-nowrap">
                        <span class="text-slate-400 font-bold uppercase tracking-wider text-[9px] mr-1">Filter in:</span>
                        ${topCats.map(([cat, count]) => `
                            <button type="button" onclick="if(typeof filterCategory === 'function'){ filterCategory('${escapeHtml(cat)}'); closeSearchRecommendations(); triggerSearch(); }" class="px-2 py-0.5 rounded-full bg-white border border-teal-200 hover:border-teal-500 text-teal-900 font-bold transition flex items-center gap-1 cursor-pointer">
                                <i class="fas fa-folder text-teal-600 text-[9px]"></i> ${escapeHtml(cat)} <span class="text-teal-600 font-normal">(${count})</span>
                            </button>
                        `).join('')}
                        ${topBrands.map(([brand, count]) => `
                            <button type="button" onclick="if(typeof filterBrand === 'function'){ filterBrand('${escapeHtml(brand)}'); closeSearchRecommendations(); triggerSearch(); }" class="px-2 py-0.5 rounded-full bg-white border border-amber-200 hover:border-amber-500 text-amber-950 font-bold transition flex items-center gap-1 cursor-pointer">
                                <i class="fas fa-tag text-amber-600 text-[9px]"></i> ${escapeHtml(brand)} <span class="text-amber-700 font-normal">(${count})</span>
                            </button>
                        `).join('')}
                    </div>
                `;
            }

            if (!currentRecItems.length) {
                box.innerHTML = `
                    <div class="p-6 text-center text-xs text-slate-500 space-y-3">
                        <div class="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto text-amber-500 text-xl border border-amber-200/80">
                            <i class="fas fa-search-minus"></i>
                        </div>
                        <div>
                            <p class="font-bold text-slate-800 text-sm">No direct products found for "<b>${escapeHtml(trimmedQuery)}</b>"</p>
                            <p class="text-[11px] text-slate-400 mt-1">Try checking for typos or explore popular electrical categories below:</p>
                        </div>
                        <div class="flex flex-wrap gap-1.5 justify-center pt-2">
                            ${POPULAR_SEARCH_CHIPS.slice(0, 5).map(chip => `
                                <button type="button" onclick="applySearchSuggestion('${escapeHtml(chip.query)}')" class="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-900 text-[11px] font-bold border border-slate-200 transition cursor-pointer">
                                    ${chip.label}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
                box.classList.remove('hidden');
                currentHighlightedRecIndex = -1;
                return;
            }

            const headerHtml = `
                <div class="px-3.5 py-2 bg-gradient-to-r from-teal-50 via-teal-50/80 to-cyan-50/60 border-b border-teal-100 flex items-center justify-between text-[11px] font-bold text-teal-950">
                    <span class="flex items-center gap-1.5">
                        <i class="fas fa-bolt text-amber-500 text-xs"></i> 
                        <span>Found <b>${scored.length}</b> ${scored.length === 1 ? 'item' : 'items'} matching "<b>${escapeHtml(trimmedQuery)}</b>"</span>
                    </span>
                    <span class="text-[9.5px] text-slate-400 font-normal hidden sm:inline">Use ↑ ↓ arrows to pick</span>
                </div>
                ${chipsHtml}
            `;

            const listItemsHtml = currentRecItems.map((p, idx) => {
                let thumbSrc = '';
                if (p.images && p.images.length > 0 && p.images[0]) thumbSrc = p.images[0];
                else if (p.image) thumbSrc = p.image;
                else if (p.customImage) thumbSrc = p.customImage;
                else if (p.variantImages && typeof p.variantImages === 'object') thumbSrc = Object.values(p.variantImages)[0];
                else if (p.id) thumbSrc = `product-images/${p.id}.webp`;

                const isUnknownPrice = (p.price === '??' || isNaN(Number(p.price)));
                const priceDisplay = isUnknownPrice ? '??' : `₹${Number(p.price).toLocaleString('en-IN')}/-`;
                const codeBadge = p.code ? `<span class="inline-flex items-center text-[9px] font-black font-mono bg-teal-950 text-teal-200 border border-teal-700/80 px-1.5 py-0.2 rounded shadow-2xs">${p.code}</span>` : '';
                const brandText = String(p.brand || 'E-ZONE').toUpperCase();
                const catText = String(p.category || 'General');

                const highlightedName = highlightMatch(p.name, trimmedQuery);
                const specSnippet = p.spec ? escapeHtml(p.spec).substring(0, 50) + (p.spec.length > 50 ? '...' : '') : '';

                return `
                    <div class="search-rec-item group flex items-center justify-between gap-3 p-2 rounded-xl hover:bg-teal-50/90 border border-transparent hover:border-teal-200 transition-all duration-150 cursor-pointer select-none" data-product-id="${encodeURIComponent(p.id)}" data-index="${idx}" onclick="selectSearchRecommendation('${encodeURIComponent(p.id)}')">
                        <div class="flex items-center gap-2.5 min-w-0 flex-1">
                            <!-- Thumbnail -->
                            <div class="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center p-0.5 group-hover:border-teal-400 group-hover:scale-105 transition-all shadow-2xs">
                                ${thumbSrc 
                                    ? `<img src="${thumbSrc}" alt="" class="w-full h-full object-contain" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'40\\' height=\\'40\\'><rect width=\\'100%\\' height=\\'100%\\' fill=\\'%230f766e\\'/><text x=\\'50%\\' y=\\'50%\\' font-size=\\'18\\' text-anchor=\\'middle\\' dominant-baseline=\\'middle\\' fill=\\'%23ffffff\\'>💡</text></svg>'">`
                                    : `<span class="text-base">${p.emoji || '💡'}</span>`}
                            </div>

                            <!-- Details -->
                            <div class="min-w-0 flex-1">
                                <div class="flex items-center gap-1.5 flex-wrap leading-none">
                                    ${codeBadge}
                                    <span class="text-[9.5px] font-black text-amber-700 uppercase tracking-wider">${brandText}</span>
                                    <span class="text-[9px] text-gray-300">•</span>
                                    <span class="text-[9.5px] text-slate-500 font-medium truncate">${catText}</span>
                                </div>
                                <div class="text-xs font-bold text-slate-900 group-hover:text-teal-950 truncate leading-snug mt-1">
                                    ${highlightedName}
                                </div>
                                ${specSnippet ? `<div class="text-[10px] text-slate-400 truncate mt-0.5">${specSnippet}</div>` : ''}
                            </div>
                        </div>

                        <!-- Price & Arrow Action -->
                        <div class="flex items-center gap-2.5 shrink-0 text-right">
                            <div>
                                <span class="text-xs font-black text-slate-900 group-hover:text-teal-800 block">${priceDisplay}</span>
                                <span class="text-[8.5px] text-emerald-600 font-bold bg-emerald-50 px-1 py-0.2 rounded border border-emerald-200/60 inline-block">In Stock</span>
                            </div>
                            <span class="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-teal-700 group-hover:text-white text-slate-400 flex items-center justify-center text-[10px] transition-all group-hover:translate-x-0.5 shadow-2xs">
                                <i class="fas fa-arrow-right"></i>
                            </span>
                        </div>
                    </div>
                `;
            }).join('');

            const footerHtml = `
                <div class="p-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-teal-800 font-bold hover:bg-teal-50 cursor-pointer transition" onclick="saveRecentSearch('${escapeHtml(trimmedQuery)}'); triggerSearch(); closeSearchRecommendations();">
                    <span class="truncate flex items-center gap-1.5">
                        <i class="fas fa-magnifying-glass text-teal-600 text-xs"></i> 
                        <span>View all <b>${scored.length}</b> matching products in catalogue</span>
                    </span>
                    <span class="text-[10px] bg-teal-700 hover:bg-teal-800 text-white font-bold px-2.5 py-1 rounded-lg shadow-2xs shrink-0 flex items-center gap-1.5 transition">
                        <span>Show All</span> <i class="fas fa-arrow-right text-[9px]"></i>
                    </span>
                </div>
            `;

            box.innerHTML = `
                ${headerHtml}
                <div id="search-recommendations-list" class="overflow-y-auto divide-y divide-slate-100 max-h-[380px] p-1.5 space-y-0.5">
                    ${listItemsHtml}
                </div>
                ${footerHtml}
            `;

            box.classList.remove('hidden');
            currentHighlightedRecIndex = -1;
        }

        function selectSearchRecommendation(productId) {
            const id = decodeURIComponent(productId);
            const input = document.getElementById('search-input');
            if (input && input.value.trim()) {
                saveRecentSearch(input.value.trim());
            }
            closeSearchRecommendations();
            if (typeof openProductPage === 'function') {
                openProductPage(id);
            } else {
                window.location.href = `product.html?id=${encodeURIComponent(id)}`;
            }
        }

        (function initSearchRecommendationsListener() {
            let fastDebounceTimer = null;
            let gridDebounceTimer = null;

            function setupSearchListeners() {
                const searchInput = document.getElementById('search-input');
                if (!searchInput) return;

                // Ultra-responsive live typing
                searchInput.addEventListener('input', function() {
                    const val = searchInput.value;
                    if (typeof window !== 'undefined') window.currentPage = 1;
                    clearTimeout(fastDebounceTimer);
                    clearTimeout(gridDebounceTimer);

                    // 1. Fast Dropdown Response (~35ms)
                    fastDebounceTimer = setTimeout(() => {
                        renderRecommendationsDropdown(val);
                    }, 35);

                    // 2. Smooth Background Grid Update (~180ms to avoid UI stutter on 900+ products)
                    gridDebounceTimer = setTimeout(() => {
                        if (typeof renderProducts === 'function') {
                            renderProducts();
                        }
                    }, 180);
                });

                // Keyboard Navigation
                searchInput.addEventListener('keydown', function(e) {
                    const box = document.getElementById('search-recommendations-box');
                    const isBoxVisible = box && !box.classList.contains('hidden');

                    if (e.key === 'ArrowDown') {
                        if (!isBoxVisible) {
                            renderRecommendationsDropdown(searchInput.value);
                            return;
                        }
                        e.preventDefault();
                        if (currentRecItems.length > 0) {
                            currentHighlightedRecIndex = (currentHighlightedRecIndex + 1) % currentRecItems.length;
                            updateRecommendationsHighlight();
                        }
                    } else if (e.key === 'ArrowUp') {
                        if (!isBoxVisible) return;
                        e.preventDefault();
                        if (currentRecItems.length > 0) {
                            currentHighlightedRecIndex = (currentHighlightedRecIndex - 1 + currentRecItems.length) % currentRecItems.length;
                            updateRecommendationsHighlight();
                        }
                    } else if (e.key === 'Enter') {
                        if (isBoxVisible && currentHighlightedRecIndex >= 0 && currentHighlightedRecIndex < currentRecItems.length) {
                            e.preventDefault();
                            selectSearchRecommendation(currentRecItems[currentHighlightedRecIndex].id);
                            return;
                        }
                        if (searchInput.value.trim()) {
                            saveRecentSearch(searchInput.value.trim());
                        }
                        closeSearchRecommendations();
                        triggerSearch();
                    } else if (e.key === 'Escape') {
                        closeSearchRecommendations();
                    }
                });

                // Open discovery / dropdown on focus
                searchInput.addEventListener('focus', function() {
                    renderRecommendationsDropdown(searchInput.value);
                });

                // Dismiss recommendations when clicking outside
                document.addEventListener('click', function(e) {
                    const container = document.querySelector('.header-search-container');
                    if (container && !container.contains(e.target)) {
                        closeSearchRecommendations();
                    }
                });
            }

            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', setupSearchListeners);
            } else {
                setupSearchListeners();
            }
        })();

        // Global exports
        if (typeof window !== 'undefined') {
            window.selectSearchRecommendation = selectSearchRecommendation;
            window.clearSearchInput = clearSearchInput;
            window.closeSearchRecommendations = closeSearchRecommendations;
            window.renderRecommendationsDropdown = renderRecommendationsDropdown;
            window.applySearchSuggestion = applySearchSuggestion;
            window.removeRecentSearch = removeRecentSearch;
            window.clearAllRecentSearches = clearAllRecentSearches;
            window.getSearchMeta = getSearchMeta;
            window.normalizeSearchText = normalizeSearchText;
            window.searchTokens = searchTokens;
        }

