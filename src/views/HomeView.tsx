import React from 'react';
import {
  Compass,
  CalendarCheck,
  Maximize2,
  ArrowRight,
  Info,
  Utensils,
  Sparkles,
} from 'lucide-react';
import { RESORT_INFO, GALLERY_ITEMS } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

interface HomeViewProps {
  setCurrentTab: (tab: 'home' | 'experiences' | 'plan-visit') => void;
  openGalleryModalWithIndex: (index: number) => void;
  openDirectionsModal: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  setCurrentTab,
  openGalleryModalWithIndex,
  openDirectionsModal,
}) => {
  const { lang, t } = useLanguage();

  return (
    <div className="space-y-28 sm:space-y-36">
      {/* 1. CINEMATIC EDITORIAL HERO */}
      <section className="relative min-h-[76vh] sm:min-h-[82vh] max-h-[840px] flex items-end overflow-hidden bg-forest-950 text-parchment-50">
        {/* Authentic Property Photograph with Light-Preserving Asymmetric Vignette */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/images/wetland-wide-view.jpg"
            alt="Panoramic wetland view of Jol O Jongoler Kabbo with traditional huts"
            className="w-full h-full object-cover object-center"
          />
          {/* Directional gradient: darker at bottom/left for text contrast, open at top/right */}
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950/80 via-forest-950/30 to-transparent" />
        </div>

        {/* Content Container: Editorial Asymmetry */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 pt-32 w-full space-y-5">
          {/* Location Eyebrow */}
          <div className="flex items-center gap-2 text-bamboo-300 font-sansEng text-[11px] uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-bamboo-300" />
            <span>{t('পাইলট বাড়ি • ডেমুরপাড়া, পুবাইল, গাজীপুর', 'Pilot Bari • Demurpara, Pubail, Gazipur')}</span>
          </div>

          {/* Bilingual Headline */}
          <div className="space-y-2">
            <h1 className="hero-fluid-title font-serifBengali font-medium text-parchment-50 max-w-3xl leading-[1.18] tracking-tight">
              {t(RESORT_INFO.taglineBn, RESORT_INFO.taglineEn)}
            </h1>
            <p className="font-serifEng italic text-base sm:text-lg text-bamboo-200/90 font-light max-w-2xl">
              {lang === 'bn'
                ? 'পুবাইলের উন্মুক্ত বিল ও লোকজ স্থাপত্যের নির্মল কোল'
                : 'An unhurried wetland sanctuary in the historic landscape of Pubail'}
            </p>
          </div>

          {/* Descriptive Subtitle */}
          <p className="text-sm sm:text-base text-parchment-200/90 font-sansBengali leading-relaxed max-w-xl">
            {t(RESORT_INFO.subTaglineBn, RESORT_INFO.subTaglineEn)}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              onClick={() => {
                setCurrentTab('plan-visit');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-terracotta hover:bg-terracotta-800 text-parchment-50 font-sansEng font-medium text-xs tracking-wider uppercase rounded-sm shadow-md transition-colors"
            >
              <CalendarCheck className="w-4 h-4 text-bamboo-300" />
              <span>{t('ভ্রমণ পরিকল্পনা ও অনুসন্ধান', 'Plan & Inquire Visit')}</span>
            </button>

            <button
              onClick={() => openGalleryModalWithIndex(0)}
              className="inline-flex items-center gap-2 px-5 py-3 bg-forest-900/80 hover:bg-forest-900 border border-bamboo-300/40 text-parchment-100 font-sansEng text-xs tracking-wider uppercase rounded-sm transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5 text-bamboo-300" />
              <span>{t('আলোকচিত্র সংকলন', 'View Curated Photos')}</span>
            </button>

            <button
              onClick={openDirectionsModal}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-bamboo-200 hover:text-white font-sansEng text-xs tracking-wide transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-terracotta-500" />
              <span>{t('যাতায়াত রুট', 'Directions')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. THE STORY & VERNACULAR ARCHITECTURE */}
      <section id="story-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Narrative Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-sansEng font-semibold tracking-widest uppercase text-terracotta">
                {t('পাইলট বাড়ির কথা ও লোকজ দর্শন', 'The Heritage of Pilot Bari')}
              </span>
              <h2 className="section-fluid-title font-serifBengali font-semibold text-charcoal-900 leading-tight">
                {t('কংক্রিটের কোলাহল নয়, মাটির মমতায় বোনা এক শ্যামল আশ্রয়', 'An Organic Sanctuary of Earth, Bamboo & Thatch')}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-charcoal-700 font-sansBengali leading-relaxed">
              <p>
                {t(
                  'রাজধানীর অতি কাছে পুবাইলের ডেমুরপাড়ায় অবস্থিত জল ও জঙ্গলের কাব্য (জনপ্রিয় নাম "পাইলট বাড়ি") কোনো কৃত্রিম আধুনিক রিসোর্ট নয়। এটি বাংলার চিরচেনা বিল ও গ্রামীণ জীবনযাত্রার এক পরম শ্রদ্ধাশীল সংরক্ষণাগার।',
                  'Located in Demurpara, Pubail, Jol O Jongoler Kabbo (cherished locally as "Pilot Bari") is not a commercial resort. It is a preserved rural wetland sanctuary honoring the pastoral rhythms of Bengal.'
                )}
              </p>

              <p>
                {t(
                  'এখানে নেই কোনো ইট-পাথরের আকাশছোঁয়া অট্টালিকা কিংবা সুইমিং পুল। প্রতিটি কুটির তৈরি হয়েছে স্থানীয় বাঁশ, পাটের কাঠি, হোগলা পাতা আর ছনের ছাউনিতে। মেঠোপথের দুপাশে শাপলা বিল ও দেশি ফলের বাগান আপনাকে ফিরিয়ে নিয়ে যাবে শিকড়ের কাছে।',
                  'There are no concrete towers or chlorinated pools here. Vernacular pavilions are hand-built with local bamboo, reeds, and thatch, bordered by native lotus ponds and fruit groves.'
                )}
              </p>
            </div>

            {/* Editorial Quote */}
            <div className="border-l-2 border-terracotta pl-4 py-1">
              <p className="font-serifBengali italic text-sm text-forest-900 leading-relaxed">
                {t(
                  '“প্রকৃতিকে বদলানোর চেষ্টা না করে প্রকৃতির নিজস্ব ছন্দে নিজেকে সমর্পণ করার নামই জল ও জঙ্গলের কাব্য।”',
                  '“Rather than reshaping nature to suit commercial trends, the sanctuary yields completely to the natural rhythm of the land.”'
                )}
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setCurrentTab('experiences');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-xs font-semibold text-forest-900 hover:text-terracotta transition-colors font-sansEng tracking-wide uppercase group"
              >
                <span>{t('অভিজ্ঞতা ও দিনের সূচি দেখুন', 'Explore Experiences & Dining')}</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Asymmetric Photography Spread */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-start">
            <div
              onClick={() => openGalleryModalWithIndex(2)}
              className="col-span-7 relative rounded-sm overflow-hidden border border-bamboo-300/80 shadow-sm cursor-pointer group"
            >
              <img
                src="/assets/images/bamboo-cottage-structure.jpg"
                alt="Vernacular bamboo and thatch pavilion"
                className="w-full h-72 sm:h-84 object-cover image-zoom-subtle"
              />
              <div className="p-2.5 bg-linen text-[11px] text-charcoal-800 font-sansBengali border-t border-bamboo-200">
                {t('বাঁশ ও ছনের লোকজ কুটির', 'Vernacular bamboo & thatch structure')}
              </div>
            </div>

            <div className="col-span-5 space-y-4 pt-4">
              <div
                onClick={() => openGalleryModalWithIndex(3)}
                className="relative rounded-sm overflow-hidden border border-bamboo-300/80 shadow-sm cursor-pointer group"
              >
                <img
                  src="/assets/images/wetland-walkway.jpg"
                  alt="Boardwalk trail through wetland"
                  className="w-full h-40 sm:h-44 object-cover image-zoom-subtle"
                />
                <div className="p-2 bg-linen text-[10px] text-charcoal-700 font-sansBengali border-t border-bamboo-200">
                  {t('জলাভূমির মেঠোপথ', 'Boardwalk trail')}
                </div>
              </div>

              <div
                onClick={() => openGalleryModalWithIndex(6)}
                className="relative rounded-sm overflow-hidden border border-bamboo-300/80 shadow-sm cursor-pointer group"
              >
                <img
                  src="/assets/images/cottage-with-guest.jpg"
                  alt="Entrance of thatched pavilion"
                  className="w-full h-36 sm:h-40 object-cover image-zoom-subtle"
                />
                <div className="p-2 bg-linen text-[10px] text-charcoal-700 font-sansBengali border-t border-bamboo-200">
                  {t('ছনের ছাউনির প্রবেশমুখ', 'Thatched entrance')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SANCTUARY PILLARS — EDITORIAL SHOWCASE (NO GENERIC CARDS) */}
      <section className="bg-linen/60 border-y border-bamboo-300/60 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-2xl mx-auto text-center space-y-2">
            <span className="text-[11px] font-sansEng font-semibold tracking-widest uppercase text-terracotta">
              {t('প্রকৃতি ও ঐতিহ্যের মেলবন্ধন', 'Essence of the Sanctuary')}
            </span>
            <h2 className="section-fluid-title font-serifBengali font-semibold text-charcoal-900">
              {t('জল, জঙ্গল আর মাটির চুলার ত্রয়ী কাব্য', 'Water, Canopy & Heritage Cuisine')}
            </h2>
            <p className="text-sm text-charcoal-700 font-sansBengali">
              {t(
                'শহরের কোলাহল থেকে দূরে একদিনের জন্য গ্রামীণ শান্ত ছন্দে ফিরে আসার অনুভূতি।',
                'Three interconnected dimensions defining the retreat experience in Pubail.'
              )}
            </p>
          </div>

          <div className="space-y-12">
            {/* Dimension 1: The Water & Boating */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-sm border border-bamboo-300/80 shadow-sm">
              <div
                className="lg:col-span-6 relative h-64 sm:h-80 overflow-hidden rounded-sm cursor-pointer group"
                onClick={() => openGalleryModalWithIndex(1)}
              >
                <img
                  src="/assets/images/landscape-water-lily-boat.jpg"
                  alt="Wooden dinghy boat on water lily pond"
                  className="w-full h-full object-cover image-zoom-subtle"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <span className="text-[10px] font-sansEng font-semibold uppercase tracking-widest text-terracotta">
                  {t('১. জল ও নৌকা', '01 • The Water & Dinghy')}
                </span>
                <h3 className="font-serifBengali font-semibold text-xl sm:text-2xl text-forest-950">
                  {t('শাপলা বিলে কাঠের নৌকায় সময় কাটানো', 'Quiet Boating on the Water Lily Wetlands')}
                </h3>
                <p className="text-sm text-charcoal-700 font-sansBengali leading-relaxed">
                  {t(
                    'পুবাইলের বিলে কাঠের সাধারণ ডিঙি নৌকায় ধীরগতির ভ্রমণ এখানকার অন্যতম পরিচিত স্মৃতি। বর্তমান মৌসুমে পানির স্তর ও নৌকার সক্রিয় প্রাপ্যতা সরাসরি ব্যবস্থাপনা থেকে জেনে নেওয়া প্রয়োজন।',
                    'Wooden country boats gliding among water lilies remain a cherished historic feature. Current seasonal availability is subject to water levels and direct confirmation.'
                  )}
                </p>
                <div className="flex items-center gap-2 text-xs text-terracotta-700 font-sansBengali">
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('মৌসুমী পানি ও প্রাপ্যতা যাচাই সাপেক্ষ', 'Seasonal availability subject to water level')}</span>
                </div>
              </div>
            </div>

            {/* Dimension 2: The Forest Canopy & Solitude */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-sm border border-bamboo-300/80 shadow-sm">
              <div className="lg:col-span-6 space-y-4 order-2 lg:order-1">
                <span className="text-[10px] font-sansEng font-semibold uppercase tracking-widest text-terracotta">
                  {t('২. জঙ্গল ও নিস্তব্ধতা', '02 • Native Canopy & Solitude')}
                </span>
                <h3 className="font-serifBengali font-semibold text-xl sm:text-2xl text-forest-950">
                  {t('শাল-কাঁঠালের ছায়ায় নিভৃত অবসর', 'Quiet Solitude Beneath Native Trees')}
                </h3>
                <p className="text-sm text-charcoal-700 font-sansBengali leading-relaxed">
                  {t(
                    'বিলের কোল ঘেঁষে শাল, কাঁঠাল ও হিজল গাছের নিবিড় ছায়া। বাঁশের কুটির বা মাচায় বসে নিসর্গের নিস্তব্ধতা উপভোগের জন্য তৈরি এক শান্ত পরিবেশ।',
                    'Mature indigenous trees and open-air bamboo verandas offer an unhurried sanctuary dedicated to peace, nature, and quiet contemplation.'
                  )}
                </p>
                <div className="flex items-center gap-2 text-xs text-forest-800 font-sansBengali">
                  <Sparkles className="w-3.5 h-3.5 shrink-0 text-bamboo-500" />
                  <span>{t('উচ্চশব্দমুক্ত প্রাকৃতিক নীরবতা', 'Preserved natural silence without artificial noise')}</span>
                </div>
              </div>
              <div
                className="lg:col-span-6 relative h-64 sm:h-80 overflow-hidden rounded-sm cursor-pointer group order-1 lg:order-2"
                onClick={() => openGalleryModalWithIndex(7)}
              >
                <img
                  src="/assets/images/lakeside-huts.jpg"
                  alt="Twilight water reflections and lakeside huts"
                  className="w-full h-full object-cover image-zoom-subtle"
                />
              </div>
            </div>

            {/* Dimension 3: Heritage Woodfire Gastronomy */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-sm border border-bamboo-300/80 shadow-sm">
              <div
                className="lg:col-span-6 relative h-64 sm:h-80 overflow-hidden rounded-sm cursor-pointer group bg-forest-950 flex items-center justify-center p-8 text-center text-parchment-100"
                onClick={() => {
                  setCurrentTab('experiences');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <div className="space-y-3 max-w-sm">
                  <Utensils className="w-8 h-8 mx-auto text-bamboo-300 opacity-90" />
                  <h4 className="font-serifBengali font-semibold text-xl text-parchment-50">
                    {t('মাটির সানকিতে খাঁটি বাঙালি ভোজ ধারণা', 'Rustic Clay Pottery Dining Concept')}
                  </h4>
                  <p className="text-xs text-parchment-300/90 font-sansBengali leading-relaxed">
                    {t(
                      'শিলপাটায় বাটা নানা পদের দেশি ভর্তা, বিলের তাজা মাছ ও মাটির চুলার রন্ধন ঐতিহ্য।',
                      'Hand-ground village bhortas, local wetland catch, and wood-fired countryside culinary craft.'
                    )}
                  </p>
                  <span className="inline-block pt-1 text-[11px] font-sansEng text-bamboo-200 underline">
                    {t('নমুনা খাবারের তালিকা দেখুন →', 'View sample menu concept →')}
                  </span>
                </div>
              </div>
              <div className="lg:col-span-6 space-y-4">
                <span className="text-[10px] font-sansEng font-semibold uppercase tracking-widest text-terracotta">
                  {t('৩. ঐতিহ্যবাহী ভোজ', '03 • Village Feast Tradition')}
                </span>
                <h3 className="font-serifBengali font-semibold text-xl sm:text-2xl text-forest-950">
                  {t('শিলপাটায় বাটা ভর্তা ও দেশি রন্ধনধারা', 'Traditional Bhortas & Countryside Recipes')}
                </h3>
                <p className="text-sm text-charcoal-700 font-sansBengali leading-relaxed">
                  {t(
                    'পূর্ববর্তী দর্শনার্থীদের বিবরণ অনুযায়ী এখানকার প্রধান আকর্ষণ ছিল নানা পদের ভর্তা ও দেশি মাছের ভোজ। বর্তমান মৌসুমে দৈনিক মেনু ও অন্তর্ভুক্তি সরাসরি ব্যবস্থাপনা থেকে যাচাই সাপেক্ষ।',
                    'Celebrated in visitor memoirs for diverse seasonal bhortas and fresh local fish. Current daily courses and meal inclusions require direct verification with management.'
                  )}
                </p>
                <div className="flex items-center gap-2 text-xs text-terracotta-700 font-sansBengali">
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('মেনু ও পদের সংখ্যা নিশ্চিতকরণ সাপেক্ষ', 'Daily items subject to management confirmation')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BALANCED ART-DIRECTED GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-bamboo-300/60 pb-4">
          <div>
            <span className="text-[11px] font-sansEng font-semibold tracking-widest uppercase text-terracotta">
              {t('বাস্তব আলোকচিত্র সংকলন', 'Authentic Imagery')}
            </span>
            <h2 className="section-fluid-title font-serifBengali font-semibold text-charcoal-900 mt-1">
              {t('অনলাইন গবেষণায় সংগৃহীত অকৃত্রিম আলোকচিত্র', 'Authentic Photographs of the Retreat')}
            </h2>
            <p className="text-xs text-charcoal-600 font-sansBengali mt-0.5">
              {t(
                'অনলাইন প্রতিবেদন থেকে প্রস্তাবনার নমুনা হিসেবে সংগৃহীত। বাণিজ্যিক ব্যবহারের অধিকার নিশ্চিতকরণের অপেক্ষায়।',
                'Curated from published reports as proposal references. Commercial rights require clearance prior to official use.'
              )}
            </p>
          </div>

          <button
            onClick={() => openGalleryModalWithIndex(0)}
            className="inline-flex items-center gap-2 px-4 py-2 border border-forest-800 text-forest-900 hover:bg-forest-900 hover:text-white text-xs font-sansEng font-medium tracking-wide uppercase rounded-sm transition-colors self-start sm:self-auto"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{t('সবগুলো ছবি দেখুন (১০টি)', 'View Gallery (10)')}</span>
          </button>
        </div>

        {/* Asymmetric Gallery Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_ITEMS.slice(0, 6).map((item, index) => (
            <div
              key={item.id}
              onClick={() => openGalleryModalWithIndex(index)}
              className="group relative rounded-sm overflow-hidden border border-bamboo-300/70 bg-white shadow-sm cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-forest-950">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover image-zoom-subtle"
                />
              </div>

              <div className="p-3 bg-white space-y-1">
                <div className="flex items-center justify-between text-[10px] text-charcoal-500 font-sansEng">
                  <span className="uppercase tracking-wider font-semibold text-terracotta">
                    {item.category}
                  </span>
                  <span>{item.sourceCredit}</span>
                </div>
                <h4 className="text-sm font-serifBengali font-medium text-charcoal-900">
                  {t(item.titleBn, item.titleEn)}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. LOCATION & PRACTICAL VISITOR DIRECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 bg-forest-950 rounded-sm border border-forest-900 text-parchment-100 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3.5">
            <span className="text-[10px] font-sansEng tracking-widest uppercase font-semibold text-bamboo-300">
              {t('অবস্থান ও যাতায়াত নির্দেশিকা', 'Location & Travel Directions')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serifBengali font-semibold text-parchment-50">
              {t('পুবাইলের শান্ত কোলে পাইলট বাড়িতে পৌঁছানো', 'Reaching Pilot Bari in Pubail')}
            </h2>
            <p className="text-sm text-parchment-200/90 font-sansBengali leading-relaxed max-w-2xl">
              {t(
                'বিমানবন্দর বা উত্তরা হাউজবিল্ডিং থেকে আব্দুল্লাহপুর পার হয়ে টঙ্গী স্টেশন রোড দিয়ে মিরের বাজার ও পুবাইল কলেজ গেট হয়ে ডেমুরপাড়ায় আসা যায় (দূরত্ব আনুমানিক ১৮–২২ কিমি, ট্রাফিকের ওপর নির্ভর করে)। এছাড়া কুড়িল থেকে ৩০০ ফিট পূর্বাচল এক্সপ্রেসওয়ে হয়েও পৌঁছানো সম্ভব।',
                'Accessible from Airport/Uttara via Abdullahpur, Tongi Station Road, and Mirer Bazar to Pubail College Gate and Demurpara (approx. 18–22 km depending on traffic conditions). Alternatively accessible from Kuril via the 300 Feet Expressway.'
              )}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={openDirectionsModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-bamboo-300 hover:bg-bamboo-200 text-forest-950 text-xs font-sansEng font-semibold tracking-wide uppercase rounded-sm transition-colors"
              >
                <Compass className="w-4 h-4 text-terracotta" />
                <span>{t('রুট নির্দেশিকা দেখুন', 'View Driving Routes')}</span>
              </button>

              <a
                href={RESORT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-forest-900 hover:bg-forest-800 border border-forest-800 text-parchment-100 text-xs font-sansEng font-medium tracking-wide uppercase rounded-sm transition-colors"
              >
                <span>{t('গুগল ম্যাপে লোকেশন', 'Google Maps')}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 p-5 bg-forest-900/90 rounded-sm border border-forest-800 text-xs font-sansBengali space-y-3">
            <div className="space-y-1">
              <span className="font-semibold text-bamboo-200 block text-sm font-serifBengali">
                {t('ভ্রমণের আগে প্রয়োজনীয় পরামর্শ', 'Visitor Guidance')}
              </span>
              <p className="text-parchment-300/90 text-xs leading-relaxed">
                {t(
                  'সময়সূচি ও বর্তমান প্রবেশনীতি সরাসরি নিশ্চিতকরণ সাপেক্ষ। ভ্রমণের পূর্বে ফোনে বা বার্তায় খোঁজ নেওয়ার অনুরোধ করা হচ্ছে।',
                  'Visiting schedules and entry policies are pending direct confirmation. Inquiring ahead of travel is recommended.'
                )}
              </p>
            </div>

            <div className="pt-2.5 border-t border-forest-800 flex items-center justify-between font-sansEng text-xs">
              <span className="text-bamboo-300/80">{t('তালিকাভুক্ত নম্বর:', 'Listed Phone:')}</span>
              <a
                href={`tel:${RESORT_INFO.primaryPhone}`}
                className="font-bold text-parchment-50 hover:text-bamboo-300 transition-colors"
              >
                {RESORT_INFO.primaryPhoneFormatted}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONCLUDING EDITORIAL INQUIRY STRIP */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 pb-4">
        <h3 className="text-2xl sm:text-3xl font-serifBengali font-semibold text-charcoal-900">
          {t('গ্রাম বাংলার শান্ত ছন্দে একদিন', 'An Unhurried Retreat into Rural Bengal')}
        </h3>
        <p className="text-sm text-charcoal-700 font-sansBengali max-w-lg mx-auto">
          {t(
            'পরিবার কিংবা সহকর্মীদের নিয়ে শহরের কোলাহলমুক্ত এক অপূর্ব গ্রামীণ সান্নিধ্য উপভোগের তথ্যানুসন্ধান করুন।',
            'Connect directly with directory contacts to inquire about visiting suitability and arrangements.'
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
