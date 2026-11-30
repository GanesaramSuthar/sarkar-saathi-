import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bookmark, Star, ArrowRight, Volume2, ShieldCheck, CheckCircle2, Building2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSchemes } from '../context/SavedSchemesContext';

export default function SchemeCard({ scheme }) {
  const { lang, speakText } = useLanguage();
  const { toggleSaveScheme, isSchemeSaved } = useSavedSchemes();
  const navigate = useNavigate();

  const isSaved = isSchemeSaved(scheme.id);

  const handleReadAloud = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const text = lang === 'hi'
      ? `${scheme.nameHi}। ${scheme.benefitSummaryHi}। ${scheme.shortDescHi}`
      : `${scheme.nameEn}. ${scheme.benefitSummaryEn}. ${scheme.shortDescEn}`;
    speakText(text);
  };

  const handleBookmark = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveScheme(scheme.id);
  };

  const name = lang === 'hi' ? scheme.nameHi : scheme.nameEn;
  const ministry = lang === 'hi' ? scheme.ministryHi : scheme.ministryEn;
  const benefit = lang === 'hi' ? scheme.benefitSummaryHi : scheme.benefitSummaryEn;
  const description = lang === 'hi' ? scheme.shortDescHi : scheme.shortDescEn;
  const beneficiaries = lang === 'hi' ? scheme.targetBeneficiariesHi || scheme.targetBeneficiaries : scheme.targetBeneficiaries;

  return (
    <div className="bg-white rounded-2xl border-2 border-gray-200 hover:border-[#F5B91B] shadow-card hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group">
      {/* Top Bar with Ministry & Level */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#172554] border border-blue-200 flex items-center gap-1">
              <Building2 className="w-3 h-3 text-blue-700" />
              {scheme.level === 'Central Government' ? (lang === 'hi' ? 'केंद्र सरकार' : 'Central Govt') : (lang === 'hi' ? 'राज्य सरकार' : 'State Govt')}
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              {scheme.code}
            </span>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={handleReadAloud}
              title={lang === 'hi' ? 'योजना के बारे में सुनें' : 'Listen to scheme details'}
              className="p-1.5 rounded-lg text-gray-500 hover:text-black hover:bg-yellow-100 transition-colors"
              aria-label="Listen"
            >
              <Volume2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleBookmark}
              title={isSaved ? (lang === 'hi' ? 'हटाएं' : 'Remove') : (lang === 'hi' ? 'सुरक्षित करें' : 'Save')}
              className={`p-1.5 rounded-lg transition-colors ${
                isSaved ? 'text-amber-500 bg-amber-50' : 'text-gray-400 hover:text-amber-600 hover:bg-gray-100'
              }`}
              aria-label="Save Scheme"
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500 stroke-amber-500' : ''}`} />
            </button>
          </div>
        </div>

        {/* Scheme Title */}
        <Link to={`/scheme/${scheme.id}`} className="group-hover:text-blue-900">
          <h3 className="font-bold text-base sm:text-lg text-gray-900 leading-snug tracking-tight mb-1 font-['Poppins']">
            {name}
          </h3>
        </Link>

        {/* Ministry Subtitle */}
        <p className="text-xs text-gray-500 font-medium line-clamp-1 mb-3">
          {ministry}
        </p>

        {/* Benefit Highlight Box */}
        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-300 rounded-xl p-3 mb-3">
          <div className="flex items-start space-x-2">
            <div className="w-5 h-5 rounded-full bg-[#F5B91B] text-[#172554] flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
              ₹
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-yellow-800 tracking-wider">
                {lang === 'hi' ? 'योजना लाभ / आर्थिक सहायता' : 'Scheme Benefit'}
              </span>
              <p className="text-xs sm:text-sm font-extrabold text-[#172554] leading-tight mt-0.5">
                {benefit}
              </p>
            </div>
          </div>
        </div>

        {/* Short Description */}
        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-3">
          {description}
        </p>

        {/* Beneficiaries Tags */}
        <div className="mt-auto pt-2 flex flex-wrap gap-1.5">
          {beneficiaries && beneficiaries.slice(0, 3).map((b, i) => (
            <span key={i} className="text-[10px] font-semibold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md">
              {b}
            </span>
          ))}
          {beneficiaries && beneficiaries.length > 3 && (
            <span className="text-[10px] font-semibold text-gray-500 px-1 py-0.5">
              +{beneficiaries.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 flex items-center justify-between gap-2">
        {/* Star Rating & Verified */}
        <div className="flex items-center space-x-1">
          <div className="flex text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${i < scheme.popularityStars ? 'fill-amber-400 stroke-amber-400' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className="text-[10px] font-bold text-green-700 flex items-center ml-1">
            <ShieldCheck className="w-3 h-3 mr-0.5" />
            {lang === 'hi' ? 'सत्यापित' : 'Verified'}
          </span>
        </div>

        {/* View Details Button */}
        <Link
          to={`/scheme/${scheme.id}`}
          className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#172554] hover:bg-blue-900 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
        >
          <span>{lang === 'hi' ? 'विवरण देखें' : 'View Details'}</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
        </Link>
      </div>
    </div>
  );
}
