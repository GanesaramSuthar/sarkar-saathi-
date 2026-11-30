import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  User, 
  Phone, 
  Globe, 
  Type, 
  Volume2, 
  ShieldCheck, 
  Check, 
  Save, 
  ExternalLink,
  HelpCircle,
  PhoneCall
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSchemes } from '../context/SavedSchemesContext';

export default function ProfilePage() {
  const { lang, setLanguage, fontSize, changeFontSize } = useLanguage();
  const navigate = useNavigate();
  const { citizenProfile, updateProfile } = useSavedSchemes();

  const [formData, setFormData] = useState({
    name: citizenProfile.name || '',
    state: citizenProfile.state || 'Uttar Pradesh',
    district: citizenProfile.district || 'Varanasi',
    occupation: citizenProfile.occupation || 'Farmer'
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const helplines = [
    { titleEn: 'Kisan Call Center (Agriculture)', titleHi: 'किसान कॉल सेंटर (कृषि सहायता)', number: '1551', descEn: 'Free farmer advice from agriculture scientists', descHi: 'कृषि वैज्ञानिकों से फसलों और कीटों पर मुफ्त सलाह' },
    { titleEn: 'Ayushman Bharat National Health Helpline', titleHi: 'आयुष्मान भारत स्वास्थ्य हेल्पलाइन', number: '14555', descEn: 'Hospital empanelment and card status', descHi: 'अस्पताल भर्ती और कार्ड सहायता' },
    { titleEn: 'Senior Citizen Helpline (Elder Line)', titleHi: 'वरिष्ठ नागरिक हेल्पलाइन (एल्डर लाइन)', number: '14567', descEn: 'Free support and legal assistance for elderly', descHi: 'बुजुर्गों के लिए मुफ्त सहायता एवं कानूनी सलाह' },
    { titleEn: 'Women in Distress Helpline', titleHi: 'महिला सुरक्षा एवं सहायता हेल्पलाइन', number: '1091', descEn: '24x7 emergency response for women', descHi: '24x7 महिला आपातकालीन सहायता' },
    { titleEn: 'PM-KISAN Samman Nidhi Helpdesk', titleHi: 'पीएम-किसान हेल्पलाइन', number: '155261', descEn: 'Installment status and eKYC assistance', descHi: 'किस्त और ई-केवाईसी संबंधी सहायता' },
    { titleEn: 'National Cyber Crime Reporting Helpline', titleHi: 'साइबर वित्तीय धोखाधड़ी हेल्पलाइन', number: '1930', descEn: 'Immediate complaint for online fraud / OTP theft', descHi: 'ऑनलाइन बैंक फ्रॉड या ओटीपी धोखाधड़ी पर तुरंत कॉल करें' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-24 md:pb-12">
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
            <div>
              <h1 className="text-lg sm:text-xl font-black tracking-tight font-['Poppins']">
                {lang === 'hi' ? 'नागरिक प्रोफाइल व हेल्पलाइन' : 'Profile & Helplines'}
              </h1>
              <p className="text-xs font-semibold text-blue-950">
                {lang === 'hi' ? 'सेटिंग्स, भाषा चयन एवं आपातकालीन नंबर' : 'Settings, preferences & emergency directories'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-6 space-y-6">
        {/* Profile Form Card */}
        <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-3 pb-3 border-b border-gray-100">
            <div className="w-12 h-12 rounded-2xl bg-yellow-100 flex items-center justify-center text-[#172554] border border-yellow-300">
              <User className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-gray-900 font-['Poppins']">
                {lang === 'hi' ? 'नागरिक मूल जानकारी' : 'Citizen Information'}
              </h2>
              <p className="text-xs text-gray-500">
                {lang === 'hi' ? 'यह जानकारी आपकी योजनाओं को फ़िल्टर करने में उपयोग होती है' : 'Used locally to tailor scheme recommendations'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {lang === 'hi' ? 'आपका नाम (Citizen Name)' : 'Citizen Name'}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={lang === 'hi' ? 'नाम दर्ज करें' : 'Enter name'}
                  className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-2.5 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#F5B91B]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {lang === 'hi' ? 'राज्य (State)' : 'State'}
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-2.5 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#F5B91B]"
                >
                  <option value="Uttar Pradesh">Uttar Pradesh (उत्तर प्रदेश)</option>
                  <option value="Madhya Pradesh">Madhya Pradesh (मध्य प्रदेश)</option>
                  <option value="Bihar">Bihar (बिहार)</option>
                  <option value="Rajasthan">Rajasthan (राजस्थान)</option>
                  <option value="Maharashtra">Maharashtra (महाराष्ट्र)</option>
                  <option value="All India">All India (सम्पूर्ण भारत)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {lang === 'hi' ? 'जिला (District)' : 'District'}
                </label>
                <input
                  type="text"
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  placeholder={lang === 'hi' ? 'जिले का नाम' : 'District'}
                  className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-2.5 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#F5B91B]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  {lang === 'hi' ? 'व्यवसाय (Occupation)' : 'Occupation'}
                </label>
                <select
                  value={formData.occupation}
                  onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                  className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-2.5 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#F5B91B]"
                >
                  <option value="Farmer">Farmer (किसान)</option>
                  <option value="Laborer">Daily Wage Laborer (मजदूर)</option>
                  <option value="Artisan">Artisan / Vishwakarma (कारीगर)</option>
                  <option value="Shopkeeper">Shopkeeper / Vendor (दुकानदार)</option>
                  <option value="Student">Student (विद्यार्थी)</option>
                  <option value="Unemployed">Other (अन्य)</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              {savedSuccess && (
                <span className="text-xs font-bold text-green-700 flex items-center space-x-1">
                  <Check className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'सफलतापूर्वक सुरक्षित हुआ!' : 'Profile Saved Successfully!'}</span>
                </span>
              )}
              <button
                type="submit"
                className="ml-auto px-5 py-2.5 bg-[#172554] hover:bg-blue-900 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm"
              >
                <Save className="w-4 h-4" />
                <span>{lang === 'hi' ? 'सुरक्षित करें' : 'Save Profile'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Accessibility & Preferences */}
        <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 sm:p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
            {lang === 'hi' ? 'पसंदीदा सेटिंग्स (Preferences)' : 'Preferences'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Language */}
            <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200">
              <label className="text-xs font-bold text-gray-700 block mb-2 flex items-center space-x-1">
                <Globe className="w-3.5 h-3.5 text-blue-700" />
                <span>{lang === 'hi' ? 'भाषा (Language)' : 'Language'}</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLanguage('hi')}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    lang === 'hi' ? 'bg-[#172554] text-white border-[#172554]' : 'bg-white text-gray-700 border-gray-300'
                  }`}
                >
                  हिन्दी
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    lang === 'en' ? 'bg-[#172554] text-white border-[#172554]' : 'bg-white text-gray-700 border-gray-300'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            {/* Font Size */}
            <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200">
              <label className="text-xs font-bold text-gray-700 block mb-2 flex items-center space-x-1">
                <Type className="w-3.5 h-3.5 text-blue-700" />
                <span>{lang === 'hi' ? 'अक्षर का आकार (Text Size)' : 'Text Size'}</span>
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => changeFontSize('normal')}
                  className={`py-2 rounded-xl text-xs font-bold border ${fontSize === 'normal' ? 'bg-[#172554] text-white' : 'bg-white text-gray-700'}`}
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => changeFontSize('large')}
                  className={`py-2 rounded-xl text-xs font-bold border ${fontSize === 'large' ? 'bg-[#172554] text-white' : 'bg-white text-gray-700'}`}
                >
                  A+
                </button>
                <button
                  type="button"
                  onClick={() => changeFontSize('xlarge')}
                  className={`py-2 rounded-xl text-xs font-bold border ${fontSize === 'xlarge' ? 'bg-[#172554] text-white' : 'bg-white text-gray-700'}`}
                >
                  A++
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* National Helplines Directory */}
        <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-2">
            <PhoneCall className="w-5 h-5 text-blue-700" />
            <h3 className="text-base sm:text-lg font-bold text-gray-900 font-['Poppins']">
              {lang === 'hi' ? 'राष्ट्रीय टोल-फ्री सरकारी हेल्पलाइन डायरेक्टरी' : 'Official National Government Helplines'}
            </h3>
          </div>

          <div className="space-y-3">
            {helplines.map((hl, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900">
                    {lang === 'hi' ? hl.titleHi : hl.titleEn}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    {lang === 'hi' ? hl.descHi : hl.descEn}
                  </p>
                </div>

                <a
                  href={`tel:${hl.number}`}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold flex items-center space-x-1.5 flex-shrink-0 shadow-sm"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{hl.number}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
