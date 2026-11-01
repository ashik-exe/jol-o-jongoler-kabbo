import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { RESORT_INFO } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

export const WhatsAppConcierge: React.FC = () => {
  const { t } = useLanguage();
  const [showTooltip, setShowTooltip] = useState(true);

  const defaultMessage = encodeURIComponent(
    'হ্যালো, জল ও জঙ্গলের কাব্য (পাইলট বাড়ি) ভ্রমণ, বর্তমান সময়সূচি ও দিকনির্দেশনা সম্পর্কে জানতে যোগাযোগ করছি।'
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 print:hidden">
      {/* Subtle Greeting Bubble */}
      {showTooltip && (
        <div className="hidden sm:block bg-white border border-bamboo-300 shadow-xl rounded-sm p-3 max-w-xs text-xs text-bark-800 animate-fadeIn relative">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1 right-1 text-bark-400 hover:text-bark-700 p-0.5"
            aria-label="Dismiss message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <p className="font-serifBengali font-semibold text-forest-900 pr-3">
            {t('যোগাযোগ ও তথ্য অনুসন্ধান', 'Inquire & Connect')}
          </p>
          <p className="font-sansBengali text-[11px] text-bark-600 mt-0.5">
            {t(
              'তারিখ, সময়সূচি ও ভ্রমণের যে কোনো তথ্যের জন্য সরাসরি হোয়াটসঅ্যাপে যোগাযোগ করুন।',
              'Have questions about dates or visiting guidelines? Inquire directly.'
            )}
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={`https://wa.me/${RESORT_INFO.whatsappNumber}?text=${defaultMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none"
        aria-label="Chat on WhatsApp with Jol O Jongoler Kabbo"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="font-sansEng font-semibold text-xs tracking-wider uppercase hidden sm:inline">
          {t('হোয়াটসঅ্যাপ সহায়তা', 'WhatsApp Concierge')}
        </span>
      </a>
    </div>
  );
};
