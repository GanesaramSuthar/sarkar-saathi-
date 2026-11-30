import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Bookmark, 
  Trash2, 
  CheckCircle2, 
  FileCheck, 
  Clock, 
  Compass, 
  ArrowRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { SCHEMES } from '../data/schemesData';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSchemes } from '../context/SavedSchemesContext';
import SchemeCard from '../components/SchemeCard';

export default function SavedSchemesPage() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const { savedSchemeIds, toggleSaveScheme, eligibilityHistory, documentChecklistState } = useSavedSchemes();

  const [activeTab, setActiveTab] = useState('schemes'); // schemes, eligibility, checklists

  const savedSchemes = SCHEMES.filter(s => savedSchemeIds.includes(s.id));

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
                {lang === 'hi' ? 'मेरी सुरक्षित योजनाएं (My Schemes)' : 'My Saved Schemes'}
              </h1>
              <p className="text-xs font-semibold text-blue-950">
                {lang === 'hi' ? 'आपकी बुकमार्क योजनाएं, पात्रता परिणाम व दस्तावेज़' : 'Your saved schemes, assessments & checklists'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-6 space-y-6">
        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-1.5 shadow-sm max-w-xl mx-auto">
          <div className="grid grid-cols-3 gap-1">
            <button
              onClick={() => setActiveTab('schemes')}
              className={`py-2 px-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'schemes'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
            >
              {lang === 'hi' ? `योजनाएं (${savedSchemes.length})` : `Schemes (${savedSchemes.length})`}
            </button>
            <button
              onClick={() => setActiveTab('eligibility')}
              className={`py-2 px-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'eligibility'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
            >
              {lang === 'hi' ? `पात्रता (${eligibilityHistory.length})` : `Checks (${eligibilityHistory.length})`}
            </button>
            <button
              onClick={() => setActiveTab('checklists')}
              className={`py-2 px-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                activeTab === 'checklists'
                  ? 'bg-[#172554] text-white shadow-sm'
                  : 'text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
            >
              {lang === 'hi' ? 'दस्तावेज़' : 'Checklists'}
            </button>
          </div>
        </div>

        {/* TAB 1: Saved Schemes List */}
        {activeTab === 'schemes' && (
          <div>
            {savedSchemes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {savedSchemes.map(scheme => (
                  <SchemeCard key={scheme.id} scheme={scheme} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border-2 border-dashed border-gray-300 p-8 text-center max-w-md mx-auto space-y-4 my-8">
                <div className="w-16 h-16 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center mx-auto">
                  <Bookmark className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 font-['Poppins']">
                    {lang === 'hi' ? 'कोई योजना सुरक्षित नहीं है' : 'No schemes saved yet'}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {lang === 'hi' 
                      ? 'किसी भी योजना कार्ड पर बुकमार्क आइकन दबाकर उसे यहाँ सहेजें।' 
                      : 'Bookmark schemes from the browse page to easily track them here.'}
                  </p>
                </div>
                <button
                  onClick={() => navigate('/explore')}
                  className="px-5 py-2.5 bg-[#172554] hover:bg-blue-900 text-white rounded-xl text-xs font-bold"
                >
                  {lang === 'hi' ? 'योजनाएं खोजें' : 'Browse Schemes'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Past Eligibility History */}
        {activeTab === 'eligibility' && (
          <div className="space-y-4 max-w-2xl mx-auto">
            {eligibilityHistory.length > 0 ? (
              eligibilityHistory.map((rec) => (
                <div key={rec.id} className="bg-white rounded-2xl border-2 border-gray-200 p-4 shadow-sm space-y-3">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="flex items-center space-x-1 font-semibold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{new Date(rec.timestamp).toLocaleDateString()}</span>
                    </span>
                    <span className="font-bold text-[#172554]">
                      {rec.profile?.state} • {rec.profile?.occupation}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2 bg-emerald-50 rounded-xl border border-emerald-200">
                      <span className="font-black text-emerald-800 text-base block">{rec.summary?.greenCount || 0}</span>
                      <span className="text-[10px] text-emerald-900 font-bold">🟢 {lang === 'hi' ? 'पात्र' : 'Eligible'}</span>
                    </div>
                    <div className="p-2 bg-amber-50 rounded-xl border border-amber-200">
                      <span className="font-black text-amber-800 text-base block">{rec.summary?.yellowCount || 0}</span>
                      <span className="text-[10px] text-amber-900 font-bold">🟡 {lang === 'hi' ? 'जांच' : 'Review'}</span>
                    </div>
                    <div className="p-2 bg-rose-50 rounded-xl border border-rose-200">
                      <span className="font-black text-rose-800 text-base block">{rec.summary?.redCount || 0}</span>
                      <span className="text-[10px] text-rose-900 font-bold">🔴 {lang === 'hi' ? 'अपात्र' : 'Ineligible'}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => navigate('/eligibility')}
                      className="text-xs font-bold text-[#172554] hover:text-blue-900 flex items-center space-x-1"
                    >
                      <span>{lang === 'hi' ? 'पुनः जांचें' : 'Check Again'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-3xl border-2 border-dashed border-gray-300 p-8 text-center max-w-md mx-auto space-y-4 my-8">
                <CheckCircle2 className="w-12 h-12 text-gray-400 mx-auto" />
                <h3 className="text-base font-bold text-gray-900">
                  {lang === 'hi' ? 'कोई पात्रता जांच रिकॉर्ड नहीं है' : 'No eligibility checks yet'}
                </h3>
                <button
                  onClick={() => navigate('/eligibility')}
                  className="px-5 py-2.5 bg-[#172554] text-white rounded-xl text-xs font-bold"
                >
                  {lang === 'hi' ? 'पात्रता जांचें' : 'Check Eligibility'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Saved Checklists Track */}
        {activeTab === 'checklists' && (
          <div className="space-y-4 max-w-2xl mx-auto">
            {SCHEMES.slice(0, 4).map(scheme => {
              const statusMap = documentChecklistState[scheme.id] || {};
              const ready = scheme.documents.filter(d => statusMap[d.id] === 'available').length;
              const total = scheme.documents.length;
              const percent = Math.round((ready / total) * 100);

              return (
                <div key={scheme.id} className="bg-white rounded-2xl border-2 border-gray-200 p-4 shadow-sm flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-bold px-2 py-0.2 bg-yellow-100 text-[#172554] rounded">
                      {scheme.code}
                    </span>
                    <h4 className="text-sm font-bold text-gray-900 mt-1">
                      {lang === 'hi' ? scheme.nameHi : scheme.nameEn}
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {ready} / {total} {lang === 'hi' ? 'दस्तावेज़ तैयार' : 'documents ready'} ({percent}%)
                    </p>
                  </div>

                  <Link
                    to={`/checklist?scheme=${scheme.id}`}
                    className="px-3.5 py-1.5 bg-[#172554] text-white rounded-xl text-xs font-bold flex items-center space-x-1 flex-shrink-0"
                  >
                    <span>{lang === 'hi' ? 'खोलें' : 'Open'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
