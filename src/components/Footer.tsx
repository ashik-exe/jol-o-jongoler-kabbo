import React from 'react';
import { Phone, MapPin, Mail, Clock, ShieldCheck, HeartHandshake, Compass } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { RESORT_INFO } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  setCurrentTab: (tab: 'home' | 'experiences' | 'plan-visit') => void;
  openDirectionsModal: () => void;
  openGalleryModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  setCurrentTab,
  openDirectionsModal,
  openGalleryModal,
}) => {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-forest-950 text-parchment-100 border-t border-forest-800/80 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-forest-800/60">
          {/* Column 1: Brand & Philosophy */}
          <div className="space-y-4">
            <BrandLogo isDark={true} />
            <p className="text-xs text-parchment-200/80 font-sansBengali leading-relaxed pt-2">
              {t(
                'পুবাইলের ঐতিহ্যবাহী জলাশয় ও সবুজের কোলে এক অকৃত্রিম নিসর্গ। কংক্রিটের আধুনিকতা এড়িয়ে ছনের কুটির, কাঠের নৌকা আর মাটির চুলার খাঁটি বাঙালি ভোজে গ্রাম বাংলার আত্মাকে ধারণ করার এক নিরবচ্ছিন্ন প্রয়াস।',
                'A tranquil wetland sanctuary preserving the pastoral soul of rural Bengal. Hand-built bamboo pavilions, lotus waters, wooden country boats, and wood-fired village feasts.'
              )}
            </p>
            <div className="pt-2 flex items-center gap-2 text-bamboo-300 text-xs font-serifBengali">
              <HeartHandshake className="w-4 h-4 text-clay-500" />
              <span>{t('গ্রাম ও প্রকৃতিপ্রেমীদের জন্য নিবেদিত', 'Dedicated to Nature & Simplicity')}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3 font-sansBengali">
            <h4 className="text-sm font-serifBengali font-bold text-bamboo-200 tracking-wide uppercase">
              {t('মূল সূচিপত্র', 'Explore Sanctuary')}
            </h4>
            <ul className="space-y-2 text-xs text-parchment-200/80">
              <li>
                <button
                  onClick={() => {
                    setCurrentTab('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-bamboo-300 transition-colors"
                >
                  {t('প্রকৃতির শান্ত আশ্রয় (হোম)', 'The Sanctuary (Home)')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentTab('experiences');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-bamboo-300 transition-colors"
                >
                  {t('দিনব্যাপী ভ্রমণ ও গ্রাম্য ভোজ', 'Day Journey & Traditional Feast')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentTab('plan-visit');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-bamboo-300 transition-colors"
                >
                  {t('বুকিং ইনকোয়ারি ও ক্যালকুলেটর', 'Reservation Enquiry Calculator')}
                </button>
              </li>
              <li>
                <button
                  onClick={openGalleryModal}
                  className="hover:text-bamboo-300 transition-colors"
                >
                  {t('ফটোগ্রাফি গ্যালারি ও আলোকচিত্র', 'Official Photo Gallery')}
                </button>
              </li>
              <li>
                <button
                  onClick={openDirectionsModal}
                  className="hover:text-bamboo-300 transition-colors flex items-center gap-1"
                >
                  <Compass className="w-3.5 h-3.5 text-clay-500" />
                  <span>{t('গাজীপুর পুবাইল রুট ম্যাপ', 'Directions & Route Map')}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Sanctuary Courtesies */}
          <div className="space-y-3 font-sansBengali">
            <h4 className="text-sm font-serifBengali font-bold text-bamboo-200 tracking-wide uppercase">
              {t('প্রস্তাবিত পরিবেশ ভাবনা ও শিষ্টাচার', 'Suggested Sanctuary Ethics')}
            </h4>
            <ul className="space-y-2.5 text-xs text-parchment-200/80">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-clay-500 mt-1.5 shrink-0" />
                <span>{t('ভ্রমণের পূর্বে যোগাযোগ নিশ্চিতকরণের পরামর্শ', 'Contact before visiting is recommended')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-clay-500 mt-1.5 shrink-0" />
                <span>{t('উচ্চশব্দ পরিহার ও প্রাকৃতিক নীরবতা রক্ষা', 'Preserve wetland silence; avoid loud speakers')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-clay-500 mt-1.5 shrink-0" />
                <span>{t('প্লাস্টিক ও বর্জ্যমুক্ত জলাশয় রক্ষা করুন', 'Keep wetland trails completely plastic-free')}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-clay-500 mt-1.5 shrink-0" />
                <span>{t('গ্রামীণ পরিবেশ ও বন্যপ্রাণীর প্রতি সম্মান', 'Respect pastoral culture and wetland wildlife')}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Dossier */}
          <div className="space-y-3">
            <h4 className="text-sm font-serifBengali font-bold text-bamboo-200 tracking-wide uppercase">
              {t('যোগাযোগ ও অবস্থান', 'Contact & Location')}
            </h4>
            <div className="space-y-2.5 text-xs text-parchment-200/80 font-sansEng">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-clay-500 shrink-0 mt-0.5" />
                <span className="font-sansBengali">
                  {lang === 'bn' ? RESORT_INFO.addressBn : RESORT_INFO.addressEn}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <a
                    href={`tel:${RESORT_INFO.primaryPhone}`}
                    className="hover:text-bamboo-300 font-semibold tracking-wider transition-colors"
                  >
                    {RESORT_INFO.primaryPhoneFormatted}
                  </a>
                </div>
                <span className="text-[10px] text-parchment-300/70 font-sansBengali pl-6">
                  {t('তালিকাভুক্ত নম্বর (যাচাই সাপেক্ষ)', 'Listed phone (verification recommended)')}
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-bamboo-400 shrink-0 mt-0.5" />
                <span className="font-sansBengali text-[11px] leading-tight">
                  {lang === 'bn' ? RESORT_INFO.operatingHoursBn : RESORT_INFO.operatingHoursEn}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-bamboo-400 shrink-0" />
                <span className="font-mono text-[11px]">{RESORT_INFO.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Presentation & Integrity Notice */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-parchment-200/60 font-sansEng">
          <div className="flex items-start gap-2 text-center md:text-left max-w-3xl">
            <ShieldCheck className="w-4 h-4 text-bamboo-300 shrink-0 mt-0.5" />
            <p className="font-sansBengali text-[11px] leading-relaxed">
              {t(
                'জল ও জঙ্গলের কাব্য (পাইলট বাড়ি) ডিজিটাল প্রস্তাবনা ডেমো। বর্তমান সময়সূচি, মেনু ও অফিশিয়াল যোগাযোগ পরিচালনা পর্ষদ কর্তৃক নিশ্চিতকরণ সাপেক্ষ। প্রদর্শিত আলোকচিত্রসমূহ অনলাইন প্রতিবেদন থেকে নমুনা রেফারেন্স হিসেবে সংগৃহীত; বাণিজ্যিক অধিকার নিশ্চিতকরণের অপেক্ষায়।',
                'Digital proposal demo for Jol O Jongoler Kabbo. Operating schedules, daily menus, and hotlines are pending direct management confirmation. Displayed imagery serves as editorial reference for proposal preview; commercial rights require clearance before official launch.'
              )}
            </p>
          </div>

          <div className="text-center md:text-right shrink-0">
            <p>© {CURRENT_YEAR} Jol O Jongoler Kabbo. Crafted with respect for nature.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
