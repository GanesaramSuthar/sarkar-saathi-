import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sprout, 
  HeartPulse, 
  ShieldCheck, 
  GraduationCap, 
  Home, 
  Briefcase, 
  Users, 
  Store, 
  Coins, 
  Grid,
  ArrowRight
} from 'lucide-react';
import { CATEGORIES } from '../data/categoriesData';
import { useLanguage } from '../context/LanguageContext';

const ICON_MAP = {
  Sprout,
  HeartPulse,
  ShieldCheck,
  GraduationCap,
  Home,
  Briefcase,
  Users,
  Store,
  Coins,
  Grid
};

export default function CategoryGrid({ onSelectCategory }) {
  const { lang } = useLanguage();
  const navigate = useNavigate();

  const handleCategoryClick = (categoryId) => {
    if (onSelectCategory) {
      onSelectCategory(categoryId);
    } else {
      navigate(`/explore?category=${categoryId}`);
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
      {CATEGORIES.map((cat) => {
        const IconComponent = ICON_MAP[cat.icon] || Grid;
        const name = lang === 'hi' ? cat.nameHi : cat.nameEn;
        const countText = lang === 'hi' 
          ? `${cat.schemesCount} योजनाएं` 
          : `${cat.schemesCount} Schemes`;

        return (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className="group bg-white rounded-2xl border-2 border-gray-200 hover:border-[#F5B91B] p-4 flex flex-col items-center text-center justify-between shadow-card hover:shadow-elevated transition-all relative overflow-hidden active:scale-95 text-left h-full min-h-[140px] sm:min-h-[155px]"
          >
            {/* Top Icon Badge */}
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gray-50 group-hover:bg-yellow-50 flex items-center justify-center transition-colors mb-2.5 border border-gray-100 group-hover:border-yellow-300">
              <IconComponent 
                className="w-6 h-6 sm:w-7 sm:h-7 transition-transform group-hover:scale-110" 
                style={{ color: cat.color }} 
              />
            </div>

            {/* Category Name */}
            <div className="flex-1 flex flex-col justify-center w-full">
              <h4 className="font-bold text-xs sm:text-sm text-gray-900 group-hover:text-[#172554] leading-snug line-clamp-2">
                {name}
              </h4>
              <p className="text-[11px] font-semibold text-gray-500 mt-1">
                {countText}
              </p>
            </div>

            {/* Golden Bottom Indicator Bar (inspired by Haqdarshak) */}
            <div className="w-full h-1.5 bg-[#F5B91B] rounded-full mt-3 group-hover:h-2 transition-all"></div>
          </button>
        );
      })}
    </div>
  );
}
