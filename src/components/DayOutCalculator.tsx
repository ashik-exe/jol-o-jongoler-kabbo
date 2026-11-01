import React, { useState } from 'react';
import {
  Users,
  MessageCircle,
  Phone,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { RESORT_INFO } from '../data/resortData';
import { useLanguage } from '../context/LanguageContext';

const TODAY_ISO = new Date().toISOString().split('T')[0];

export const DayOutCalculator: React.FC = () => {
  const { lang, t } = useLanguage();

  const [date, setDate] = useState(() => {
    const target = new Date();
    target.setDate(target.getDate() + 3);
    return target.toISOString().split('T')[0];
  });
  const [adults, setAdults] = useState(4);
  const [children, setChildren] = useState(0);
  const [packageType, setPackageType] = useState<'standard' | 'group'>('standard');
  const [needPrivateCottage, setNeedPrivateCottage] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [sentFeedback, setSentFeedback] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  // Generate structured, polite WhatsApp inquiry message
  const generateWhatsAppMessage = () => {
    const packageLabel =
      packageType === 'standard'
        ? lang === 'bn'
          ? 'স্ট্যান্ডার্ড গ্রামীণ ভোজ ও ডে-আউট (নমুনা ধারণা)'
          : 'Standard Village Day Visit (Reported Concept)'
        : lang === 'bn'
        ? 'বড় দলীয় / প্রাতিষ্ঠানিক ভ্রমণ (১০+ জন)'
        : 'Group / Corporate Gathering (10+ guests)';

    const cottageNote = needPrivateCottage
      ? lang === 'bn'
        ? 'হ্যাঁ (ব্যক্তিগত বিশ্রাম কুটিরের প্রাপ্যতা ও চার্জ জানতে আগ্রহী)'
        : 'Yes (Inquiring about private day-rest cottage availability)'
      : lang === 'bn'
      ? 'না'
      : 'No';

    const lines = [
      `*জল ও জঙ্গলের কাব্য (পাইলট বাড়ি) — প্রাথমিক ভ্রমণ অনুসন্ধান*`,
      `---------------------------------------`,
      `👤 *অতিথির নাম:* ${guestName.trim() || 'অনুরোধকারী'}`,
      `📞 *যোগাযোগ নম্বর:* ${guestPhone.trim() || 'উক্ত WhatsApp নম্বর'}`,
      `📅 *প্রস্তাবিত ভ্রমণের তারিখ:* ${date}`,
      `👥 *মোট অতিথি:* ${adults} জন প্রাপ্তবয়স্ক${children > 0 ? `, ${children} জন শিশু` : ''}`,
      `🌿 *প্যাকেজ ধরন:* ${packageLabel}`,
      `🏡 *ব্যক্তিগত রেস্ট কটেজ:* ${cottageNote}`,
    ];

    if (specialNotes.trim()) {
      lines.push(`📝 *বিশেষ প্রয়োজন / খাবারের রুচি:* ${specialNotes.trim()}`);
    }

    lines.push(
      `---------------------------------------`,
      `অনুগ্রহ করে উক্ত তারিখে খালি থাকা সাপেক্ষে বর্তমান প্যাকেজ রেট, সময়সূচি ও পরিদর্শনের নিয়মাবলী জানিয়ে বাধিত করবেন। ধন্যবাদ!`
    );

    return encodeURIComponent(lines.join('\n'));
  };

  const handlePhoneBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const rawVal = e?.target?.value !== undefined ? e.target.value : guestPhone;
    const cleaned = rawVal.trim().replace(/[^0-9+]/g, '');
    if (cleaned && cleaned.length < 10) {
      setPhoneError(
        lang === 'bn'
          ? 'অনুগ্রহ করে একটি সঠিক মোবাইল নম্বর লিখুন (কমপক্ষে ১০ ডিজিট)'
          : 'Please enter a valid phone number (at least 10 digits)'
      );
    } else {
      setPhoneError('');
    }
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (guestPhone.trim() && guestPhone.trim().length < 10) {
      setPhoneError(
        lang === 'bn'
          ? 'অনুগ্রহ করে সঠিক মোবাইল নম্বর নিশ্চিত করুন'
          : 'Please enter a valid contact number'
      );
      return;
    }
    const encoded = generateWhatsAppMessage();
    const url = `https://wa.me/${RESORT_INFO.whatsappNumber}?text=${encoded}`;
    window.open(url, '_blank');
    setSentFeedback(true);
  };

  return (
    <div className="w-full bg-white border border-bamboo-300/80 rounded-sm shadow-sm overflow-hidden">
      {/* Hospitality Header */}
      <div className="bg-linen/80 px-6 sm:px-8 py-6 border-b border-bamboo-300/60">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-sansEng font-semibold uppercase tracking-widest text-terracotta">
              {t('ভ্রমণ অনুসন্ধান ও কনসিয়ার্জ', 'Visit Planning & Concierge')}
            </span>
            <h3 className="text-xl sm:text-2xl font-serifBengali font-semibold text-charcoal-900">
              {t('আপনার পছন্দের দিন ও অতিথি সংখ্যা নির্ধারণ করুন', 'Choose Your Preferred Date & Guest Count')}
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-600 font-sansBengali max-w-xl leading-relaxed">
              {t(
                'তারিখ ও অতিথি সংখ্যা নির্বাচন করে সরাসরি অনুসন্ধান বার্তা প্রস্তুত করুন। আসন প্রাপ্যতা ও বর্তমান নীতিমালা পরিচালনা পর্ষদ কর্তৃক নিশ্চিতকরণ সাপেক্ষ।',
                'Select your dates and group size to prepare an inquiry message directly for resort management.'
              )}
            </p>
          </div>

          <div className="shrink-0 text-left md:text-right font-sansEng">
            <span className="block text-[10px] text-charcoal-500 uppercase tracking-wider">
              {t('ডিরেক্টরি তালিকাভুক্ত হটলাইন', 'Directory Listed Hotline')}
            </span>
            <a
              href={`tel:${RESORT_INFO.primaryPhone}`}
              className="text-sm sm:text-base font-semibold text-forest-900 hover:text-terracotta transition-colors"
            >
              {RESORT_INFO.primaryPhoneFormatted}
            </a>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Form Column (7 Cols) */}
        <form onSubmit={handleSendWhatsApp} className="lg:col-span-7 space-y-6">
          {/* 1. Date Field with Visible Label */}
          <div className="space-y-1.5">
            <label
              htmlFor="visit-date"
              className="block text-xs font-semibold text-charcoal-800 font-sansBengali"
            >
              <span className="text-forest-950 font-bold">{t('১. প্রস্তাবিত ভ্রমণের তারিখ', '1. Preferred Date of Visit')}</span>
              <span className="text-terracotta ml-1">*</span>
            </label>
            <div className="relative">
              <input
                id="visit-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                min={TODAY_ISO}
                className="w-full px-3.5 py-2.5 rounded-sm border border-bamboo-300 bg-white text-charcoal-900 text-sm font-sansEng focus:outline-none focus:border-forest-800 focus:ring-1 focus:ring-forest-800 transition-colors"
              />
            </div>
            <p className="text-[11px] text-charcoal-500 font-sansBengali">
              {t(
                'সাপ্তাহিক ছুটির দিনগুলোতে ভিড় বেশি হতে পারে; অন্তত ২–৩ দিন পূর্বে যোগাযোগ শ্রেয়।',
                'Weekends tend to fill quickly; inquiring 2–3 days in advance is recommended.'
              )}
            </p>
          </div>

          {/* 2. Guest Count Steppers */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-charcoal-800 font-sansBengali">
              <span className="text-forest-950 font-bold">{t('২. মোট অতিথি সংখ্যা', '2. Total Guest Count')}</span>
              <span className="text-terracotta ml-1">*</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Adults */}
              <div className="p-3.5 bg-linen/60 rounded-sm border border-bamboo-300/80">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-charcoal-800 font-sansBengali">
                    {t('প্রাপ্তবয়স্ক (১০+ বছর)', 'Adults (Age 10+)')}
                  </span>
                  <Users className="w-4 h-4 text-forest-800" />
                </div>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setAdults((prev) => Math.max(1, prev - 1))}
                    aria-label="Decrease adult count"
                    className="w-10 h-10 rounded-sm bg-white border border-bamboo-300 hover:bg-parchment-100 text-forest-900 font-bold flex items-center justify-center text-lg transition-colors"
                  >
                    –
                  </button>
                  <span className="text-xl font-bold font-mono text-forest-950">{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults((prev) => prev + 1)}
                    aria-label="Increase adult count"
                    className="w-10 h-10 rounded-sm bg-white border border-bamboo-300 hover:bg-parchment-100 text-forest-900 font-bold flex items-center justify-center text-lg transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Children */}
              <div className="p-3.5 bg-linen/60 rounded-sm border border-bamboo-300/80">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-charcoal-800 font-sansBengali">
                    {t('শিশু (৪–৯ বছর)', 'Children (Age 4–9)')}
                  </span>
                  <Users className="w-4 h-4 text-terracotta" />
                </div>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setChildren((prev) => Math.max(0, prev - 1))}
                    aria-label="Decrease children count"
                    className="w-10 h-10 rounded-sm bg-white border border-bamboo-300 hover:bg-parchment-100 text-forest-900 font-bold flex items-center justify-center text-lg transition-colors"
                  >
                    –
                  </button>
                  <span className="text-xl font-bold font-mono text-forest-950">{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren((prev) => prev + 1)}
                    aria-label="Increase children count"
                    className="w-10 h-10 rounded-sm bg-white border border-bamboo-300 hover:bg-parchment-100 text-forest-900 font-bold flex items-center justify-center text-lg transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Experience Category */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-charcoal-800 font-sansBengali">
              <span className="text-forest-950 font-bold">{t('৩. ভ্রমণের ধরন', '3. Type of Retreat')}</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPackageType('standard')}
                className={`p-3.5 text-left rounded-sm border transition-all ${
                  packageType === 'standard'
                    ? 'border-forest-800 bg-forest-100/50'
                    : 'border-bamboo-300/80 bg-white hover:bg-linen/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serifBengali font-semibold text-sm text-forest-950">
                    {t('স্ট্যান্ডার্ড গ্রাম্য ডে-আউট', 'Standard Day Visit')}
                  </span>
                  <div
                    className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                      packageType === 'standard' ? 'border-forest-800 bg-forest-800' : 'border-bamboo-400'
                    }`}
                  >
                    {packageType === 'standard' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>
                <p className="text-xs text-charcoal-600 font-sansBengali mt-1">
                  {t('ঐতিহাসিকভাবে উল্লেখিত: পিঠা, নৌকা, ভর্তা ভোজ (যাচাই সাপেক্ষ)।', 'Reported concept: Pitha, dinghy, feast (Subject to verification).')}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setPackageType('group')}
                className={`p-3.5 text-left rounded-sm border transition-all ${
                  packageType === 'group'
                    ? 'border-forest-800 bg-forest-100/50'
                    : 'border-bamboo-300/80 bg-white hover:bg-linen/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serifBengali font-semibold text-sm text-forest-950">
                    {t('দলীয় / প্রাতিষ্ঠানিক ভ্রমণ', 'Group / Corporate Visit')}
                  </span>
                  <div
                    className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                      packageType === 'group' ? 'border-forest-800 bg-forest-800' : 'border-bamboo-400'
                    }`}
                  >
                    {packageType === 'group' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>
                <p className="text-xs text-charcoal-600 font-sansBengali mt-1">
                  {t('১০+ সদস্যের দলীয় ভ্রমণের জন্য ধারণাগত সুবিধা (যাচাই সাপেক্ষ)।', 'Concept for groups of 10+ guests (Subject to verification).')}
                </p>
              </button>
            </div>
          </div>

          {/* 4. Day Rest Cottage Option */}
          <div className="p-3.5 bg-linen/50 rounded-sm border border-bamboo-300/80 flex items-start gap-3">
            <input
              type="checkbox"
              id="cottage-check"
              checked={needPrivateCottage}
              onChange={(e) => setNeedPrivateCottage(e.target.checked)}
              className="mt-1 w-4 h-4 text-forest-800 rounded border-bamboo-400 focus:ring-forest-800"
            />
            <label htmlFor="cottage-check" className="text-xs font-sansBengali cursor-pointer text-charcoal-800">
              <span className="font-semibold text-forest-950 block">
                {t('ব্যক্তিগত বিশ্রাম কুটির / কটেজ সুবিধা অনুসন্ধান', 'Inquire for Private Rest Cottage')}
              </span>
              {t(
                'বিলের কিনারে বাঁশের ব্যক্তিগত কুটিরে বিশ্রামের সুবিধা বর্তমানে উপলব্ধ কিনা জানতে চান (যাচাই সাপেক্ষ)।',
                'Check if you would like to inquire about private bamboo day-rest cottage availability.'
              )}
            </label>
          </div>

          {/* 5. Contact Information Fields with Visible Labels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="guest-name" className="block text-xs font-semibold text-charcoal-800 font-sansBengali">
                {t('আপনার নাম', 'Your Name')} <span className="text-charcoal-400 font-normal">({t('ঐচ্ছিক', 'optional')})</span>
              </label>
              <input
                id="guest-name"
                type="text"
                placeholder={t('যেমন: হাসান মাহমুদ', 'e.g., Hasan Mahmud')}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-sm border border-bamboo-300 bg-white text-charcoal-900 text-sm focus:outline-none focus:border-forest-800 focus:ring-1 focus:ring-forest-800"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="guest-phone" className="block text-xs font-semibold text-charcoal-800 font-sansBengali">
                {t('মোবাইল / হোয়াটসঅ্যাপ নম্বর', 'Phone / WhatsApp')} <span className="text-charcoal-400 font-normal">({t('ঐচ্ছিক', 'optional')})</span>
              </label>
              <input
                id="guest-phone"
                type="tel"
                placeholder="01XXXXXXXXX"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                onBlur={handlePhoneBlur}
                className={`w-full px-3.5 py-2 rounded-sm border bg-white text-charcoal-900 text-sm font-mono focus:outline-none focus:ring-1 ${
                  phoneError
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-bamboo-300 focus:border-forest-800 focus:ring-forest-800'
                }`}
              />
              {phoneError && (
                <p className="text-[11px] text-red-600 font-sansBengali">{phoneError}</p>
              )}
            </div>
          </div>

          {/* Special Requests / Dietary Notes */}
          <div className="space-y-1">
            <label htmlFor="special-notes" className="block text-xs font-semibold text-charcoal-800 font-sansBengali">
              {t('বিশেষ চাহিদা বা খাবারের কোনো রুচি (ঐচ্ছিক)', 'Special Requests or Dietary Notes (Optional)')}
            </label>
            <textarea
              id="special-notes"
              rows={2}
              placeholder={t('যেমন: নিরামিষাশী সদস্য, শিশুদের বসার ব্যবস্থা ইত্যাদি', 'e.g. Vegetarian diet, elderly seating preference, etc.')}
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              className="w-full px-3.5 py-2 rounded-sm border border-bamboo-300 bg-white text-charcoal-900 text-sm focus:outline-none focus:border-forest-800 focus:ring-1 focus:ring-forest-800"
            />
          </div>

          {/* Action Triggers */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 py-3 px-6 bg-[#25D366] hover:bg-[#20BD5A] text-white font-sansEng font-semibold text-xs tracking-wider uppercase rounded-sm shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{t('হোয়াটসঅ্যাপে তথ্য অনুসন্ধান পাঠান', 'Send Inquiry via WhatsApp')}</span>
            </button>

            <a
              href={`tel:${RESORT_INFO.primaryPhone}`}
              className="inline-flex items-center justify-center gap-2 py-3 px-5 border border-forest-800 text-forest-900 hover:bg-linen font-sansEng font-semibold text-xs tracking-wider uppercase rounded-sm transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-terracotta" />
              <span>{t('সরাসরি ফোন করুন', 'Call Directly')}</span>
            </a>
          </div>

          {sentFeedback && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-950 rounded-sm text-xs font-sansBengali flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                {t(
                  'আপনার অনুসন্ধান বার্তাটি হোয়াটসঅ্যাপে তৈরি করা হয়েছে। প্রাপ্যতা ও নীতিমালা জানতে সরাসরি মেসেজটি প্রেরণ করুন।',
                  'Inquiry opened in WhatsApp. Please send the message to verify availability directly.'
                )}
              </span>
            </div>
          )}
        </form>

        {/* Right Editorial Summary Column (5 Cols) */}
        <div className="lg:col-span-5 bg-linen/70 p-6 rounded-sm border border-bamboo-300/80 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="border-b border-bamboo-300/80 pb-3">
              <span className="text-[10px] font-sansEng uppercase tracking-widest text-terracotta font-semibold">
                {t('অনুসন্ধান বিবরণী', 'Inquiry Overview')}
              </span>
              <h4 className="text-lg font-serifBengali font-semibold text-forest-950 mt-0.5">
                {t('নির্বাচিত বিবরণীর সারসংক্ষেপ', 'Selected Overview')}
              </h4>
              <p className="text-xs text-charcoal-600 font-sansBengali mt-0.5">
                {t('সময়সূচি: নিশ্চিতকরণের অপেক্ষায় (ভ্রমণের পূর্বে যোগাযোগ করুন)', 'Hours: Pending Confirmation (Inquire prior to visit)')}
              </p>
            </div>

            {/* Inclusions Concept */}
            <div className="space-y-2 text-xs font-sansBengali text-charcoal-700">
              <span className="text-xs font-semibold text-forest-900 uppercase tracking-wider block font-sansEng">
                {t('ঐতিহাসিকভাবে উল্লেখিত নমুনা সেবাসমূহ (যাচাই সাপেক্ষ):', 'Reported Inclusions (Pending Confirmation):')}
              </span>
              <ul className="space-y-1.5 pl-2">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta mt-1.5 shrink-0" />
                  <span>{t('সকালের অভ্যর্থনা: লেবুর শরবত ও পিঠা (ঐতিহাসিক বিবরণ)', 'Morning welcome pitha & tea (Reported)')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-700 mt-1.5 shrink-0" />
                  <span>{t('বিলে কাঠের নৌকা ভ্রমণ (মৌসুম ও পানি সাপেক্ষে)', 'Dinghy boating (Seasonal availability applies)')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta mt-1.5 shrink-0" />
                  <span>{t('দুপুরের ঐতিহ্যবাহী ভোজ: ভর্তা ও মাছ (নমুনা মেনু)', 'Midday traditional feast (Sample concept)')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-700 mt-1.5 shrink-0" />
                  <span>{t('বাঁশের কুটিরে দিনব্যাপী বিশ্রাম (নীতিমালা সাপেক্ষ)', 'Daytime pavilion rest (Policy pending)')}</span>
                </li>
              </ul>
            </div>

            {/* Selected Breakdown Box */}
            <div className="p-3.5 bg-white rounded-sm border border-bamboo-200 text-xs font-sansBengali space-y-1.5">
              <div className="flex justify-between text-charcoal-700">
                <span>{t('প্রস্তাবিত তারিখ:', 'Selected Date:')}</span>
                <span className="font-semibold font-mono text-forest-950">{date}</span>
              </div>
              <div className="flex justify-between text-charcoal-700">
                <span>{t('মোট অতিথি:', 'Total Guests:')}</span>
                <span className="font-semibold text-forest-950">
                  {adults} {t('প্রাপ্তবয়স্ক', 'Adults')} {children > 0 && `+ ${children} ${t('শিশু', 'Children')}`}
                </span>
              </div>
              {needPrivateCottage && (
                <div className="flex justify-between text-terracotta font-medium">
                  <span>{t('প্রাইভেট রেস্ট কটেজ:', 'Private Cottage:')}</span>
                  <span>{t('আগ্রহ অন্তর্ভুক্ত', 'Inquiry Included')}</span>
                </div>
              )}
            </div>
          </div>

          {/* Honest Tariff Transparency Note */}
          <div className="p-3.5 bg-white rounded-sm border border-bamboo-300/80 text-xs text-charcoal-800 font-sansBengali flex items-start gap-2">
            <Info className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold text-forest-950">
                {t('মূল্য ও প্যাকেজ স্বচ্ছতা বিজ্ঞপ্তি:', 'Tariff Transparency Notice:')}
              </p>
              <p className="text-[11px] text-charcoal-600 leading-relaxed">
                {t(
                  'জল ও জঙ্গলের কাব্যের কোনো বর্তমান অফিশিয়াল প্যাকেজ মূল্য ইন্টারনেটে যাচাইকৃত নয়। সঠিক রেট, অগ্রিম নিয়মাবলী ও আসন প্রাপ্যতা জানতে সরাসরি যোগাযোগ করুন।',
                  'No official current tariff is verified online. Please inquire directly with the property contact to obtain current official pricing and guidelines.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
