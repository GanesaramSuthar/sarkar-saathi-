import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    appName: "Sarkar Saathi AI",
    tagline: "Har Yojana Ki Sahi Jaankari, Aapki Apni Bhasha Mein.",
    greeting: "Namaste! Welcome to Sarkar Saathi.",
    subGreeting: "Find government schemes and benefits that match your needs.",
    // Action Buttons
    btnBrowse: "Browse Government Schemes",
    btnEligibility: "Check My Eligibility",
    btnAiAssistant: "Ask AI Assistant",
    btnSaved: "My Saved Schemes",
    exploreCategory: "Explore by Category",
    schemesAvailable: "verified schemes",
    verifiedPortal: "Verified Government Data",
    searchPlaceholder: "Search schemes by name or describe your problem...",
    voiceSearchTitle: "Speak in Hindi or English",
    filterAll: "All Schemes",
    filterCentral: "Central Govt",
    filterState: "State Govt",
    viewDetails: "View Details",
    checkEligibility: "Check My Eligibility",
    startGuidance: "Start Application Guidance",
    officialPortalWarning: "You are being redirected to the official government portal. We do not charge fees or collect application credentials.",
    tabs: {
      overview: "Overview",
      eligibility: "Eligibility",
      documents: "Documents",
      process: "Application Process"
    },
    status: {
      eligible: "Potentially Eligible",
      moreInfo: "More Information Required",
      ineligible: "Appears Ineligible"
    },
    nav: {
      home: "Home",
      explore: "Explore",
      saved: "My Schemes",
      profile: "Profile"
    },
    helplineText: "Need immediate assistance? National Toll-Free Helpline: 1551 (Kisan) / 14555 (Health) / 1930 (Cyber)",
    disclaimer: "Sarkar Saathi AI is an independent citizen guidance initiative. Preliminary eligibility is calculated algorithmically based on official criteria; final sanction is solely determined by respective government authorities."
  },
  hi: {
    appName: "सरकार साथी AI",
    tagline: "हर योजना की सही जानकारी, आपकी अपनी भाषा में।",
    greeting: "नमस्ते! आपका सरकार साथी में स्वागत है।",
    subGreeting: "अपनी ज़रूरत और पात्रता के अनुसार सरकारी योजनाएं एवं लाभ खोजें।",
    // Action Buttons
    btnBrowse: "सरकारी योजनाएं खोजें",
    btnEligibility: "मेरी पात्रता जांचें",
    btnAiAssistant: "एआई साथी से पूछें",
    btnSaved: "मेरी सुरक्षित योजनाएं",
    exploreCategory: "श्रेणी अनुसार खोजें",
    schemesAvailable: "सत्यापित योजनाएं",
    verifiedPortal: "सत्यापित सरकारी डेटा",
    searchPlaceholder: "योजना का नाम खोजें या अपनी समस्या बोलें...",
    voiceSearchTitle: "हिंदी या अंग्रेजी में बोलें",
    filterAll: "सभी योजनाएं",
    filterCentral: "केंद्र सरकार",
    filterState: "राज्य सरकार",
    viewDetails: "विवरण देखें",
    checkEligibility: "मेरी पात्रता जांचें",
    startGuidance: "आवेदन प्रक्रिया समझें",
    officialPortalWarning: "आपको आधिकारिक सरकारी पोर्टल पर भेजा जा रहा है। सरकार साथी कोई शुल्क या आवेदन पासवर्ड नहीं मांगता।",
    tabs: {
      overview: "विवरण",
      eligibility: "पात्रता शर्तें",
      documents: "ज़रूरी दस्तावेज़",
      process: "आवेदन प्रक्रिया"
    },
    status: {
      eligible: "संभावित पात्र",
      moreInfo: "अतिरिक्त जानकारी चाहिए",
      ineligible: "शर्तें पूरी नहीं होतीं"
    },
    nav: {
      home: "होम",
      explore: "योजनाएं",
      saved: "मेरी योजनाएं",
      profile: "प्रोफाइल"
    },
    helplineText: "सहायता चाहिए? राष्ट्रीय टोल-फ्री हेल्पलाइन: 1551 (किसान) / 14555 (स्वास्थ्य) / 1930 (साइबर)",
    disclaimer: "सरकार साथी एआई एक स्वतंत्र नागरिक सहायता मंच है। पात्रता मूल्यांकन आधिकारिक नियमों के आधार पर प्रारंभिक मार्गदर्शन है; अंतिम स्वीकृति संबंधित सरकारी विभाग द्वारा ही दी जाती है।"
  }
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('sarkar_saathi_lang') || 'hi';
  });

  const [fontSize, setFontSize] = useState(() => {
    return localStorage.getItem('sarkar_saathi_fontsize') || 'normal';
  });

  const toggleLanguage = () => {
    const nextLang = lang === 'hi' ? 'en' : 'hi';
    setLang(nextLang);
    localStorage.setItem('sarkar_saathi_lang', nextLang);
  };

  const setSpecificLanguage = (l) => {
    setLang(l);
    localStorage.setItem('sarkar_saathi_lang', l);
  };

  const changeFontSize = (size) => {
    setFontSize(size);
    localStorage.setItem('sarkar_saathi_fontsize', size);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-scale-normal', 'font-scale-large', 'font-scale-xlarge');
    if (fontSize === 'large') {
      root.classList.add('text-lg');
    } else if (fontSize === 'xlarge') {
      root.classList.add('text-xl');
    } else {
      root.classList.remove('text-lg', 'text-xl');
    }
  }, [fontSize]);

  const t = (key, fallback = '') => {
    const keys = key.split('.');
    let current = translations[lang];
    for (let k of keys) {
      if (current && current[k] !== undefined) {
        current = current[k];
      } else {
        return fallback || key;
      }
    }
    return current;
  };

  const [isSpeaking, setIsSpeaking] = useState(false);
  const currentUtteranceRef = useRef(null);
  const [availableVoices, setAvailableVoices] = useState([]);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      const loadVoices = () => {
        const v = window.speechSynthesis.getVoices();
        if (v && v.length > 0) {
          setAvailableVoices(v);
        }
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const heartbeatRef = useRef(null);

  // Enhanced Text-To-Speech audio player helper with GC protection and natural pacing
  const speakText = (text, options = {}) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported in this browser.');
      return;
    }

    // Stop any ongoing speech first
    stopSpeaking();

    if (!text || !text.trim()) return;

    // Clean markdown, links, and formatting so speech sounds completely natural
    const spokenText = text
      .replace(/https?:\/\/[^\s)]+/g, '') // remove URLs
      .replace(/[*#_`~]/g, '')            // remove markdown
      .replace(/[()\[\]]/g, '')           // clean brackets
      .trim();

    if (!spokenText) return;

    let targetLang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    let onStartCallback = null;
    let onEndCallback = null;
    let onErrorCallback = null;

    if (typeof options === 'string') {
      targetLang = options;
    } else if (typeof options === 'object' && options !== null) {
      if (options.lang) targetLang = options.lang;
      if (options.onStart) onStartCallback = options.onStart;
      if (options.onEnd) onEndCallback = options.onEnd;
      if (options.onError) onErrorCallback = options.onError;
    }

    const utterance = new SpeechSynthesisUtterance(spokenText);
    currentUtteranceRef.current = utterance;
    // GC root protection: prevent Chromium V8 from garbage collecting the speaking utterance mid-sentence
    window.__sarkarSaathiUtterance = utterance;

    utterance.lang = targetLang;
    utterance.rate = 0.96; // Comfortable listening pace
    utterance.pitch = 1.0;

    // Voice selection: prioritize matching language tag
    const voices = availableVoices.length > 0 ? availableVoices : window.speechSynthesis.getVoices();
    const langPrefix = targetLang.split('-')[0].toLowerCase();

    // Prefer exact tag, then prefix match, then Indian English for accent, then system default
    const voice = voices.find(v => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
                  voices.find(v => v.lang.toLowerCase().startsWith(langPrefix)) ||
                  voices.find(v => v.lang.toLowerCase().includes('en-in')) ||
                  voices.find(v => v.default) ||
                  null;

    if (voice) {
      utterance.voice = voice;
    }

    // Chrome 15-second freeze prevention heartbeat
    if (heartbeatRef.current) clearInterval(heartbeatRef.current);
    heartbeatRef.current = setInterval(() => {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
      } else {
        clearInterval(heartbeatRef.current);
        heartbeatRef.current = null;
      }
    }, 10000);

    utterance.onstart = () => {
      setIsSpeaking(true);
      if (onStartCallback) onStartCallback();
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      currentUtteranceRef.current = null;
      window.__sarkarSaathiUtterance = null;
      if (heartbeatRef.current) {
        clearInterval(heartbeatRef.current);
        heartbeatRef.current = null;
      }
      if (onEndCallback) onEndCallback();
    };

    utterance.onerror = (e) => {
      setIsSpeaking(false);
      currentUtteranceRef.current = null;
      window.__sarkarSaathiUtterance = null;
      if (heartbeatRef.current) {
        clearInterval(heartbeatRef.current);
        heartbeatRef.current = null;
      }
      // 'canceled' or 'interrupted' is expected when user interrupts
      if (e.error !== 'canceled' && e.error !== 'interrupted') {
        console.warn('SpeechSynthesis error:', e.error);
        if (onErrorCallback) onErrorCallback(e);
      }
    };

    // Ensure any paused state is resumed
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      currentUtteranceRef.current = null;
      window.__sarkarSaathiUtterance = null;
      if (heartbeatRef.current) {
        clearInterval(heartbeatRef.current);
        heartbeatRef.current = null;
      }
      setIsSpeaking(false);
    }
  };

  return (
    <LanguageContext.Provider value={{
      lang,
      toggleLanguage,
      setLanguage: setSpecificLanguage,
      fontSize,
      changeFontSize,
      t,
      speakText,
      stopSpeaking,
      isSpeaking
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
