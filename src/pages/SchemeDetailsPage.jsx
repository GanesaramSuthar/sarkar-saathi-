import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Home, 
  Bookmark, 
  Share2, 
  Star, 
  ShieldCheck, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  ExternalLink, 
  Phone, 
  Video, 
  AlertTriangle,
  FileCheck,
  Building2,
  Calendar,
  X
} from 'lucide-react';
import { SCHEMES } from '../data/schemesData';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSchemes } from '../context/SavedSchemesContext';

export default function SchemeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang, t, speakText } = useLanguage();
  const { toggleSaveScheme, isSchemeSaved } = useSavedSchemes();

  const [activeTab, setActiveTab] = useState('overview'); // overview, eligibility, documents, process
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [guidanceModalOpen, setGuidanceModalOpen] = useState(false);

  const scheme = SCHEMES.find(s => s.id === id) || SCHEMES[0];
  const isSaved = isSchemeSaved(scheme.id);

  const name = lang === 'hi' ? scheme.nameHi : scheme.nameEn;
  const ministry = lang === 'hi' ? scheme.ministryHi : scheme.ministryEn;
  const benefit = lang === 'hi' ? scheme.benefitSummaryHi : scheme.benefitSummaryEn;
  const description = lang === 'hi' ? scheme.shortDescHi : scheme.shortDescEn;

  const handleReadDetails = () => {
    const text = lang === 'hi'
      ? `${name}। ${benefit}। विभाग: ${ministry}। मुख्य पात्रता: ${scheme.eligibilityRules.summaryHi}`
      : `${name}. ${benefit}. Ministry: ${ministry}. Key eligibility: ${scheme.eligibilityRules.summaryEn}`;
    speakText(text);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: name,
        text: `${name} - ${benefit}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert(lang === 'hi' ? 'योजना का लिंक कॉपी हो गया है।' : 'Scheme link copied to clipboard.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-32 md:pb-16">
      {/* Top Header Bar inspired by Phone 3 */}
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
            <h1 className="text-lg sm:text-xl font-black tracking-tight font-['Poppins']">
              {lang === 'hi' ? 'योजना विवरण' : 'Scheme Details'}
            </h1>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              onClick={handleReadDetails}
              title="सुनें / Listen"
              className="p-2 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-[#172554]"
            >
              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={handleShare}
              title="साझा करें / Share"
              className="p-2 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-[#172554]"
            >
              <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => toggleSaveScheme(scheme.id)}
              className={`p-2 rounded-xl ${isSaved ? 'bg-amber-500 text-white' : 'bg-yellow-400 text-[#172554]'}`}
            >
              <Bookmark className={`w-4 h-4 sm:w-5 sm:h-5 ${isSaved ? 'fill-white' : ''}`} />
            </button>
            <Link
              to="/"
              className="p-2 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-[#172554]"
              aria-label="Home"
            >
              <Home className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-4 space-y-4">
        {/* Scheme Banner Graphic Box (Phone 3 inspiration) */}
        <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-[#172554] via-blue-900 to-indigo-950 text-white relative shadow-md">
          {/* Subtle National Tricolor Ribbon */}
          <div className="h-1 w-full flex">
            <div className="h-full w-1/3 bg-[#FF9933]"></div>
            <div className="h-full w-1/3 bg-white"></div>
            <div className="h-full w-1/3 bg-[#138808]"></div>
          </div>

          <div className="p-5 sm:p-7 relative z-10">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="bg-yellow-400 text-[#172554] text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {scheme.code}
              </span>
              <span className="bg-white/20 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">
                {scheme.level === 'Central Government' ? (lang === 'hi' ? 'केंद्रीय योजना' : 'Central Scheme') : (lang === 'hi' ? 'राज्य योजना' : 'State Scheme')}
              </span>
              <span className="text-xs text-yellow-300 font-semibold flex items-center ml-auto">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 text-green-400" />
                {scheme.verifiedDate}
              </span>
            </div>

            <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight font-['Poppins'] leading-tight mb-2">
              {name}
            </h2>

            <p className="text-xs sm:text-sm text-gray-200 font-medium mb-4 flex items-center">
              <Building2 className="w-4 h-4 mr-1.5 text-yellow-300 flex-shrink-0" />
              <span>{ministry}</span>
            </p>

            {/* Benefit Box inside Banner */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/20">
              <span className="text-[11px] font-bold text-yellow-300 uppercase tracking-wider block">
                {lang === 'hi' ? '★ प्रमुख लाभ' : '★ Scheme Benefit'}
              </span>
              <p className="text-sm sm:text-lg font-black text-white mt-0.5">
                {benefit}
              </p>
            </div>

            {/* Popularity Stars & Show Video Button (Matching Phone 3) */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
              <div className="flex items-center space-x-1">
                <span className="text-xs text-gray-300 mr-1.5 font-medium">
                  {lang === 'hi' ? 'लोकप्रियता:' : 'Popularity:'}
                </span>
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < scheme.popularityStars ? 'fill-amber-400 stroke-amber-400' : 'text-gray-500'}`}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={() => setVideoModalOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-white text-[#172554] hover:bg-yellow-300 text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-all"
              >
                <Video className="w-4 h-4 text-red-600" />
                <span>{lang === 'hi' ? 'वीडियो गाइड' : 'Show Video'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Dedicated Tabs (Phone 3 Exact Structure: Details, Criteria, Documents, Process) */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-1.5 shadow-sm">
          <div className="grid grid-cols-4 gap-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-2.5 px-1 sm:px-3 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'overview'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
            >
              {t('tabs.overview')}
            </button>
            <button
              onClick={() => setActiveTab('eligibility')}
              className={`py-2.5 px-1 sm:px-3 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'eligibility'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
            >
              {t('tabs.eligibility')}
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`py-2.5 px-1 sm:px-3 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'documents'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
            >
              {t('tabs.documents')}
            </button>
            <button
              onClick={() => setActiveTab('process')}
              className={`py-2.5 px-1 sm:px-3 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'process'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
            >
              {t('tabs.process')}
            </button>
          </div>
        </div>

        {/* Tab 1: Overview (विवरण) */}
        {activeTab === 'overview' && (
          <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 sm:p-6 shadow-sm space-y-6">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 font-['Poppins'] mb-2">
                {lang === 'hi' ? 'योजना के बारे में' : 'About the Scheme'}
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
                {lang === 'hi' ? scheme.overview.aboutHi : scheme.overview.aboutEn}
              </p>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 font-['Poppins'] mb-3">
                {lang === 'hi' ? 'मुख्य लाभ व विशेषताएं' : 'Key Benefits & Features'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {scheme.overview.keyBenefits.map((b, i) => (
                  <div key={i} className="flex items-start space-x-2.5 p-3 rounded-2xl bg-amber-50/50 border border-yellow-200">
                    <CheckCircle2 className="w-5 h-5 text-green-700 flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-semibold text-gray-800">
                      {lang === 'hi' ? b.hi : b.en}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 text-xs text-gray-600">
              <div>
                <span className="font-bold text-gray-900 block">{lang === 'hi' ? 'लांच वर्ष:' : 'Launch Year:'}</span>
                <span>{scheme.overview.launchYear}</span>
              </div>
              <div>
                <span className="font-bold text-gray-900 block">{lang === 'hi' ? 'कार्यान्वयन एजेंसी:' : 'Implementing Agency:'}</span>
                <span>{scheme.overview.implementingAgency}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Eligibility (पात्रता) */}
        {activeTab === 'eligibility' && (
          <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 sm:p-6 shadow-sm space-y-6">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 font-['Poppins'] mb-2">
                {lang === 'hi' ? 'कौन आवेदन कर सकता है? (पात्रता सारांश)' : 'Who can apply? (Eligibility Summary)'}
              </h3>
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 font-medium text-xs sm:text-sm leading-relaxed">
                {lang === 'hi' ? scheme.eligibilityRules.summaryHi : scheme.eligibilityRules.summaryEn}
              </div>
            </div>

            {/* Structured Criteria Box */}
            <div>
              <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-3">
                {lang === 'hi' ? 'विस्तृत शर्तें' : 'Detailed Conditions'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                  <span className="text-gray-500 font-medium block">{lang === 'hi' ? 'आयु सीमा' : 'Age Limit'}</span>
                  <span className="font-bold text-gray-900">
                    {scheme.eligibilityRules.minAge} से {scheme.eligibilityRules.maxAge} वर्ष
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                  <span className="text-gray-500 font-medium block">{lang === 'hi' ? 'लक्षित लाभार्थी' : 'Target Beneficiaries'}</span>
                  <span className="font-bold text-gray-900">
                    {scheme.targetBeneficiaries.join(', ')}
                  </span>
                </div>
              </div>
            </div>

            {/* Exclusions Box */}
            <div>
              <h4 className="text-sm font-bold text-red-700 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <XCircle className="w-4 h-4" />
                <span>{lang === 'hi' ? 'कौन पात्र नहीं है? (अपवाद)' : 'Who is NOT Eligible? (Exclusions)'}</span>
              </h4>
              <div className="space-y-2">
                {(lang === 'hi' ? scheme.eligibilityRules.exclusionsHi : scheme.eligibilityRules.exclusionsEn).map((ex, i) => (
                  <div key={i} className="flex items-start space-x-2 p-2.5 rounded-xl bg-red-50/60 border border-red-200 text-xs text-red-900 font-medium">
                    <span className="text-red-500 font-bold">•</span>
                    <span>{ex}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Documents Required (दस्तावेज़) */}
        {activeTab === 'documents' && (
          <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 sm:p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 font-['Poppins']">
                  {lang === 'hi' ? 'आवेदन हेतु आवश्यक दस्तावेज़' : 'Required Documents for Application'}
                </h3>
                <p className="text-xs text-gray-500 font-medium">
                  {lang === 'hi' ? 'आवेदन शुरू करने से पहले इन कागजातों को तैयार रखें' : 'Keep these documents ready before proceeding to apply'}
                </p>
              </div>

              <Link
                to={`/checklist?scheme=${scheme.id}`}
                className="flex items-center space-x-1 text-xs font-bold text-[#172554] bg-yellow-100 hover:bg-yellow-200 px-3 py-1.5 rounded-xl border border-yellow-300"
              >
                <FileCheck className="w-4 h-4 text-[#172554]" />
                <span>{lang === 'hi' ? 'चेकलिस्ट खोलें' : 'Open Checklist'}</span>
              </Link>
            </div>

            <div className="space-y-3">
              {scheme.documents.map((doc) => (
                <div key={doc.id} className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-start justify-between gap-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="text-sm font-bold text-gray-900">
                          {lang === 'hi' ? doc.nameHi : doc.nameEn}
                        </h4>
                        {doc.required ? (
                          <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.2 rounded-full">
                            {lang === 'hi' ? 'अनिवार्य' : 'Mandatory'}
                          </span>
                        ) : (
                          <span className="bg-gray-200 text-gray-700 text-[10px] font-medium px-2 py-0.2 rounded-full">
                            {lang === 'hi' ? 'वैकल्पिक' : 'Optional'}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        {lang === 'hi' ? doc.descHi : doc.descEn}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Application Process (आवेदन प्रक्रिया) */}
        {activeTab === 'process' && (
          <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 sm:p-6 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wider block mb-1">
                {lang === 'hi' ? 'आवेदन का माध्यम' : 'Application Mode'}
              </span>
              <p className="text-sm font-bold text-[#172554]">
                {lang === 'hi' ? scheme.applicationProcess.modeHi : scheme.applicationProcess.mode}
              </p>
            </div>

            {/* Step-by-Step Guidance */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
                {lang === 'hi' ? 'चरणबद्ध आवेदन प्रक्रिया' : 'Step-by-Step Procedure'}
              </h4>

              {scheme.applicationProcess.steps.map((st) => (
                <div key={st.step} className="flex items-start space-x-3.5 relative">
                  <div className="w-8 h-8 rounded-full bg-[#172554] text-[#F5B91B] flex items-center justify-center font-bold text-sm flex-shrink-0 shadow">
                    {st.step}
                  </div>
                  <div className="flex-1 bg-gray-50 rounded-2xl p-3.5 border border-gray-200">
                    <h5 className="text-sm font-bold text-gray-900 leading-snug">
                      {lang === 'hi' ? st.titleHi : st.titleEn}
                    </h5>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      {lang === 'hi' ? st.descHi : st.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Official Portal Notice */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-yellow-300 space-y-2">
              <div className="flex items-center space-x-2 text-amber-900 font-bold text-xs uppercase">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>{lang === 'hi' ? 'आधिकारिक सरकारी वेबसाइट' : 'Official Government Portal'}</span>
              </div>
              <p className="text-xs text-gray-700">
                {t('officialPortalWarning')}
              </p>
              <div className="pt-2">
                <a
                  href={scheme.applicationProcess.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#172554] hover:bg-blue-900 text-white rounded-xl text-xs font-bold shadow-sm"
                >
                  <span>{lang === 'hi' ? 'आधिकारिक पोर्टल पर जाएं' : 'Go to Official Portal'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Helpline */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-blue-50 border border-blue-200">
              <div className="flex items-center space-x-2.5">
                <Phone className="w-5 h-5 text-blue-700" />
                <div>
                  <span className="text-[11px] text-gray-500 font-bold uppercase block">
                    {lang === 'hi' ? 'टोल-फ्री हेल्पलाइन' : 'Official Helpline'}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-blue-950">
                    {scheme.applicationProcess.helpline}
                  </span>
                </div>
              </div>
              <a
                href={`tel:${scheme.applicationProcess.helpline.split('/')[0].replace(/[^0-9]/g, '')}`}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold"
              >
                {lang === 'hi' ? 'कॉल करें' : 'Call'}
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Two Large Bottom Action Buttons (Sticky/Prominent as required in Section 4) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t-2 border-gray-200 p-3 sm:p-4 shadow-lg">
        <div className="max-w-4xl mx-auto grid grid-cols-2 gap-3 sm:gap-4">
          {/* Button 1: Check My Eligibility */}
          <button
            onClick={() => navigate(`/eligibility?scheme=${scheme.id}`)}
            className="w-full py-3 sm:py-3.5 px-3 rounded-2xl bg-[#172554] hover:bg-blue-950 text-white font-extrabold text-xs sm:text-base flex items-center justify-center space-x-2 shadow-md active:scale-95 transition-all border border-blue-900"
          >
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 stroke-[2.5]" />
            <span>{t('checkEligibility')}</span>
          </button>

          {/* Button 2: Start Application Guidance */}
          <button
            onClick={() => setGuidanceModalOpen(true)}
            className="w-full py-3 sm:py-3.5 px-3 rounded-2xl bg-[#F5B91B] hover:bg-yellow-400 text-[#172554] font-black text-xs sm:text-base flex items-center justify-center space-x-2 shadow-md active:scale-95 transition-all border border-yellow-400"
          >
            <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
            <span>{t('startGuidance')}</span>
          </button>
        </div>
      </div>

      {/* Video Guide Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Video className="w-5 h-5 text-red-600" />
                <h3 className="font-bold text-base text-gray-900">
                  {lang === 'hi' ? 'योजना आधिकारिक वीडियो गाइड' : 'Official Scheme Video Guide'}
                </h3>
              </div>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video bg-gray-900 rounded-2xl flex flex-col items-center justify-center text-white p-4 text-center">
              <Video className="w-12 h-12 text-yellow-400 mb-2 opacity-80" />
              <p className="text-sm font-bold">{name}</p>
              <p className="text-xs text-gray-400 mt-1">
                {lang === 'hi' ? 'आधिकारिक यूट्यूब व प्रसार भारती ट्यूटोरियल' : 'Official Portal Tutorial & Documentary'}
              </p>
              <a
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(scheme.nameEn + ' official how to apply')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold inline-flex items-center space-x-1.5"
              >
                <span>{lang === 'hi' ? 'यूट्यूब पर वीडियो देखें' : 'Watch on YouTube'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-[11px] text-gray-500 text-center mt-3">
              {lang === 'hi' 
                ? 'यह वीडियो केवल नागरिक जागरूकता एवं आवेदन मार्गदर्शन हेतु है।' 
                : 'This video guide is for public awareness and application assistance only.'}
            </p>
          </div>
        </div>
      )}

      {/* Start Application Guidance Modal (No fake submissions; leads directly to official portals & CSC guidelines) */}
      {guidanceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-green-600" />
                <h3 className="font-bold text-base sm:text-lg text-[#172554]">
                  {lang === 'hi' ? 'आवेदन मार्गदर्शन' : 'Application Guidance'}
                </h3>
              </div>
              <button
                onClick={() => setGuidanceModalOpen(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-yellow-50 border border-yellow-300">
              <p className="text-xs font-semibold text-yellow-900 leading-relaxed">
                {lang === 'hi'
                  ? 'सरकार साथी एआई सीधे आवेदन जमा नहीं करता है। हम आपको आधिकारिक सरकारी पोर्टल और निकटतम सीएससी केंद्र तक सुरक्षित पहुंचाते हैं ताकि आप बिना किसी धोखाधड़ी के आवेदन कर सकें।'
                  : 'Sarkar Saathi AI does not submit applications directly. We guide you safely to the official government portal and nearest CSC Kendra to protect you from fraud and fees.'}
              </p>
            </div>

            {/* Application Paths */}
            <div className="space-y-3">
              {/* Option 1: Official Portal Online */}
              <div className="p-4 rounded-2xl bg-gray-50 border-2 border-blue-200">
                <span className="text-[10px] uppercase font-bold text-blue-700 block mb-1">
                  {lang === 'hi' ? 'विकल्प 1: स्वयं ऑनलाइन आवेदन करें' : 'Option 1: Self-Service Online'}
                </span>
                <h4 className="text-sm font-bold text-gray-900">
                  {scheme.applicationProcess.officialPortalUrl}
                </h4>
                <p className="text-xs text-gray-600 mt-1 mb-3">
                  {lang === 'hi'
                    ? 'यदि आपके पास आधार से लिंक मोबाइल नंबर और ओटीपी है, तो आप सीधे आधिकारिक पोर्टल पर फॉर्म भर सकते हैं।'
                    : 'If your mobile is linked to Aadhaar for OTP, you can directly register on the official portal.'}
                </p>
                <a
                  href={scheme.applicationProcess.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#172554] hover:bg-blue-900 text-white rounded-xl text-xs font-bold"
                >
                  <span>{lang === 'hi' ? 'पोर्टल खोलें (नई विंडो)' : 'Open Official Portal'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Option 2: Common Service Centre (CSC) Offline */}
              <div className="p-4 rounded-2xl bg-gray-50 border-2 border-emerald-200">
                <span className="text-[10px] uppercase font-bold text-emerald-700 block mb-1">
                  {lang === 'hi' ? 'विकल्प 2: सीएससी / जन सेवा केंद्र (गाँव में)' : 'Option 2: Nearest CSC Center'}
                </span>
                <h4 className="text-sm font-bold text-gray-900">
                  {lang === 'hi' ? 'अपने नजदीकी सीएससी या ग्राहक सेवा केंद्र पर जाएं' : 'Visit Nearest Common Service Center'}
                </h4>
                <p className="text-xs text-gray-600 mt-1 mb-3">
                  {lang === 'hi'
                    ? 'यदि बायोमेट्रिक फिंगरप्रिंट की आवश्यकता है, तो अपने ग्राम पंचायत के सीएससी वीएलई (VLE) से संपर्क करें।'
                    : 'If biometric fingerprint verification is needed, visit your Gram Panchayat CSC kiosk.'}
                </p>
                <a
                  href="https://locator.csccloud.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold"
                >
                  <span>{lang === 'hi' ? 'नजदीकी सीएससी खोजें' : 'Locate Nearest CSC'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="pt-2 text-center">
              <button
                onClick={() => setGuidanceModalOpen(false)}
                className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold"
              >
                {lang === 'hi' ? 'समझ गया, बंद करें' : 'Got it, Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
