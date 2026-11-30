import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Compass, 
  CheckCircle2, 
  Mic, 
  Bookmark, 
  Volume2, 
  ShieldCheck, 
  PhoneCall, 
  Sparkles, 
  ArrowRight,
  HelpCircle,
  FileText
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSchemes } from '../context/SavedSchemesContext';
import CategoryGrid from '../components/CategoryGrid';
import SchemeCard from '../components/SchemeCard';
import { SCHEMES } from '../data/schemesData';

export default function HomePage() {
  const { lang, t, speakText } = useLanguage();
  const { savedSchemeIds } = useSavedSchemes();
  const navigate = useNavigate();

  const handleReadWelcome = () => {
    const text = lang === 'hi'
      ? "नमस्ते! आपका सरकार साथी में स्वागत है। अपनी ज़रूरत और पात्रता के अनुसार सरकारी योजनाएं खोजें। नीचे दिए गए चार बड़े बटनों में से किसी एक को चुनें।"
      : "Namaste! Welcome to Sarkar Saathi. Find government schemes and benefits that match your needs. Choose from the four large action buttons below.";
    speakText(text);
  };

  const featuredSchemes = SCHEMES.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-24 md:pb-12">
      {/* Hero Welcome Section (Inspired by Phone 1) */}
      <section className="bg-gradient-to-b from-yellow-100/60 via-amber-50/40 to-[#FAFAF7] border-b border-yellow-200/60 pt-6 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Card */}
          <div className="bg-white rounded-3xl border-2 border-yellow-300 shadow-soft p-5 sm:p-7 relative overflow-hidden">
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-yellow-100 text-[#172554] text-xs font-bold mb-2.5 border border-yellow-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-green-700" />
                  <span>{t('verifiedPortal')}</span>
                </span>
                <h1 className="text-xl sm:text-3xl font-extrabold text-[#172554] tracking-tight leading-snug font-['Poppins']">
                  {t('greeting')}
                </h1>
                <p className="text-sm sm:text-base text-gray-700 font-medium mt-1.5 max-w-2xl leading-relaxed">
                  {t('subGreeting')}
                </p>
              </div>

              {/* Speak Button for Entire Greeting */}
              <button
                onClick={handleReadWelcome}
                title="नमस्ते बोलकर सुनें"
                className="p-2.5 rounded-2xl bg-yellow-100 hover:bg-yellow-200 text-[#172554] transition-colors border border-yellow-300 flex-shrink-0"
                aria-label="Read greeting aloud"
              >
                <Volume2 className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Prompt Sub-header: "Where do you want to start?" matching Reference Phone 1 */}
            <div className="mt-6 pt-5 border-t border-gray-100">
              <p className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">
                {lang === 'hi' ? 'आप कहां से शुरुआत करना चाहते हैं?' : 'Where do you want to start?'}
              </p>

              {/* Four Large Rectangular Action Buttons (Phone 1 exact structure) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {/* 1. Browse Government Schemes */}
                <button
                  onClick={() => navigate('/explore')}
                  className="w-full bg-white hover:bg-amber-50/50 rounded-2xl border-2 border-yellow-400 hover:border-[#172554] p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all active:scale-[0.99] text-left group"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-yellow-100 flex items-center justify-center text-[#172554] group-hover:bg-[#F5B91B] transition-colors flex-shrink-0 border border-yellow-300">
                      <Compass className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#172554] leading-tight">
                        {t('btnBrowse')}
                      </h2>
                      <p className="text-xs text-gray-500 font-medium mt-0.5">
                        {lang === 'hi' ? 'सभी केंद्रीय व राज्य योजनाएं' : 'Explore all central & state schemes'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#172554] group-hover:translate-x-1 transition-all" />
                </button>

                {/* 2. Check My Eligibility */}
                <button
                  onClick={() => navigate('/eligibility')}
                  className="w-full bg-white hover:bg-emerald-50/50 rounded-2xl border-2 border-emerald-400 hover:border-[#172554] p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all active:scale-[0.99] text-left group"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-800 group-hover:bg-emerald-500 group-hover:text-white transition-colors flex-shrink-0 border border-emerald-300">
                      <CheckCircle2 className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#172554] leading-tight">
                        {t('btnEligibility')}
                      </h2>
                      <p className="text-xs text-gray-500 font-medium mt-0.5">
                        {lang === 'hi' ? '3 मिनट में आसान पात्रता जांच' : 'Fast 3-minute criteria calculator'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#172554] group-hover:translate-x-1 transition-all" />
                </button>

                {/* 3. Ask AI Assistant (With prominent microphone icon) */}
                <button
                  onClick={() => navigate('/assistant')}
                  className="w-full bg-gradient-to-r from-amber-50 to-yellow-100/90 rounded-2xl border-2 border-[#F5B91B] hover:border-[#172554] p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all active:scale-[0.99] text-left group relative overflow-hidden"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-md voice-wave-active flex-shrink-0">
                      <Mic className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <h2 className="text-base sm:text-lg font-extrabold text-[#172554] leading-tight">
                          {t('btnAiAssistant')}
                        </h2>
                        <span className="bg-red-600 text-white text-[10px] font-black px-1.5 py-0.2 rounded uppercase animate-pulse">
                          VOICE
                        </span>
                      </div>
                      <p className="text-xs text-gray-700 font-medium mt-0.5">
                        {lang === 'hi' ? 'बोलकर पूछें, अपनी भाषा में जवाब पाएं' : 'Speak your question in Hindi or English'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-[#172554] group-hover:translate-x-1 transition-all" />
                </button>

                {/* 4. My Saved Schemes */}
                <button
                  onClick={() => navigate('/saved')}
                  className="w-full bg-white hover:bg-amber-50/50 rounded-2xl border-2 border-yellow-400 hover:border-[#172554] p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all active:scale-[0.99] text-left group"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-800 group-hover:bg-amber-400 group-hover:text-amber-950 transition-colors flex-shrink-0 border border-amber-300">
                      <Bookmark className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h2 className="text-base sm:text-lg font-bold text-[#172554] leading-tight">
                          {t('btnSaved')}
                        </h2>
                        {savedSchemeIds.length > 0 && (
                          <span className="bg-[#172554] text-white text-[11px] font-bold px-2 py-0.2 rounded-full">
                            {savedSchemeIds.length}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 font-medium mt-0.5">
                        {lang === 'hi' ? 'सुरक्षित की गई योजनाएं व चेकलिस्ट' : 'Saved schemes, checks & checklists'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#172554] group-hover:translate-x-1 transition-all" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-10">
        {/* Section: Explore by Category (Matching Reference Phone 2) */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#172554] tracking-tight font-['Poppins']">
                {t('exploreCategory')}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 font-medium">
                {lang === 'hi' 
                  ? 'अपनी आवश्यकता के अनुसार श्रेणी चुनें और योजनाएं देखें' 
                  : 'Select a category to view relevant verified government schemes'}
              </p>
            </div>
            <Link
              to="/explore"
              className="text-xs sm:text-sm font-bold text-[#172554] hover:text-blue-900 flex items-center space-x-1 bg-yellow-100 hover:bg-yellow-200 px-3 py-1.5 rounded-xl border border-yellow-300 transition-colors"
            >
              <span>{lang === 'hi' ? 'सभी देखें' : 'View All'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <CategoryGrid />
        </section>

        {/* Section: Featured Government Schemes */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                <h2 className="text-lg sm:text-2xl font-extrabold text-[#172554] tracking-tight font-['Poppins']">
                  {lang === 'hi' ? 'लोकप्रिय एवं प्रमुख योजनाएं' : 'Featured National Schemes'}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 font-medium">
                {lang === 'hi' ? 'सीधे लाभ हस्तांतरण (DBT) और सबसे अधिक स्वीकृत योजनाएं' : 'High impact Direct Benefit Transfer and social security initiatives'}
              </p>
            </div>
            <Link
              to="/explore"
              className="text-xs sm:text-sm font-bold text-[#172554] hover:text-blue-900 flex items-center space-x-1"
            >
              <span>{lang === 'hi' ? 'और योजनाएं देखें' : 'More Schemes'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {featuredSchemes.map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        </section>

        {/* Section: Rural Helpline & Citizen Support Banner */}
        <section className="bg-gradient-to-r from-[#172554] to-blue-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="inline-block px-3 py-1 rounded-full bg-yellow-400 text-[#172554] text-xs font-black uppercase tracking-wider">
                {lang === 'hi' ? 'निःशुल्क नागरिक सेवा' : 'Toll-Free Public Assistance'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black font-['Poppins']">
                {lang === 'hi' ? 'किसी भी सरकारी योजना में समस्या आ रही है?' : 'Need guidance with any government scheme?'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-200 max-w-xl font-medium">
                {lang === 'hi' 
                  ? 'हमारे एआई साथी से अपनी भाषा में बात करें या सीधे आधिकारिक सरकारी हेल्पलाइन नंबरों पर संपर्क करें।' 
                  : 'Talk to our AI Assistant in your own language or connect directly to official government helpdesks.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => navigate('/assistant')}
                className="px-5 py-3 rounded-2xl bg-[#F5B91B] hover:bg-yellow-400 text-[#172554] font-extrabold text-sm flex items-center space-x-2 shadow-md transition-all active:scale-95"
              >
                <Mic className="w-4 h-4 stroke-[2.5]" />
                <span>{lang === 'hi' ? 'एआई से बात करें' : 'Talk to AI Assistant'}</span>
              </button>

              <button
                onClick={() => navigate('/profile')}
                className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 flex items-center space-x-2 transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{lang === 'hi' ? 'सभी हेल्पलाइन नंबर' : 'All Helplines'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Official Disclaimer */}
        <section className="p-4 rounded-2xl bg-yellow-50/70 border border-yellow-200 text-center">
          <p className="text-xs text-gray-600 font-medium leading-relaxed max-w-4xl mx-auto">
            {t('disclaimer')}
          </p>
        </section>
      </main>
    </div>
  );
}
