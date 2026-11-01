import React from 'react';
import { Phone, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RESORT_INFO } from '../data/resortData';

export const TopAdvisoryBar: React.FC = () => {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <div className="bg-forest-950 text-parchment-200 text-[11px] py-1.5 px-4 border-b border-forest-900 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Quiet Proposal Notice */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-bamboo-300 shrink-0" />
          <p className="font-sansBengali truncate text-parchment-200/80 text-[11px]">
            <span className="text-bamboo-200 font-medium">
              {t('প্রস্তাবনা ডেমো:', 'Demo Preview:')}
            </span>{' '}
            {t(
              'সময়সূচি, প্রবেশনীতি ও হটলাইন সরাসরি নিশ্চিতকরণ সাপেক্ষ।',
              'Schedules, visiting guidelines, and hotlines are subject to direct confirmation.'
            )}
          </p>
        </div>

        {/* Right: Listed Contact & Minimal Language Switcher */}
        <div className="flex items-center gap-3 shrink-0 ml-auto font-sansEng">
          <a
            href={`tel:${RESORT_INFO.primaryPhone}`}
            className="hidden sm:inline-flex items-center gap-1.5 text-parchment-300/80 hover:text-bamboo-200 transition-colors text-[11px]"
            title="Directory listed phone - verification recommended"
          >
            <Phone className="w-3 h-3 text-terracotta-500" />
            <span>{RESORT_INFO.primaryPhoneFormatted}</span>
          </a>

          <span className="hidden sm:inline text-forest-800">|</span>

          {/* Minimal Language Toggle */}
          <button
            onClick={toggleLang}
            className="inline-flex items-center gap-1 text-[11px] font-medium tracking-wide text-parchment-200 hover:text-white transition-colors px-2 py-0.5 rounded border border-forest-800/80 bg-forest-900/60"
            aria-label="Toggle Language"
          >
            <Globe className="w-3 h-3 text-bamboo-300/80" />
            <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
