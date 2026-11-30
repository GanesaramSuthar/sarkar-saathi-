import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Globe, Type, Volume2, Shield, Phone, Sparkles, Home, Compass, CheckCircle2, Bookmark, FileCheck, ExternalLink, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSchemes } from '../context/SavedSchemesContext';

export default function SidebarDrawer({ isOpen, onClose }) {
  const { lang, setLanguage, fontSize, changeFontSize, speakText } = useLanguage();
  const { citizenProfile, savedSchemeIds } = useSavedSchemes();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLinkClick = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white shadow-2xl flex flex-col z-50">
        {/* Drawer Header */}
        <div className="bg-[#F5B91B] text-[#172554] p-4 flex items-center justify-between border-b-2 border-yellow-600">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-full bg-[#172554] text-[#F5B91B] flex items-center justify-center font-bold text-sm shadow">
              SS
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight font-['Poppins']">
                {lang === 'hi' ? 'सरकार साथी AI' : 'Sarkar Saathi AI'}
              </h2>
              <p className="text-[11px] font-semibold text-blue-950">
                {lang === 'hi' ? 'नागरिक सेवा केंद्र' : 'Citizen Assistance Portal'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-yellow-400 hover:bg-yellow-500 text-[#172554] transition-colors"
            aria-label="Close Menu"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Citizen Profile Pill */}
        <div className="bg-gray-50 p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                {lang === 'hi' ? 'नागरिक प्रोफाइल' : 'Citizen Profile'}
              </span>
              <p className="text-sm font-bold text-gray-900">
                {citizenProfile.name || (lang === 'hi' ? 'अतिथि नागरिक' : 'Guest Citizen')}
              </p>
              <p className="text-xs text-gray-600">
                {citizenProfile.state || 'All India'} • {citizenProfile.occupation || 'All Occupations'}
              </p>
            </div>
            <button
              onClick={() => handleLinkClick('/profile')}
              className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200 hover:bg-blue-100"
            >
              {lang === 'hi' ? 'बदलें' : 'Edit'}
            </button>
          </div>
        </div>

        {/* Scrollable Navigation Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {/* Main Links */}
          <div className="space-y-1">
            <button
              onClick={() => handleLinkClick('/')}
              className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-gray-800 hover:bg-yellow-50 hover:text-[#172554] font-medium text-sm transition-colors text-left"
            >
              <Home className="w-5 h-5 text-gray-500" />
              <span>{lang === 'hi' ? 'मुख्य पृष्ठ (होम)' : 'Home'}</span>
            </button>

            <button
              onClick={() => handleLinkClick('/explore')}
              className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-gray-800 hover:bg-yellow-50 hover:text-[#172554] font-medium text-sm transition-colors text-left"
            >
              <Compass className="w-5 h-5 text-gray-500" />
              <span>{lang === 'hi' ? 'सभी सरकारी योजनाएं' : 'Browse All Schemes'}</span>
            </button>

            <button
              onClick={() => handleLinkClick('/eligibility')}
              className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-gray-800 hover:bg-yellow-50 hover:text-[#172554] font-medium text-sm transition-colors text-left"
            >
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span>{lang === 'hi' ? 'पात्रता कैलकुलेटर' : 'Check My Eligibility'}</span>
            </button>

            <button
              onClick={() => handleLinkClick('/assistant')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-yellow-100/70 border border-yellow-300 text-[#172554] font-bold text-sm transition-colors text-left"
            >
              <div className="flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-amber-600" />
                <span>{lang === 'hi' ? 'एआई बोलता साथी (Voice)' : 'Ask AI Voice Assistant'}</span>
              </div>
              <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded font-extrabold uppercase">
                AI
              </span>
            </button>

            <button
              onClick={() => handleLinkClick('/checklist')}
              className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-gray-800 hover:bg-yellow-50 hover:text-[#172554] font-medium text-sm transition-colors text-left"
            >
              <FileCheck className="w-5 h-5 text-blue-600" />
              <span>{lang === 'hi' ? 'दस्तावेज़ तैयारी चेकलिस्ट' : 'Document Checklist'}</span>
            </button>

            <button
              onClick={() => handleLinkClick('/saved')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-gray-800 hover:bg-yellow-50 hover:text-[#172554] font-medium text-sm transition-colors text-left"
            >
              <div className="flex items-center space-x-3">
                <Bookmark className="w-5 h-5 text-amber-500" />
                <span>{lang === 'hi' ? 'मेरी सुरक्षित योजनाएं' : 'My Saved Schemes'}</span>
              </div>
              {savedSchemeIds.length > 0 && (
                <span className="text-xs bg-[#172554] text-white px-2 py-0.5 rounded-full font-bold">
                  {savedSchemeIds.length}
                </span>
              )}
            </button>
          </div>

          <hr className="border-gray-200" />

          {/* Language Selector */}
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'भाषा चुनें / Select Language' : 'Select Language'}</span>
            </label>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <button
                onClick={() => setLanguage('hi')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                  lang === 'hi'
                    ? 'bg-[#172554] text-white border-[#172554]'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-300'
                }`}
              >
                हिन्दी (Hindi)
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                  lang === 'en'
                    ? 'bg-[#172554] text-white border-[#172554]'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-300'
                }`}
              >
                English (अंग्रेज़ी)
              </button>
            </div>
          </div>

          {/* Text Size Accessibility */}
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
              <Type className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'अक्षर आकार / Font Size' : 'Font Size'}</span>
            </label>
            <div className="grid grid-cols-3 gap-2 mt-1">
              <button
                onClick={() => changeFontSize('normal')}
                className={`py-1.5 px-2 rounded-lg text-xs font-bold border ${fontSize === 'normal' ? 'bg-[#172554] text-white border-[#172554]' : 'bg-gray-100 text-gray-700 border-gray-300'}`}
              >
                सामान्य (A)
              </button>
              <button
                onClick={() => changeFontSize('large')}
                className={`py-1.5 px-2 rounded-lg text-xs font-bold border ${fontSize === 'large' ? 'bg-[#172554] text-white border-[#172554]' : 'bg-gray-100 text-gray-700 border-gray-300'}`}
              >
                बड़ा (A+)
              </button>
              <button
                onClick={() => changeFontSize('xlarge')}
                className={`py-1.5 px-2 rounded-lg text-xs font-bold border ${fontSize === 'xlarge' ? 'bg-[#172554] text-white border-[#172554]' : 'bg-gray-100 text-gray-700 border-gray-300'}`}
              >
                विशाल (A++)
              </button>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Important Government Helplines */}
          <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
            <div className="flex items-center space-x-1.5 text-blue-900 font-bold text-xs uppercase mb-2">
              <Phone className="w-3.5 h-3.5 text-blue-700" />
              <span>{lang === 'hi' ? 'मुफ्त सरकारी हेल्पलाइन' : 'National Helplines'}</span>
            </div>
            <div className="space-y-1.5 text-xs text-gray-800">
              <div className="flex justify-between items-center">
                <span>{lang === 'hi' ? 'किसान कॉल सेंटर:' : 'Kisan Helpline:'}</span>
                <a href="tel:1551" className="font-bold text-blue-800 underline">1551</a>
              </div>
              <div className="flex justify-between items-center">
                <span>{lang === 'hi' ? 'आयुष्मान स्वास्थ्य:' : 'National Health:'}</span>
                <a href="tel:14555" className="font-bold text-blue-800 underline">14555</a>
              </div>
              <div className="flex justify-between items-center">
                <span>{lang === 'hi' ? 'महिला हेल्पलाइन:' : 'Women Helpline:'}</span>
                <a href="tel:1091" className="font-bold text-blue-800 underline">1091</a>
              </div>
              <div className="flex justify-between items-center">
                <span>{lang === 'hi' ? 'साइबर हेल्पलाइन:' : 'Cyber Fraud:'}</span>
                <a href="tel:1930" className="font-bold text-blue-800 underline">1930</a>
              </div>
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-3 bg-gray-100 border-t border-gray-200 text-center">
          <p className="text-[11px] text-gray-500 font-medium">
            {lang === 'hi' ? 'राष्ट्रीय एआई हैकाथॉन संस्करण 2024' : 'National AI Hackathon Edition'}
          </p>
        </div>
      </div>
    </div>
  );
}
