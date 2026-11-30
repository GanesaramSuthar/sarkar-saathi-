import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, CheckCircle2, Mic, FileCheck, Bookmark, PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSchemes } from '../context/SavedSchemesContext';

export default function DesktopNav() {
  const { lang } = useLanguage();
  const { savedSchemeIds } = useSavedSchemes();

  const links = [
    { to: '/', labelEn: 'Home', labelHi: 'होम', icon: Home },
    { to: '/explore', labelEn: 'Browse Schemes', labelHi: 'योजनाएं खोजें', icon: Compass },
    { to: '/eligibility', labelEn: 'Check Eligibility', labelHi: 'पात्रता जांचें', icon: CheckCircle2 },
    { 
      to: '/assistant', 
      labelEn: 'AI Voice Assistant', 
      labelHi: 'एआई बोलता साथी', 
      icon: Mic,
      isSpecial: true 
    },
    { to: '/checklist', labelEn: 'Documents Checklist', labelHi: 'दस्तावेज़ चेकलिस्ट', icon: FileCheck },
    { 
      to: '/saved', 
      labelEn: 'Saved Schemes', 
      labelHi: 'सुरक्षित योजनाएं', 
      icon: Bookmark, 
      badge: savedSchemeIds.length 
    },
    { to: '/profile', labelEn: 'Helpline & Info', labelHi: 'हेल्पलाइन व प्रोफाइल', icon: PhoneCall },
  ];

  return (
    <nav className="hidden md:block bg-white border-b border-gray-200 shadow-sm sticky top-16 sm:top-20 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-13 py-1.5 space-x-2 overflow-x-auto">
          <div className="flex items-center space-x-1 lg:space-x-2">
            {links.map((link) => {
              const Icon = link.icon;
              if (link.isSpecial) {
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) => `
                      flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs lg:text-sm font-bold transition-all
                      ${isActive 
                        ? 'bg-[#172554] text-[#F5B91B] ring-2 ring-[#F5B91B]' 
                        : 'bg-yellow-100/80 text-[#172554] hover:bg-[#F5B91B] border border-yellow-400'}
                    `}
                  >
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
                    </span>
                    <Icon className="w-4 h-4 text-red-600" />
                    <span>{lang === 'hi' ? link.labelHi : link.labelEn}</span>
                  </NavLink>
                );
              }

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => `
                    flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs lg:text-sm font-semibold transition-all relative
                    ${isActive 
                      ? 'bg-yellow-50 text-[#172554] border-b-2 border-[#172554] font-bold' 
                      : 'text-gray-700 hover:text-black hover:bg-gray-100'}
                  `}
                >
                  <Icon className="w-4 h-4 text-gray-500" />
                  <span>{lang === 'hi' ? link.labelHi : link.labelEn}</span>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span className="bg-[#172554] text-white text-[11px] font-bold px-1.5 py-0.2 rounded-full ml-1">
                      {link.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>

          <div className="flex items-center space-x-2 text-xs font-semibold text-gray-600 pl-4 border-l border-gray-200">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
            <span>{lang === 'hi' ? 'अंतिम अपडेट: नवम्बर 2024' : 'Verified: Nov 2024'}</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
