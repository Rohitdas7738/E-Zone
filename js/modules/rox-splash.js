(function(){
    /* ================================================================
       ROX AI ADVANCED CONVERSATIONAL ENGINE (POWERED BY GROQ LLM)
       ================================================================ */

    const splash = document.getElementById('rox-splash');
    const status = document.getElementById('rox-start-status');

    let currentChatLanguage = localStorage.getItem('ezone_roxx_lang') || (typeof currentLang !== 'undefined' ? currentLang : 'en');
    if (!['bn', 'en', 'hi'].includes(currentChatLanguage)) currentChatLanguage = 'en';

    const welcome = {
      bn: "নমস্কার! E-ZONE ELECTRIC-এ আপনাকে স্বাগতম। আমি Rox Ai — আপনার স্মার্ট ইলেকট্রিক সহকারী। যেকোনো পণ্য, তারের সাইজ বা ওয়েবসাইট সম্পর্কে আমাকে জিজ্ঞাসা করুন।",
      hi: "नमस्ते! E-ZONE ELECTRIC में आपका स्वागत है। मैं Rox Ai हूँ — आपका स्मार्ट इलेक्ट्रिक असिस्टेंट। किसी भी प्रोडक्ट, वायरिंग सलाह या वेबसाइट के बारे में मुझसे पूछें।",
      en: "Hello! Welcome to E-ZONE ELECTRIC. I am Rox Ai — your intelligent electrical shopping assistant. Feel free to ask me anything about our products, house wiring, or website."
    };

    const suggestionChipsByLang = {
      bn: [
        { label: "View Products", bnLabel: "পণ্য দেখুন", icon: '<i class="fas fa-cube"></i>', query: "View Products" },
        { label: "Latest Offers", bnLabel: "সেরা অফার", icon: '<i class="fas fa-tag"></i>', query: "Latest Offers" },
        { label: "Order / Delivery", bnLabel: "অর্ডার / ডেলিভারি", icon: '<i class="fas fa-truck-fast"></i>', query: "Order / Delivery" },
        { label: "Product Guide", bnLabel: "পণ্য নির্দেশিকা", icon: '<i class="fas fa-lightbulb"></i>', query: "Product Guide" }
      ],
      hi: [
        { label: "View Products", hiLabel: "प्रोडक्ट्स देखें", icon: '<i class="fas fa-cube"></i>', query: "View Products" },
        { label: "Latest Offers", hiLabel: "लेटेस्ट ऑफर्स", icon: '<i class="fas fa-tag"></i>', query: "Latest Offers" },
        { label: "Order / Delivery", hiLabel: "ऑर्डर / डिलीवरी", icon: '<i class="fas fa-truck-fast"></i>', query: "Order / Delivery" },
        { label: "Product Guide", hiLabel: "प्रोडक्ट गाइड", icon: '<i class="fas fa-lightbulb"></i>', query: "Product Guide" }
      ],
      en: [
        { label: "View Products", icon: '<i class="fas fa-cube"></i>', query: "View Products" },
        { label: "Latest Offers", icon: '<i class="fas fa-tag"></i>', query: "Latest Offers" },
        { label: "Order / Delivery", icon: '<i class="fas fa-truck-fast"></i>', query: "Order / Delivery" },
        { label: "Product Guide", icon: '<i class="fas fa-lightbulb"></i>', query: "Product Guide" }
      ]
    };

    function normalizeLang(){
      return currentChatLanguage || (typeof currentLang !== 'undefined' ? currentLang : 'en');
    }

    let startupSpeechPending = false;
    let startupSpeechPlayed = false;
    let currentSplashAudio = null;
    let roxxSoundEnabled = true;
    let roxChatHistory = [];

    function getBengaliVoice() {
      if (!('speechSynthesis' in window)) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      return voices.find(v => {
        const l = (v.lang || '').toLowerCase();
        const n = (v.name || '').toLowerCase();
        return l.includes('bn') || l.includes('bangla') || l.includes('bengali') || n.includes('bengali') || n.includes('bangla');
      }) || null;
    }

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

      // 4. Remove code blocks and inline code
      str = str.replace(/```[\s\S]*?```/g, ' ');
      str = str.replace(/`([^`]+)`/g, '$1');

      // 5. Remove markdown image tags and links [text](url) -> text
      str = str.replace(/!\[([^\]]*)\]\([^)]*\)/g, ' ');
      str = str.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');

      // 6. Remove markdown tables
      str = str.replace(/^\s*\|.*\|\s*$/gm, ' ');

      // 7. Remove markdown headers (#, ##, ###)
      str = str.replace(/^\s*#{1,6}\s+/gm, ' ');

      // 8. Remove blockquotes
      str = str.replace(/^\s*>\s+/gm, ' ');

      // 9. Remove horizontal rules (---, ***, ___)
      str = str.replace(/^\s*[-*_]{3,}\s*$/gm, ' ');

      // 10. Remove bold / italic markdown asterisks and underscores
      str = str.replace(/\*{1,3}([^*]+)\*{1,3}/g, '$1');
      str = str.replace(/_{1,3}([^_]+)_{1,3}/g, '$1');
      str = str.replace(/~~([^~]+)~~/g, '$1');

      // 11. Remove bullet markers at line starts
      str = str.replace(/^\s*[-*+•]\s+/gm, ' ');
      str = str.replace(/^\s*\d+\.\s+/gm, ' ');

      // 12. Remove any stray asterisks, hashes, pipes, tildes, backticks, equal signs, brackets
      str = str.replace(/[*#|~`^=\\\[\]]+/g, ' ');

      // 13. Handle dashes: preserve standard hyphenated words (e.g. E-ZONE)
      // but strip repeated hyphens (-- or ---) and isolated dashes (" - ")
      str = str.replace(/[-–—]{2,}/g, ' ');
      str = str.replace(/\s+[-–—]+\s+/g, ', ');
      str = str.replace(/^\s*[-–—]+\s*/gm, '');

      // 14. Convert currency symbol ₹ to natural speech
      str = str.replace(/₹\s*(\d+)/g, '$1 rupees');

      // 15. Collapse whitespace
      str = str.replace(/\s+/g, ' ').trim();

      return str;
    }

    function speakRox(text, lang){
      if (!roxxSoundEnabled) return false;
      if (currentSplashAudio) {
        try { currentSplashAudio.pause(); } catch(e) {}
        currentSplashAudio = null;
      }
      const cleanText = cleanTextForSpeech(text);
      if (!cleanText) return false;

      const targetLang = lang || normalizeLang();

      if (targetLang === 'bn') {
        if (!('speechSynthesis' in window)) return false;
        const bnVoice = getBengaliVoice();
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(cleanText.substring(0, 250));
          if (bnVoice) u.voice = bnVoice;
          u.lang = 'bn-IN';
          u.rate = 0.88;
          u.pitch = 1.0;
          u.onstart = () => { startupSpeechPending = false; startupSpeechPlayed = true; };
          u.onerror = () => { startupSpeechPending = true; };
          window.speechSynthesis.speak(u);
          return true;
        } catch(e) {
          startupSpeechPending = true;
          return false;
        }
      } else {
        if(!('speechSynthesis' in window)) return false;
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(cleanText.substring(0, 220));
          u.lang = targetLang === 'hi' ? 'hi-IN' : 'en-IN';
          u.rate = targetLang === 'hi' ? 0.90 : 0.94;
          u.onstart = () => { startupSpeechPending = false; startupSpeechPlayed = true; };
          u.onerror = () => { startupSpeechPending = true; };
          window.speechSynthesis.speak(u);
          return true;
        } catch(e) { startupSpeechPending = true; return false; }
      }
    }

    window.roxStartupWelcome = function(forceLanguage){
      const lang = forceLanguage || normalizeLang();
      if(status) status.textContent = lang === 'bn' ? 'ROX AI ACTIVE • স্বাগতম' : (lang === 'hi' ? 'ROX AI ACTIVE • स्वागत है' : 'ROX AI ACTIVE • WELCOME');
    };

    const NEW_YEAR_OVERLAY_ENABLED = true;
    const NEW_YEAR_SHOW_EVERY_LOAD = true;
    const NEW_YEAR_OVERLAY_SESSION_KEY = 'ezone_new_year_2027_seen';
    const NEW_YEAR_LOCALES = {
      en: {
        subtitle: 'Happy New Year',
        message: 'A brighter year begins here. Thank you for choosing E-ZONE Electric.',
        badge: 'Powering brighter beginnings',
        skip: 'Enter store'
      },
      bn: {
        subtitle: 'শুভ নববর্ষ',
        message: 'এখান থেকেই শুরু হোক আরও উজ্জ্বল একটি বছর। E-ZONE Electric বেছে নেওয়ার জন্য ধন্যবাদ।',
        badge: 'আরও উজ্জ্বল সূচনার শক্তি',
        skip: 'স্টোরে প্রবেশ করুন'
      },
      hi: {
        subtitle: 'नव वर्ष की शुभकामनाएँ',
        message: 'एक उज्जवल वर्ष की शुरुआत यहाँ से होती है। E-ZONE Electric चुनने के लिए धन्यवाद।',
        badge: 'उज्जवल शुरुआत को शक्ति',
        skip: 'स्टोर में प्रवेश करें'
      }
    };

    let splashFinished = false;
    let splashAutoTimer = null;
    let nyEscHandler = null;

    function safeSessionGet(key) {
      try { return sessionStorage.getItem(key); } catch (e) { return null; }
    }
    function safeSessionSet(key, val) {
      try { sessionStorage.setItem(key, val); } catch (e) {}
    }

    function finishSplash(){
      if (splashFinished) return;
      splashFinished = true;
      if (splashAutoTimer) {
        clearTimeout(splashAutoTimer);
        splashAutoTimer = null;
      }
      if (nyEscHandler) {
        document.removeEventListener('keydown', nyEscHandler);
        nyEscHandler = null;
      }
      if(!splash) {
        document.body.classList.add('home-loaded');
        return;
      }
      if (splash.classList.contains('ny-mode')) {
        safeSessionSet(NEW_YEAR_OVERLAY_SESSION_KEY, '1');
      }
      splash.classList.add('rox-splash-hide');
      splash.style.pointerEvents = 'none';
      document.body.classList.add('home-loaded');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';

      // Seamlessly fade in the cart button and floating actions on the home page
      const cartEl = document.getElementById('cart-icon-container');
      if (cartEl) {
        cartEl.style.opacity = '1';
        cartEl.style.visibility = 'visible';
        cartEl.style.pointerEvents = 'auto';
      }
      const adminBtn = document.getElementById('admin-floating-lock-btn');
      if (adminBtn) {
        adminBtn.style.opacity = '1';
        adminBtn.style.visibility = 'visible';
        adminBtn.style.pointerEvents = 'auto';
      }
      const widget = document.getElementById('roxx-ai-widget');
      if (widget) {
        widget.style.opacity = '1';
        widget.style.visibility = 'visible';
        widget.style.pointerEvents = 'auto';
      }

      setTimeout(function(){
        if (splash) {
          splash.style.display = 'none';
          if (splash.parentNode) splash.remove();
        }
      }, 750);
    }

    // Safety fallback: if no splash element exists, immediately mark page as loaded
    if (!splash) {
      if (document.body) {
        document.body.classList.add('home-loaded');
      } else {
        document.addEventListener('DOMContentLoaded', function(){
          if (document.body) document.body.classList.add('home-loaded');
        });
      }
    } else {
      const isRestoring = document.documentElement.classList.contains('ezone-restoring-state');
      const alreadySeenNy = !NEW_YEAR_SHOW_EVERY_LOAD && Boolean(safeSessionGet(NEW_YEAR_OVERLAY_SESSION_KEY));
      const nyLayer = document.getElementById('ny-splash-layer');
      const shouldShowNy = NEW_YEAR_OVERLAY_ENABLED && !isRestoring && !alreadySeenNy && Boolean(nyLayer);

      if (shouldShowNy) {
        const lang = normalizeLang();
        const copy = NEW_YEAR_LOCALES[lang] || NEW_YEAR_LOCALES.en;
        const subEl = document.getElementById('ny-subtitle');
        const msgEl = document.getElementById('ny-message');
        const badgeEl = document.getElementById('ny-badge');
        const skipBtn = document.getElementById('ny-skip-btn');
        if (subEl) subEl.textContent = copy.subtitle;
        if (msgEl) msgEl.textContent = copy.message;
        if (badgeEl) badgeEl.textContent = copy.badge;
        if (skipBtn) skipBtn.textContent = copy.skip;

        splash.classList.add('ny-mode');
        splash.setAttribute('role', 'dialog');
        splash.setAttribute('aria-modal', 'true');
        splash.setAttribute('aria-label', 'E-ZONE New Year 2027 celebration');
        nyLayer.setAttribute('aria-hidden', 'false');

        if (skipBtn) {
          skipBtn.addEventListener('click', function() {
            safeSessionSet(NEW_YEAR_OVERLAY_SESSION_KEY, '1');
            finishSplash();
          }, { once: true });
        }
        nyEscHandler = function(e) {
          if (e.key === 'Escape') {
            safeSessionSet(NEW_YEAR_OVERLAY_SESSION_KEY, '1');
            finishSplash();
          }
        };
        document.addEventListener('keydown', nyEscHandler);

        splashAutoTimer = setTimeout(function() {
          safeSessionSet(NEW_YEAR_OVERLAY_SESSION_KEY, '1');
          finishSplash();
        }, 7000);
      } else {
        splashAutoTimer = setTimeout(finishSplash, 1200);
      }
    }

    /* ================= ROX AI CHATBOX & GROQ LLM INTEGRATION ================= */

    const ROX_STORAGE_MSGS = 'ezone_rox_chat_messages';
    const ROX_STORAGE_HIST = 'ezone_rox_chat_history';
    const ROX_STORAGE_OPEN = 'ezone_rox_chat_open';
    const ROX_STORAGE_DRAFT = 'ezone_rox_chat_draft';
    const ROX_MAX_STORED_MSGS = 60;
    const ROX_MAX_HIST_ITEMS = 8;

    function getSavedRoxMessages() {
      try {
        const raw = localStorage.getItem(ROX_STORAGE_MSGS);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch (e) {}
      return null;
    }

    function saveRoxMessagesToStorage(messagesList) {
      try {
        if (Array.isArray(messagesList)) {
          const trimmed = messagesList.slice(-ROX_MAX_STORED_MSGS);
          localStorage.setItem(ROX_STORAGE_MSGS, JSON.stringify(trimmed));
        }
      } catch (e) {}
    }

    function appendSavedRoxMessage(text, isUser, html) {
      try {
        const list = getSavedRoxMessages() || [];
        list.push({
          text: text,
          isUser: !!isUser,
          html: !!html,
          timestamp: Date.now()
        });
        saveRoxMessagesToStorage(list);
      } catch (e) {}
    }

    function getSavedRoxHistory() {
      try {
        const raw = localStorage.getItem(ROX_STORAGE_HIST);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch (e) {}
      return [];
    }

    function saveRoxHistoryToStorage() {
      try {
        localStorage.setItem(ROX_STORAGE_HIST, JSON.stringify(roxChatHistory.slice(-ROX_MAX_HIST_ITEMS)));
      } catch (e) {}
    }
    window.saveRoxHistoryToStorage = saveRoxHistoryToStorage;

    function saveRoxDraftToStorage(draftText) {
      try {
        if (typeof draftText === 'string' && draftText.trim()) {
          localStorage.setItem(ROX_STORAGE_DRAFT, draftText);
        } else {
          localStorage.removeItem(ROX_STORAGE_DRAFT);
        }
      } catch (e) {}
    }
    window.saveRoxDraftToStorage = saveRoxDraftToStorage;

    function setRoxWidgetOpenState(isOpen) {
      try {
        localStorage.setItem(ROX_STORAGE_OPEN, isOpen ? 'true' : 'false');
      } catch (e) {}
    }
    window.setRoxWidgetOpenState = setRoxWidgetOpenState;

    function scrollRoxContainerToBottom() {
      const raf = (typeof window !== 'undefined' && window.requestAnimationFrame) || (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : null) || setTimeout;
      raf(() => {
        const container = document.getElementById('roxx-chat-msg-container');
        const fullStream = document.getElementById('rox-full-stream-scroll');
        const smoothOpt = { behavior: 'smooth' };
        if (fullStream) {
          if (typeof fullStream.scrollTo === 'function') {
            fullStream.scrollTo({ top: fullStream.scrollHeight, ...smoothOpt });
          } else {
            fullStream.scrollTop = fullStream.scrollHeight;
          }
        }
        if (container) {
          if (typeof container.scrollTo === 'function') {
            container.scrollTo({ top: container.scrollHeight, ...smoothOpt });
          } else {
            container.scrollTop = container.scrollHeight;
          }
        }
      }, 0);
    }

    function getInitialGreeting(lang) {
      const l = lang || normalizeLang();
      const titles = {
        bn: { title: 'নমস্কার!', iam: 'আমি', ai: 'Rox Ai', desc: 'আমাদের ইলেকট্রিক পণ্য, অফার বা অর্ডার সম্পর্কে যেকোনো প্রশ্ন করুন।' },
        hi: { title: 'नमस्ते!', iam: 'मैं हूँ', ai: 'Rox Ai', desc: 'हमारे इलेक्ट्रिकल प्रोडक्ट्स, ऑफर्स या स्टोर डिटेल्स के बारे में कुछ भी पूछें।' },
        en: { title: 'Hello!', iam: "I'm", ai: 'Rox Ai', desc: 'Ask me anything about our electrical products, offers, stock, orders or more.' }
      };
      const t = titles[l] || titles.en;
      return `<div class="roxx-welcome-hero-card">
        <div class="roxx-hero-robot-wrapper">
          <div class="roxx-hero-robot-glow"></div>
          <img src="images/rox-ai-robot-light.jpg" alt="Rox AI Robot" class="roxx-hero-robot-img roxx-robot-light" onerror="this.onerror=null; this.src='images/rox-ai-logo.png';">
          <img src="images/rox-ai-robot.jpg" alt="Rox AI Robot" class="roxx-hero-robot-img roxx-robot-dark" onerror="this.onerror=null; this.src='images/rox-ai-logo.png';">
        </div>
        <div class="roxx-hero-content">
          <h4 class="roxx-hero-greeting-title">${t.title} 👋</h4>
          <div class="roxx-hero-greeting-sub">${t.iam} <span class="roxx-hero-ai">${t.ai}</span></div>
          <p class="roxx-hero-desc">${t.desc}</p>
        </div>
      </div>`;
    }

    function createMessageElement(text, isUser = false, html = false) {
      const isHero = typeof text === 'string' && text.includes('roxx-welcome-hero-card');
      if (isHero) {
        const div = document.createElement('div');
        div.className = 'roxx-hero-msg-wrap';
        div.innerHTML = text;
        return div;
      }

      if (isUser) {
        const row = document.createElement('div');
        row.className = 'roxx-msg-row roxx-msg-row-user';
        row.setAttribute('role', 'article');
        row.setAttribute('aria-label', 'Your message');
        const bubble = document.createElement('div');
        bubble.className = 'roxx-msg roxx-msg-user';
        if (html) {
          bubble.innerHTML = text;
        } else {
          bubble.textContent = text;
        }
        const avatar = document.createElement('div');
        avatar.className = 'roxx-msg-avatar roxx-msg-avatar-user';
        avatar.setAttribute('title', 'You');
        avatar.innerHTML = '<i class="fas fa-user"></i>';
        row.appendChild(bubble);
        row.appendChild(avatar);
        return row;
      }

      // Assistant message with cute 3D robot avatar
      const row = document.createElement('div');
      row.className = 'roxx-msg-row roxx-msg-row-ai';
      row.setAttribute('role', 'article');
      row.setAttribute('aria-label', 'Rox AI response');
      const avatar = document.createElement('div');
      avatar.className = 'roxx-msg-avatar roxx-msg-avatar-ai';
      avatar.setAttribute('title', 'Rox AI');
      avatar.innerHTML = `
        <img src="images/rox-ai-robot-light.jpg" alt="Rox AI" class="roxx-robot-light" onerror="this.onerror=null; this.src='images/rox-ai-logo.png';">
        <img src="images/rox-ai-robot.jpg" alt="Rox AI" class="roxx-robot-dark" onerror="this.onerror=null; this.src='images/rox-ai-logo.png';">
      `;
      const bubble = document.createElement('div');
      bubble.className = 'roxx-msg roxx-msg-ai';
      if (html) {
        bubble.innerHTML = text;
      } else {
        bubble.textContent = text;
      }
      if (!bubble.querySelector('.roxx-listen-btn') && !bubble.querySelector('.roxx-msg-actions')) {
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'roxx-msg-actions';
        actionsDiv.innerHTML = '<button type="button" class="roxx-msg-action-btn roxx-listen-btn" onclick="speakRoxMessage(this, event)" title="Listen to response" aria-label="Listen"><i class="fas fa-volume-up"></i> <span>Listen</span></button>';
        bubble.appendChild(actionsDiv);
      }
      row.appendChild(avatar);
      row.appendChild(bubble);
      return row;
    }

    function handleRoxxInputTyping() {
      const input = document.getElementById('roxx-chat-input-field');
      const chatbox = document.getElementById('roxx-ai-chatbox');
      if (!input || !chatbox) return;
      const hasText = !!(input.value && input.value.trim().length > 0);
      if (hasText) {
        chatbox.classList.add('roxx-typing-active');
      } else {
        chatbox.classList.remove('roxx-typing-active');
      }
    }
    window.handleRoxxInputTyping = handleRoxxInputTyping;

    function setupRoxDraftSync() {
      const input = document.getElementById('roxx-chat-input-field');
      if (!input || input._hasRoxDraftSync) return;
      input._hasRoxDraftSync = true;
      input.addEventListener('input', function() {
        saveRoxDraftToStorage(input.value);
        handleRoxxInputTyping();
      });
      handleRoxxInputTyping();
    }

    function initRoxxChatMessages() {
      const container = document.getElementById('roxx-chat-msg-container');
      if (!container) return;

      // Restore LLM chat history from localStorage
      const savedHist = getSavedRoxHistory();
      if (savedHist && Array.isArray(savedHist) && savedHist.length > 0) {
        roxChatHistory = savedHist;
      }

      // Restore messages or initialize initial greeting
      const savedMsgs = getSavedRoxMessages();
      if (savedMsgs && savedMsgs.length > 0) {
        if (savedMsgs.length === 1 && !savedMsgs[0].isUser && (!String(savedMsgs[0].text || '').includes('roxx-welcome-hero-card') || !String(savedMsgs[0].text || '').includes('roxx-robot-light'))) {
          savedMsgs[0].text = getInitialGreeting();
          savedMsgs[0].html = true;
          saveRoxMessagesToStorage(savedMsgs);
        }
        container.innerHTML = '';
        savedMsgs.forEach(m => {
          const el = createMessageElement(m.text, m.isUser, m.html);
          container.appendChild(el);
        });
        scrollRoxContainerToBottom();
      } else {
        if (container.children.length === 0) {
          const greetingText = getInitialGreeting();
          const greetDiv = createMessageElement(greetingText, false, true);
          container.appendChild(greetDiv);
          saveRoxMessagesToStorage([{
            text: greetingText,
            isUser: false,
            html: true,
            timestamp: Date.now()
          }]);
        }
      }

      // Restore draft text in input
      try {
        const draft = localStorage.getItem(ROX_STORAGE_DRAFT);
        const input = document.getElementById('roxx-chat-input-field');
        if (input && draft && !input.value) {
          input.value = draft;
        }
      } catch (e) {}

      setupRoxDraftSync();

      // If widget was expanded before reload, keep it open
      const widget = document.getElementById('roxx-ai-widget');
      if (widget) {
        const wasOpen = localStorage.getItem(ROX_STORAGE_OPEN) === 'true';
        if (wasOpen && !widget.classList.contains('roxx-expanded-mode')) {
          widget.classList.remove('roxx-pill-mode');
          widget.classList.add('roxx-expanded-mode');
          scrollRoxContainerToBottom();
        }
      }

      updateLanguageUI();
    }
    window.initRoxxChatMessages = initRoxxChatMessages;

    /* Language Switcher Functions */
    window.setRoxxLanguage = function(lang, event) {
      if (event) event.stopPropagation();
      if (!['bn', 'en', 'hi'].includes(lang)) return;
      currentChatLanguage = lang;
      window.currentChatLanguage = lang;
      window.currentLang = lang;
      try {
        localStorage.setItem('ezone_roxx_lang', lang);
        localStorage.setItem('ezone_language', lang);
      } catch(e) {}

      // Reset conversation history so the LLM starts fresh without old-language momentum
      roxChatHistory = [];
      saveRoxHistoryToStorage();
      updateLanguageUI();

      const langNames = { bn: 'বাংলা (Bengali)', en: 'English', hi: 'हिन्दी (Hindi)' };
      const noticeMsg = lang === 'bn' 
        ? `🌐 ভাষা পরিবর্তন করা হয়েছে: <strong>${langNames[lang]}</strong><br><span style="font-size:11px;color:#0f766e;">এখন থেকে Rox Ai আপনার সাথে বাংলায় কথা বলবে।</span>` 
        : (lang === 'hi' 
          ? `🌐 भाषा बदलकर <strong>${langNames[lang]}</strong> कर दी गई है<br><span style="font-size:11px;color:#0f766e;">अब Rox Ai आपसे हिंदी में बात करेगा।</span>` 
          : `🌐 Language switched to <strong>${langNames[lang]}</strong><br><span style="font-size:11px;color:#0f766e;">Rox Ai will now converse with you in English.</span>`);
      addRoxxMessage(noticeMsg, false, true);
      speakRox(lang === 'bn' ? 'ভাষা বাংলা করা হয়েছে' : (lang === 'hi' ? 'भाषा हिंदी कर दी गई है' : 'Language set to English'), lang);

      // Synchronize with top navigation language switcher if present
      if (typeof window.changeLanguage === 'function') {
        try {
          if (typeof currentLang !== 'undefined' && currentLang !== lang) {
            window.changeLanguage(lang);
          }
        } catch(err) {}
      }
    };

    window.cycleRoxxLanguage = function(event) {
      if (event) event.stopPropagation();
      const nextLang = currentChatLanguage === 'bn' ? 'en' : (currentChatLanguage === 'en' ? 'hi' : 'bn');
      window.setRoxxLanguage(nextLang, event);
    };

    function updateLanguageUI() {
      const l = normalizeLang();

      // Update Header Pill
      const pill = document.getElementById('roxx-current-lang-pill');
      if (pill) pill.textContent = l.toUpperCase();

      // Update Lang Chips
      ['bn', 'en', 'hi'].forEach(code => {
        const chip = document.getElementById(`roxx-chip-${code}`);
        if (chip) {
          if (code === l) {
            chip.classList.add('active');
          } else {
            chip.classList.remove('active');
          }
        }
      });

      // Update Input Placeholder
      const input = document.getElementById('roxx-chat-input-field');
      if (input) {
        input.placeholder = l === 'bn' ? 'যেকোনো কিছু জিজ্ঞাসা করুন...' : (l === 'hi' ? 'कुछ भी पूछें...' : 'Ask me anything...');
      }

      // Update Suggestion Chips (2x2 Grid Matching Reference)
      const suggestionsContainer = document.getElementById('roxx-chat-suggestions');
      if (typeof window.updateProductSuggestionChips === 'function' && (window.currentProduct || document.getElementById('roxx-active-product-banner'))) {
        window.updateProductSuggestionChips();
      } else if (suggestionsContainer && suggestionChipsByLang[l]) {
        suggestionsContainer.innerHTML = suggestionChipsByLang[l].map(c => 
          `<button type="button" class="roxx-chip" onclick="handleRoxxChipClick(this)" data-query="${c.query}" aria-label="${c.label}">
            <span class="roxx-chip-left">
              <span class="roxx-chip-icon-badge">${c.icon || '<i class="fas fa-sparkles"></i>'}</span>
              <span class="roxx-chip-label">${c.label}</span>
            </span>
            <i class="fas fa-chevron-right roxx-chip-chevron"></i>
          </button>`
        ).join('');
      }
    }

    window.setRoxxLanguageSilently = function(lang) {
      if (!['bn', 'en', 'hi'].includes(lang)) return;
      currentChatLanguage = lang;
      window.currentChatLanguage = lang;
      window.currentLang = lang;
      try {
        localStorage.setItem('ezone_roxx_lang', lang);
        localStorage.setItem('ezone_language', lang);
      } catch(e) {}
      roxChatHistory = [];
      saveRoxHistoryToStorage();
      updateLanguageUI();
    };

    window.toggleRoxxSuggestions = function(e) {
      if (e) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        if (typeof e.stopPropagation === 'function') e.stopPropagation();
      }
      const container = document.getElementById('roxx-chat-suggestions');
      if (!container) return;

      const attachBtns = document.querySelectorAll('.roxx-attach-btn');
      const isHidden = container.classList.contains('roxx-suggestions-hidden');

      if (isHidden) {
        // Expand back from the pin button with fluid spring curve; pin turns white again
        container.classList.remove('roxx-suggestions-hidden');
        attachBtns.forEach(btn => {
          btn.classList.remove('roxx-pin-folded');
          btn.setAttribute('title', 'Hide suggestions');
          btn.setAttribute('aria-label', 'Hide suggestions');
        });
        if (container.children.length === 0) {
          if (typeof window.updateProductSuggestionChips === 'function' && (window.currentProduct || document.getElementById('roxx-active-product-banner'))) {
            window.updateProductSuggestionChips();
          } else if (typeof updateLanguageUI === 'function') {
            updateLanguageUI();
          }
        }
        try { sessionStorage.setItem('ezone_roxx_suggestions_hidden', 'false'); } catch(err) {}
      } else {
        // Shrink smoothly towards the pin button on bottom-left; pin starts glowing
        container.classList.add('roxx-suggestions-hidden');
        attachBtns.forEach(btn => {
          btn.classList.add('roxx-pin-folded');
          btn.setAttribute('title', 'Show suggestions');
          btn.setAttribute('aria-label', 'Show suggestions');
        });
        try { sessionStorage.setItem('ezone_roxx_suggestions_hidden', 'true'); } catch(err) {}
      }
    };

    window.handleRoxxInputTyping = function() {
      const input = document.getElementById('roxx-chat-input-field');
      const container = document.getElementById('roxx-chat-suggestions');
      const attachBtns = document.querySelectorAll('.roxx-attach-btn');
      if (!input || !container) return;

      const hasText = input.value.trim().length > 0;
      if (hasText) {
        // Customer started typing: automatically fold suggestions into pin with smooth animation
        if (!container.classList.contains('roxx-suggestions-hidden')) {
          container.classList.add('roxx-suggestions-hidden');
          attachBtns.forEach(btn => {
            btn.classList.add('roxx-pin-folded');
            btn.setAttribute('title', 'Show suggestions');
            btn.setAttribute('aria-label', 'Show suggestions');
          });
          try { sessionStorage.setItem('ezone_roxx_suggestions_hidden', 'true'); } catch(err) {}
        }
      }
    };

    function attachRoxxInputListeners() {
      const input = document.getElementById('roxx-chat-input-field');
      if (input && !input._roxxTypingBound) {
        input._roxxTypingBound = true;
        input.addEventListener('input', function() {
          if (typeof window.handleRoxxInputTyping === 'function') {
            window.handleRoxxInputTyping();
          }
        });
      }
    }
    window.attachRoxxInputListeners = attachRoxxInputListeners;

    function isHomePage() {
      const p = (window.location.pathname || '').toLowerCase();
      return p === '/' || p === '' || p.endsWith('/index.html') || p.endsWith('/index');
    }

    window.toggleRoxxChat = function(shouldOpen) {
      const widget = document.getElementById('roxx-ai-widget');
      if (widget && widget._justDragged) {
        return;
      }

      if (isHomePage() && shouldOpen !== false) {
        window.location.href = 'rox-ai.html';
        return;
      }

      if (!widget) return;

      const isCurrentlyExpanded = widget.classList.contains('roxx-expanded-mode');
      const open = typeof shouldOpen === 'boolean' ? shouldOpen : !isCurrentlyExpanded;

      if (open) {
        // Save custom dragged pill position before expanding to standard docked mode
        if (widget.style.left && widget.style.left !== 'auto') {
          widget._savedPillLeft = widget.style.left;
          widget._savedPillTop = widget.style.top;
        }
        widget.style.left = '';
        widget.style.top = '';
        widget.style.right = '';
        widget.style.bottom = '';

        initRoxxChatMessages();
        widget.classList.remove('roxx-pill-mode');
        widget.classList.add('roxx-expanded-mode');
        setRoxWidgetOpenState(true);
        
        const input = document.getElementById('roxx-chat-input-field');
        if (input) {
          setTimeout(() => input.focus(), 250);
        }

        scrollRoxContainerToBottom();
        // Automatic voice welcome stopped
      } else {
        widget.classList.remove('roxx-expanded-mode');
        widget.classList.add('roxx-pill-mode');
        setRoxWidgetOpenState(false);

        // Restore custom dragged pill position
        if (widget._savedPillLeft && widget._savedPillTop) {
          widget.style.left = widget._savedPillLeft;
          widget.style.top = widget._savedPillTop;
          widget.style.right = 'auto';
          widget.style.bottom = 'auto';
        }

        if (currentSplashAudio) {
          try { currentSplashAudio.pause(); } catch(e){}
          currentSplashAudio = null;
        }
        if ('speechSynthesis' in window) {
          try { window.speechSynthesis.cancel(); } catch(e){}
        }
      }
    };

    window.openRoxCustomerChat = function() {
      if (isHomePage()) {
        window.location.href = 'rox-ai.html';
        return;
      }
      window.toggleRoxxChat(true);
    };

    window.toggleRoxxSound = function(event) {
      if (event) event.stopPropagation();
      roxxSoundEnabled = !roxxSoundEnabled;
      const btn = document.getElementById('roxx-sound-toggle-btn');
      const icon = document.getElementById('roxx-sound-icon');
      if (btn && icon) {
        if (roxxSoundEnabled) {
          btn.classList.add('active-sound');
          icon.className = 'fas fa-volume-up';
          btn.title = 'Sound Enabled';
        } else {
          btn.classList.remove('active-sound');
          icon.className = 'fas fa-volume-mute';
          btn.title = 'Sound Muted';
          if (currentSplashAudio) { try { currentSplashAudio.pause(); } catch(e){} }
          if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        }
      }
    };

    window.clearRoxxChat = function(event) {
      if (event) event.stopPropagation();
      // Stop any active Listen playback cleanly
      if (currentSplashAudio) { try { currentSplashAudio.pause(); } catch(e){} currentSplashAudio = null; }
      if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch(e){} }
      document.querySelectorAll('.roxx-listen-btn').forEach(btn => {
        btn.classList.remove('roxx-listen-active');
        const ic = btn.querySelector('i');
        if (ic) ic.className = 'fas fa-volume-up';
        const lb = btn.querySelector('span');
        if (lb) lb.textContent = 'Listen';
      });
      roxIsProcessing = false;
      setRoxSendingState(false);
      roxViewProductsOffset = 0;
      roxChatHistory = [];
      try {
        localStorage.removeItem(ROX_STORAGE_MSGS);
        localStorage.removeItem(ROX_STORAGE_HIST);
        localStorage.removeItem(ROX_STORAGE_DRAFT);
      } catch(e) {}
      const container = document.getElementById('roxx-chat-msg-container');
      if (container) {
        container.innerHTML = '';
        if (typeof window.initProductRoxMessages === 'function' && (window.currentProduct || document.getElementById('roxx-active-product-banner'))) {
          window.initProductRoxMessages();
        } else {
          const greetingText = getInitialGreeting(currentChatLanguage || normalizeLang());
          const greetDiv = createMessageElement(greetingText, false, true);
          container.appendChild(greetDiv);
          saveRoxMessagesToStorage([{
            text: greetingText,
            isUser: false,
            html: true,
            timestamp: Date.now()
          }]);
        }
      }
      if (typeof window.updateProductSuggestionChips === 'function' && (window.currentProduct || document.getElementById('roxx-active-product-banner'))) {
        window.updateProductSuggestionChips();
      }
      const input = document.getElementById('roxx-chat-input-field');
      if (input) input.value = '';
      if (typeof handleRoxxInputTyping === 'function') handleRoxxInputTyping();
    };

    function showTypingIndicator() {
      const container = document.getElementById('roxx-chat-msg-container');
      if (!container) return null;
      removeTypingIndicator();
      const row = document.createElement('div');
      row.className = 'roxx-msg-row roxx-msg-row-ai roxx-typing-row';
      row.id = 'roxx-active-typing-indicator';
      row.innerHTML = `
        <div class="roxx-msg-avatar roxx-msg-avatar-ai" title="Rox AI">
          <img src="images/rox-ai-robot-light.jpg" alt="Rox AI" class="roxx-robot-light" onerror="this.onerror=null; this.src='images/rox-ai-logo.png';">
          <img src="images/rox-ai-robot.jpg" alt="Rox AI" class="roxx-robot-dark" onerror="this.onerror=null; this.src='images/rox-ai-logo.png';">
        </div>
        <div class="roxx-typing-bubble">
          <span class="roxx-typing-dot"></span>
          <span class="roxx-typing-dot"></span>
          <span class="roxx-typing-dot"></span>
        </div>`;
      container.appendChild(row);
      scrollRoxContainerToBottom();
      return row;
    }

    function removeTypingIndicator() {
      const ind = document.getElementById('roxx-active-typing-indicator');
      if (ind) ind.remove();
    }

    function addRoxxMessage(text, isUser = false, html = false) {
      removeTypingIndicator();
      const container = document.getElementById('roxx-chat-msg-container');
      if (!container) return;
      const div = createMessageElement(text, isUser, html);
      container.appendChild(div);
      scrollRoxContainerToBottom();
      appendSavedRoxMessage(text, isUser, html);
    }
    window.addRoxxMessage = addRoxxMessage;

    window.speakRoxMessage = function(buttonEl, event) {
      if (event) event.stopPropagation();
      const msgDiv = buttonEl.closest('.roxx-msg');
      if (!msgDiv) return;
      const clone = msgDiv.cloneNode(true);
      const acts = clone.querySelector('.roxx-msg-actions');
      if (acts) acts.remove();
      const textToSpeak = clone.textContent.trim();
      if (!textToSpeak) return;

      const icon = buttonEl.querySelector('i');
      const label = buttonEl.querySelector('span');
      const isSpeakingThis = buttonEl.classList.contains('roxx-listen-active');

      if (isSpeakingThis || currentSplashAudio || (window.speechSynthesis && window.speechSynthesis.speaking)) {
        if (currentSplashAudio) { try { currentSplashAudio.pause(); } catch(e){} currentSplashAudio = null; }
        if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch(e){} }
        document.querySelectorAll('.roxx-listen-btn').forEach(btn => {
          btn.classList.remove('roxx-listen-active');
          const ic = btn.querySelector('i');
          if (ic) ic.className = 'fas fa-volume-up';
          const lb = btn.querySelector('span');
          if (lb) lb.textContent = 'Listen';
        });
        if (isSpeakingThis) return;
      }

      buttonEl.classList.add('roxx-listen-active');
      if (icon) icon.className = 'fas fa-stop';
      if (label) label.textContent = 'Stop';

      const resetBtn = () => {
        buttonEl.classList.remove('roxx-listen-active');
        if (icon) icon.className = 'fas fa-volume-up';
        if (label) label.textContent = 'Listen';
      };

      const spoke = speakRox(textToSpeak, normalizeLang());
      if (!spoke) {
        resetBtn();
      } else {
        if (currentSplashAudio) {
          currentSplashAudio.addEventListener('ended', resetBtn, { once: true });
          currentSplashAudio.addEventListener('error', resetBtn, { once: true });
        }
      }
    };

    // Direct Add to Cart from Chat
    window.addRoxxProductToCartFromChat = function(productId, event) {
      if (event) event.stopPropagation();
      const p = getRoxProductById(productId);
      const stockMeta = getRoxStockMeta(p);
      if (stockMeta.tracked && stockMeta.qty === 0) {
        const lang = normalizeLang();
        const oosMsg = lang === 'bn'
          ? `⚠️ <strong>${escapeHtml(p ? p.name : 'Product')}</strong> বর্তমানে স্টকে নেই।`
          : (lang === 'hi' ? `⚠️ <strong>${escapeHtml(p ? p.name : 'Product')}</strong> अभी स्टॉक में नहीं है।` : `⚠️ <strong>${escapeHtml(p ? p.name : 'Product')}</strong> is currently Out of stock.`);
        addRoxxMessage(oosMsg, false, true);
        return;
      }
      if (stockMeta.tracked && stockMeta.qty !== null) {
        try {
          const rawCart = localStorage.getItem('ezone_cart');
          const parsedCart = rawCart ? JSON.parse(rawCart) : [];
          const existing = Array.isArray(parsedCart) ? parsedCart.find(c => c && c.id === productId) : null;
          const curQty = existing ? (Number(existing.quantity || existing.qty || 1)) : 0;
          if (curQty >= stockMeta.qty) {
            addRoxxMessage(`⚠️ Maximum available stock (${stockMeta.qty}) for <strong>${escapeHtml(p ? p.name : 'Product')}</strong> is already in your cart.`, false, true);
            return;
          }
        } catch (e) {}
      }
      if (typeof window.addToCart === 'function') {
        window.addToCart(productId);
        const pName = p ? escapeHtml(p.name) : 'Product';
        const lang = normalizeLang();
        const msg = lang === 'bn' 
          ? '✅ <strong>' + pName + '</strong> আপনার শপিং কার্টে যুক্ত হয়েছে!'
          : (lang === 'hi' ? '✅ <strong>' + pName + '</strong> आपके शॉपिंग कार्ट में जोड़ दिया गया है!' : '✅ <strong>' + pName + '</strong> has been added to your shopping cart!');
        addRoxxMessage(msg, false, true);
      }
    };

    // Open Product specs / details from chat
    window.openRoxProductFromChat = function(productId, event) {
      if (event && event.stopPropagation) event.stopPropagation();
      if (!productId) return;

      // If we are already on product.html for this exact product, close chat and scroll to specs
      if (typeof currentProduct !== 'undefined' && currentProduct && currentProduct.id === productId) {
        if (typeof toggleRoxxChat === 'function') {
          toggleRoxxChat(false);
        }
        const specsEl = document.getElementById('tech-specs-table') || document.getElementById('product-main-image');
        if (specsEl) {
          specsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      // If in-page modal exists and is supported (e.g. index.html with #rox-product-modal)
      if (document.getElementById('rox-product-modal') && typeof window.openRoxProduct === 'function') {
        window.openRoxProduct(productId);
        return;
      }

      // Universal destination: product.html with specs and details
      window.location.href = 'product.html?id=' + encodeURIComponent(productId);
    };

    if (typeof window.openRoxProduct !== 'function') {
      window.openRoxProduct = function(productId) {
        if (!productId) return;
        window.location.href = 'product.html?id=' + encodeURIComponent(productId);
      };
    }

    // Ask about a specific product directly in chat
    window.openRoxChatWithProduct = function(productId) {
      if (isHomePage()) {
        window.location.href = 'rox-ai.html?productId=' + encodeURIComponent(productId);
        return;
      }
      window.toggleRoxxChat(true);
      const p = typeof products !== 'undefined' ? products.find(x => x.id === productId) : null;
      if (!p) return;
      const query = p.name + ' - এর সুবিধা, দাম এবং বিবরণ বিস্তারিত বলুন';
      const input = document.getElementById('roxx-chat-input-field');
      if (input) input.value = query;
      processRoxxQuery(query);
    };

    // Voice Input Recognition
    let roxxSpeechRec = null;
    let roxxIsListening = false;

    window.startRoxVoiceInput = function(event) {
      if (event) event.stopPropagation();
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      const micBtn = document.getElementById('roxx-chat-mic-btn');

      if (!SpeechRec) {
        alert('Voice recognition is not supported in this browser. Please type your message.');
        return;
      }

      if (roxxIsListening && roxxSpeechRec) {
        try { roxxSpeechRec.stop(); } catch(e) {}
        roxxIsListening = false;
        if (micBtn) micBtn.classList.remove('listening');
        return;
      }

      const lang = normalizeLang();
      roxxSpeechRec = new SpeechRec();
      roxxSpeechRec.lang = lang === 'bn' ? 'bn-IN' : (lang === 'hi' ? 'hi-IN' : 'en-IN');
      roxxSpeechRec.interimResults = false;
      roxxSpeechRec.maxAlternatives = 1;

      roxxSpeechRec.onstart = function() {
        roxxIsListening = true;
        if (micBtn) micBtn.classList.add('listening');
      };

      roxxSpeechRec.onresult = function(e) {
        const transcript = e.results[0][0].transcript;
        const input = document.getElementById('roxx-chat-input-field');
        if (input) input.value = transcript;
        processRoxxQuery(transcript);
      };

      roxxSpeechRec.onerror = function() {
        roxxIsListening = false;
        if (micBtn) micBtn.classList.remove('listening');
      };

      roxxSpeechRec.onend = function() {
        roxxIsListening = false;
        if (micBtn) micBtn.classList.remove('listening');
      };

      try {
        roxxSpeechRec.start();
      } catch (err) {
        roxxIsListening = false;
        if (micBtn) micBtn.classList.remove('listening');
      }
    };

    window.handleRoxxChipClick = function(buttonEl) {
      const query = buttonEl.getAttribute('data-query') || buttonEl.textContent.trim();
      const input = document.getElementById('roxx-chat-input-field');
      if (input) input.value = '';
      saveRoxDraftToStorage('');
      if (typeof handleRoxxInputTyping === 'function') handleRoxxInputTyping();
      processRoxxQuery(query);
    };

    window.handleRoxxSubmit = function(e) {
      if (e) e.preventDefault();
      const input = document.getElementById('roxx-chat-input-field');
      if (!input) return;
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      saveRoxDraftToStorage('');
      if (typeof handleRoxxInputTyping === 'function') handleRoxxInputTyping();
      processRoxxQuery(text);
    };

    /* HTML Sanitizer Helper (XSS Protection) */
    function escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    /* ================================================================
       AUTHORITATIVE PRODUCT & INVENTORY HELPERS (NO STATIC DUPLICATES)
       ================================================================ */
    const ROX_SPELLING_SYNONYMS = {
      cabiles: 'cables', cable: 'cables', taar: 'wire', wires: 'wire',
      accesories: 'accessories', accessory: 'accessories',
      swich: 'switch', swiches: 'switch', switches: 'switch',
      soket: 'socket', sockets: 'socket',
      bulbs: 'bulb', tubelight: 'tube', tubes: 'tube',
      pankha: 'fan', fans: 'fan',
      breaker: 'mcb', breakers: 'mcb', mcbs: 'mcb',
      gangbox: 'gang', conseal: 'concealed', moduler: 'modular',
      led: 'light', lights: 'light', lamp: 'light', lamps: 'light'
    };

    const ROX_STOP_WORDS = new Set([
      'do', 'you', 'have', 'in', 'stock', 'and', 'what', 'is', 'the', 'price',
      'available', 'availability', 'please', 'show', 'me', 'for', 'of', 'a', 'an',
      'how', 'much', 'cost', 'rate', 'left', 'piece', 'pieces', 'pcs', 'tell',
      'about', 'buy', 'want', 'need', 'find', 'get', 'can', 'i', 'check', 'are',
      'there', 'any', 'with', 'this', 'that', 'currently', 'now', 'your', 'store'
    ]);

    function getRoxLocalStorefrontCatalog() {
      if (typeof window !== 'undefined' && Array.isArray(window.products) && window.products.length > 0) {
        return window.products;
      }
      if (typeof products !== 'undefined' && Array.isArray(products) && products.length > 0) {
        return products;
      }
      if (typeof window !== 'undefined' && Array.isArray(window.originalProducts) && window.originalProducts.length > 0) {
        return window.originalProducts;
      }
      if (typeof originalProducts !== 'undefined' && Array.isArray(originalProducts) && originalProducts.length > 0) {
        return originalProducts;
      }
      return [];
    }

    async function fetchRoxAuthoritativeCatalog() {
      const localList = getRoxLocalStorefrontCatalog();
      try {
        const res = await fetch('/api/products', { method: 'GET', cache: 'no-store' });
        if (res.ok) {
          const payload = await res.json();
          const apiList = Array.isArray(payload) ? payload : (Array.isArray(payload && payload.products) ? payload.products : null);
          if (apiList && apiList.length > 0) {
            window.__roxLatestCatalogMap = Object.create(null);
            apiList.forEach(item => { if (item && item.id) window.__roxLatestCatalogMap[item.id] = item; });
            return apiList;
          }
        }
      } catch (e) {
        // Static/local storefront mode without /api/products endpoint
      }
      window.__roxLatestCatalogMap = Object.create(null);
      localList.forEach(item => { if (item && item.id) window.__roxLatestCatalogMap[item.id] = item; });
      return localList;
    }

    function getRoxProductById(productId) {
      const cleanId = String(productId || '').trim();
      if (!cleanId) return null;
      if (typeof window !== 'undefined' && window.__roxLatestCatalogMap && window.__roxLatestCatalogMap[cleanId]) {
        return window.__roxLatestCatalogMap[cleanId];
      }
      const list = getRoxLocalStorefrontCatalog();
      return list.find(x => x && x.id === cleanId) || null;
    }

    function getRoxStockMeta(product) {
      if (!product) return { tracked: false, qty: null, status: 'updating', label: 'Stock availability is being updated' };
      const raw = (product.available_quantity !== undefined && product.available_quantity !== null && product.available_quantity !== '')
        ? product.available_quantity
        : ((product.quantity !== undefined && product.quantity !== null && product.quantity !== '')
          ? product.quantity
          : ((product.stock !== undefined && product.stock !== null && product.stock !== '') ? product.stock : null));

      if (raw !== null && Number.isFinite(Number(raw))) {
        const qty = Math.max(0, Math.floor(Number(raw)));
        if (qty === 0) {
          return { tracked: true, qty: 0, status: 'out_of_stock', label: 'Out of stock' };
        }
        if (qty <= 10) {
          return {
            tracked: true,
            qty: qty,
            status: 'low_stock',
            label: `Only ${qty} left`
          };
        }
        return { tracked: true, qty: qty, status: 'available', label: 'Available' };
      }
      return { tracked: false, qty: null, status: 'updating', label: 'Stock availability is being updated' };
    }

    function normalizeRoxSearchTokens(text) {
      const cleaned = String(text || '').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ');
      return cleaned.split(/\s+/).filter(Boolean).map(tok => ROX_SPELLING_SYNONYMS[tok] || tok);
    }

    function isOneEditOrPrefixMatch(a, b) {
      if (!a || !b || a.length < 4 || b.length < 4) return false;
      if (b.startsWith(a) || a.startsWith(b)) return true;
      if (Math.abs(a.length - b.length) > 1) return false;
      let i = 0, j = 0, diffs = 0;
      while (i < a.length && j < b.length) {
        if (a[i] === b[j]) { i++; j++; }
        else {
          diffs++;
          if (diffs > 1) return false;
          if (a.length > b.length) i++;
          else if (b.length > a.length) j++;
          else { i++; j++; }
        }
      }
      return true;
    }

    function searchRoxAuthoritativeProducts(queryText, catalogList) {
      const pList = Array.isArray(catalogList) && catalogList.length > 0 ? catalogList : getRoxLocalStorefrontCatalog();
      if (pList.length === 0) return { matches: [], suggestions: [] };

      const rawQ = String(queryText || '').trim().toLowerCase();
      const allTokens = normalizeRoxSearchTokens(rawQ);
      const qTokens = allTokens.filter(t => t.length >= 2 && !ROX_STOP_WORDS.has(t));
      const effectiveTokens = qTokens.length > 0 ? qTokens : allTokens.filter(t => t.length >= 2);
      const cleanPhrase = effectiveTokens.join(' ');

      if (effectiveTokens.length === 0 && !rawQ) {
        return { matches: [], suggestions: pList.slice(0, 4) };
      }

      const scored = [];
      for (let idx = 0; idx < pList.length; idx++) {
        const p = pList[idx];
        if (!p) continue;
        const idL = String(p.id || '').toLowerCase();
        const nameL = String(p.name || '').toLowerCase();
        const brandL = String(p.brand || '').toLowerCase();
        const catL = String(p.category || '').toLowerCase();
        const specL = String(p.spec || p.details || '').toLowerCase();
        const haystackTokens = normalizeRoxSearchTokens(`${idL} ${nameL} ${brandL} ${catL}`);

        let score = 0;
        let matchedTokens = 0;

        if (idL && (rawQ === idL || effectiveTokens.includes(idL))) {
          score += 1000;
        }
        if (cleanPhrase && nameL.includes(cleanPhrase)) {
          score += 250;
        }
        if (cleanPhrase && (brandL === cleanPhrase || catL === cleanPhrase)) {
          score += 120;
        }

        for (const tok of effectiveTokens) {
          if (idL === tok || idL.includes(tok)) { score += 60; matchedTokens++; continue; }
          if (nameL.includes(tok)) { score += 50; matchedTokens++; continue; }
          if (brandL.includes(tok)) { score += 40; matchedTokens++; continue; }
          if (catL.includes(tok)) { score += 30; matchedTokens++; continue; }
          if (specL.includes(tok)) { score += 15; matchedTokens++; continue; }
          if (haystackTokens.some(ht => isOneEditOrPrefixMatch(tok, ht))) {
            score += 20;
            matchedTokens++;
          }
        }

        if (effectiveTokens.length > 1 && matchedTokens === effectiveTokens.length) {
          score += 150;
        }

        if (score > 0) {
          scored.push({ product: p, score, matchedTokens });
        }
      }

      scored.sort((a, b) => b.score - a.score || b.matchedTokens - a.matchedTokens);

      // Require strong match if multi-word query, or return best suggestions
      const strongThreshold = effectiveTokens.length >= 2 ? 60 : 25;
      const matches = scored.filter(s => s.score >= strongThreshold).map(s => s.product);
      const suggestions = scored.length > 0
        ? scored.slice(0, 4).map(s => s.product)
        : pList.slice(0, 4);

      return { matches, suggestions };
    }

    const ROX_CATEGORY_DISPLAY_MAP = {
      'wires and cabiles': 'Wires and Cables',
      'lights and decoratives light': 'Decorative Lights',
      'accesories': 'Accessories',
      'electrical accessories': 'Electrical Accessories',
      'switch and sockets': 'Switch & Sockets',
      'modular plates': 'Modular Plates',
      'pvc plastic items': 'PVC & Plastic Items',
      'wiring items': 'Wiring & Tapes',
      'gi boxes': 'GI Boxes',
      'zip tie': 'Zip Tie',
      'screw and nuts': 'Screw & Nuts',
      'fans': 'Fans',
      'appliances': 'Appliances'
    };

    function formatRoxCategoryLabel(rawCat) {
      const s = String(rawCat || '').trim();
      if (!s) return 'Electrical';
      const mapped = ROX_CATEGORY_DISPLAY_MAP[s.toLowerCase()];
      if (mapped) return mapped;
      return s;
    }

    function getRoxNeutralPlaceholderHtml() {
      return `<div class="roxx-neutral-placeholder" style="width:100%;height:100%;min-height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#f1f5f9;color:#64748b;border-radius:10px;padding:8px;text-align:center;">
        <i class="fas fa-box-open" style="font-size:22px;margin-bottom:4px;opacity:0.7;"></i>
        <span style="font-size:10px;font-weight:700;letter-spacing:0.02em;">Product Image</span>
      </div>`;
    }

    window.handleRoxProductImgError = function(imgEl, productId, failedPath) {
      console.warn('[Rox AI] Missing product image:', failedPath || (imgEl && imgEl.getAttribute('src')), 'for product:', productId);
      if (!imgEl || !imgEl.parentElement) return;
      const parent = imgEl.parentElement;
      imgEl.remove();
      if (!parent.querySelector('.roxx-neutral-placeholder')) {
        parent.insertAdjacentHTML('beforeend', getRoxNeutralPlaceholderHtml());
      }
    };

    /* Build Compact Catalog Summary for Server Context from Authoritative Storefront/API Data */
    function buildRoxCatalogSummary(queryText = '', catalogList = null) {
      const pList = Array.isArray(catalogList) && catalogList.length > 0 ? catalogList : getRoxLocalStorefrontCatalog();
      if (pList.length === 0) return "";

      const { matches, suggestions } = searchRoxAuthoritativeProducts(queryText, pList);
      const contextItems = (matches.length > 0 ? matches : suggestions).slice(0, 8);

      return contextItems.map(rawItem => {
        const p = (typeof window.normalizeProduct === 'function') ? window.normalizeProduct({ ...rawItem }) : rawItem;
        const stockMeta = getRoxStockMeta(p);
        const stockInfo = stockMeta.tracked
          ? `Stock Qty: ${stockMeta.qty} (${stockMeta.label})`
          : `Stock Qty: updating (${stockMeta.label})`;
        const hasMrp = Number.isFinite(Number(p.originalPrice)) && Number(p.originalPrice) > Number(p.price);
        const mrpInfo = hasMrp ? ` | MRP: ₹${p.originalPrice}` : '';
        const cleanCat = formatRoxCategoryLabel(p.category);
        return `- [ID:${p.id}] ${p.name} | Brand: ${p.brand || 'E-ZONE'} | Category: ${cleanCat} | Price: ₹${p.price}${mrpInfo} | ${stockInfo} | Link: product.html?id=${p.id}`;
      }).join('\n');
    }

    /* Safe Render Product Card HTML from Authoritative Product ID (Sanitized against XSS) */
    function renderRoxProductCardHtml(productId) {
      const cleanId = String(productId || '').trim();
      const rawProd = getRoxProductById(cleanId);
      if (!rawProd) return '';
      const p = (typeof window.normalizeProduct === 'function') ? window.normalizeProduct({ ...rawProd }) : rawProd;

      const sellingPrice = Number(p.selling_price ?? p.price) || 0;
      const rawMrp = Number(p.mrp_price ?? p.originalPrice);
      const hasMrp = Number.isFinite(rawMrp) && rawMrp > 0 && rawMrp > sellingPrice;
      const mrp = hasMrp ? rawMrp : null;
      const discount = hasMrp ? Math.round(((mrp - sellingPrice) / mrp) * 100) : 0;
      const showDiscount = hasMrp && discount > 0;

      const stockMeta = getRoxStockMeta(p);
      const isOutOfStock = stockMeta.status === 'out_of_stock';
      const isLowStock = stockMeta.status === 'low_stock';
      const isUpdatingStock = stockMeta.status === 'updating';
      const stockClass = isOutOfStock ? 'roxx-stock-out' : (isLowStock ? 'roxx-stock-low' : (isUpdatingStock ? 'roxx-stock-updating' : 'roxx-stock-available'));
      const stockBadgeText = stockMeta.label || 'Available';

      const safeId = escapeHtml(p.id);
      const safeName = escapeHtml(p.name);
      const safeBrand = escapeHtml(p.brand || 'E-ZONE');
      const safeCat = escapeHtml(formatRoxCategoryLabel(p.category));

      const isBrandAsset = (val) => (typeof window.isBrandingAssetPath === 'function')
        ? window.isBrandingAssetPath(val)
        : /(?:^|\/)(?:logo|favicon)\.(?:png|webp|ico|jpe?g|svg|avif)$/i.test(String(val || '').trim().toLowerCase().split('?')[0]);

      const rawCandidate = [
        p.image,
        p.image_url,
        Array.isArray(p.images) ? p.images[0] : '',
        (typeof window.getEmbeddedProductImage === 'function') ? window.getEmbeddedProductImage(p) : ''
      ].find(v => typeof v === 'string' && v.trim() && !isBrandAsset(v)) || '';

      const normalizedImg = (typeof window.normalizeProductImagePath === 'function')
        ? window.normalizeProductImagePath(rawCandidate)
        : String(rawCandidate || '').trim();
      const cleanImg = isBrandAsset(normalizedImg) ? '' : String(normalizedImg || '').trim();
      const safeImg = escapeHtml(cleanImg);

      if (!cleanImg) {
        console.warn('[Rox AI] Missing product image path on product record:', p.id);
      }

      const imgHtml = cleanImg
        ? `<img src="${safeImg}" alt="${safeName}" onerror="window.handleRoxProductImgError(this, '${safeId}', '${safeImg}')">`
        : getRoxNeutralPlaceholderHtml();

      const l = normalizeLang();
      const featuredLabel = (l === 'bn') ? 'ফিচার্ড' : ((l === 'hi') ? 'फीचर्ड' : 'Featured');
      const detailUrl = `product.html?id=${encodeURIComponent(p.id)}`;
      const cartBtnHtml = isOutOfStock
        ? ''
        : `<button type="button" class="roxx-product-card-add-btn" onclick="addRoxxProductToCartFromChat('${safeId}', event)" title="Add to Cart"><i class="fas fa-cart-plus"></i> Cart</button>`;

      return `
        <div class="roxx-product-card-preview">
          <div class="roxx-product-card-img" onclick="openRoxProductFromChat('${safeId}', event)" title="View Specs & Details">
            <span class="roxx-ad-pill-tag"><i class="fas fa-sparkles"></i> ${featuredLabel}</span>
            ${imgHtml}
          </div>
          <div class="roxx-product-card-details">
            <div class="roxx-product-card-brand">${safeBrand} • ${safeCat}</div>
            <div class="roxx-product-card-name" title="${safeName}" onclick="openRoxProductFromChat('${safeId}', event)">${safeName}</div>
            <div class="roxx-product-card-pricing">
              <span class="roxx-product-card-sale-price">₹${sellingPrice}</span>
              ${mrp !== null ? `<span class="roxx-product-card-mrp">₹${mrp}</span>` : ''}
              ${showDiscount ? `<span class="roxx-product-card-discount">${discount}% OFF</span>` : ''}
            </div>
            <div class="roxx-stock-status-row">
              <span class="roxx-product-stock-status ${stockClass}">${escapeHtml(stockBadgeText)}</span>
            </div>
          </div>
          <div class="roxx-product-card-btns">
            ${cartBtnHtml}
            <a href="${detailUrl}" class="roxx-product-card-action" title="View Product">
              <i class="fas fa-external-link-alt"></i> View
            </a>
            <button type="button" class="roxx-product-card-action" onclick="openRoxProductFromChat('${safeId}', event)" title="View Specs">
              <i class="fas fa-eye"></i> Specs
            </button>
            <button type="button" class="roxx-product-card-action roxx-share-btn" onclick="if(window.shareProduct) window.shareProduct('${safeId}', event)" title="Share Product">
              <i class="fas fa-share-alt"></i> Share
            </button>
          </div>
        </div>
      `.replace(/>\s+</g, '><').trim();
    }

    /* Safe Markdown to Rich HTML Formatter (Sanitized) */
    function formatMarkdownToHtml(md) {
      if (!md) return '';
      // Step 1: Escape raw input to neutralize XSS payloads
      let html = escapeHtml(md);

      // Step 2: Code blocks and inline code
      html = html.replace(/```([\s\S]*?)```/g, '<pre style="background:#0f172a;color:#38bdf8;padding:8px;border-radius:8px;font-size:11px;overflow-x:auto;"><code>$1</code></pre>');
      html = html.replace(/`([^`]+)`/g, '<code style="background:#e2e8f0;color:#0f766e;padding:1px 4px;border-radius:4px;font-size:11px;">$1</code>');

      // Step 3: Headers
      html = html.replace(/^### (.*$)/gim, '<h4 style="font-weight:800;color:#0f766e;margin-top:8px;margin-bottom:4px;font-size:13px;">$1</h4>');
      html = html.replace(/^## (.*$)/gim, '<h3 style="font-weight:800;color:#042f2e;margin-top:10px;margin-bottom:5px;font-size:13.5px;">$1</h3>');
      html = html.replace(/^# (.*$)/gim, '<h2 style="font-weight:900;color:#042f2e;margin-top:12px;margin-bottom:6px;font-size:14px;">$1</h2>');

      // Step 4: Horizontal rules
      html = html.replace(/^\s*[-*_]{3,}\s*$/gim, '<hr style="border:none;border-top:1px solid #cbd5e1;margin:8px 0;">');

      // Step 5: Bold and italic
      html = html.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
      html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      html = html.replace(/\*([^\*\n]+)\*/g, '<em>$1</em>');
      html = html.replace(/___(.*?)___/g, '<strong><em>$1</em></strong>');
      html = html.replace(/__(.*?)__/g, '<strong>$1</strong>');
      html = html.replace(/_([^\n_]+)_/g, '<em></em>');

      // Step 6: Tables
      const tableRegex = /\|(.+)\|\r?\n\|[-:\| ]+\|\r?\n((?:\|.*\|\r?\n?)*)/g;
      html = html.replace(tableRegex, function(match, headerLine, bodyLines) {
        const headers = headerLine.split('|').map(h => h.trim()).filter(h => h.length > 0);
        const rows = bodyLines.trim().split('\n').map(r => r.split('|').map(c => c.trim()).filter(c => c.length > 0));
        let tHtml = '<div style="overflow-x:auto;-webkit-overflow-scrolling:touch;margin:8px 0;max-width:100%;"><table style="min-width:320px;width:100%;border-collapse:collapse;font-size:11px;background:#ffffff;border:1px solid #ccfbf1;border-radius:8px;overflow:hidden;">';
        tHtml += '<thead style="background:#0f766e;color:#ffffff;"><tr>';
        headers.forEach(h => { tHtml += `<th style="padding:6px 10px;text-align:left;font-weight:700;">${h}</th>`; });
        tHtml += '</tr></thead><tbody>';
        rows.forEach((row, i) => {
          tHtml += `<tr style="background:${i % 2 === 0 ? '#f0fdfa' : '#ffffff'};border-bottom:1px solid #e2e8f0;">`;
          row.forEach(cell => { tHtml += `<td style="padding:6px 10px;line-height:1.4;">${cell}</td>`; });
          tHtml += '</tr>';
        });
        tHtml += '</tbody></table></div>';
        return tHtml;
      });

      // Step 6.5: Isolate product tags to clean standalone blocks so they never get trapped in <li> or <ul>
      html = html.replace(/^[ \t]*[-*+•]?\s*(\[\[PRODUCT:[^\]]+\]\])/gim, '\n\n$1\n\n');
      html = html.replace(/([^\n])\s*(\[\[PRODUCT:[^\]]+\]\])/g, '$1\n\n$2\n\n');

      // Step 7: Bullet and numbered lists
      html = html.replace(/(?:^[ \t]*[-*+•]\s+[^\n]+(?:\r?\n|$))+/gm, function(listBlock) {
        const items = listBlock.trim().split(/\r?\n/).map(line => {
          const content = line.replace(/^[ \t]*[-*+•]\s+/, '').trim();
          return `<li style="margin-left:14px;list-style-type:disc;margin-bottom:3px;line-height:1.45;">${content}</li>`;
        }).join('');
        return `<ul style="margin:6px 0;padding-left:4px;">${items}</ul>`;
      });

      html = html.replace(/(?:^[ \t]*\d+\.\s+[^\n]+(?:\r?\n|$))+/gm, function(listBlock) {
        const items = listBlock.trim().split(/\r?\n/).map(line => {
          const content = line.replace(/^[ \t]*\d+\.\s+/, '').trim();
          return `<li style="margin-left:14px;margin-bottom:3px;line-height:1.45;">${content}</li>`;
        }).join('');
        return `<ol style="margin:6px 0;padding-left:4px;">${items}</ol>`;
      });

      // Step 8: Clean up stray asterisks
      html = html.replace(/\s\*\s/g, ' ');
      html = html.replace(/(^|\n)\*\s/g, '$1');

      // Step 9: Newlines to line breaks BEFORE expanding product cards
      html = html.replace(/\n\n+/g, '<div style="height:6px;"></div>');
      html = html.replace(/\n/g, '<br>');

      // Step 10: Replace product tags [[PRODUCT:id]] with interactive cards
      html = html.replace(/\[\[PRODUCT:(?:ID:)?([^\]]+)\]\]/gi, function(m, pId) {
        return renderRoxProductCardHtml(pId.trim());
      });

      return html;
    }

    /* Electrical Room Wire Calculation Engine */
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
        return `⚡ **${length}x${width} ফুট (${area} বর্গফুট) রুমের সম্পূর্ণ ওয়্যারিং ও তারের হিসাব:**

একটি আদর্শ ${length}x${width} ফুট ঘরের জন্য প্রয়োজনীয় তারের মাপ ও হিসাব নিচে দেওয়া হলো:

• **১.০ sq mm তার (লাইট ও ফ্যান সার্কিট):**
  - লোড: ১টি সিলিং ফ্যান + ৩-৪টি LED লাইট/স্পটলাইট
  - মোট দৈর্ঘ্য: আনুমানিক **${lightMeters} মিটার**
  - প্রয়োজনীয় কয়েল: **${lightCoils} কয়েল (৯০ মিটার)** [সুপারিশ: Finolex বা Polycab FR]

• **১.৫ sq mm তার (সাধারণ সকেট ও প্লাগ পয়েন্ট):**
  - লোড: মোবাইল চার্জার, টিভি, ল্যাপটপ, বেডসাইড সুইচবোর্ড
  - মোট দৈর্ঘ্য: আনুমানিক **${socketMeters} মিটার**
  - প্রয়োজনীয় কয়েল: **${socketCoils} কয়েল (৯০ মিটার)** [Polycab বা Havells]

• **২.৫ sq mm তার (হেভি পাওয়ার পয়েন্ট - ১৬A):**
  - লোড: গিজার, রুম হিটার, আয়রন বা ওয়াশিং মেশিন
  - মোট দৈর্ঘ্য: আনুমানিক **${powerMeters} মিটার** (DB বক্স থেকে সরাসরি লাইন)
  - প্রয়োজনীয় কয়েল: **${powerCoils} কয়েল (৯০ মিটার)**

• **৪.০ sq mm তার (১.৫/২ টন ইনভার্টার AC থাকলে):**
  - লোড: ডেডিকেটেড AC পাওয়ার লাইন
  - মোট দৈর্ঘ্য: আনুমানিক **${acMeters} মিটার** (কোনো জোড়া ছাড়া সরাসরি DB থেকে)

• **০.৭৫ / ১.০ sq mm সবুজ তার (আর্থিং/গ্রাউন্ডিং):**
  - সমস্ত সকেটের সুরক্ষা ও শক প্রতিরোধে: আনুমানিক **${earthMeters} মিটার** (১টি কয়েল)

• **প্রয়োজনীয় অ্যাক্সেসরিজ ও পাইপ:**
  - PVC রিজিড কন্ডুইট পাইপ (২০ মিমি/২৫ মিমি): **${conduitPipes}টি পাইপ** (প্রতিটি ১০ ফুট)
  - মডুলার সুইচবোর্ড: ১টি ৮-মডিউল (দরজার কাছে) + ১টি ৪-মডিউল (বেডের পাশে) + ১টি ২-মডিউল (AC/পাওয়ার)
  - MCB ব্রেকার: ১০A (লাইটের জন্য), ১৬A (পাওয়ারের জন্য), ২৫A (AC-র জন্য)
  - PVC ইনসুলেশন টেপ: ২-৩টি রোল

💡 **বিশেষ টিপস:** সবসময় ফ্লেম রিটার্ডেন্ট (FR) পিওর কপার তার ব্যবহার করুন। আমাদের E-ZONE স্টোরে Finolex ও Polycab-এর অরিজিনাল কয়েল সুলভ মূল্যে উপলব্ধ রয়েছে!` + `\n\n⚠️ **নিরাপত্তা ও সতর্কতা নির্দেশিকা:**\n• উপরের হিসাবটি শুধুমাত্র প্রাথমিক ধারণার জন্য দেওয়া হয়েছে।\n• বাস্তব ইনস্টলেশনের আগে সাইটের লোড, ভোল্টেজ ড্রপ ও পরিবেষ্টিত তাপমাত্রা অনুযায়ী অনুমোদিত ভারতীয় বিদ্যুৎ কোড (IS 732) মেনে একজন লাইসেন্সপ্রাপ্ত ইলেকট্রিশিয়ান দ্বারা সঠিক তারের মাপ পরীক্ষা করিয়ে নেওয়া আবশ্যক।\n• কোনো অবস্থাতেই মেইন লাইনে অনিরাপদ বা ওভারলোড সংযোগ করবেন না।`;
      } else if (lang === 'hi') {
        return `⚡ **${length}x${width} फीट (${area} वर्गफीट) कमरे के लिए पूरी वायरिंग व वायर की गणना:**

एक स्टैंडर्ड ${length}x${width} फीट कमरे के लिए आवश्यक वायर और सामग्री का पूरा विवरण:

• **1.0 sq mm वायर (लाइट व पंखा सर्किट):**
  - लोड: 1 सीलिंग फैन + 3-4 LED ट्यूब/बल्ब/स्पॉटलाइट
  - कुल लंबाई: लगभग **${lightMeters} मीटर**
  - आवश्यक कॉइल: **${lightCoils} कॉइल (90 मीटर)** [सुझाव: Finolex या Polycab FR]

• **1.5 sq mm वायर (नॉर्मल 6A सॉकेट व टीवी पॉइंट्स):**
  - लोड: टीवी, मोबाइल चार्जिंग, लैपटॉप, बेडसाइड स्विचबोर्ड
  - कुल लंबाई: लगभग **${socketMeters} मीटर**
  - आवश्यक कॉइल: **${socketCoils} कॉइल (90 मीटर)** [Polycab या Havells]

• **2.5 sq mm वायर (16A हैवी पावर प्लग):**
  - लोड: गीज़र, रूम हीटर, प्रेस, फ्रिज आदि
  - कुल लंबाई: लगभग **${powerMeters} मीटर** (DB बॉक्स से सीधी लाइन)
  - आवश्यक कॉइल: **${powerCoils} कॉइल (90 मीटर)**

• **4.0 sq mm वायर (1.5 / 2 टन Split AC के लिए):**
  - लोड: डेडिकेटेड AC सर्किट लाइन
  - कुल लंबाई: लगभग **${acMeters} मीटर** (बिना जोड़ के सीधे मेन DB से)

• **0.75 / 1.0 sq mm हरा वायर (अर्थिंग/ग्राउंडिंग):**
  - सुरक्षा और करंट से बचाव के लिए: लगभग **${earthMeters} मीटर** (1 कॉइल)

• **पाइप व अन्य सामग्री:**
  - PVC कंड्यूट पाइप (20mm/25mm): **${conduitPipes} पाइप** (प्रत्येक 10 फीट)
  - मॉड्यूलर स्विच बॉक्स: 1x 8-मॉड्यूल + 1x 4-मॉड्यूल + 1x 2-मॉड्यूल (AC)
  - MCB ब्रेकर: 10A (लाइट्स), 16A/20A (पावर), 25A (AC)
  - PVC इंसुलेशन टेप: 2-3 रोल

💡 **टिप:** हमेशा Flame Retardant (FR) शुद्ध कॉपर वायर का ही उपयोग करें। E-ZONE स्टोर पर Finolex और Polycab की 100% ओरिजिनल कॉइल्स उपलब्ध हैं!` + `\n\n⚠️ **सुरक्षा सूचना व डिस्क्लेमर:**\n• उपरोक्त गणना केवल एक अनुमानित मार्गदर्शिका है।\n• कमरे की वास्तविक वायरिंग और लोड के लिए भारतीय मानक (IS 732) के अनुसार किसी प्रमाणित इलेक्ट्रीशियन से ही जांच कराकर कार्य कराएं।\n• कभी भी असुरक्षित या ओवरलोडेड कनेक्शन न करें।`;
      } else {
        return `⚡ **Comprehensive Electrical Wiring Sizing for ${length}x${width} ft (${area} sq.ft) Room:**

Here is the exact electrical engineering wire breakdown for a standard ${length}x${width} ft room:

• **1.0 sq mm Wire (Lighting & Ceiling Fan Circuit):**
  - Loads: 1 Ceiling Fan + 3 to 4 LED lights/spotlights
  - Running Length: Approx. **${lightMeters} meters**
  - Bundles Needed: **${lightCoils} Coil (90 meters)** [Recommended: Finolex or Polycab FR]

• **1.5 sq mm Wire (General 6A Sockets & TV / Study Board):**
  - Loads: TV, Laptop, Mobile chargers, Table lamps, bedside outlets
  - Running Length: Approx. **${socketMeters} meters**
  - Bundles Needed: **${socketCoils} Coil (90 meters)** [Polycab or Havells FR]

• **2.5 sq mm Wire (16A Heavy Power Outlets):**
  - Loads: Geyser, Room heater, Iron, Microwave
  - Running Length: Approx. **${powerMeters} meters** (Dedicated home-run from DB box)
  - Bundles Needed: **${powerCoils} Coil (90 meters)**

• **4.0 sq mm Wire (For 1.5 Ton / 2 Ton Split AC):**
  - Loads: Dedicated AC isolator and compressor unit
  - Running Length: Approx. **${acMeters} meters** (Continuous run without inline joints)

• **0.75 / 1.0 sq mm Green Wire (Earth / Grounding):**
  - Shock prevention on all 3-pin outlets: Approx. **${earthMeters} meters** (1 Coil)

• **Conduit Pipes & Accessories:**
  - 20mm/25mm Rigid PVC Conduits: **${conduitPipes} pipes** (10 ft each)
  - Modular Metal GI Concealed Boxes: 1x 8-Module (entry) + 1x 4-Module (bed) + 1x 2-Module (AC)
  - MCB Breakers: 10A for lighting, 16A/20A for power outlets, 25A C-curve for AC
  - Insulation Black Tape: 2-3 rolls

💡 **Electrician Advice:** Always choose Flame Retardant (FR) multi-strand copper wires. Genuine Finolex and Polycab coils are in stock at E-ZONE with instant delivery!` + `\n\n⚠️ **Electrical Safety Disclaimer:**\n• The above wire and circuit sizing is strictly an estimation for planning.\n• Actual installation must be calculated, inspected, and executed by a certified licensed electrician in accordance with Indian Standards (IS 732 / NEC).\n• Never install undersized cables or dangerous bypasses on mains power.`;
      }
    }

    function recordAssistantHistory(content) {
      if (!content) return;
      const clean = (typeof cleanTextForSpeech === 'function') 
        ? cleanTextForSpeech(content) 
        : String(content).replace(/<[^>]*>/g, '').trim();
      roxChatHistory.push({ role: 'assistant', content: clean });
      if (roxChatHistory.length > 8) roxChatHistory.shift();
      saveRoxHistoryToStorage();
    }

    let roxIsProcessing = false;
    let lastRoxQueryText = '';
    let lastRoxQueryAt = 0;
    let roxViewProductsOffset = 0;

    function setRoxSendingState(isLoading) {
      const sendBtn = document.getElementById('roxx-chat-send-btn');
      if (!sendBtn) return;
      if (isLoading) {
        sendBtn.disabled = true;
        sendBtn.classList.add('roxx-sending');
        sendBtn.setAttribute('aria-busy', 'true');
        sendBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i>';
      } else {
        sendBtn.disabled = false;
        sendBtn.classList.remove('roxx-sending');
        sendBtn.removeAttribute('aria-busy');
        sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
      }
    }

    window.retryLastRoxxQuery = function(btnEl) {
      if (btnEl) btnEl.disabled = true;
      if (lastRoxQueryText) {
        processRoxxQuery(lastRoxQueryText, { isRetry: true });
      }
    };

    window.focusRoxSearchOrInput = function() {
      const searchEl = document.getElementById('search-input');
      if (searchEl) {
        searchEl.focus();
        searchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      const chatInput = document.getElementById('roxx-chat-input-field');
      if (chatInput) {
        chatInput.focus();
        chatInput.placeholder = 'Type a product name, brand, or ID...';
      }
    };

    function buildRoxViewProductsSelection(catalogList, offset = 0, limit = 4) {
      const seen = new Set();
      const available = [];
      for (const p of catalogList) {
        if (!p || !p.id || seen.has(p.id)) continue;
        seen.add(p.id);
        const meta = getRoxStockMeta(p);
        if (meta.tracked && meta.qty === 0) continue; // Exclude out-of-stock unless none available
        available.push(p);
      }
      // Pick diverse items across categories
      const picked = [];
      const usedCats = new Set();
      for (let i = offset; i < available.length && picked.length < limit; i++) {
        const cat = String(available[i].category || '').toLowerCase();
        if (!usedCats.has(cat)) {
          picked.push(available[i]);
          usedCats.add(cat);
        }
      }
      for (let i = offset; i < available.length && picked.length < limit; i++) {
        if (!picked.some(x => x.id === available[i].id)) {
          picked.push(available[i]);
        }
      }
      return { items: picked, totalAvailable: available.length, nextOffset: offset + picked.length };
    }

    window.loadMoreRoxViewProducts = async function(btnEl, nextOffset) {
      if (btnEl) {
        btnEl.disabled = true;
        btnEl.textContent = 'Loading...';
      }
      const catalog = await fetchRoxAuthoritativeCatalog();
      const start = Number.isFinite(Number(nextOffset)) ? Number(nextOffset) : roxViewProductsOffset;
      const { items, totalAvailable, nextOffset: newNext } = buildRoxViewProductsSelection(catalog, start, 4);
      roxViewProductsOffset = newNext >= totalAvailable ? 0 : newNext;

      if (items.length === 0) {
        addRoxxMessage('All available products have been shown. You can search for a specific item or browse the full catalog.', false, true);
        return;
      }
      let html = '<div style="font-weight:700;margin-bottom:6px;">Here are more products you may like:</div>';
      html += '<div style="display:flex;flex-direction:column;gap:8px;">';
      items.forEach(p => { html += renderRoxProductCardHtml(p.id); });
      html += '</div>';
      if (newNext < totalAvailable) {
        html += `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
          <button type="button" class="roxx-msg-action-btn" onclick="loadMoreRoxViewProducts(this, ${newNext})"><i class="fas fa-plus"></i> Show More</button>
          <button type="button" class="roxx-msg-action-btn" onclick="focusRoxSearchOrInput()"><i class="fas fa-search"></i> Search Products</button>
          <a href="index.html#products-section" class="roxx-msg-action-btn" style="text-decoration:none;"><i class="fas fa-th-large"></i> View All Products</a>
        </div>`;
      }
      addRoxxMessage(html, false, true);
    };

    function buildQuickActionResponse(queryText, catalogList, lang) {
      const q = String(queryText || '').trim().toLowerCase();

      // 1. View Products
      if (q === 'view products' || q === 'browse products') {
        const { items, totalAvailable, nextOffset } = buildRoxViewProductsSelection(catalogList, 0, 4);
        roxViewProductsOffset = nextOffset;
        if (items.length === 0) {
          return 'No in-stock products are currently available to display.';
        }
        const heading = lang === 'bn'
          ? 'এখানে কিছু জনপ্রিয় পণ্য রয়েছে যা আপনার পছন্দ হতে পারে:'
          : (lang === 'hi' ? 'यहाँ कुछ प्रोडक्ट्स हैं जो आपको पसंद आ सकते हैं:' : 'Here are some products you may like:');
        let html = `<div style="font-weight:700;margin-bottom:6px;">${heading}</div>`;
        html += '<div style="display:flex;flex-direction:column;gap:8px;">';
        items.forEach(p => { html += renderRoxProductCardHtml(p.id); });
        html += '</div>';
        html += `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
          ${nextOffset < totalAvailable ? `<button type="button" class="roxx-msg-action-btn" onclick="loadMoreRoxViewProducts(this, ${nextOffset})"><i class="fas fa-plus"></i> Show More</button>` : ''}
          <button type="button" class="roxx-msg-action-btn" onclick="focusRoxSearchOrInput()"><i class="fas fa-search"></i> Search Products</button>
          <a href="index.html#products-section" class="roxx-msg-action-btn" style="text-decoration:none;"><i class="fas fa-th-large"></i> View All Products</a>
        </div>`;
        return html;
      }

      // 2. Latest Offers
      if (q === 'latest offers' || q === 'offers') {
        const seen = new Set();
        const discounted = [];
        for (const p of catalogList) {
          if (!p || !p.id || seen.has(p.id)) continue;
          seen.add(p.id);
          const meta = getRoxStockMeta(p);
          if (meta.tracked && meta.qty === 0) continue;
          const price = Number(p.price) || 0;
          const mrp = Number(p.originalPrice);
          const hasMrpDisc = Number.isFinite(mrp) && mrp > price;
          const pct = hasMrpDisc
            ? Math.round(((mrp - price) / mrp) * 100)
            : (Number.isFinite(Number(p.discountPercent)) ? Math.round(Number(p.discountPercent)) : 0);
          if (pct > 0) {
            discounted.push({ product: p, pct });
          }
        }
        discounted.sort((a, b) => b.pct - a.pct);
        const topOffers = discounted.slice(0, 4).map(x => x.product);
        if (topOffers.length === 0) {
          return 'There are no active promotional discounts right now. You can still browse all available products.';
        }
        const heading = lang === 'bn'
          ? '🏷️ <strong>বর্তমান সেরা ডিসকাউন্ট অফারসমূহ:</strong>'
          : (lang === 'hi' ? '🏷️ <strong>वर्तमान सक्रिय छूट ऑफर्स:</strong>' : '🏷️ <strong>Active Store Discounts &amp; Offers:</strong>');
        let html = `<div style="margin-bottom:8px;">${heading}</div>`;
        html += '<div style="display:flex;flex-direction:column;gap:8px;">';
        topOffers.forEach(p => { html += renderRoxProductCardHtml(p.id); });
        html += '</div>';
        return html;
      }

      // 3. Order / Delivery (clean info, NO unrelated product cards)
      if (q === 'order / delivery' || q === 'order/delivery') {
        const waLink = 'https://wa.me/919330507738?text=' + encodeURIComponent('Hi E-ZONE Electric, I would like to place an order / check delivery.');
        if (lang === 'bn') {
          return `🛍️ <strong>অর্ডার ও ডেলিভারি নির্দেশিকা:</strong><br>
• <strong>কীভাবে অর্ডার করবেন:</strong> পণ্যে <em>Add to Cart</em> চাপুন, তারপর <a href="cart.html" style="color:#0f766e;font-weight:700;text-decoration:underline;">Shopping Cart</a> ও <a href="checkout.html" style="color:#0f766e;font-weight:700;text-decoration:underline;">Checkout</a> পেজে গিয়ে Dynamic UPI QR বা WhatsApp-এ অর্ডার কনফার্ম করুন।<br>
• <strong>ডেলিভারি এলাকা ও সময়:</strong> কল্যাণী, কাটাহাট, বেদীভবন ও নদীয়া জেলায় সাধারণত একই দিনে বা পরের দিন ডেলিভারি।<br>
• <strong>স্টোর পিকআপ ঠিকানা:</strong> Kataganj, Bedibhawan, Kalyani, Nadia, PIN - 741250<br>
• <strong>সময়সূচি:</strong> সোম–শনি সকাল ৯:০০ – রাত ১০:০০ | রবি সকাল ১০:০০ – দুপুর ২:০০ ও বিকাল ৪:০০ – রাত ১০:০০<br>
• <strong>যোগাযোগ:</strong> <a href="tel:8276969741" style="color:#0f766e;font-weight:700;">8276969741</a> / <a href="tel:9330507738" style="color:#0f766e;font-weight:700;">9330507738</a> • <a href="${waLink}" target="_blank" rel="noopener noreferrer" style="color:#0f766e;font-weight:700;text-decoration:underline;">WhatsApp Order</a><br>
• <strong>কী তথ্য দেবেন:</strong> আপনার নাম, মোবাইল নম্বর, সম্পূর্ণ ঠিকানা এবং পণ্যের নাম ও পরিমাণ।`;
        }
        if (lang === 'hi') {
          return `🛍️ <strong>ऑर्डर और डिलीवरी गाइड:</strong><br>
• <strong>ऑर्डर कैसे करें:</strong> प्रोडक्ट पर <em>Add to Cart</em> दबाएं, फिर <a href="cart.html" style="color:#0f766e;font-weight:700;text-decoration:underline;">Shopping Cart</a> और <a href="checkout.html" style="color:#0f766e;font-weight:700;text-decoration:underline;">Checkout</a> में Dynamic UPI QR या WhatsApp से ऑर्डर कन्फर्म करें।<br>
• <strong>डिलीवरी क्षेत्र व समय:</strong> कल्याणी, कतागंज, बेदीभवन और नदिया जिले में आमतौर पर उसी दिन या अगले दिन लोकल डिलीवरी।<br>
• <strong>स्टोर पिकअप पता:</strong> Kataganj, Bedibhawan, Kalyani, Nadia, PIN - 741250<br>
• <strong>दुकान का समय:</strong> सोम–शनि सुबह 9:00 – रात 10:00 | रवि सुबह 10:00 – दोपहर 2:00 व शाम 4:00 – रात 10:00<br>
• <strong>संपर्क:</strong> <a href="tel:8276969741" style="color:#0f766e;font-weight:700;">8276969741</a> / <a href="tel:9330507738" style="color:#0f766e;font-weight:700;">9330507738</a> • <a href="${waLink}" target="_blank" rel="noopener noreferrer" style="color:#0f766e;font-weight:700;text-decoration:underline;">WhatsApp Order</a><br>
• <strong>आवश्यक जानकारी:</strong> अपना नाम, मोबाइल नंबर, डिलीवरी पता और प्रोडक्ट का नाम व मात्रा साझा करें।`;
        }
        return `🛍️ <strong>How to Order &amp; Delivery Details:</strong><br>
• <strong>How to Order:</strong> Click <em>Add to Cart</em> on any product, open your <a href="cart.html" style="color:#0f766e;font-weight:700;text-decoration:underline;">Shopping Cart</a>, and complete checkout via Instant Dynamic UPI QR or WhatsApp.<br>
• <strong>Delivery Locations &amp; Time:</strong> Fast local delivery across Kataganj, Bedibhawan, Kalyani, and Nadia district (typically same-day or next-day).<br>
• <strong>Store Pickup Address:</strong> Kataganj, Bedibhawan, Kalyani, Nadia, PIN - 741250<br>
• <strong>Working Hours:</strong> Mon–Sat: 9:00 AM – 10:00 PM | Sun: 10:00 AM – 2:00 PM &amp; 4:00 PM – 10:00 PM<br>
• <strong>Contact:</strong> <a href="tel:8276969741" style="color:#0f766e;font-weight:700;">8276969741</a> / <a href="tel:9330507738" style="color:#0f766e;font-weight:700;">9330507738</a> • <a href="${waLink}" target="_blank" rel="noopener noreferrer" style="color:#0f766e;font-weight:700;text-decoration:underline;">Message on WhatsApp</a><br>
• <strong>What to Provide:</strong> Your full name, phone number, delivery address, and product names/quantities.`;
      }

      // 4. Product Guide
      if (q === 'product guide') {
        if (lang === 'bn') {
          return `💡 <strong>ইলেকট্রিক্যাল পণ্য নির্বাচন গাইড:</strong><br>
• <strong>ওয়্যারিং ও কেবল:</strong> লাইট/ফ্যানের জন্য 1.0 sq mm, 6A সকেটের জন্য 1.5 sq mm, 16A পাওয়ার পয়েন্টের জন্য 2.5 sq mm এবং AC-র জন্য 4.0 sq mm FR কপার তার।<br>
• <strong>MCB রেটিং:</strong> লাইটিং-এ 6A/10A, পাওয়ার সকেটে 16A/20A এবং AC-তে 25A/32A C-Curve MCB।<br>
• <strong>ফ্যান ও লাইট:</strong> বিদ্যুৎ সাশ্রয়ের জন্য 28W BLDC ফ্যান ও ISI-সার্টিফাইড LED লাইট বেছে নিন।<br>যেকোনো পণ্যের নাম লিখে জিজ্ঞাসা করুন, আমি স্টক ও দাম জানিয়ে দেব!`;
        }
        if (lang === 'hi') {
          return `💡 <strong>इलेक्ट्रिकल प्रोडक्ट गाइड:</strong><br>
• <strong>वायर और केबल:</strong> लाइट/फैन के लिए 1.0 sq mm, 6A सॉकेट के लिए 1.5 sq mm, 16A पावर पॉइंट के लिए 2.5 sq mm और AC के लिए 4.0 sq mm FR कॉपर वायर चुनें।<br>
• <strong>MCB रेटिंग:</strong> लाइटिंग के लिए 6A/10A, पावर सॉकेट के लिए 16A/20A और AC के लिए 25A/32A C-Curve MCB।<br>
• <strong>पंखे और लाइट:</strong> बिजली बचत के लिए 28W BLDC पंखे और वारंटी वाले LED लाइट्स चुनें।<br>किसी भी प्रोडक्ट का नाम लिखकर कीमत और स्टॉक पूछें!`;
        }
        return `💡 <strong>E-ZONE Electrical Product Guide:</strong><br>
• <strong>Wires &amp; Cables:</strong> Use 1.0 sq mm for lighting/fans, 1.5 sq mm for 6A sockets, 2.5 sq mm for 16A geysers/appliances, and 4.0 sq mm FR copper wire for ACs.<br>
• <strong>MCB Breakers:</strong> 6A/10A for lighting circuits, 16A/20A for heavy sockets, and 25A/32A C-Curve for ACs.<br>
• <strong>Fans &amp; Lighting:</strong> 28W BLDC fans cut power usage by up to 65% and run longer on inverters.<br>Ask me about any product name, brand, or ID to check its current price and availability!`;
      }

      return null;
    }

    /* Core Query Processing Engine (Groq LLM + Fallback) */
    async function processRoxxQuery(queryText, opts = {}) {
      const cleanQuery = String(queryText || '').trim();
      if (!cleanQuery) return;

      const now = Date.now();
      if (roxIsProcessing) {
        return; // Prevent duplicate submissions while processing
      }
      if (!opts.isRetry && cleanQuery === lastRoxQueryText && (now - lastRoxQueryAt) < 1200) {
        return; // Prevent accidental double-click duplicate submissions
      }

      roxIsProcessing = true;
      lastRoxQueryText = cleanQuery;
      lastRoxQueryAt = now;
      setRoxSendingState(true);

      // Intelligently detect query script or respect current language
      let currentL = currentChatLanguage || normalizeLang();
      if (/[\u0980-\u09FF]/.test(cleanQuery)) {
        currentL = 'bn';
      } else if (/[\u0900-\u097F]/.test(cleanQuery)) {
        currentL = 'hi';
      }

      if (!opts.isRetry) {
        addRoxxMessage(cleanQuery, true, false);
      }
      showTypingIndicator();

      // Store in conversation history & persist
      roxChatHistory.push({ role: 'user', content: cleanQuery });
      if (roxChatHistory.length > 8) roxChatHistory.shift();
      saveRoxHistoryToStorage();

      // Clean up any legacy client-side cached API keys
      try { localStorage.removeItem('ezone_groq_api_key'); } catch(e) {}

      let authoritativeCatalog = [];
      try {
        authoritativeCatalog = await fetchRoxAuthoritativeCatalog();
      } catch (e) {
        authoritativeCatalog = getRoxLocalStorefrontCatalog();
      }

      // Check deterministic quick-action handlers first (View Products, Latest Offers, Order / Delivery, Product Guide)
      const quickActionHtml = buildQuickActionResponse(cleanQuery, authoritativeCatalog, currentL);
      if (quickActionHtml) {
        recordAssistantHistory(quickActionHtml);
        addRoxxMessage(quickActionHtml, false, true);
        roxIsProcessing = false;
        setRoxSendingState(false);
        return;
      }

      try {
        const catalogText = buildRoxCatalogSummary(queryText, authoritativeCatalog);

        let focusedProductContext = "";
        const rawActiveProd = window.currentProduct || (typeof currentProduct !== 'undefined' ? currentProduct : null);
        const activeProd = rawActiveProd && rawActiveProd.id
          ? (getRoxProductById(rawActiveProd.id) || rawActiveProd)
          : rawActiveProd;
        if (activeProd) {
          const stockMeta = getRoxStockMeta(activeProd);
          const stockInfo = stockMeta.tracked
            ? `Stock Qty: ${stockMeta.qty} (${stockMeta.label})`
            : `Stock Qty: untracked (${stockMeta.label})`;
          const hasMrp = Number.isFinite(Number(activeProd.originalPrice)) && Number(activeProd.originalPrice) > Number(activeProd.price);
          const mrpInfo = hasMrp ? `, MRP: ₹${activeProd.originalPrice}` : '';
          focusedProductContext = `Product: ${activeProd.name} (ID: ${activeProd.id}, Brand: ${activeProd.brand || 'E-ZONE'}, Category: ${activeProd.category || 'General'}, Price: ₹${activeProd.price}${mrpInfo}, ${stockInfo}, Link: product.html?id=${activeProd.id}, Spec: ${activeProd.spec || activeProd.details || 'Standard'})`;
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);

        // Secure payload: browser NEVER controls model, temperature, max_tokens, or system prompt
        const response = await fetch('/api/rox-chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message: queryText,
            history: roxChatHistory.slice(0, -1),
            language: currentL,
            catalogContext: catalogText,
            focusedProduct: focusedProductContext
          }),
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.json();
          const msg = data.choices && data.choices[0] && data.choices[0].message;
          const rawReply = (msg && msg.content) ? msg.content : (msg && msg.reasoning ? msg.reasoning : '');
          
          if (rawReply) {
            recordAssistantHistory(rawReply);

            let finalHtml = formatMarkdownToHtml(rawReply);

            // If query was wire related and no card rendered, append matching wire products from authoritative catalog
            const lowerQuery = queryText.toLowerCase();
            const isWireTopic = lowerQuery.includes('wire') || lowerQuery.includes('তার') || lowerQuery.includes('वायर') || lowerQuery.includes('wiring') || lowerQuery.includes('কয়েল');
            if (!finalHtml.includes('roxx-product-card-preview') && authoritativeCatalog.length > 0) {
              if (isWireTopic) {
                const autoMatched = searchRoxAuthoritativeProducts('wire', authoritativeCatalog).matches.slice(0, 3);
                if (autoMatched.length > 0) {
                  finalHtml += '<div style="margin-top:8px;">';
                  autoMatched.forEach(p => { finalHtml += renderRoxProductCardHtml(p.id); });
                  finalHtml += '</div>';
                }
              }
            }

            addRoxxMessage(finalHtml, false, true);
            roxIsProcessing = false;
            setRoxSendingState(false);
            return;
          }
        }
        var apiFailed = !response.ok;
      } catch (err) {
        console.warn("Groq AI online inference fallback:", err.message);
        var apiFailed = true;
      }

      // -------------------------------------------------------------
      // High-Performance Built-in Local Knowledge Engine (Fallback)
      // -------------------------------------------------------------
      setTimeout(() => {
        try {
        const lower = cleanQuery.toLowerCase().trim();

        // 1. Room Wiring Calculation & Sizing Engine (English, Bengali, Hindi)
        const dimMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:x|\*|by|ইনটু|ক্রস|গুণ)\s*(\d+(?:\.\d+)?)/i) || 
                         lower.match(/(\d+(?:\.\d+)?)\s*(?:sq\s*ft|square\s*feet|বর্গফুট|বর্গ\s*ফুট|स्क्वायर\s*फीट)/i);
        const isWiringQuery = lower.includes('wire') || lower.includes('wiring') || lower.includes('তার') || lower.includes('ওয়্যারিং') || lower.includes('वायर') || lower.includes('coil') || lower.includes('কয়েল') || lower.includes('sq mm');

        if (dimMatch || (isWiringQuery && (lower.includes('room') || lower.includes('house') || lower.includes('home') || lower.includes('length') || lower.includes('size') || lower.includes('ঘর') || lower.includes('রুম') || lower.includes('বাড়ি') || lower.includes('হিসাব') || lower.includes('মাপ') || lower.includes('কতটা') || lower.includes('कमरे') || lower.includes('मकान')))) {
          let roomL = 10;
          let roomW = 12;
          if (dimMatch && dimMatch[1] && dimMatch[2]) {
            roomL = parseFloat(dimMatch[1]) || 10;
            roomW = parseFloat(dimMatch[2]) || 12;
          } else if (dimMatch && dimMatch[1]) {
            const sqFt = parseFloat(dimMatch[1]) || 120;
            roomL = Math.round(Math.sqrt(sqFt * 0.8));
            roomW = Math.round(sqFt / roomL);
          }

          const calcText = calculateRoomWiring(roomL, roomW, currentL);
          let calcHtml = formatMarkdownToHtml(calcText);
          recordAssistantHistory(calcText);

          // Append top wire products from authoritative catalog
          if (authoritativeCatalog.length > 0) {
            const wireCards = searchRoxAuthoritativeProducts('wire', authoritativeCatalog).matches.slice(0, 3);
            if (wireCards.length > 0) {
              calcHtml += '<div style="margin-top:10px;"><div style="font-weight:700;font-size:12px;margin-bottom:6px;color:#0f766e;">🛒 ' + (currentL === 'bn' ? 'সুপারিশকৃত তার ও অ্যাক্সেসরিজ:' : (currentL === 'hi' ? 'सुझाई गई वायर और सामग्री:' : 'Recommended Wires & Accessories:')) + '</div>';
              wireCards.forEach(p => { calcHtml += renderRoxProductCardHtml(p.id); });
              calcHtml += '</div>';
            }
          }

          addRoxxMessage(calcHtml, false, true);
          // speakRox stopped
          return;
        }

        // 1.5 Product, Price & Stock Lookup (runs before generic FAQ tips when user asks about a product/stock/price)
        const isProductStockIntent = /\b(stock|in stock|available|price|mrp|cost|rate|how much|do you have|left|pieces?|pcs)\b/i.test(lower);
        const searchOut = searchRoxAuthoritativeProducts(queryText, authoritativeCatalog);
        const topMatches = searchOut.matches.slice(0, 4);

        function buildSingleStockSummaryText(p) {
          const stockMeta = getRoxStockMeta(p);
          const hasMrp = Number.isFinite(Number(p.originalPrice)) && Number(p.originalPrice) > Number(p.price);
          const mrpText = hasMrp ? ` (MRP ₹${p.originalPrice})` : '';
          if (stockMeta.tracked) {
            if (stockMeta.qty === 0) {
              return `<strong>${escapeHtml(p.name)}</strong> is currently <strong>Out of stock</strong>. I can show you similar products below.`;
            }
            if (stockMeta.qty <= 10) {
              return `Yes, <strong>${escapeHtml(p.name)}</strong> is available for <strong>₹${p.price}</strong>${mrpText}. <strong>Only ${stockMeta.qty} ${stockMeta.qty === 1 ? 'piece is' : 'pieces are'} left.</strong>`;
            }
            return `Yes, <strong>${escapeHtml(p.name)}</strong> is available for <strong>₹${p.price}</strong>${mrpText}. You can view the product or add it to your cart.`;
          }
          return `Yes, <strong>${escapeHtml(p.name)}</strong> is available for <strong>₹${p.price}</strong>${mrpText}. You can view the product or add it to your cart.`;
        }

        if (isProductStockIntent && topMatches.length > 0) {
          const lead = topMatches[0];
          const leadMeta = getRoxStockMeta(lead);
          let resHtml = `<div style="margin-bottom:8px;line-height:1.5;">${buildSingleStockSummaryText(lead)}</div>`;
          resHtml += '<div style="display:flex;flex-direction:column;gap:8px;">';
          if (leadMeta.tracked && leadMeta.qty === 0) {
            resHtml += renderRoxProductCardHtml(lead.id);
            const similar = authoritativeCatalog
              .filter(item => item && item.id !== lead.id && (item.category === lead.category || item.brand === lead.brand))
              .slice(0, 2);
            similar.forEach(s => { resHtml += renderRoxProductCardHtml(s.id); });
          } else {
            topMatches.forEach(p => { resHtml += renderRoxProductCardHtml(p.id); });
          }
          resHtml += '</div>';
          recordAssistantHistory(resHtml);
          addRoxxMessage(resHtml, false, true);
          return;
        }

        if (isProductStockIntent && topMatches.length === 0) {
          const similar = searchOut.suggestions.slice(0, 3);
          let resHtml = `<div style="margin-bottom:8px;line-height:1.5;">I could not find that exact product in our store catalog.${similar.length > 0 ? ' Here are some similar products you may like:' : ''}</div>`;
          if (similar.length > 0) {
            resHtml += '<div style="display:flex;flex-direction:column;gap:8px;">';
            similar.forEach(s => { resHtml += renderRoxProductCardHtml(s.id); });
            resHtml += '</div>';
          }
          recordAssistantHistory(resHtml);
          addRoxxMessage(resHtml, false, true);
          return;
        }

        // 2. Greetings & Hello
        if (/^(hi|hello|hey|namaste|nomoshkar|নমস্কার|হ্যালো|नमस्ते|হাই)/i.test(lower)) {
          const res = currentL === 'bn' 
            ? 'নমস্কার! আমি <strong>Rox Ai</strong> — E-ZONE ইলেকট্রিক শপের বুদ্ধিমান সহকারী। আমি আপনাকে কীভাবে সাহায্য করতে পারি? পণ্য অনুসন্ধান, তারের মাপ হিসাব, অর্ডার বা ওয়েবসাইট সম্পর্কিত যেকোনো প্রশ্ন করুন!'
            : (currentL === 'hi' 
              ? 'नमस्ते! मैं <strong>Rox Ai</strong> हूँ — E-ZONE इलेक्ट्रिक शॉप का स्मार्ट सहायक। मैं आपकी क्या मदद कर सकता हूँ? प्रोडक्ट्स, वायरिंग सलाह, ऑर्डर या वेबसाइट से जुड़े किसी भी सवाल के लिए पूछें!'
              : 'Hello! I am <strong>Rox Ai</strong> — your E-ZONE Electric Assistant. How can I help you today? Ask me about products, house wiring sizing calculations, order placement, or website features!');
          recordAssistantHistory(res);
          addRoxxMessage(res, false, true);
          // speakRox stopped
          return;
        }

        // 3. Who are you / Identity
        if (lower.includes('who are you') || lower.includes('tumi ke') || lower.includes('aap kaun') || lower.includes('তুমি কে') || lower.includes('आप कौन')) {
          const res = currentL === 'bn'
            ? 'আমি <strong>Rox Ai</strong> — E-ZONE ইলেকট্রিক শপের অফিসিয়াল এআই সহকারী। পণ্যের দাম, কার্ট, অর্ডার, রুমের তারের সাইজ হিসাব ও ওয়েবসাইট ব্যবহারের সঠিক পরামর্শ দেওয়া আমার কাজ।'
            : (currentL === 'hi'
              ? 'मैं <strong>Rox Ai</strong> हूँ — E-ZONE इलेक्ट्रिक शॉप का आधिकारिक AI सहायक। प्रोडक्ट्स की कीमत, ऑर्डर, वायरिंग कैलकुलेशन और वेबसाइट के उपयोग में आपकी सहायता करना मेरा काम है।'
              : 'I am <strong>Rox Ai</strong> — the official smart assistant of E-ZONE Electric Shop. I help customers choose products, calculate room wire requirements, navigate the website, and place orders smoothly.');
          recordAssistantHistory(res);
          addRoxxMessage(res, false, true);
          // speakRox stopped
          return;
        }

        // 4. How to Order / Website Ordering Process
        if (lower.includes('how to order') || lower.includes('order') || lower.includes('buy') || lower.includes('কিভাবে অর্ডার') || lower.includes('অর্ডার') || lower.includes('ऑर्डर') || lower.includes('কার্ট')) {
          const res = currentL === 'bn'
            ? '🛍️ <strong>E-ZONE-এ সহজে অর্ডার করার নিয়ম:</strong><br>১. যেকোনো পছন্দের পণ্যের নিচে <strong>"Add to Cart"</strong> চাপুন।<br>২. স্ক্রিনের নিচে বা উপরে <strong>Shopping Cart</strong> আইকনে ক্লিক করুন।<br>৩. আপনার নাম, মোবাইল নম্বর ও ডেলিভারি ঠিকানা লিখুন।<br>৪. <strong>"Order on WhatsApp"</strong>-এ ক্লিক করে সরাসরি হোয়াটসঅ্যাপে পাঠান, অথবা <strong>Instant UPI QR</strong> স্ক্যান করে পেমেন্ট সম্পন্ন করুন!'
            : (currentL === 'hi'
              ? '🛍️ <strong>E-ZONE पर आसानी से ऑर्डर कैसे करें:</strong><br>1. अपनी पसंद के प्रोडक्ट के नीचे <strong>"Add to Cart"</strong> दबाएं।<br>2. नीचे या ऊपर दिए गए <strong>Shopping Cart</strong> को खोलें।<br>3. अपना नाम, मोबाइल नंबर और डिलीवरी पता दर्ज करें।<br>4. <strong>"Order on WhatsApp"</strong> दबाएं या <strong>Instant UPI QR</strong> से तुरंत भुगतान करें!'
              : '🛍️ <strong>How to Place an Order on E-ZONE:</strong><br>1. Click <strong>"Add to Cart"</strong> on any product.<br>2. Open your <strong>Shopping Cart</strong> (top right or bottom bar).<br>3. Fill in your Name, Phone Number, and Delivery Address.<br>4. Click <strong>"Order on WhatsApp"</strong> to send order details directly, or scan the <strong>Dynamic UPI QR Code</strong> for instant cashless checkout!');
          recordAssistantHistory(res);
          addRoxxMessage(res, false, true);
          // speakRox stopped
          return;
        }

        // 5. UPI & QR Payment Guidance
        if (lower.includes('qr') || lower.includes('upi') || lower.includes('pay') || lower.includes('phonepe') || lower.includes('gpay') || lower.includes('পেমেন্ট') || lower.includes('पेमेंट')) {
          const res = currentL === 'bn'
            ? '💳 <strong>সহজ ও সুরক্ষিত UPI QR পেমেন্ট:</strong><br>E-ZONE-এ রয়েছে ডায়নামিক QR পেমেন্ট ইঞ্জিন। কার্টে অর্ডার কনফার্ম করলে স্বয়ংক্রিয়ভাবে মোট টাকার সঠিক QR কোড তৈরি হয়। আপনি <strong>PhonePe, Google Pay, Paytm বা BHIM UPI</strong> দিয়ে স্ক্যান করে পেমেন্ট করতে পারেন।'
            : (currentL === 'hi'
              ? '💳 <strong>सुरक्षित UPI QR पेमेंट:</strong><br>E-ZONE में स्मार्ट डायनामिक QR इंजन है। कार्ट में ऑर्डर फाइनल करते ही कुल राशि का QR कोड बन जाता है। आप <strong>PhonePe, Google Pay, Paytm या BHIM</strong> से आसानी से स्कैन करके भुगतान कर सकते हैं।'
              : '💳 <strong>Dynamic UPI QR Payment:</strong><br>E-ZONE features an instant UPI QR engine. When checking out, a customized QR code matching your exact cart total is generated. You can pay seamlessly using <strong>PhonePe, Google Pay, Paytm, or BHIM UPI</strong>.');
          recordAssistantHistory(res);
          addRoxxMessage(res, false, true);
          // speakRox stopped
          return;
        }

        // 6. Delivery & Shipping Policy
        if (lower.includes('delivery') || lower.includes('shipping') || lower.includes('ডেলিভারি') || lower.includes('হোম ডেলিভারি') || lower.includes('डिलीवरी')) {
          const res = currentL === 'bn'
            ? '🚚 <strong>ডেলিভারি ও সংগ্রহ সুবিধা:</strong><br>• কল্যাণী, কাটাহাট, বেদীভবন ও নদীয়া সংলগ্ন এলাকায় আমরা দ্রুত লোকাল হোম ডেলিভারি প্রদান করি।<br>• এছাড়া আপনি আমাদের কাটাহাট শোরুম থেকে সরাসরি সেলফ-পিকআপ করতে পারেন।<br>• বাল্ক ও বড় অর্ডারের জন্য ইলেকট্রিশিয়ান ও কন্ট্রাক্টরদের জন্য বিশেষ ট্রান্সপোর্ট সুবিধা রয়েছে।'
            : (currentL === 'hi'
              ? '🚚 <strong>डिलीवरी व पिकअप सुविधा:</strong><br>• कल्याणी, कतागंज, बेदीभवन और नदिया के आस-पास के क्षेत्रों में हम त्वरित लोकल डिलीवरी प्रदान करते हैं।<br>• आप हमारे कतागंज स्टोर से डायरेक्ट पिकअप भी कर सकते हैं।<br>• इलेक्ट्रीशियन और ठेकेदारों के भारी ऑर्डर पर विशेष ट्रांसपोर्ट सहायता उपलब्ध है।'
              : '🚚 <strong>Delivery & Store Pickup:</strong><br>• We provide fast local doorstep delivery across Kalyani, Kataganj, Bedibhawan, and Nadia district.<br>• You can also opt for in-store pickup directly at our Kataganj showroom.<br>• Special transport arrangements are available for electricians and bulk contractor orders.');
          recordAssistantHistory(res);
          addRoxxMessage(res, false, true);
          // speakRox stopped
          return;
        }

        // 7. Discounts & Wholesale Pricing
        if (lower.includes('discount') || lower.includes('wholesale') || lower.includes('bulk') || lower.includes('offer') || lower.includes('ছাড়') || lower.includes('ডিসকাউন্ট') || lower.includes('পাইকারি') || lower.includes('डिस्काउंट') || lower.includes('थोक')) {
          const res = currentL === 'bn'
            ? '🏷️ <strong>আকর্ষণীয় ছাড় ও পাইকারি সুবিধা:</strong><br>• E-ZONE-এ আসল MRP-র ওপর <strong>২০% থেকে ৪০% পর্যন্ত ডিসকাউন্ট</strong> দেওয়া হয়!<br>• ইলেকট্রিশিয়ান, বিল্ডার ও বড় প্রজেক্টের জন্য আমাদের রয়েছে এক্সক্লুসিভ <strong>পাইকারি (Wholesale) রেট</strong>।<br>• বিস্তারিত পাইকারি কোটেশনের জন্য আমাদের নম্বরে <strong>(8276969741 / 9330507738)</strong> হোয়াটসঅ্যাপ করুন।'
            : (currentL === 'hi'
              ? '🏷️ <strong>आकर्षक छूट व थोक दरें:</strong><br>• E-ZONE पर ओरिजिनल MRP पर <strong>20% से 40% तक की भारी छूट</strong> मिलती है!<br>• इलेक्ट्रीशियन और बड़े प्रोजेक्ट्स के लिए स्पेशल <strong>थोक (Wholesale) दरें</strong> उपलब्ध हैं।<br>• भारी मात्रा में खरीद के लिए हमें सीधे <strong>(8276969741 / 9330507738)</strong> पर संपर्क करें।'
              : '🏷️ <strong>Discounts & Wholesale Rates:</strong><br>• Enjoy <strong>20% to 40% OFF</strong> genuine MRP across our electrical inventory!<br>• Certified electricians, contractors, and home renovators receive dedicated <strong>Wholesale project pricing</strong>.<br>• Reach us on WhatsApp at <strong>8276969741 / 9330507738</strong> for bulk quotations.');
          recordAssistantHistory(res);
          addRoxxMessage(res, false, true);
          // speakRox stopped
          return;
        }

        // 8. Warranty & Authenticity
        if (lower.includes('warranty') || lower.includes('guarantee') || lower.includes('genuine') || lower.includes('original') || lower.includes('ওয়ারেন্টি') || lower.includes('গ্যারান্টি') || lower.includes('गारंटी') || lower.includes('वारंटी')) {
          const res = currentL === 'bn'
            ? '🛡️ <strong>১০০% আসল পণ্য ও ব্র্যান্ড ওয়ারেন্টি:</strong><br>• E-ZONE শুধুমাত্র ১০০% অরিজিনাল ও ISI সার্টিফাইড পণ্য বিক্রি করে।<br>• LED লাইট: ১ থেকে ২ বছরের ম্যানুফ্যাকচারার রিপ্লেসমেন্ট ওয়ারেন্টি।<br>• BLDC ফ্যান: ২ থেকে ৩ বছরের অন-সাইট ওয়ারেন্টি।<br>• Finolex ও Polycab তার: ১০০% খাঁটি ফ্লেম রিটার্ডেন্ট (FR) ইলেকট্রোলাইটিক কপার গ্যারান্টি।'
            : (currentL === 'hi'
              ? '🛡️ <strong>100% ओरिजिनल सामान व ब्रांड वारंटी:</strong><br>• E-ZONE केवल 100% असली और ISI सर्टिफाइड ब्रांड्स के प्रोडक्ट्स रखता है।<br>• LED लाइट्स: 1 से 2 साल की ऑफिशियल कंपनी वारंटी।<br>• BLDC पंखे: 2 से 3 साल की कंपनी ऑन-साइट वारंटी।<br>• Finolex और Polycab वायर: 100% शुद्ध कॉपर Flame Retardant (FR) सुरक्षा।'
              : '🛡️ <strong>100% Authenticity & Brand Warranty:</strong><br>• E-ZONE stocks strictly original, ISI-marked, and certified electrical supplies.<br>• LED Lights: 1 to 2 Years official manufacturer replacement warranty.<br>• BLDC Fans: 2 to 3 Years company on-site warranty with remote control.<br>• Pure Copper Wires: 100% Flame Retardant (FR) certified from Finolex & Polycab.');
          recordAssistantHistory(res);
          addRoxxMessage(res, false, true);
          // speakRox stopped
          return;
        }

        // 9. Shop Timing, Location & Contact
        if (lower.includes('timing') || lower.includes('time') || lower.includes('open') || lower.includes('hours') || lower.includes('address') || lower.includes('location') || lower.includes('phone') || lower.includes('contact') || lower.includes('ঠিকানা') || lower.includes('সময়') || lower.includes('দোকান') || lower.includes('दुकान') || lower.includes('समय') || lower.includes('पता')) {
          const res = currentL === 'bn'
            ? '📍 <strong>E-ZONE ELECTRIC শপ বিবরণ:</strong><br>🕒 <strong>খোলা থাকার সময়:</strong><br>• সোম - শনি: সকাল ৯:০০ টা – রাত ১০:০০ টা<br>• রবিবার: সকাল ১০:০০ টা – দুপুর ২:০০ টা এবং বিকেল ৪:০০ টা – রাত ১০:০০ টা<br>📞 <strong>ফোন / হোয়াটসঅ্যাপ:</strong> 8276969741 / 9330507738<br>🏢 <strong>ঠিকানা:</strong> কাটাহাট, বেদীভবন, কল্যাণী, নদীয়া, পিন - ৭৪১২৫০<br>⚡ সব ধরনের জেনুইন ইলেকট্রিক্যাল সামগ্রী পাইকারি ও খুচরো মূল্যে পাওয়া যায়।'
            : (currentL === 'hi'
              ? '📍 <strong>E-ZONE ELECTRIC शॉप विवरण:</strong><br>🕒 <strong>समय:</strong><br>• सोम - शनि: सुबह 9:00 बजे – रात 10:00 बजे<br>• रविवार: सुबह 10:00 बजे – दोपहर 2:00 बजे और शाम 4:00 बजे – रात 10:00 बजे<br>📞 <strong>फोन:</strong> 8276969741 / 9330507738<br>🏢 <strong>पता:</strong> कतागंज, बेदीभवन, कल्याणी, नदिया, पिन - 741250<br>⚡ सभी ओरिजिनल ब्रांडेड सामान थोक व खुदरा दामों पर उपलब्ध हैं।'
              : '📍 <strong>E-ZONE ELECTRIC Store Info:</strong><br>🕒 <strong>Operational Hours:</strong><br>• Mon - Sat: 09:00 AM – 10:00 PM<br>• Sunday: 10:00 AM – 02:00 PM &amp; 04:00 PM – 10:00 PM<br>📞 <strong>Phone:</strong> 8276969741 / 9330507738<br>🏢 <strong>Location:</strong> Kataganj, Bedibhawan, Kalyani, Nadia, PIN - 741250<br>⚡ Genuine wholesale and retail electrical solutions.');
          recordAssistantHistory(res);
          addRoxxMessage(res, false, true);
          // speakRox stopped
          return;
        }

        // 10. BLDC Fan Advice
        if (lower.includes('bldc') || lower.includes('fan') || lower.includes('energy saving') || lower.includes('power saving') || lower.includes('ফ্যান') || lower.includes('पंखा')) {
          const res = currentL === 'bn'
            ? '🌀 <strong>BLDC ফ্যানের বিশেষত্ব:</strong><br>BLDC (Brushless DC) ফ্যান সাধারণ ফ্যানের (75W) তুলনায় মাত্র <strong>28W বিদ্যুৎ</strong> খরচ করে, যা আপনার <strong>৬৫% পর্যন্ত বিদ্যুৎ বিল সাশ্রয়</strong> করে! এছাড়া এর সাথে থাকে স্মার্ট রিমোট কন্ট্রোল, টাইমার ও স্লিপ মোড। ইনভার্টারে এটি সাধারণ ফ্যানের চেয়ে ৩ গুণ বেশি সময় চলে।'
            : (currentL === 'hi'
              ? '🌀 <strong>BLDC पंखों की खासियत:</strong><br>BLDC पंखे साधारण 75W पंखों के मुकाबले केवल <strong>28W बिजली</strong> लेते हैं, जिससे <strong>65% तक बिजली बिल की बचत</strong> होती है! साथ ही इसमें रिमोट कंट्रोल और टाइमर की सुविधा मिलती है।'
              : '🌀 <strong>Why Choose BLDC Fans?</strong><br>BLDC (Brushless DC) fans consume only <strong>28 Watts</strong> compared to standard 75W fans, saving up to <strong>65% on electricity bills</strong>! They also come with smart remote control, timer modes, and run 3x longer on home inverters.');
          recordAssistantHistory(res);
          addRoxxMessage(res, false, true);
          // speakRox stopped
          return;
        }

        // 11. MCB & Electrical Safety
        if (lower.includes('mcb') || lower.includes('breaker') || lower.includes('safety') || lower.includes('ফিউজ') || lower.includes('ब्रेकर')) {
          const res = currentL === 'bn'
            ? '🔌 <strong>MCB (Miniature Circuit Breaker) নির্দেশিকা:</strong><br>• <strong>6A / 10A:</strong> লাইটিং সার্কিটের জন্য।<br>• <strong>16A / 20A:</strong> সাধারণ পাওয়ার প্লাগ ও গিজারের জন্য।<br>• <strong>25A / 32A:</strong> AC ও হাই লোড অ্যাপ্লায়েন্সের জন্য।<br>• <strong>Double Pole (DP) 40A/63A:</strong> মেইন সাপ্লাই সম্পূর্ণ আইসোলেট করার জন্য।<br>শর্ট সার্কিট ও ওভারলোড থেকে ঘর ও দোকান সুরক্ষিত রাখতে সঠিক রেটিংয়ের MCB ব্যবহার অত্যন্ত জরুরি।'
            : (currentL === 'hi'
              ? '🔌 <strong>MCB (Miniature Circuit Breaker) गाइड:</strong><br>• <strong>6A / 10A:</strong> लाइटिंग सर्किट के लिए।<br>• <strong>16A / 20A:</strong> नॉर्मल पावर प्लग और गीज़र के लिए।<br>• <strong>25A / 32A:</strong> AC और हाई लोड अप्लायंसेज के लिए।<br>• <strong>Double Pole (DP):</strong> मेन सप्लाई आइसोलेशन के लिए।'
              : '🔌 <strong>MCB Safety Rating Guide:</strong><br>• <strong>6A / 10A:</strong> Lighting & Fan circuits.<br>• <strong>16A / 20A:</strong> 16A Power sockets, Refrigerators, Geysers.<br>• <strong>25A / 32A:</strong> Air Conditioners & Sub-mains.<br>• <strong>Double Pole (DP):</strong> Total main power isolation.<br>Properly rated MCBs safeguard your wiring against overcurrent and short circuits.');
          recordAssistantHistory(res);
          addRoxxMessage(res, false, true);
          // speakRox stopped
          return;
        }

        // 12. Search Catalog for Relevant Products & Render Rich Action Cards
        if (authoritativeCatalog.length > 0) {
          const matched = topMatches;

          if (matched.length > 0) {
            let resHtml = '<div style="font-weight:700;margin-bottom:6px;">' + (
              currentL === 'bn' ? ('🔍 আপনার জন্য ' + matched.length + 'টি সম্পর্কিত পণ্য পাওয়া গেছে:') :
              (currentL === 'hi' ? ('🔍 आपके लिए ' + matched.length + ' संबंधित प्रोडक्ट्स मिले:') :
              ('🔍 Found ' + matched.length + ' matching products for you:'))
            ) + '</div>';

            resHtml += '<div style="display:flex;flex-direction:column;gap:8px;">';
            matched.forEach(p => {
              resHtml += renderRoxProductCardHtml(p.id);
            });
            resHtml += '</div>';
            const speakText = currentL === 'bn' 
              ? ('আমি ' + matched.length + 'টি পণ্য পেয়েছি। আপনি সরাসরি কার্টে যোগ করতে পারেন বা স্পেসিফিকেশন দেখতে পারেন।')
              : (currentL === 'hi' ? ('मुझे ' + matched.length + ' प्रोडक्ट्स मिले हैं। आप सीधे कार्ट में जोड़ सकते हैं।') : ('Found ' + matched.length + ' matching products. You can add them to your cart directly.'));
            recordAssistantHistory(speakText);
            addRoxxMessage(resHtml, false, true);
            // speakRox stopped
            return;
          }
        }

        // 13. Error Recovery or Intelligent Conversational Fallback
        if (apiFailed) {
          const errHtml = `<div>I’m having trouble checking that right now. Please try again or contact E-ZONE Electric directly (<a href="tel:8276969741" style="color:#0f766e;font-weight:700;">8276969741</a>).</div>
            <div style="margin-top:8px;">
              <button type="button" class="roxx-msg-action-btn" onclick="retryLastRoxxQuery(this)"><i class="fas fa-rotate-right"></i> Retry</button>
            </div>`;
          recordAssistantHistory(errHtml);
          addRoxxMessage(errHtml, false, true);
        } else {
          const fallback = currentL === 'bn' 
            ? 'আমি E-ZONE Electric-এর ক্যাটালগ ও ওয়্যারিং ডাটাবেসে এটি অনুসন্ধান করেছি। আপনি যেকোনো পণ্যের নাম (যেমন <em>Finolex তার, Philips লাইট, BLDC ফ্যান, MCB</em>) অথবা ঘরের সাইজ (যেমন <em>১০x১২ রুমের তার</em>) লিখে প্রশ্ন করতে পারেন!'
            : (currentL === 'hi'
              ? 'मैंने E-ZONE Electric कैटलॉग में खोज की है। आप किसी भी प्रोडक्ट (जैसे <em>Finolex वायर, Philips लाइट, BLDC पंखा, MCB</em>) या कमरे की माप (जैसे <em>१०x१२ कमरे का वायर</em>) लिखकर पूछ सकते हैं!'
              : 'I searched the E-ZONE Electric store catalog and wiring database. You can ask about any product (e.g. <em>Finolex Wires, Philips Lights, BLDC Fans, MCBs</em>) or room dimensions (e.g. <em>10x12 room wire calculation</em>)!');
          recordAssistantHistory(fallback);
          addRoxxMessage(fallback, false, true);
        }
        } finally {
          roxIsProcessing = false;
          setRoxSendingState(false);
        }
      }, 350);
    }
    window.processRoxxQuery = processRoxxQuery;

    // Auto-close on click outside
    document.addEventListener('click', function(e) {
      const widget = document.getElementById('roxx-ai-widget');
      if (!widget || !widget.classList.contains('roxx-expanded-mode')) return;
      if (e.target.closest('#detail-card-rox-ai-btn') || e.target.closest('#wishlist-rox-ai-btn') || e.target.closest('[onclick*="toggleRoxxChat"]') || e.target.closest('[onclick*="handleWishlistRoxAIClick"]') || e.target.closest('#roxx-ai-pill-trigger') || e.target.closest('.roxx-open-trigger')) return;
      if (!widget.contains(e.target) && !e.target.closest('#roxx-ai-widget')) {
        window.toggleRoxxChat(false);
      }
    });

    // Escape key listener to close chat
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        const widget = document.getElementById('roxx-ai-widget');
        if (widget && widget.classList.contains('roxx-expanded-mode')) {
          window.toggleRoxxChat(false);
        }
      }
    });

    // Draggable Floating Rox AI Widget Initialization
    function initDraggableRoxWidget() {
      const widget = document.getElementById('roxx-ai-widget');
      if (!widget) return;
      const trigger = document.getElementById('roxx-ai-pill-trigger') || widget.querySelector('.roxx-pill-btn');
      if (!trigger) return;

      if (trigger._roxDragInitialized) return;
      trigger._roxDragInitialized = true;

      // Restore saved customer position from sessionStorage
      try {
        const saved = sessionStorage.getItem('ezone_rox_custom_pos');
        if (saved) {
          const pos = JSON.parse(saved);
          if (pos && typeof pos.left === 'number' && typeof pos.top === 'number') {
            const pad = 10;
            const maxL = Math.max(pad, window.innerWidth - 62);
            const maxT = Math.max(pad, window.innerHeight - 62);
            const clampL = Math.max(pad, Math.min(pos.left, maxL));
            const clampT = Math.max(pad, Math.min(pos.top, maxT));
            widget.style.left = clampL + 'px';
            widget.style.top = clampT + 'px';
            widget.style.right = 'auto';
            widget.style.bottom = 'auto';
            widget._savedPillLeft = clampL + 'px';
            widget._savedPillTop = clampT + 'px';
          }
        }
      } catch (err) {}

      let isDown = false;
      let startX = 0;
      let startY = 0;
      let initialLeft = 0;
      let initialTop = 0;
      let hasDragged = false;
      let activePointerId = null;

      if (window.innerWidth > 767) {
        trigger.style.touchAction = 'none';
      }

      trigger.addEventListener('pointerdown', function(e) {
        if (window.innerWidth <= 767) return;
        if (widget.classList.contains('roxx-expanded-mode')) return;
        if (e.button !== undefined && e.button !== 0) return;

        isDown = true;
        hasDragged = false;
        activePointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;

        const rect = widget.getBoundingClientRect();
        initialLeft = rect.left;
        initialTop = rect.top;

        if (trigger.setPointerCapture) {
          try { trigger.setPointerCapture(e.pointerId); } catch (ex) {}
        }
      });

      trigger.addEventListener('pointermove', function(e) {
        if (!isDown) return;

        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!hasDragged && Math.hypot(dx, dy) > 5) {
          hasDragged = true;
          widget.classList.add('roxx-is-dragging');
          widget.style.transition = 'none';
        }

        if (hasDragged) {
          const pad = 10;
          const rect = widget.getBoundingClientRect();
          const w = rect.width || 52;
          const h = rect.height || 52;
          const maxL = Math.max(pad, window.innerWidth - w - pad);
          const maxT = Math.max(pad, window.innerHeight - h - pad);

          const newLeft = Math.max(pad, Math.min(initialLeft + dx, maxL));
          const newTop = Math.max(pad, Math.min(initialTop + dy, maxT));

          widget.style.left = newLeft + 'px';
          widget.style.top = newTop + 'px';
          widget.style.right = 'auto';
          widget.style.bottom = 'auto';
          widget.style.transform = 'none';
        }
      });

      function handleDragEnd(e) {
        if (!isDown) return;
        isDown = false;

        if (activePointerId !== null && trigger.releasePointerCapture) {
          try { trigger.releasePointerCapture(activePointerId); } catch (ex) {}
          activePointerId = null;
        }

        widget.classList.remove('roxx-is-dragging');
        widget.style.transition = '';

        if (hasDragged) {
          widget._justDragged = true;
          setTimeout(() => {
            widget._justDragged = false;
          }, 250);

          const rect = widget.getBoundingClientRect();
          widget._savedPillLeft = rect.left + 'px';
          widget._savedPillTop = rect.top + 'px';

          try {
            sessionStorage.setItem('ezone_rox_custom_pos', JSON.stringify({
              left: rect.left,
              top: rect.top
            }));
          } catch (err) {}
        }
      }

      trigger.addEventListener('pointerup', handleDragEnd);
      trigger.addEventListener('pointercancel', handleDragEnd);

      trigger.addEventListener('click', function(e) {
        if (widget._justDragged) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }
      }, true);

      window.addEventListener('resize', function() {
        if (!widget.classList.contains('roxx-expanded-mode') && widget.style.left && widget.style.left !== 'auto') {
          const rect = widget.getBoundingClientRect();
          const pad = 10;
          const maxL = Math.max(pad, window.innerWidth - (rect.width || 52) - pad);
          const maxT = Math.max(pad, window.innerHeight - (rect.height || 52) - pad);
          const currentL = parseFloat(widget.style.left) || rect.left;
          const currentT = parseFloat(widget.style.top) || rect.top;
          const clampedL = Math.max(pad, Math.min(currentL, maxL));
          const clampedT = Math.max(pad, Math.min(currentT, maxT));
          widget.style.left = clampedL + 'px';
          widget.style.top = clampedT + 'px';
          widget._savedPillLeft = clampedL + 'px';
          widget._savedPillTop = clampedT + 'px';
        }
      });
    }
    window.initDraggableRoxWidget = initDraggableRoxWidget;

    // Draggable / Movable In-Card Rox AI Button Initialization
    function initMovableCardRoxBtn() {
      const btn = document.getElementById('detail-card-rox-ai-btn');
      if (!btn) return;
      const container = document.getElementById('main-image-container') || btn.parentElement;
      if (!container) return;

      if (btn._roxDragInitialized) return;
      btn._roxDragInitialized = true;

      btn.style.touchAction = 'none';

      let isDown = false;
      let startX = 0;
      let startY = 0;
      let initialLeft = 0;
      let initialTop = 0;
      let hasMoved = false;
      let activePointerId = null;

      btn.addEventListener('pointerdown', function(e) {
        if (e.button !== undefined && e.button !== 0) return;
        isDown = true;
        hasMoved = false;
        activePointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;

        const btnRect = btn.getBoundingClientRect();
        const contRect = container.getBoundingClientRect();
        initialLeft = btnRect.left - contRect.left;
        initialTop = btnRect.top - contRect.top;

        if (btn.setPointerCapture) {
          try { btn.setPointerCapture(e.pointerId); } catch(err){}
        }
      });

      btn.addEventListener('pointermove', function(e) {
        if (!isDown) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!hasMoved && Math.hypot(dx, dy) > 5) {
          hasMoved = true;
          btn.style.cursor = 'grabbing';
          btn.classList.add('roxx-is-dragging');
        }

        if (hasMoved) {
          const contRect = container.getBoundingClientRect();
          const pad = 6;
          const maxL = Math.max(pad, contRect.width - btn.offsetWidth - pad);
          const maxT = Math.max(pad, contRect.height - btn.offsetHeight - pad);
          const newL = Math.max(pad, Math.min(initialLeft + dx, maxL));
          const newT = Math.max(pad, Math.min(initialTop + dy, maxT));

          btn.style.left = newL + 'px';
          btn.style.top = newT + 'px';
          btn.style.right = 'auto';
          btn.style.bottom = 'auto';
        }
      });

      function handleEnd(e) {
        if (!isDown) return;
        isDown = false;
        btn.style.cursor = 'grab';
        btn.classList.remove('roxx-is-dragging');

        if (activePointerId !== null && btn.releasePointerCapture) {
          try { btn.releasePointerCapture(activePointerId); } catch(err){}
          activePointerId = null;
        }

        if (hasMoved) {
          btn._justDragged = true;
          setTimeout(() => { btn._justDragged = false; }, 250);
          try {
            sessionStorage.setItem('ezone_card_rox_btn_pos', JSON.stringify({
              left: btn.style.left,
              top: btn.style.top
            }));
          } catch(e){}
        }
      }

      btn.addEventListener('pointerup', handleEnd);
      btn.addEventListener('pointercancel', handleEnd);

      btn.addEventListener('click', function(e) {
        if (btn._justDragged) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }
      }, true);

      // Restore saved position if present
      try {
        const saved = sessionStorage.getItem('ezone_card_rox_btn_pos');
        if (saved) {
          const pos = JSON.parse(saved);
          if (pos && pos.left && pos.top) {
            btn.style.left = pos.left;
            btn.style.top = pos.top;
            btn.style.right = 'auto';
            btn.style.bottom = 'auto';
          }
        }
      } catch(e){}
    }
    window.initMovableCardRoxBtn = initMovableCardRoxBtn;

    // Initialize messages and draggable widgets on page load
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() {
        initRoxxChatMessages();
        initDraggableRoxWidget();
        initMovableCardRoxBtn();
        attachRoxxInputListeners();
      });
    } else {
      initRoxxChatMessages();
      initDraggableRoxWidget();
      initMovableCardRoxBtn();
      attachRoxxInputListeners();
    }

    // Sync draft and widget state before page unloads (e.g. toggling Desktop site in mobile browsers)
    function handleRoxSaveBeforeUnload() {
      const input = document.getElementById('roxx-chat-input-field');
      if (input && typeof saveRoxDraftToStorage === 'function') {
        saveRoxDraftToStorage(input.value);
      }
      const widget = document.getElementById('roxx-ai-widget');
      if (widget && typeof setRoxWidgetOpenState === 'function') {
        setRoxWidgetOpenState(widget.classList.contains('roxx-expanded-mode'));
      }
    }

    window.addEventListener('beforeunload', handleRoxSaveBeforeUnload);
    window.addEventListener('pagehide', handleRoxSaveBeforeUnload);
    document.addEventListener('visibilitychange', function() {
      if (document.visibilityState === 'hidden') {
        handleRoxSaveBeforeUnload();
      }
    });

})();