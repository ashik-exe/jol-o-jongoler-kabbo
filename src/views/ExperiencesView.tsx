import React from 'react';
import {
  Coffee,
  Compass,
  Utensils,
  Sun,
  Sunset,
  Moon,
  CalendarCheck,
  ShieldAlert,
  Clock,
} from 'lucide-react';
import { DAY_TIMELINE, FOOD_MENU, RETREAT_RULES } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

interface ExperiencesViewProps {
  setCurrentTab: (tab: 'home' | 'experiences' | 'plan-visit') => void;
  openGalleryModalWithIndex: (index: number) => void;
}

export const ExperiencesView: React.FC<ExperiencesViewProps> = ({
  setCurrentTab,
  openGalleryModalWithIndex,
}) => {
  const { lang, t } = useLanguage();

  const getTimelineIcon = (name: string) => {
    switch (name) {
      case 'Coffee':
        return <Coffee className="w-4 h-4 text-terracotta" />;
      case 'Compass':
        return <Compass className="w-4 h-4 text-forest-700" />;
      case 'Utensils':
        return <Utensils className="w-4 h-4 text-terracotta" />;
      case 'Sun':
        return <Sun className="w-4 h-4 text-bamboo-500" />;
      case 'Sunset':
        return <Sunset className="w-4 h-4 text-terracotta" />;
      case 'Moon':
        return <Moon className="w-4 h-4 text-forest-800" />;
      default:
        return <Clock className="w-4 h-4 text-forest-800" />;
    }
  };

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* 1. CINEMATIC EDITORIAL HEADER */}
      <section className="relative bg-forest-950 text-parchment-100 py-20 sm:py-28 overflow-hidden border-b border-forest-900">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="/assets/images/landscape-water-lily-boat.jpg"
            alt="Country dinghy on water lily pond"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-forest-950/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-bamboo-300 text-[11px] font-sansEng font-semibold tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-bamboo-300" />
            <span>{t('দিনব্যাপী ভ্রমণ ও রন্ধনধারা', 'Day Journey & Gastronomy')}</span>
          </div>

          <h1 className="hero-fluid-title font-serifBengali font-medium text-parchment-50 max-w-3xl mx-auto leading-tight">
            {t('গ্রামীণ জীবনের ধীর ছন্দে একটি খসড়া দিনলিপি', 'A Representative Day in the Slow Rhythm of Rural Bengal')}
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-parchment-200/90 font-sansBengali leading-relaxed">
            {t(
              'ঐতিহাসিক ভ্রমণ নিবন্ধ ও দর্শনার্থীদের স্মৃতি অনুযায়ী সাজানো একটি নমুনা দিনলিপি ধারণা। বর্তমান পরিচালনা নীতিমালা, সময়সূচি ও খাবারের মেনু সরাসরি নিশ্চিতকরণ সাপেক্ষ।',
              'A representative day-out concept compiled from published travelogues. Current visiting guidelines, schedules, and daily menus are subject to direct management confirmation.'
            )}
          </p>
        </div>
      </section>

      {/* 2. CHRONOLOGICAL DAY-OUT TIMELINE */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-[11px] font-sansEng font-semibold tracking-widest uppercase text-terracotta">
            {t('খসড়া পরিক্রমা ধারণা', 'Representative Timeline Concept')}
          </span>
          <h2 className="section-fluid-title font-serifBengali font-semibold text-charcoal-900">
            {t('ঐতিহাসিক তথ্যের ভিত্তিতে নমুনা দিনলিপি', 'Sample Day Schedule (Pending Confirmation)')}
          </h2>
          <p className="text-xs text-charcoal-600 font-sansBengali">
            {t(
              'বিলে নৌকাভ্রমণ ও মৌসুমী কার্যক্রমের বর্তমান প্রাপ্যতা আসার পূর্বে সরাসরি যাচাই করে নেওয়ার পরামর্শ দেওয়া হচ্ছে।',
              'Activities and boat availability are dependent on seasonal water levels and direct property verification.'
            )}
          </p>
        </div>

        {/* Timeline Sequence */}
        <div className="relative border-l border-bamboo-300/80 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-10">
          {DAY_TIMELINE.map((step, idx) => (
            <div key={idx} className="relative space-y-2">
              {/* Timeline Indicator Pin */}
              <div className="absolute -left-[33px] sm:-left-[41px] top-1 w-8 h-8 rounded-full bg-parchment-50 border border-forest-800 flex items-center justify-center shadow-xs">
                {getTimelineIcon(step.iconName)}
              </div>

              {/* Step Header */}
              <div className="flex flex-wrap items-baseline gap-2 pt-0.5">
                <span className="text-xs font-mono font-bold text-terracotta">
                  {step.time}
                </span>
                <span className="text-xs text-charcoal-400 font-sansEng">•</span>
                <span className="text-xs font-sansBengali text-charcoal-500 italic">
                  {t(step.highlightBn, step.highlightEn)}
                </span>
              </div>

              {/* Title & Body */}
              <h3 className="font-serifBengali font-semibold text-lg text-forest-950">
                {t(step.titleBn, step.titleEn)}
              </h3>

              <p className="text-sm text-charcoal-700 font-sansBengali leading-relaxed max-w-prose">
                {t(step.descriptionBn, step.descriptionEn)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. GASTRONOMY EDITORIAL SHOWCASE (NO SAAS PRICING CARDS) */}
      <section className="bg-linen/70 border-y border-bamboo-300/70 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-2xl mx-auto text-center space-y-2">
            <span className="text-[11px] font-sansEng font-semibold tracking-widest uppercase text-terracotta">
              {t('ঐতিহ্যবাহী রন্ধনশিল্প', 'Culinary Craft')}
            </span>
            <h2 className="section-fluid-title font-serifBengali font-semibold text-charcoal-900">
              {t('মাটির চুলার ঘ্রাণ ও খাঁটি গ্রামীণ ভোজের ঐতিহ্য', 'Wood-Fired Pots & Bengali Culinary Heritage')}
            </h2>
            <p className="text-sm text-charcoal-700 font-sansBengali leading-relaxed">
              {t(
                'ভ্রমণ বিবরণী ও পূর্ববর্তী দর্শনার্থীদের বর্ণনার ওপর ভিত্তি করে তৈরি নমুনা তালিকা। বর্তমান দৈনিক মেনু ও অন্তর্ভুক্তি পরিচালনা পর্ষদ কর্তৃক সরাসরি নিশ্চিতকরণ সাপেক্ষ।',
                'A sample culinary overview compiled from published travel reports. Daily courses and market selections are subject to direct management confirmation.'
              )}
            </p>
          </div>

          {/* Editorial Menu Chapters */}
          <div className="space-y-10">
            {FOOD_MENU.map((course, idx) => (
              <div
                key={idx}
                className="bg-white p-6 sm:p-8 rounded-sm border border-bamboo-300/80 shadow-xs space-y-5"
              >
                {/* Chapter Title */}
                <div className="border-b border-bamboo-200/80 pb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <span className="text-[10px] font-sansEng font-semibold uppercase tracking-widest text-terracotta">
                      {idx === 0 ? t('অধ্যায় ১', 'Part I') : idx === 1 ? t('অধ্যায় ২', 'Part II') : t('অধ্যায় ৩', 'Part III')}
                    </span>
                    <h3 className="font-serifBengali font-semibold text-xl text-forest-950 mt-0.5">
                      {t(course.categoryBn, course.categoryEn)}
                    </h3>
                  </div>
                  <span className="text-xs text-charcoal-500 font-sansBengali italic">
                    {t('ঐতিহাসিক বিবরণ ভিত্তিক', 'Based on historical travel features')}
                  </span>
                </div>

                {/* Course Items: Clean Two-Column Editorial Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-charcoal-800 font-sansBengali">
                  {course.itemsBn.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-start gap-2.5 py-1 border-b border-bamboo-100/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-terracotta mt-2 shrink-0" />
                      <span>{lang === 'bn' ? item : course.itemsEn[itemIdx]}</span>
                    </div>
                  ))}
                </div>

                {course.noteBn && (
                  <p className="text-xs text-charcoal-500 font-sansBengali italic pt-1">
                    * {t(course.noteBn, course.noteEn || '')}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Dining Principles Bar */}
          <div className="p-6 sm:p-8 bg-forest-950 rounded-sm text-parchment-100 border border-forest-900 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="space-y-1">
              <span className="text-bamboo-200 font-medium font-serifBengali text-base">
                {t('তাজা স্থানীয় উপাদান', 'Locally Harvested')}
              </span>
              <p className="text-xs text-parchment-300 font-sansBengali">
                {t('পুবাইলের কৃষক ও বিলের জেলেদের থেকে সংগ্রহীত উপাদান।', 'Ingredients sourced from Pubail farmers and wetland fishermen.')}
              </p>
            </div>

            <div className="space-y-1 border-y md:border-y-0 md:border-x border-forest-800/80 py-4 md:py-0">
              <span className="text-bamboo-200 font-medium font-serifBengali text-base">
                {t('মাটির চুলার রন্ধনধারা', 'Clay Pot Woodfire')}
              </span>
              <p className="text-xs text-parchment-300 font-sansBengali">
                {t('কৃত্রিম রঙ বা বাড়তি মসলামুক্ত খাঁটি গ্রাম্য রন্ধনশৈলী।', 'Heritage recipes without artificial additives or food coloring.')}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-bamboo-200 font-medium font-serifBengali text-base">
                {t('আন্তরিক আতিথেয়তা', 'Unrushed Hospitality')}
              </span>
              <p className="text-xs text-parchment-300 font-sansBengali">
                {t('বাঙালি পরিবারের মতো পরম যত্নে পরিবেশন।', 'Served with unhurried care in the tradition of Bengali hospitality.')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DAY REST COTTAGES & VERNACULAR PAVILIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[11px] font-sansEng font-semibold tracking-widest uppercase text-terracotta">
              {t('বিশ্রাম কুটির ও স্থাপত্য', 'Vernacular Pavilions')}
            </span>
            <h2 className="section-fluid-title font-serifBengali font-semibold text-charcoal-900">
              {t('বাঁশের কুটির ও লোকজ রূপ (ব্যবহার নীতি যাচাই সাপেক্ষ)', 'Bamboo Pavilions & Day Rest')}
            </h2>
            <p className="text-sm text-charcoal-700 font-sansBengali leading-relaxed">
              {t(
                'ঐতিহাসিক প্রতিবেদনে ছনের ছাউনি ও বাঁশের কুটিরে বিশ্রামের উল্লেখ রয়েছে। বর্তমান কটেজ ব্যবহারের নীতিমালা ও রাত্রিযাপনের সুযোগ সরাসরি পরিচালকদের সাথে নিশ্চিতকরণ সাপেক্ষ।',
                'Published features highlight bamboo verandas and thatched structures designed for daytime rest. Current access policies and overnight options require direct verification.'
              )}
            </p>

            <div className="p-4 bg-linen rounded-sm border border-bamboo-300 space-y-1 text-xs font-sansBengali">
              <p className="font-semibold text-charcoal-900 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-terracotta shrink-0" />
                <span>{t('রাত্রিযাপন ও কটেজ নীতিমালা:', 'Overnight Accommodation Note:')}</span>
              </p>
              <p className="text-charcoal-700 leading-relaxed text-xs">
                {t(
                  'বাঁশের ঘরগুলো ঐতিহাসিকভাবে বিশ্রামের উদ্দেশ্যে তৈরি। রাত্রিযাপনের কোনো সেবা বর্তমানে চালু আছে কিনা তা পরিচালনা পর্ষদ কর্তৃক সরাসরি নিশ্চিতকরণ সাপেক্ষ।',
                  'Structures were historically crafted for day relaxation. Whether overnight stays are currently accommodated requires direct management confirmation.'
                )}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              onClick={() => openGalleryModalWithIndex(4)}
              className="relative rounded-sm overflow-hidden border border-bamboo-300/80 shadow-xs group cursor-pointer"
            >
              <img
                src="/assets/images/cottage-bedroom.png"
                alt="Open-air bamboo day rest room"
                className="w-full h-64 sm:h-76 object-cover image-zoom-subtle"
              />
              <div className="p-2 bg-linen text-xs text-charcoal-800 font-sansBengali border-t border-bamboo-200">
                {t('উন্মুক্ত বাঁশের বিশ্রাম ঘর (নমুনা চিত্র)', 'Open-air bamboo day room')}
              </div>
            </div>

            <div
              onClick={() => openGalleryModalWithIndex(5)}
              className="relative rounded-sm overflow-hidden border border-bamboo-300/80 shadow-xs group cursor-pointer"
            >
              <img
                src="/assets/images/cottage-exterior.png"
                alt="Waterside thatched pavilion"
                className="w-full h-64 sm:h-76 object-cover image-zoom-subtle"
              />
              <div className="p-2 bg-linen text-xs text-charcoal-800 font-sansBengali border-t border-bamboo-200">
                {t('বিলের কিনারে ছনের কুটির', 'Waterside thatched hut')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SANCTUARY ETHICS & RURAL COURTESY */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 bg-linen/70 rounded-sm border border-bamboo-300/80 space-y-6">
          <div className="text-center space-y-1">
            <span className="text-[11px] font-sansEng font-semibold tracking-widest uppercase text-terracotta">
              {t('প্রকৃতির প্রতি শ্রদ্ধা', 'Sanctuary Ethics')}
            </span>
            <h3 className="text-2xl font-serifBengali font-semibold text-charcoal-900">
              {t('প্রস্তাবিত পরিবেশ ভাবনা ও গ্রামীণ শিষ্টাচার', 'Suggested Sanctuary Courtesy & Care')}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            {RETREAT_RULES.map((rule, idx) => (
              <div key={idx} className="p-4 bg-white rounded-sm border border-bamboo-200/80 space-y-1">
                <h4 className="font-serifBengali font-semibold text-base text-forest-950">
                  {t(rule.titleBn, rule.titleEn)}
                </h4>
                <p className="text-xs text-charcoal-700 font-sansBengali leading-relaxed">
                  {t(rule.descBn, rule.descEn)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CONVERSATIONAL CTA */}
      <section className="text-center space-y-3 pb-4">
        <h3 className="text-2xl font-serifBengali font-semibold text-charcoal-900">
          {t('পুবাইলের নিসর্গ সম্পর্কে তথ্য অনুসন্ধান', 'Inquire About Visiting Pubail')}
        </h3>
        <p className="text-xs sm:text-sm text-charcoal-600 font-sansBengali max-w-lg mx-auto">
          {t(
            'প্রস্তাবিত দিনলিপি ও বর্তমান পরিচালনা নীতিমালা সম্পর্কে জানতে অনুসন্ধান ফরমের মাধ্যমে যোগাযোগ করুন।',
            'To check visiting feasibility and receive official guidelines, connect via the enquiry form.'
          )}
        </p>
        <div className="pt-2">
          <button
            onClick={() => {
              setCurrentTab('plan-visit');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-7 py-3 bg-forest-800 hover:bg-forest-900 text-parchment-50 font-sansEng font-medium text-xs tracking-wider uppercase rounded-sm shadow-sm transition-colors"
          >
            <CalendarCheck className="w-4 h-4 text-bamboo-300" />
            <span>{t('ভ্রমণ সংক্রান্ত তথ্য অনুসন্ধান করুন', 'Inquire About Visiting')}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
