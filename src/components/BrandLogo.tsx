import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface BrandLogoProps {
  className?: string;
  isDark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', isDark = false }) => {
  const { lang } = useLanguage();

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      {/* Artisanal Water Lily / Reeds Emblem */}
      <div
        className={`w-10 h-10 rounded-sm border flex items-center justify-center transition-colors duration-300 ${
          isDark
            ? 'border-bamboo-300/40 bg-forest-900 text-bamboo-300'
            : 'border-bamboo-300 bg-parchment-100 text-forest-800'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6"
        >
          {/* Stylized Lotus / Water Lily Bloom & Reeds */}
          <path d="M12 3v9" />
          <path d="M12 12c-2.5-4-6.5-4-8 1 2.5 1 5 1 8-1z" />
          <path d="M12 12c2.5-4 6.5-4 8 1-2.5 1-5 1-8-1z" />
          <path d="M12 12c-1.5-2.5-4-3-5 0 1.5.8 3.5.8 5 0z" />
          <path d="M12 12c1.5-2.5 4-3 5 0-1.5.8-3.5.8-5 0z" />
          {/* Water Ripples */}
          <path d="M3 18c2-.8 4-.8 6 0s4 .8 6 0 4-.8 6 0" />
          <path d="M6 21c1.5-.6 3-.6 4.5 0s3 .6 4.5 0 3-.6 4.5 0" />
        </svg>
      </div>

      <div className="flex flex-col text-left">
        <span
          className={`font-serifBengali font-bold tracking-tight text-lg leading-tight transition-colors duration-300 ${
            isDark ? 'text-parchment-50' : 'text-forest-950'
          }`}
        >
          {lang === 'bn' ? 'জল ও জঙ্গলের কাব্য' : 'Jol O Jongoler Kabbo'}
        </span>
        <span
          className={`text-[11px] tracking-widest uppercase font-sansEng font-medium ${
            isDark ? 'text-bamboo-300/80' : 'text-clay-700'
          }`}
        >
          {lang === 'bn' ? 'পাইলট বাড়ি • পুবাইল, গাজীপুর' : 'Pilot Bari • Pubail, Gazipur'}
        </span>
      </div>
    </div>
  );
};
