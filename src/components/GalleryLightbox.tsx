import React, { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, MapPin } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

interface GalleryLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  isOpen,
  onClose,
  initialIndex = 0,
}) => {
  const { lang, t } = useLanguage();
  const [currentIndex, setCurrentIndex] = React.useState(initialIndex);
  const [prevInitialIndex, setPrevInitialIndex] = React.useState(initialIndex);

  if (prevInitialIndex !== initialIndex) {
    setPrevInitialIndex(initialIndex);
    setCurrentIndex(initialIndex);
  }

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen) return null;

  const currentItem = GALLERY_ITEMS[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo Gallery Lightbox"
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/95 backdrop-blur-md p-2 sm:p-4 md:p-6 animate-fadeIn"
    >
      {/* Top Header Bar */}
      <div className="absolute top-0 inset-x-0 p-4 flex items-center justify-between text-parchment-100 z-10 bg-gradient-to-b from-forest-950/80 to-transparent">
        <div className="flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-bamboo-300" />
          <span className="font-sansEng text-sm tracking-widest uppercase font-semibold text-parchment-200">
            {lang === 'bn' ? 'অকৃত্রিম আলোকচিত্র সংকলন' : 'Authentic Retreat Gallery'}
          </span>
          <span className="text-xs text-bamboo-300/80 font-mono ml-2">
            ({currentIndex + 1} / {GALLERY_ITEMS.length})
          </span>
        </div>

        <button
          onClick={onClose}
          className="p-2 text-parchment-200 hover:text-white rounded-full bg-forest-900/60 hover:bg-forest-800 transition-colors"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Container */}
      <div className="relative w-full max-w-5xl max-h-[80vh] flex flex-col items-center justify-center">
        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-4 z-20 p-2.5 sm:p-3 rounded-full bg-forest-900/70 text-parchment-100 hover:bg-forest-800 hover:text-white transition-all shadow-lg focus:outline-none"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-4 z-20 p-2.5 sm:p-3 rounded-full bg-forest-900/70 text-parchment-100 hover:bg-forest-800 hover:text-white transition-all shadow-lg focus:outline-none"
          aria-label="Next Image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* The Image Itself */}
        <div className="relative w-full flex items-center justify-center overflow-hidden rounded-sm border border-bamboo-300/30 bg-black/40 shadow-2xl">
          <img
            src={currentItem.src}
            alt={currentItem.alt}
            className="max-h-[65vh] w-auto max-w-full object-contain transition-all duration-300"
            onError={(e) => {
              // Fallback if local image has issue
              const target = e.target as HTMLImageElement;
              if (!target.dataset.fallbackApplied) {
                target.dataset.fallbackApplied = 'true';
                target.src = currentItem.src.replace('.jpg', '.png');
              }
            }}
          />
        </div>

        {/* Image Caption & Metadata Card */}
        <div className="w-full mt-3 px-4 py-3 bg-forest-900/95 rounded-sm border border-bamboo-300/30 text-center sm:text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-parchment-100">
          <div className="space-y-1">
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <span className="px-1.5 py-0.5 rounded text-[10px] font-sansEng font-semibold uppercase tracking-wider bg-forest-800 text-bamboo-300 border border-forest-700">
                {currentItem.category}
              </span>
              <span className="text-[11px] text-parchment-300/80 font-sansEng">
                {t('উৎস:', 'Source:')} {currentItem.sourceCredit}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-serifBengali font-semibold text-bamboo-200">
              {t(currentItem.titleBn, currentItem.titleEn)}
            </h3>
            <p className="text-xs sm:text-sm text-parchment-200 font-sansBengali">
              {t(currentItem.captionBn, currentItem.captionEn)}
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-end gap-1 shrink-0 font-sansEng text-[11px]">
            <div className="flex items-center gap-1.5 text-bamboo-300/80">
              <MapPin className="w-3.5 h-3.5 text-clay-400" />
              <span>Pilot Bari, Pubail</span>
            </div>
            <span className="text-[10px] text-amber-300/80 italic font-sansBengali">
              {t('নমুনা রেফারেন্স • বাণিজ্যিক অধিকার অপ্রাপ্ত', 'Editorial Preview • Rights Un-cleared')}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Thumbnail Strip */}
      <div className="absolute bottom-2 inset-x-0 max-w-4xl mx-auto px-4 overflow-x-auto no-scrollbar flex items-center justify-center gap-2 py-2">
        {GALLERY_ITEMS.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => setCurrentIndex(idx)}
            className={`relative shrink-0 w-12 h-10 sm:w-16 sm:h-12 rounded-sm overflow-hidden border-2 transition-all ${
              idx === currentIndex
                ? 'border-bamboo-300 scale-105 shadow-md'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};
