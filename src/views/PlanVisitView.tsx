import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  ShieldAlert,
  Phone,
  Mail,
  MapPin,
  Clock,
  Compass,
} from 'lucide-react';
import { DayOutCalculator } from '../components/DayOutCalculator';
import { FAQS, RESORT_INFO } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

interface PlanVisitViewProps {
  openDirectionsModal: () => void;
}

export const PlanVisitView: React.FC<PlanVisitViewProps> = ({ openDirectionsModal }) => {
  const { lang, t } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-20 sm:space-y-28">
      {/* 1. CALM EDITORIAL HEADER */}
      <section className="bg-forest-950 text-parchment-100 py-16 sm:py-22 border-b border-forest-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-bamboo-300 text-[11px] font-sansEng font-semibold tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-bamboo-300" />
            <span>{t('ভ্রমণ পরিকল্পনা ও সরাসরি যোগাযোগ', 'Visit Planning & Direct Inquiry')}</span>
          </div>

          <h1 className="hero-fluid-title font-serifBengali font-medium text-parchment-50 max-w-2xl mx-auto leading-tight">
            {t('আপনার ভ্রমণের দিনক্ষণ নির্ধারণ করুন', 'Plan Your Retreat to the Wetlands')}
          </h1>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-parchment-200/90 font-sansBengali leading-relaxed">
            {t(
              'জল ও জঙ্গলের কাব্যের বর্তমান বুকিং প্রক্রিয়া, সময়সূচি ও প্যাকেজ ট্যারিফ সরাসরি পরিচালনা পর্ষদ কর্তৃক নিশ্চিতকরণ সাপেক্ষ। ভ্রমণের পরিকল্পনা করতে প্রাথমিক তথ্য পাঠিয়ে যোগাযোগ করুন।',
              'Visiting schedules, package tariffs, and seat availability are subject to direct management confirmation. Submit your basic details to inquire directly.'
            )}
          </p>
        </div>
      </section>

      {/* 2. THE BESPOKE HOSPITALITY ENQUIRY ENGINE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <DayOutCalculator />
      </section>

      {/* 3. VERIFIED PROPERTY DOSSIER & DIRECT ASSISTANCE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-linen/70 p-7 sm:p-9 rounded-sm border border-bamboo-300/80 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Address */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-forest-950 font-serifBengali font-semibold text-base">
              <MapPin className="w-4 h-4 text-terracotta shrink-0" />
              <span>{t('অবস্থান ও ঠিকানা', 'Location & Address')}</span>
            </div>
            <p className="text-xs text-charcoal-700 font-sansBengali leading-relaxed">
              {lang === 'bn' ? RESORT_INFO.addressBn : RESORT_INFO.addressEn}
            </p>
            <button
              onClick={openDirectionsModal}
              className="inline-flex items-center gap-1 text-xs text-forest-900 hover:text-terracotta font-medium font-sansEng underline pt-0.5"
            >
              <Compass className="w-3 h-3" />
              <span>{t('রুট নির্দেশিকা দেখুন', 'Driving Directions')}</span>
            </button>
          </div>

          {/* Directory Phone */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-forest-950 font-serifBengali font-semibold text-base">
              <Phone className="w-4 h-4 text-forest-700 shrink-0" />
              <span>{t('তালিকাভুক্ত ফোন নম্বর', 'Directory Phone')}</span>
            </div>
            <a
              href={`tel:${RESORT_INFO.primaryPhone}`}
              className="block text-sm font-semibold font-sansEng text-forest-900 hover:text-terracotta transition-colors"
            >
              {RESORT_INFO.primaryPhoneFormatted}
            </a>
            <p className="text-[11px] text-charcoal-500 font-sansBengali">
              {t('ভ্রমণের পূর্বে সরাসরি নিশ্চিতকরণ সাপেক্ষ', 'Direct confirmation recommended')}
            </p>
          </div>

          {/* Hours */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-forest-950 font-serifBengali font-semibold text-base">
              <Clock className="w-4 h-4 text-bamboo-500 shrink-0" />
              <span>{t('কার্যক্রমের সময়সূচি', 'Visiting Hours')}</span>
            </div>
            <p className="text-xs font-medium text-forest-950 font-sansBengali">
              {lang === 'bn' ? RESORT_INFO.operatingHoursBn : RESORT_INFO.operatingHoursEn}
            </p>
            <p className="text-[11px] text-charcoal-500 font-sansBengali">
              {t('ভ্রমণের পূর্বে যোগাযোগ করে নিশ্চিত হোন', 'Verify current hours before visit')}
            </p>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-forest-950 font-serifBengali font-semibold text-base">
              <Mail className="w-4 h-4 text-terracotta shrink-0" />
              <span>{t('ইমেইল যোগাযোগ', 'Email Inquiries')}</span>
            </div>
            <p className="text-xs font-mono text-forest-950">
              {RESORT_INFO.email}
            </p>
            <p className="text-[11px] text-charcoal-500 font-sansBengali">
              {t('প্রাতিষ্ঠানিক বা দলীয় অনুসন্ধানের জন্য', 'For corporate or group proposals')}
            </p>
          </div>
        </div>
      </section>

      {/* 4. FREQUENTLY ASKED QUESTIONS ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-1.5">
          <span className="text-[11px] font-sansEng font-semibold tracking-widest uppercase text-terracotta">
            {t('সাধারণ জিজ্ঞাসা', 'Common Inquiries')}
          </span>
          <h2 className="section-fluid-title font-serifBengali font-semibold text-charcoal-900">
            {t('অতিথিদের প্রায়শই জিজ্ঞাসিত প্রশ্নাবলী', 'Frequently Asked Questions')}
          </h2>
        </div>

        <div className="space-y-2.5">
          {FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-sm border border-bamboo-300/80 overflow-hidden shadow-xs transition-colors"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-serifBengali font-semibold text-sm sm:text-base text-forest-950 flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-terracotta shrink-0" />
                    <span>{t(faq.questionBn, faq.questionEn)}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-charcoal-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180 text-forest-900' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-bamboo-100 bg-linen/30">
                    <p className="text-xs sm:text-sm text-charcoal-700 font-sansBengali leading-relaxed max-w-prose">
                      {t(faq.answerBn, faq.answerEn)}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. CODE OF HONOR NOTICE */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="p-6 bg-forest-950 rounded-sm text-parchment-100 border border-forest-900 flex items-start gap-4">
          <ShieldAlert className="w-5 h-5 text-bamboo-300 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-serifBengali font-semibold text-base text-bamboo-200">
              {t('প্রকৃতি ও নীরবতার শালীনতা রক্ষা', 'Preserving Peace & Natural Sanctity')}
            </h4>
            <p className="text-xs text-parchment-300 font-sansBengali leading-relaxed">
              {t(
                'জল ও জঙ্গলের কাব্য একটি নীরব ও সংবেদনশীল জলাভূমি পরিবেশ। এখানে পার্টি বা উচ্চশব্দের সাউন্ডবক্স পরিহার করা উচিত। গ্রামীণ শান্তি ও শালীনতা রক্ষা করার জন্য বিনীত অনুরোধ জানানো হচ্ছে।',
                'Jol O Jongoler Kabbo is a quiet, ecological sanctuary. Amplified noise and loud speakers are prohibited to safeguard wildlife and pastoral calm. Visitors are kindly requested to respect the tranquil village environment.'
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
