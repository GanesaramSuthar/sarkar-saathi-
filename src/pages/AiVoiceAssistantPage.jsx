import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Sparkles, 
  ArrowRight, 
  Bot, 
  User, 
  ArrowLeft,
  Radio,
  Mic,
  MessageSquare,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SCHEMES } from '../data/schemesData';
import VoiceTypingInput from '../components/VoiceTypingInput';
import TwoWayVoiceOverlay from '../components/TwoWayVoiceOverlay';

export default function AiVoiceAssistantPage() {
  const { lang, setLanguage, speakText, stopSpeaking, isSpeaking } = useLanguage();
  const navigate = useNavigate();

  // Mode Selection: 'chat' (Mode 1: Text Chat with Voice Typing) or 'voice' (Mode 2: Two-Way Voice Conversation)
  const [activeMode, setActiveMode] = useState('chat'); // 'chat' | 'voice'

  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: lang === 'hi' 
        ? "नमस्ते! मैं आपका सरकार साथी AI हूँ। आप बोलकर या लिखकर अपनी समस्या बता सकते हैं। जैसे: 'मैं एक किसान हूँ, मुझे सरकारी योजना चाहिए' या 'बुजुर्गों के लिए कौन सी पेंशन है?'"
        : "Namaste! I am your Sarkar Saathi AI Assistant. You can speak or type your question. For example: 'I am a farmer looking for support' or 'What pensions are available for senior citizens?'",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      recommendedSchemes: []
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  // Read aloud helper for individual messages
  const handleHearAnswer = (text) => {
    speakText(text, { lang: lang === 'hi' ? 'hi-IN' : 'en-IN' });
  };

  // Local fallback knowledge matching in case server is temporarily unreachable
  const processLocalQueryFallback = (queryText) => {
    const q = queryText.toLowerCase();
    let matchedSchemes = [];
    let replyText = "";

    if (q.includes('kisan') || q.includes('kisaan') || q.includes('farmer') || q.includes('kheti') || q.includes('fasal')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'agriculture');
      replyText = lang === 'hi'
        ? "किसानों के लिए मुख्य रूप से 'पीएम किसान सम्मान निधि' (प्रति वर्ष ₹6,000) और किसान क्रेडिट कार्ड (4% ब्याज पर ऋण) उपलब्ध हैं। आप किस राज्य में रहते हैं?"
        : "For farmers, 'PM Kisan Samman Nidhi' offers ₹6,000 per year direct income support, and Kisan Credit Card provides subsidized credit at 4%.";
    } else if (q.includes('ayushman') || q.includes('hospital') || q.includes('ilaj') || q.includes('health')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'healthcare');
      replyText = lang === 'hi'
        ? "स्वास्थ्य सुरक्षा के लिए 'आयुष्मान भारत (PM-JAY)' में प्रति परिवार प्रति वर्ष ₹5 लाख तक का कैशलेस इलाज मिलता है। 70 वर्ष से ऊपर के सभी नागरिकों को भी मुफ्त कवर दिया जा रहा है।"
        : "For healthcare, 'Ayushman Bharat PM-JAY' provides up to ₹5 Lakh cashless treatment per family per year.";
    } else if (q.includes('pension') || q.includes('bujurg') || q.includes('60 saal')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'pension');
      replyText = lang === 'hi'
        ? "पेंशन योजनाओं में 'अटल पेंशन योजना' (18-40 वर्ष के लिए ₹1,000-₹5,000 गारंटीड पेंशन) और वृद्धावस्था पेंशन उपलब्ध है।"
        : "For pensions, you can enroll in 'Atal Pension Yojana' (guaranteed ₹1,000-₹5,000 monthly pension) or National Old Age Pension.";
    } else {
      matchedSchemes = SCHEMES.slice(0, 3);
      replyText = lang === 'hi'
        ? `मैंने आपका प्रश्न समझा: "${queryText}"। आपके लिए प्रमुख सरकारी योजनाएं नीचे दी गई हैं। आप अपनी उम्र या व्यवसाय भी बता सकते हैं।`
        : `I understood your query: "${queryText}". Here are the matching verified schemes. You can also specify your occupation or age.`;
    }

    return { replyText, matchedSchemes };
  };

  /**
   * Unified Submission pipeline used by both Mode 1 (Voice Typing) and Mode 2 (Two-Way Voice)
   * Sends to existing AI backend `/api/ai/ask` with conversation history for follow-ups!
   */
  const submitCitizenQuestion = async (text) => {
    if (!text || !text.trim()) return null;
    const cleanText = text.trim();

    // 1. Add citizen question to conversation history
    const userMsg = {
      id: Date.now().toString(),
      sender: 'citizen',
      text: cleanText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsThinking(true);

    try {
      // 2. Call existing AI Backend API with conversation history for context-aware follow-ups
      const response = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          query: cleanText,
          language: lang,
          conversationHistory: messages.slice(-6)
        })
      });

      let replyText = '';
      let matchedSchemes = [];

      if (response.ok) {
        const data = await response.json();
        replyText = data.answer || '';
        matchedSchemes = data.schemes || [];
      } else {
        const fallback = processLocalQueryFallback(cleanText);
        replyText = fallback.replyText;
        matchedSchemes = fallback.matchedSchemes;
      }

      const aiMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedSchemes: matchedSchemes
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsThinking(false);

      // In Mode 1 (standard chat), optionally read aloud
      if (activeMode === 'chat') {
        handleHearAnswer(replyText);
      }

      return { replyText, matchedSchemes };
    } catch (err) {
      console.warn('Backend call failed, using local fallback:', err.message);
      const fallback = processLocalQueryFallback(cleanText);

      const aiMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: fallback.replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedSchemes: fallback.matchedSchemes
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsThinking(false);

      if (activeMode === 'chat') {
        handleHearAnswer(fallback.replyText);
      }

      return fallback;
    }
  };

  // Preset query pills for quick citizen questions
  const presetPrompts = [
    {
      en: "Main ek kisaan hoon. Mujhe sarkari yojanaon ke baare mein jaana hai.",
      hi: "मैं एक किसान हूँ। मुझे सरकारी योजनाओं के बारे में जानना है।"
    },
    {
      en: "Meri umar 60 saal hai, mujhe pension kaise milegi?",
      hi: "मेरी उम्र 60 साल है, मुझे वृद्धावस्था पेंशन कैसे मिलेगी?"
    },
    {
      en: "Ayushman Bharat card kaise banwayein aur 5 lakh ka ilaj kaise lein?",
      hi: "आयुष्मान भारत कार्ड कैसे बनवाएं और 5 लाख का मुफ्त इलाज कैसे लें?"
    },
    {
      en: "Dukan ya chota vyapar shuru karne ke liye bina guarantee loan chahiye",
      hi: "दुकान या व्यापार शुरू करने के लिए बिना गारंटी लोन चाहिए"
    }
  ];

  // Latest AI message helper
  const latestAiMessage = [...messages].reverse().find(m => m.sender === 'ai');

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col pb-24 md:pb-8">
      {/* Top Header Bar */}
      <div className="bg-[#F5B91B] border-b-2 border-yellow-500 text-[#172554] px-4 py-3 sm:py-3.5 sticky top-0 z-30 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-[#172554] transition-colors"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-[#172554] text-[#F5B91B] flex items-center justify-center font-bold text-xs shadow">
                AI
              </div>
              <div>
                <h1 className="text-base sm:text-xl font-black tracking-tight font-['Poppins'] leading-tight">
                  {lang === 'hi' ? 'सरकार साथी AI वॉइस असिस्टेंट' : 'Sarkar Saathi AI Voice Assistant'}
                </h1>
                <p className="text-[11px] font-semibold text-blue-950">
                  {lang === 'hi' ? 'बोलकर पूछें, अपनी भाषा में जवाब पाएं' : 'Two-Way Voice & Chat Public Service Assistant'}
                </p>
              </div>
            </div>
          </div>

          {/* Top Right Controls: Mode Toggle & Reset */}
          <div className="flex items-center space-x-2">
            {/* Mode Switcher Pill */}
            <div className="flex bg-yellow-400/80 p-0.5 rounded-xl border border-yellow-500 text-xs">
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setActiveMode('chat');
                }}
                className={`px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1 transition-all ${
                  activeMode === 'chat'
                    ? 'bg-[#172554] text-white shadow-xs'
                    : 'text-[#172554] hover:bg-yellow-300'
                }`}
                title="Chat with Voice Typing (Mode 1)"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{lang === 'hi' ? 'चैट' : 'Chat'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setActiveMode('voice');
                }}
                className={`px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1 transition-all ${
                  activeMode === 'voice'
                    ? 'bg-[#172554] text-white shadow-xs'
                    : 'text-[#172554] hover:bg-yellow-300'
                }`}
                title="Two-Way Voice Mode (Mode 2)"
              >
                <Radio className="w-3.5 h-3.5 animate-pulse text-amber-300" />
                <span>{lang === 'hi' ? 'वॉइस मोड' : 'Voice Mode'}</span>
              </button>
            </div>

            {/* Reset Conversation */}
            <button
              onClick={() => {
                stopSpeaking();
                setMessages([messages[0]]);
              }}
              title="Reset Conversation"
              className="p-2 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-[#172554] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-3xl w-full mx-auto flex-1 flex flex-col px-4 sm:px-6 py-4 space-y-4">
        {/* Assistant Header Intro Card */}
        <div className="bg-white rounded-2xl border-2 border-yellow-300 p-3.5 flex items-center justify-between shadow-soft">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-2xl bg-[#172554] text-[#F5B91B] flex items-center justify-center font-bold text-sm shadow">
                <Bot className="w-6 h-6 text-[#F5B91B]" />
              </div>
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-sm text-[#172554]">Sarkar Saathi AI</span>
                <span className="bg-green-100 text-green-800 text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                  {lang === 'hi' ? 'सक्रिय' : 'Online'}
                </span>
              </div>
              <p className="text-xs text-gray-500">
                {lang === 'hi' ? 'वेब स्पीच वॉइस रिकॉग्निशन (हिंदी व अंग्रेजी)' : 'Browser-Native Voice Recognition (Hindi & English)'}
              </p>
            </div>
          </div>

          {/* Quick Action: Launch Full Two-Way Voice Mode */}
          {activeMode === 'chat' && (
            <button
              onClick={() => {
                stopSpeaking();
                setActiveMode('voice');
              }}
              className="px-3 py-1.5 rounded-xl bg-yellow-100 hover:bg-yellow-200 text-[#172554] text-xs font-bold flex items-center space-x-1.5 transition-colors border border-yellow-300 shadow-xs"
              title="Enter Two-Way Voice Mode"
            >
              <Radio className="w-3.5 h-3.5 text-red-600 animate-pulse" />
              <span>{lang === 'hi' ? 'दोतरफा बातचीत' : 'Voice Mode'}</span>
            </button>
          )}
        </div>

        {/* MODE 2: REAL TWO-WAY CONVERSATIONAL VOICE MODE (ChatGPT Voice Mode Style) */}
        {activeMode === 'voice' && (
          <TwoWayVoiceOverlay
            onSendMessage={submitCitizenQuestion}
            lang={lang}
            onLanguageChange={setLanguage}
            speakText={speakText}
            stopSpeaking={stopSpeaking}
            isSpeaking={isSpeaking}
            onClose={() => setActiveMode('chat')}
            latestAiMessage={latestAiMessage}
            isThinking={isThinking}
          />
        )}

        {/* Message Thread (Always visible or under overlay) */}
        <div className="flex-1 space-y-4 overflow-y-auto pb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'citizen' ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-end space-x-2 max-w-[90%] sm:max-w-[85%]">
                {msg.sender === 'ai' && (
                  <div className="w-8 h-8 rounded-full bg-[#172554] text-[#F5B91B] flex items-center justify-center font-bold text-xs flex-shrink-0 mb-1 shadow-sm">
                    AI
                  </div>
                )}

                <div
                  className={`rounded-2xl p-4 shadow-sm relative ${
                    msg.sender === 'citizen'
                      ? 'bg-[#172554] text-white rounded-br-sm'
                      : 'bg-white text-gray-900 border-2 border-gray-200 rounded-bl-sm'
                  }`}
                >
                  <p className="text-xs sm:text-sm leading-relaxed font-medium">
                    {msg.text}
                  </p>

                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-black/5 text-[10px] text-gray-400">
                    <span>{msg.timestamp}</span>

                    {msg.sender === 'ai' && (
                      <button
                        onClick={() => handleHearAnswer(msg.text)}
                        className="text-blue-900 hover:text-blue-700 font-bold flex items-center space-x-1 ml-3"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{lang === 'hi' ? 'सुनें' : 'Listen'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {msg.sender === 'citizen' && (
                  <div className="w-8 h-8 rounded-full bg-yellow-400 text-[#172554] flex items-center justify-center font-bold text-xs flex-shrink-0 mb-1 shadow-sm">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>

              {/* Matching Scheme Cards recommended by AI right inside chat */}
              {msg.recommendedSchemes && msg.recommendedSchemes.length > 0 && (
                <div className="mt-3 ml-10 max-w-[90%] space-y-2 w-full">
                  <span className="text-xs font-bold text-gray-600 uppercase tracking-wider block">
                    {lang === 'hi' ? '📌 आपके लिए अनुशंसित योजनाएं:' : '📌 Recommended Schemes for You:'}
                  </span>
                  <div className="grid grid-cols-1 gap-2.5">
                    {msg.recommendedSchemes.map((s) => (
                      <div
                        key={s.id}
                        className="p-3.5 rounded-2xl bg-white border-2 border-yellow-300 hover:border-[#172554] shadow-sm flex items-center justify-between gap-3 transition-all"
                      >
                        <div>
                          <div className="flex items-center space-x-1.5 mb-1">
                            <span className="bg-yellow-100 text-[#172554] text-[10px] font-black px-1.5 py-0.2 rounded">
                              {s.code || s.id}
                            </span>
                            <span className="text-xs font-bold text-gray-900 line-clamp-1">
                              {lang === 'hi' ? s.nameHi || s.name : s.nameEn || s.name}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-emerald-800 line-clamp-1">
                            {lang === 'hi' ? s.benefitSummaryHi || s.benefit : s.benefitSummaryEn || s.benefit}
                          </p>
                        </div>

                        <div className="flex items-center space-x-2 flex-shrink-0">
                          <Link
                            to={`/scheme/${s.id}`}
                            className="px-3 py-1.5 bg-[#172554] hover:bg-blue-900 text-white rounded-xl text-xs font-bold flex items-center space-x-1"
                          >
                            <span>{lang === 'hi' ? 'विवरण' : 'Details'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* AI Thinking Animation */}
          {isThinking && (
            <div className="flex items-center space-x-2 text-xs text-gray-500 font-semibold pl-10">
              <span className="w-2 h-2 rounded-full bg-[#F5B91B] animate-ping" />
              <span>{lang === 'hi' ? 'AI सोच रहा है...' : 'AI is thinking...'}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* MODE 1: Suggested Quick Prompt Pills */}
        {activeMode === 'chat' && (
          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
              {lang === 'hi' ? 'सुझाए गए प्रश्न (क्लिक करके पूछें):' : 'Suggested questions (click to ask):'}
            </p>
            <div className="flex overflow-x-auto pb-1 gap-2 scrollbar-none">
              {presetPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const text = lang === 'hi' ? p.hi : p.en;
                    submitCitizenQuestion(text);
                  }}
                  className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white hover:bg-yellow-100 text-gray-800 text-xs font-semibold border border-gray-300 hover:border-yellow-400 transition-colors shadow-sm flex-shrink-0"
                >
                  {lang === 'hi' ? p.hi : p.en}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* MODE 1: FEATURE ONE — SPEAK AND AUTOMATICALLY WRITE TEXT BESIDE CHAT INPUT */}
        {activeMode === 'chat' && (
          <div className="sticky bottom-0 pt-2 bg-[#FAFAF7]">
            <VoiceTypingInput
              value={inputQuery}
              onChange={setInputQuery}
              onSend={submitCitizenQuestion}
              lang={lang}
              disabled={isThinking}
              placeholder={
                lang === 'hi'
                  ? 'बोलकर या लिखकर पूछें (उदा. मुझे किसान योजना चाहिए)...'
                  : 'Speak or type your question here...'
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
