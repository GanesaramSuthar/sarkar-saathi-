import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Globe, Volume2, Search, X, Mic, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Header({ onOpenMenu }) {
  const { lang, toggleLanguage, fontSize, changeFontSize, t, speakText } = useLanguage();
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [quickSearchQuery, setQuickSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleQuickSearchSubmit = (e) => {
    e.preventDefault();
    if (quickSearchQuery.trim()) {
      navigate(`/explore?q=${encodeURIComponent(quickSearchQuery.trim())}`);
      setQuickSearchOpen(false);
      setQuickSearchQuery('');
    }
  };

  const handleReadHeader = () => {
    const text = lang === 'hi' 
      ? "सरकार साथी एआई। हर योजना की सही जानकारी, आपकी अपनी भाषा में। भारत सरकार एवं राज्य सरकारों की सभी योजनाओं की प्रामाणिक जानकारी।"
      : "Sarkar Saathi AI. Real information on every scheme in your own language. Official guidance for Central and State government schemes.";
    speakText(text);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F5B91B] text-[#172554] shadow-md border-b-2 border-yellow-500">
        {/* National Tricolor Top Thin Ribbon */}
        <div className="h-1 w-full flex">
          <div className="h-full w-1/3 bg-[#FF9933]"></div>
          <div className="h-full w-1/3 bg-white"></div>
          <div className="h-full w-1/3 bg-[#138808]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Left: Hamburger & Logo */}
            <div className="flex items-center space-x-3">
              <button 
                onClick={onOpenMenu}
                aria-label="Open Menu"
                className="p-2 rounded-lg bg-yellow-400/80 hover:bg-yellow-400 text-[#172554] focus:outline-none focus:ring-2 focus:ring-[#172554] transition-colors"
              >
                <Menu className="w-6 h-6 stroke-[2.5]" />
              </button>

              <Link to="/" className="flex items-center space-x-2.5 group">
                {/* Government Style Emblem Icon */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#172554] flex items-center justify-center text-[#F5B91B] shadow-sm border border-yellow-300 flex-shrink-0">
                  <div className="relative flex items-center justify-center">
                    {/* Ashoka Chakra 24-spoke inspired circle motif */}
                    <div className="w-8 h-8 rounded-full border-2 border-dashed border-[#F5B91B] flex items-center justify-center">
                      <span className="font-bold text-xs tracking-tighter text-[#F5B91B]">SS</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center space-x-1.5">
                    <span className="font-black text-lg sm:text-2xl tracking-tight text-[#172554] leading-tight group-hover:text-black transition-colors font-['Poppins']">
                      {lang === 'hi' ? 'सरकार साथी' : 'SARKAR SAATHI'}
                    </span>
                    <span className="bg-[#172554] text-[#F5B91B] text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded tracking-wider">
                      AI
                    </span>
                  </div>
                  <span className="text-[11px] sm:text-xs font-semibold text-[#172554]/90 tracking-tight leading-tight hidden xs:block">
                    {t('tagline')}
                  </span>
                </div>
              </Link>
            </div>

            {/* Right: Actions (Language Toggle, Font Scaling, Audio Read, Search) */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Audio Listen Aloud */}
              <button
                onClick={handleReadHeader}
                title="बोलकर सुनें / Listen aloud"
                className="p-2 rounded-lg bg-yellow-400/80 hover:bg-yellow-400 text-[#172554] transition-colors"
                aria-label="Read page header aloud"
              >
                <Volume2 className="w-5 h-5" />
              </button>

              {/* Text Size Adjuster for Elderly Citizens */}
              <div className="hidden sm:flex items-center bg-white/80 rounded-lg p-0.5 border border-yellow-400">
                <button
                  onClick={() => changeFontSize('normal')}
                  className={`px-2 py-0.5 text-xs font-bold rounded ${fontSize === 'normal' ? 'bg-[#172554] text-white' : 'text-[#172554]'}`}
                  title="Normal Text Size"
                >
                  A
                </button>
                <button
                  onClick={() => changeFontSize('large')}
                  className={`px-2 py-0.5 text-xs font-bold rounded ${fontSize === 'large' ? 'bg-[#172554] text-white' : 'text-[#172554]'}`}
                  title="Large Text Size"
                >
                  A+
                </button>
              </div>

              {/* Search Toggle Icon */}
              <button
                onClick={() => setQuickSearchOpen(!quickSearchOpen)}
                className="p-2 rounded-lg bg-yellow-400/80 hover:bg-yellow-400 text-[#172554] transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5 stroke-[2.5]" />
              </button>

              {/* High-visibility Language Switcher Pill */}
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#172554] hover:bg-blue-900 text-white text-xs sm:text-sm font-bold shadow-sm transition-all border border-yellow-300"
                aria-label="Toggle language between Hindi and English"
              >
                <Globe className="w-4 h-4 text-[#F5B91B]" />
                <span>{lang === 'hi' ? 'English' : 'हिन्दी'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Search Dropdown Bar */}
        {quickSearchOpen && (
          <div className="bg-white border-t border-yellow-300 px-4 py-3 shadow-lg">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleQuickSearchSubmit} className="flex items-center space-x-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={quickSearchQuery}
                    onChange={(e) => setQuickSearchQuery(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    autoFocus
                    className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border-2 border-[#172554] rounded-xl text-sm focus:outline-none focus:bg-white text-gray-900 font-medium"
                  />
                  <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  {quickSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setQuickSearchQuery('')}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuickSearchOpen(false);
                    navigate('/assistant');
                  }}
                  className="p-2.5 bg-[#F5B91B] hover:bg-yellow-500 rounded-xl text-[#172554] font-bold"
                  title="Voice Search via AI Assistant"
                >
                  <Mic className="w-5 h-5 stroke-[2.5]" />
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#172554] hover:bg-blue-900 text-white rounded-xl text-sm font-bold"
                >
                  {lang === 'hi' ? 'खोजें' : 'Search'}
                </button>
              </form>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
