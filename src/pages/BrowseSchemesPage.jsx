import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Search, 
  Mic, 
  MicOff, 
  Filter, 
  X, 
  Sparkles, 
  Building2, 
  SlidersHorizontal,
  RotateCcw,
  Volume2
} from 'lucide-react';
import { SCHEMES } from '../data/schemesData';
import { CATEGORIES } from '../data/categoriesData';
import SchemeCard from '../components/SchemeCard';
import { useLanguage } from '../context/LanguageContext';

export default function BrowseSchemesPage() {
  const { lang, t, speakText } = useLanguage();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('q') || '';
  const initialLevel = searchParams.get('level') || 'all';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLevel, setSelectedLevel] = useState(initialLevel);
  const [selectedState, setSelectedState] = useState('All');
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState('');

  // Sync state with URL params
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
    const q = searchParams.get('q');
    if (q) setSearchQuery(q);
  }, [searchParams]);

  // Voice Search Handler using Web Speech API
  const handleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(lang === 'hi' ? 'आपके ब्राउज़र में आवाज़ पहचान (Voice Search) समर्थित नहीं है। कृपया लिखकर खोजें।' : 'Voice search is not supported in this browser. Please type to search.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechError('');
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        setIsListening(false);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
        setSpeechError(lang === 'hi' ? 'आवाज़ पहचानी नहीं गई, कृपया दोबारा बोलें।' : 'Could not hear voice. Please try again.');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
    }
  };

  // Filter schemes based on search, category, level, and state
  const filteredSchemes = useMemo(() => {
    return SCHEMES.filter(scheme => {
      // 1. Category Filter
      if (selectedCategory !== 'all' && scheme.category !== selectedCategory) {
        return false;
      }

      // 2. Level Filter
      if (selectedLevel === 'central' && scheme.level !== 'Central Government') {
        return false;
      }
      if (selectedLevel === 'state' && scheme.level !== 'State Government') {
        return false;
      }

      // 3. State Filter
      if (selectedState !== 'All') {
        if (scheme.state !== 'All India' && scheme.state !== selectedState) {
          return false;
        }
      }

      // 4. Search Query (matches Hindi & English names, short desc, target beneficiaries, code)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchNameEn = scheme.nameEn.toLowerCase().includes(q);
        const matchNameHi = scheme.nameHi.toLowerCase().includes(q);
        const matchCode = scheme.code.toLowerCase().includes(q);
        const matchDescEn = scheme.shortDescEn.toLowerCase().includes(q);
        const matchDescHi = scheme.shortDescHi.toLowerCase().includes(q);
        const matchBeneficiary = scheme.targetBeneficiaries.some(b => b.toLowerCase().includes(q));
        const matchMinistry = scheme.ministryEn.toLowerCase().includes(q) || scheme.ministryHi.toLowerCase().includes(q);

        return matchNameEn || matchNameHi || matchCode || matchDescEn || matchDescHi || matchBeneficiary || matchMinistry;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedLevel, selectedState]);

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedLevel('all');
    setSelectedState('All');
    setSearchParams({});
  };

  const filterChips = [
    { id: 'all', labelEn: 'All Schemes', labelHi: 'सभी योजनाएं' },
    { id: 'agriculture', labelEn: 'Agriculture', labelHi: 'कृषि एवं किसान' },
    { id: 'healthcare', labelEn: 'Healthcare', labelHi: 'स्वास्थ्य' },
    { id: 'pension', labelEn: 'Pension', labelHi: 'पेंशन' },
    { id: 'education', labelEn: 'Education', labelHi: 'शिक्षा' },
    { id: 'housing', labelEn: 'Housing', labelHi: 'आवास' },
    { id: 'employment', labelEn: 'Employment', labelHi: 'रोजगार' },
    { id: 'women-child', labelEn: 'Women & Child', labelHi: 'महिला व बाल' },
    { id: 'business', labelEn: 'Business', labelHi: 'व्यापार/मुद्रा' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-24 md:pb-12">
      {/* Top Header Bar inspired by Phone 2 */}
      <div className="bg-[#F5B91B] border-b-2 border-yellow-500 text-[#172554] px-4 py-3 sm:py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-[#172554] transition-colors"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <div>
              <h1 className="text-lg sm:text-2xl font-black tracking-tight font-['Poppins']">
                {lang === 'hi' ? 'सरकारी योजनाएं खोजें' : 'Browse Schemes'}
              </h1>
              <p className="text-xs font-semibold text-blue-950 hidden sm:block">
                {lang === 'hi' ? 'सभी प्रमाणित एवं सक्रिय सरकारी योजनाएं' : 'Explore verified & active government programs'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => navigate('/assistant')}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-full bg-[#172554] text-white text-xs font-bold shadow-sm border border-yellow-300"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>{lang === 'hi' ? 'एआई साथी' : 'Ask AI'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-5 space-y-5">
        {/* Search Bar with Voice Input */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-2 sm:p-2.5 shadow-sm">
          <div className="flex items-center space-x-2">
            <Search className="w-5 h-5 text-gray-400 ml-2 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="flex-1 bg-transparent py-2 px-1 text-sm sm:text-base text-gray-900 placeholder-gray-400 focus:outline-none font-medium"
            />

            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {/* Voice Search Button */}
            <button
              onClick={handleVoiceSearch}
              className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
                isListening
                  ? 'bg-red-600 text-white voice-wave-active'
                  : 'bg-yellow-100 hover:bg-[#F5B91B] text-[#172554] border border-yellow-300'
              }`}
              title={isListening ? 'सुन रहा हूँ...' : 'बोलकर खोजें / Voice Search'}
            >
              {isListening ? (
                <Mic className="w-5 h-5 animate-bounce stroke-[2.5]" />
              ) : (
                <Mic className="w-5 h-5 stroke-[2.2]" />
              )}
            </button>
          </div>

          {/* Listening Indicator or Error */}
          {isListening && (
            <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-red-600 px-2">
              <span className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
                <span>{lang === 'hi' ? 'सुन रहा हूँ... अपनी योजना या समस्या बोलें' : 'Listening... Speak your scheme or problem'}</span>
              </span>
              <button onClick={() => setIsListening(false)} className="text-gray-500 hover:text-gray-800">
                {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
              </button>
            </div>
          )}

          {speechError && (
            <div className="mt-2 pt-2 border-t border-gray-100 text-xs font-semibold text-amber-700 px-2">
              {speechError}
            </div>
          )}
        </div>

        {/* Level Filters (All, Central Govt, State Govt) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-1.5 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setSelectedLevel('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedLevel === 'all'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-gray-700 hover:text-black'
              }`}
            >
              {t('filterAll')}
            </button>
            <button
              onClick={() => setSelectedLevel('central')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedLevel === 'central'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-gray-700 hover:text-black'
              }`}
            >
              {t('filterCentral')}
            </button>
            <button
              onClick={() => setSelectedLevel('state')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedLevel === 'state'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-gray-700 hover:text-black'
              }`}
            >
              {t('filterState')}
            </button>
          </div>

          {/* State Selector Dropdown */}
          <div className="flex items-center space-x-2">
            <label className="text-xs font-bold text-gray-500">
              {lang === 'hi' ? 'राज्य:' : 'State:'}
            </label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="bg-white border-2 border-gray-200 rounded-xl px-2.5 py-1.5 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#F5B91B]"
            >
              <option value="All">{lang === 'hi' ? 'सम्पूर्ण भारत (All India)' : 'All India'}</option>
              <option value="Madhya Pradesh">Madhya Pradesh (मध्य प्रदेश)</option>
              <option value="Uttar Pradesh">Uttar Pradesh (उत्तर प्रदेश)</option>
              <option value="Bihar">Bihar (बिहार)</option>
              <option value="Rajasthan">Rajasthan (राजस्थान)</option>
              <option value="Maharashtra">Maharashtra (महाराष्ट्र)</option>
            </select>
          </div>
        </div>

        {/* Category Filter Chips Horizontal Scroll */}
        <div className="overflow-x-auto pb-2 scrollbar-none flex items-center space-x-2">
          {filterChips.map(chip => (
            <button
              key={chip.id}
              onClick={() => setSelectedCategory(chip.id)}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                selectedCategory === chip.id
                  ? 'bg-[#F5B91B] text-[#172554] border-yellow-500 shadow-sm'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
              }`}
            >
              {lang === 'hi' ? chip.labelHi : chip.labelEn}
            </button>
          ))}
        </div>

        {/* Results Counter and Active Filter Tags */}
        <div className="flex items-center justify-between text-xs text-gray-600 font-semibold px-1">
          <p>
            {lang === 'hi'
              ? `${filteredSchemes.length} प्रमाणित योजनाएं उपलब्ध हैं`
              : `Showing ${filteredSchemes.length} verified government schemes`}
          </p>

          {(searchQuery || selectedCategory !== 'all' || selectedLevel !== 'all' || selectedState !== 'All') && (
            <button
              onClick={resetAllFilters}
              className="flex items-center space-x-1 text-red-600 hover:text-red-800 font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'फ़िल्टर हटाएं' : 'Reset Filters'}</span>
            </button>
          )}
        </div>

        {/* Schemes Grid */}
        {filteredSchemes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredSchemes.map(scheme => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-3xl border-2 border-dashed border-gray-300 p-8 text-center max-w-lg mx-auto space-y-4 my-8">
            <div className="w-16 h-16 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 font-['Poppins']">
                {lang === 'hi' ? 'कोई योजना नहीं मिली' : 'No matching schemes found'}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {lang === 'hi' 
                  ? 'कृपया खोज शब्द बदलें या हमारे एआई साथी से सीधे अपनी भाषा में पूछें।' 
                  : 'Try searching with different keywords or ask our AI Voice Assistant.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
              <button
                onClick={resetAllFilters}
                className="w-full sm:w-auto px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold"
              >
                {lang === 'hi' ? 'सभी योजनाएं देखें' : 'View All Schemes'}
              </button>
              <button
                onClick={() => navigate('/assistant')}
                className="w-full sm:w-auto px-4 py-2 bg-[#F5B91B] hover:bg-yellow-400 text-[#172554] rounded-xl text-xs font-extrabold flex items-center justify-center space-x-1.5"
              >
                <Mic className="w-4 h-4 stroke-[2.5]" />
                <span>{lang === 'hi' ? 'एआई साथी से पूछें' : 'Ask AI Assistant'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
