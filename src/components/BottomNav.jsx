import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Bookmark, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSchemes } from '../context/SavedSchemesContext';

export default function BottomNav() {
  const { lang, t } = useLanguage();
  const { savedSchemeIds } = useSavedSchemes();

  const navItems = [
    {
      to: '/',
      labelEn: 'Home',
      labelHi: 'होम',
      icon: Home
    },
    {
      to: '/explore',
      labelEn: 'Explore',
      labelHi: 'योजनाएं',
      icon: Compass
    },
    {
      to: '/saved',
      labelEn: 'My Schemes',
      labelHi: 'मेरी योजनाएं',
      icon: Bookmark,
      badge: savedSchemeIds.length
    },
    {
      to: '/profile',
      labelEn: 'Profile',
      labelHi: 'प्रोफाइल',
      icon: User
    }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t-2 border-[#E5E7EB] shadow-[0_-4px_16px_rgba(0,0,0,0.06)] md:hidden">
      <div className="grid grid-cols-4 h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `
                flex flex-col items-center justify-center py-1 transition-all relative
                ${isActive ? 'text-[#172554] font-bold' : 'text-gray-500 hover:text-gray-900 font-medium'}
              `}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute top-0 w-12 h-1 bg-[#F5B91B] rounded-b-full"></span>
                  )}
                  <div className="relative mt-1">
                    <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5] text-[#172554]' : 'stroke-[1.8]'}`} />
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="absolute -top-1.5 -right-2.5 bg-[#F5B91B] text-[#172554] font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] mt-0.5 tracking-tight truncate max-w-[70px]">
                    {lang === 'hi' ? item.labelHi : item.labelEn}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
