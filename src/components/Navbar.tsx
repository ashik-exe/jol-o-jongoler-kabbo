import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, MapPin, CalendarCheck, Globe } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { RESORT_INFO } from '../data/resortData';

interface NavbarProps {
  currentTab: 'home' | 'experiences' | 'plan-visit';
  setCurrentTab: (tab: 'home' | 'experiences' | 'plan-visit') => void;
  openDirectionsModal: () => void;
  openGalleryModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  openDirectionsModal,
  openGalleryModal,
}) => {
  const { lang, toggleLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    {
      id: 'home' as const,
      labelBn: 'প্রকৃতির আশ্রয়',
      labelEn: 'The Sanctuary',
    },
    {
      id: 'experiences' as const,
      labelBn: 'অভিজ্ঞতা ও গ্রাম্য ভোজ',
      labelEn: 'Experiences & Dining',
    },
    {
      id: 'plan-visit' as const,
      labelBn: 'পরিকল্পনা ও বুকিং',
      labelEn: 'Plan Your Visit',
    },
  ];

  const handleNavClick = (tab: 'home' | 'experiences' | 'plan-visit') => {
    setCurrentTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-parchment-50/95 backdrop-blur-md shadow-sm border-b border-bamboo-300/40 py-3'
          : 'bg-parchment-50 border-b border-bamboo-200/50 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="focus:outline-none text-left"
            aria-label="Home"
          >
            <BrandLogo />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-1.5">
            {navItems.map((item) => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 text-sm transition-colors rounded-sm ${
                    lang === 'bn' ? 'font-serifBengali text-[15px]' : 'font-sansEng text-[13px] tracking-wide'
                  } ${
                    active
                      ? 'text-forest-900 font-semibold after:absolute after:bottom-1 after:left-3.5 after:right-3.5 after:h-[2px] after:bg-forest-800'
                      : 'text-charcoal-700 hover:text-forest-900 hover:bg-linen/60'
                  }`}
                >
                  {t(item.labelBn, item.labelEn)}
                </button>
              );
            })}

            {/* Gallery Lightbox Trigger Button */}
            <button
              onClick={openGalleryModal}
              className={`px-3.5 py-2 text-sm text-charcoal-700 hover:text-forest-900 hover:bg-linen/60 transition-colors rounded-sm ${
                lang === 'bn' ? 'font-serifBengali text-[15px]' : 'font-sansEng text-[13px] tracking-wide'
              }`}
            >
              {t('ফটোগ্রাফি গ্যালারি', 'Photo Gallery')}
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center space-x-2.5">
            {/* Minimal Language Toggle */}
            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium font-sansEng text-forest-900 hover:text-forest-950 border border-bamboo-300/80 hover:border-forest-700 rounded-sm bg-linen/50 transition-colors"
              aria-label="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-bamboo-500" />
              <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
            </button>

            <button
              onClick={openDirectionsModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sansEng font-medium text-forest-900 hover:text-forest-950 border border-bamboo-300/80 hover:border-forest-700 rounded-sm bg-linen/50 transition-colors"
              title="Location & Route Guide"
            >
              <MapPin className="w-3.5 h-3.5 text-terracotta" />
              <span>{t('দিকনির্দেশনা', 'Directions')}</span>
            </button>

            <a
              href={`https://wa.me/${RESORT_INFO.whatsappNumber}?text=${encodeURIComponent(
                'হ্যালো, জল ও জঙ্গলের কাব্য (পাইলট বাড়ি) ভ্রমণ, বর্তমান সময়সূচি ও দিকনির্দেশনা সম্পর্কে জানতে যোগাযোগ করছি।'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium font-sansEng bg-forest-800 hover:bg-forest-900 text-parchment-50 rounded-sm shadow-sm transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t('হোয়াটসঅ্যাপ অনুসন্ধান', 'WhatsApp Enquiry')}</span>
            </a>
          </div>

          {/* Mobile menu controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleLang}
              className="px-2 py-1.5 text-xs font-semibold text-forest-900 bg-parchment-100 border border-bamboo-200 rounded-sm flex items-center gap-1"
              aria-label="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-forest-700" />
              <span>{lang === 'bn' ? 'EN' : 'বাং'}</span>
            </button>

            <a
              href={`https://wa.me/${RESORT_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-forest-800 hover:text-forest-950 bg-parchment-100 border border-bamboo-200 rounded-sm"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 text-emerald-600" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-bark-800 hover:text-forest-950 focus:outline-none bg-parchment-100 border border-bamboo-200 rounded-sm"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-parchment-50 border-b border-bamboo-300 px-4 pt-3 pb-6 space-y-3 transition-all animate-fadeIn">
          <div className="space-y-1">
            {navItems.map((item) => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-sm text-base transition-colors ${
                    lang === 'bn' ? 'font-serifBengali' : 'font-sansEng'
                  } ${
                    active
                      ? 'bg-forest-800 text-parchment-50 font-semibold'
                      : 'text-bark-800 hover:bg-parchment-100'
                  }`}
                >
                  {t(item.labelBn, item.labelEn)}
                </button>
              );
            })}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openGalleryModal();
              }}
              className={`w-full text-left px-3 py-2.5 rounded-sm text-base text-bark-800 hover:bg-parchment-100 ${
                lang === 'bn' ? 'font-serifBengali' : 'font-sansEng'
              }`}
            >
              {t('ফটোগ্রাফি গ্যালারি', 'Photo Gallery')}
            </button>
          </div>

          <div className="pt-3 border-t border-bamboo-300/60 space-y-2">
            <button
              onClick={() => {
                toggleLang();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-sansEng font-medium text-forest-900 border border-bamboo-300 rounded-sm bg-linen/60"
              aria-label="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-forest-700" />
              <span>{lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openDirectionsModal();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-sansEng font-medium text-forest-900 border border-bamboo-300 rounded-sm bg-linen/60"
            >
              <MapPin className="w-3.5 h-3.5 text-terracotta" />
              <span>{t('পুবাইল রুট ও দিকনির্দেশনা', 'Directions & Route Guide')}</span>
            </button>

            <button
              onClick={() => handleNavClick('plan-visit')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-sansEng font-medium text-parchment-50 bg-terracotta hover:bg-terracotta-800 rounded-sm transition-colors"
            >
              <CalendarCheck className="w-3.5 h-3.5 text-bamboo-300" />
              <span>{t('ভ্রমণ পরিকল্পনা ও অনুসন্ধান', 'Plan Visit & Inquire')}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
