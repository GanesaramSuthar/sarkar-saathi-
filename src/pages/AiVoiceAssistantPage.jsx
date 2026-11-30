import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Send, 
  RotateCcw, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Bot, 
  User, 
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SCHEMES } from '../data/schemesData';
import VoiceInteractionCard from '../components/VoiceInteractionCard';

export default function AiVoiceAssistantPage() {
  const { lang, setLanguage, speakText, stopSpeaking } = useLanguage();
  const navigate = useNavigate();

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

  const [isThinking, setIsThinking] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, interimTranscript]);

  // Read aloud helper
  const handleHearAnswer = (text) => {
    setIsSpeaking(true);
    speakText(text, lang === 'hi' ? 'hi-IN' : 'en-IN');
    setTimeout(() => setIsSpeaking(false), 8000);
  };

  // Natural Language scheme matching & recommendation algorithm
  const processCitizenQuery = (queryText) => {
    const q = queryText.toLowerCase();

    let matchedSchemes = [];
    let replyText = "";

    // 1. Farmer / Agriculture queries
    if (q.includes('kisaan') || q.includes('kisan') || q.includes('farmer') || q.includes('kheti') || q.includes('fasal') || q.includes('agriculture') || q.includes('krishi') || q.includes('beej') || q.includes('bima')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'agriculture');
      replyText = lang === 'hi'
        ? "बिल्कुल! किसानों के लिए सरकार की कई महत्वपूर्ण योजनाएं हैं। मुख्य रूप से 'पीएम किसान सम्मान निधि' (प्रति वर्ष ₹6,000) आपके लिए सबसे उपयोगी है। यदि आपको फसल बीमा या सस्ता कृषि लोन चाहिए तो किसान क्रेडिट कार्ड भी उपलब्ध है। आप किस राज्य में रहते हैं?"
        : "Certainly! For farmers, the Government provides key schemes like 'PM Kisan Samman Nidhi' offering ₹6,000 per year direct income support. In addition, crop insurance and Kisan Credit Cards are available. Which state do you reside in?";
    }
    // 2. Healthcare / Ayushman / Illness
    else if (q.includes('ayushman') || q.includes('bimar') || q.includes('doctor') || q.includes('hospital') || q.includes('ilaj') || q.includes('health') || q.includes('treatment') || q.includes('medicine') || q.includes('swasthya')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'healthcare');
      replyText = lang === 'hi'
        ? "स्वास्थ्य सहायता के लिए 'आयुष्मान भारत (PM-JAY)' योजना सबसे उपयुक्त है, जिसमें प्रति परिवार प्रति वर्ष ₹5 लाख तक का मुफ्त कैशलेस इलाज मिलता है। हाल ही में 70 वर्ष से ऊपर के सभी वरिष्ठ नागरिकों के लिए भी आयुष्मान वय वंदना कार्ड शुरू किया गया है।"
        : "For healthcare needs, 'Ayushman Bharat (PM-JAY)' provides up to ₹5 Lakh cashless treatment per year at empanelled hospitals. Also, all senior citizens aged 70+ are now covered under Ayushman Vaya Vandana.";
    }
    // 3. Pension / Elderly / 60 years
    else if (q.includes('pension') || q.includes('bujurg') || q.includes('vriddha') || q.includes('senior') || q.includes('old age') || q.includes('retirement') || q.includes('60 saal') || q.includes('60 years')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'pension');
      replyText = lang === 'hi'
        ? "पेंशन और सामाजिक सुरक्षा के लिए दो मुख्य योजनाएं हैं: 18 से 40 वर्ष की आयु में बचत के लिए 'अटल पेंशन योजना' (APY - ₹1,000 से ₹5,000 मासिक पेंशन), और 60 वर्ष से अधिक आयु के बीपीएल नागरिकों हेतु 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन'।"
        : "For pensions, you have 'Atal Pension Yojana' (APY) providing ₹1,000 to ₹5,000 guaranteed monthly pension, and National Old Age Pension for senior citizens. Are you currently working in the unorganized sector?";
    }
    // 4. Housing / Makan / Awas
    else if (q.includes('makan') || q.includes('ghar') || q.includes('awas') || q.includes('house') || q.includes('housing') || q.includes('kutcha') || q.includes('pucca') || q.includes('solar') || q.includes('bijli')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'housing');
      replyText = lang === 'hi'
        ? "मकान और आवास सहायता के लिए 'प्रधानमंत्री आवास योजना (ग्रामीण)' में पक्का मकान बनाने के लिए ₹1.20 लाख से ₹1.30 लाख की सहायता और 90 दिन की मनरेगा मजदूरी मिलती है। इसके अलावा 'पीएम सूर्य घर' योजना में छत पर सोलर लगाने पर ₹78,000 तक की सब्सिडी मिलती है।"
        : "For housing, 'PM Awas Yojana (PMAY-G)' provides ₹1.20 Lakh to ₹1.30 Lakh grant for constructing a pucca house. Additionally, 'PM Surya Ghar' provides up to ₹78,000 subsidy for rooftop solar.";
    }
    // 5. Daughter / Girl child / Beti / Women
    else if (q.includes('beti') || q.includes('ladli') || q.includes('girl') || q.includes('shadi') || q.includes('mahila') || q.includes('women') || q.includes('child') || q.includes('daughter')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'women-child');
      replyText = lang === 'hi'
        ? "बेटियों और महिलाओं के लिए: 10 वर्ष तक की बेटी के लिए 'सुकन्या समृद्धि योजना' (8.2% ब्याज दर और कर छूट), मध्य प्रदेश की बहनों के लिए 'लाड़ली बहना योजना' (₹1,250 प्रति माह), तथा गर्भवती माताओं के लिए 'मातृ वंदना योजना' उपलब्ध है।"
        : "For women and girl children, 'Sukanya Samriddhi Yojana' offers an attractive 8.2% interest rate for girls up to 10 years. For women in MP, 'Ladli Behna Yojana' offers ₹1,250/month.";
    }
    // 6. Business / Loan / Mudra / Street vendor / Dukan
    else if (q.includes('loan') || q.includes('mudra') || q.includes('business') || q.includes('dukan') || q.includes('vendor') || q.includes('rehri') || q.includes('thela') || q.includes('karobar') || q.includes('credit')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'business');
      replyText = lang === 'hi'
        ? "व्यवसाय शुरू करने या दुकान बढ़ाने के लिए: 'प्रधानमंत्री मुद्रा योजना' (बिना गारंटी ₹10 लाख से ₹20 लाख तक लोन) और रेहड़ी-पटरी विक्रेताओं के लिए 'पीएम स्वनिधि योजना' (₹10,000 से ₹50,000 तक 7% ब्याज सब्सिडी के साथ) उपलब्ध है।"
        : "For self-employment and small businesses, 'PM MUDRA Yojana' offers collateral-free loans up to ₹10 Lakhs to ₹20 Lakhs. For street vendors, 'PM SVANidhi' offers working capital loans up to ₹50,000.";
    }
    // 7. Artisans / Karigar / Vishwakarma / Skills
    else if (q.includes('karigar') || q.includes('badhai') || q.includes('lohar') || q.includes('vishwakarma') || q.includes('artisan') || q.includes('craft') || q.includes('darzi') || q.includes('tailor')) {
      matchedSchemes = SCHEMES.filter(s => s.id === 'pm-vishwakarma');
      replyText = lang === 'hi'
        ? "पारंपरिक शिल्पकारों और कारीगरों (बढ़ई, लोहार, दर्जी, कुम्हार, मोची) के लिए 'पीएम विश्वकर्मा योजना' है। इसमें प्रमाण पत्र, ₹500/दिन प्रशिक्षण स्टाइपेंड, ₹15,000 टूलकिट अनुदान और 5% ब्याज पर ₹3 लाख तक का लोन मिलता है।"
        : "For traditional artisans and craftspeople, 'PM Vishwakarma Scheme' provides certification, ₹500/day training stipend, ₹15,000 modern toolkit grant, and concessional loans up to ₹3 Lakh at 5% interest.";
    }
    // 8. Education / Student / Scholarship / College
    else if (q.includes('student') || q.includes('padhai') || q.includes('scholarship') || q.includes('college') || q.includes('chhatravritti') || q.includes('education') || q.includes('fee')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'education');
      replyText = lang === 'hi'
        ? "छात्रों के लिए 'पोस्ट-मैट्रिक छात्रवृत्ति' (SC/ST/OBC) के तहत कॉलेज की 100% फीस प्रतिपूर्ति और ₹13,500 तक वार्षिक रखरखाव भत्ता सीधे बैंक खाते में मिलता है। आप नेशनल स्कॉलरशिप पोर्टल (scholarships.gov.in) पर आवेदन कर सकते हैं।"
        : "For students, the 'Post Matric Scholarship' provides 100% tuition reimbursement and up to ₹13,500 annual allowance for SC/ST/OBC students via National Scholarship Portal.";
    }
    // Default helpful guidance
    else {
      matchedSchemes = SCHEMES.slice(0, 3);
      replyText = lang === 'hi'
        ? `मैंने आपके प्रश्न को समझा: "${queryText}"। आपकी सहायता के लिए हमने प्रमुख योजनाएं खोजी हैं। आप नीचे दी गई योजनाओं का विवरण देख सकते हैं या अपनी उम्र, व्यवसाय या राज्य का नाम बता सकते हैं ताकि मैं और सटीक योजना बता सकूँ।`
        : `I understood your query: "${queryText}". Here are the matching verified schemes. You can also tell me your occupation, age, or state for more tailored recommendations.`;
    }

    const aiMessage = {
      id: Date.now().toString(),
      sender: 'ai',
      text: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      recommendedSchemes: matchedSchemes
    };

    setMessages(prev => [...prev, aiMessage]);

    // Automatically speak the response aloud in voice mode
    handleHearAnswer(replyText);
  };

  const handleUserSubmission = (text) => {
    if (!text || !text.trim()) return;
    const cleanText = text.trim();
    const userMsg = {
      id: Date.now().toString(),
      sender: 'citizen',
      text: cleanText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setIsThinking(true);
    setTimeout(() => {
      processCitizenQuery(cleanText);
      setIsThinking(false);
    }, 500);
  };

  // Preset query pills for rural citizens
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
      en: "Beti ki padhai aur shadi ke liye kaun si yojana hai?",
      hi: "बेटी की पढ़ाई और शादी के लिए कौन सी बचत योजना है?"
    },
    {
      en: "Dukan ya chota vyapar shuru karne ke liye bina guarantee loan chahiye",
      hi: "दुकान या व्यापार शुरू करने के लिए बिना गारंटी लोन चाहिए"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col pb-24 md:pb-8">
      {/* Top Header Bar */}
      <div className="bg-[#F5B91B] border-b-2 border-yellow-500 text-[#172554] px-4 py-3 sm:py-4 sticky top-0 z-30 shadow-sm">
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
                  {lang === 'hi' ? 'बोलकर पूछें, अपनी भाषा में जवाब पाएं' : 'Conversational Public Service Assistant'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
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

      {/* Main Conversation Container */}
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
                {lang === 'hi' ? 'हिंदी और अंग्रेजी दोनों भाषाओं में समर्थित' : 'Speaks Hindi & Indian English'}
              </p>
            </div>
          </div>

          <button
            onClick={() => handleHearAnswer(messages[0].text)}
            className="p-2 rounded-xl bg-yellow-100 text-[#172554] hover:bg-yellow-200"
            title="Listen to intro"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        {/* Message Thread */}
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

              {/* Matching Scheme Cards recommended by AI right inside chat! */}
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
                              {s.code}
                            </span>
                            <span className="text-xs font-bold text-gray-900 line-clamp-1">
                              {lang === 'hi' ? s.nameHi : s.nameEn}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-emerald-800 line-clamp-1">
                            {lang === 'hi' ? s.benefitSummaryHi : s.benefitSummaryEn}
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

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Prompt Pills */}
        <div className="space-y-1.5 pt-2">
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            {lang === 'hi' ? 'सुझाए गए प्रश्न (क्लिक करके पूछें):' : 'Suggested questions (click to ask):'}
          </p>
          <div className="flex overflow-x-auto pb-1 gap-2 scrollbar-none">
            {presetPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  const text = lang === 'hi' ? p.hi : p.en;
                  handleUserSubmission(text);
                }}
                className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white hover:bg-yellow-100 text-gray-800 text-xs font-semibold border border-gray-300 hover:border-yellow-400 transition-colors shadow-sm flex-shrink-0"
              >
                {lang === 'hi' ? p.hi : p.en}
              </button>
            ))}
          </div>
        </div>

        {/* Upgraded Voice Interaction System (Wispr Flow + Web Speech Fallback) */}
        <VoiceInteractionCard
          onSendMessage={handleUserSubmission}
          lang={lang}
          onLanguageChange={setLanguage}
          isAiThinking={isThinking}
        />
      </div>
    </div>
  );
}
