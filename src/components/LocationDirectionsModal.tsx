import React, { useEffect } from 'react';
import { X, MapPin, Navigation, Compass, Bus, ExternalLink, Phone } from 'lucide-react';
import { RESORT_INFO } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

interface LocationDirectionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LocationDirectionsModal: React.FC<LocationDirectionsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Location and Driving Directions Guide"
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/80 backdrop-blur-sm p-4 animate-fadeIn"
    >
      <div className="relative w-full max-w-2xl bg-parchment-50 border border-bamboo-300 rounded-sm shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-5 bg-forest-900 text-parchment-50 flex items-center justify-between border-b border-forest-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded bg-forest-800 text-bamboo-300">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-serifBengali font-bold text-parchment-100">
                {t('আসার রুট ও অবস্থান নির্দেশিকা', 'Location & Driving Directions')}
              </h2>
              <p className="text-xs text-bamboo-300 font-sansEng">
                {t('পাইলট বাড়ি, ডেমুরপাড়া, পুবাইল, গাজীপুর', 'Pilot Bari, Demurpara, Pubail, Gazipur')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-parchment-300 hover:text-white rounded bg-forest-800/80 hover:bg-forest-700 transition-colors"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {/* Address Card */}
          <div className="p-4 rounded-sm bg-parchment-100 border border-bamboo-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-clay-700 shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs uppercase tracking-wider font-semibold text-bark-500 font-sansEng">
                  {t('যাচাইকৃত ঠিকানা', 'Verified Physical Address')}
                </span>
                <p className="font-serifBengali text-base font-semibold text-forest-950 mt-0.5">
                  {lang === 'bn' ? RESORT_INFO.addressBn : RESORT_INFO.addressEn}
                </p>
              </div>
            </div>

            <a
              href={RESORT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-forest-800 hover:bg-forest-900 text-parchment-50 text-xs font-semibold rounded-sm shrink-0 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-bamboo-300" />
              <span>{t('গুগল ম্যাপে দেখুন', 'Open in Maps')}</span>
            </a>
          </div>

          {/* Route Options */}
          <div className="space-y-4">
            <h3 className="font-serifBengali font-bold text-base text-forest-950 flex items-center gap-2 border-b border-bamboo-200 pb-1.5">
              <Navigation className="w-4 h-4 text-clay-700" />
              <span>{t('ঢাকা থেকে যাতায়াতের প্রধান রুটসমূহ', 'Recommended Travel Routes from Dhaka')}</span>
            </h3>

            {/* Route 1 */}
            <div className="p-3.5 rounded-sm bg-white border border-bamboo-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-serifBengali font-semibold text-forest-900">
                  {t('রুট ১: বিমানবন্দর / উত্তরা হয়ে (টঙ্গী রোড)', 'Route 1: Via Airport / Uttara (Tongi Road)')}
                </span>
                <span className="text-[11px] px-2 py-0.5 bg-forest-100 text-forest-800 rounded font-sansEng font-medium">
                  {t('~১৮–২২ কিমি (ট্রাফিক সাপেক্ষ)', '~18–22 km (traffic dependent)')}
                </span>
              </div>
              <p className="text-xs text-bark-700 font-sansBengali leading-relaxed">
                {t(
                  'বিমানবন্দর বা উত্তরা হাউজবিল্ডিং থেকে আব্দুল্লাহপুর পার হয়ে টঙ্গী স্টেশন রোড দিয়ে মিরের বাজার। মিরের বাজার থেকে ডানদিকের সড়ক দিয়ে পুবাইল কলেজ গেট। কলেজ গেটের একটু সামনে ডেমুরপাড়ায় পাইলট বাড়ি (জল ও জঙ্গলের কাব্য)।',
                  'From Airport/Uttara via Abdullahpur to Tongi Station Road and Mirer Bazar. Turn right toward Pubail College Gate. Continue to Demurpara to reach Pilot Bari.'
                )}
              </p>
            </div>

            {/* Route 2 */}
            <div className="p-3.5 rounded-sm bg-white border border-bamboo-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-serifBengali font-semibold text-forest-900">
                  {t('রুট ২: পূর্বাচল ৩০০ ফিট এক্সপ্রেসওয়ে হয়ে', 'Route 2: Via Purbachal 300 Feet Expressway')}
                </span>
                <span className="text-[11px] px-2 py-0.5 bg-clay-100 text-clay-800 rounded font-sansEng font-medium">
                  {t('~২০–২৫ কিমি (বিকল্প রুট)', '~20–25 km (alternate route)')}
                </span>
              </div>
              <p className="text-xs text-bark-700 font-sansBengali leading-relaxed">
                {t(
                  'কুড়িল ফ্লাইওভার থেকে ৩০০ ফিট রাস্তা ধরে কাঞ্চন ব্রিজের দিকে অগ্রসর হয়ে পুবাইল সংযোগ সড়ক ধরে সরাসরি মিরের বাজার ও পুবাইল যাওয়া যায়। ট্রাফিক মুক্ত সুন্দর পথ।',
                  'From Kuril Flyover via 300 Feet Expressway towards Kanchan Bridge approach, taking the bypass connector directly into Pubail.'
                )}
              </p>
            </div>

            {/* Route 3: Public Transport */}
            <div className="p-3.5 rounded-sm bg-white border border-bamboo-200 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-serifBengali font-semibold text-forest-900 flex items-center gap-1.5">
                  <Bus className="w-3.5 h-3.5 text-bark-600" />
                  {t('পাবলিক ট্রান্সপোর্ট ও লোকাল ট্রেন', 'Public Transport & Train Option')}
                </span>
                <span className="text-xs px-2 py-0.5 bg-parchment-200 text-bark-700 rounded font-sansEng font-medium">
                  {t('বিকল্প পথ', 'Transit')}
                </span>
              </div>
              <p className="text-xs text-bark-700 font-sansBengali leading-relaxed">
                {t(
                  'কমলাপুর বা বিমানবন্দর স্টেশন থেকে প্রতিদিন বেশ কয়েকটি লোকাল ট্রেন পুবাইল স্টেশনে থামে। স্টেশন থেকে অটো বা রিকশায় ৫-১০ মিনিটে পাইলট বাড়ি পৌঁছানো যায়। এছাড়া টঙ্গী থেকে পুবাইলের অটো সার্ভিস রয়েছে।',
                  'Local commuter trains from Kamalapur/Airport stop at Pubail Railway Station. From the station, take an auto-rickshaw (5-10 mins) to Pilot Bari.'
                )}
              </p>
            </div>
          </div>

          {/* Need help footer strip */}
          <div className="p-3 bg-forest-50 border border-forest-200 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-forest-900 font-sansBengali">
            <div>
              <span>{t('পথ নির্দেশনা সহায়তার জন্য তালিকাভুক্ত ফোন:', 'Listed phone for route guidance:')}</span>
              <span className="block text-[10px] text-bark-500 font-sansBengali">
                {t('(পরিচালনা কর্তৃপক্ষ কর্তৃক নম্বর যাচাই সাপেক্ষ)', '(Direct management verification pending)')}
              </span>
            </div>
            <a
              href={`tel:${RESORT_INFO.primaryPhone}`}
              className="inline-flex items-center gap-1 font-bold text-forest-800 hover:text-forest-950 font-sansEng"
            >
              <Phone className="w-3.5 h-3.5 text-clay-700" />
              <span>{RESORT_INFO.primaryPhone}</span>
            </a>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-parchment-100 border-t border-bamboo-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-forest-900 hover:bg-forest-950 text-parchment-50 text-xs font-semibold rounded-sm transition-colors"
          >
            {t('ঠিক আছে', 'Close Guide')}
          </button>
        </div>
      </div>
    </div>
  );
};
