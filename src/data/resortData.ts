export interface GalleryItem {
  id: string;
  titleBn: string;
  titleEn: string;
  category: 'landscape' | 'architecture' | 'activity' | 'cottage';
  src: string;
  alt: string;
  captionBn: string;
  captionEn: string;
  sourceCredit: string;
  rightsStatus: string;
}

export interface DayTimelineItem {
  time: string;
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  descriptionEn: string;
  highlightBn: string;
  highlightEn: string;
  iconName: 'Coffee' | 'Compass' | 'Utensils' | 'Sun' | 'Sunset' | 'Moon';
}

export interface MenuItem {
  categoryBn: string;
  categoryEn: string;
  itemsBn: string[];
  itemsEn: string[];
  noteBn?: string;
  noteEn?: string;
}

export interface FaqItem {
  questionBn: string;
  questionEn: string;
  answerBn: string;
  answerEn: string;
}

export const RESORT_INFO = {
  nameBn: 'জল ও জঙ্গলের কাব্য',
  nameEn: 'Jol O Jongoler Kabbo',
  aliasBn: 'পাইলট বাড়ি',
  aliasEn: 'Pilot Bari',
  taglineBn: 'প্রকৃতির শান্ত কোলে কবিতার মতো এক দিন',
  taglineEn: 'A Poetic Wetland Sanctuary in Pubail, Gazipur',
  subTaglineBn: 'বিল, শাপলা, বাঁশের কুটির আর গ্রামীণ ভোজের ঐতিহ্যবাহী আবহ।',
  subTaglineEn: 'A tranquil wetland retreat known for vernacular architecture and traditional hospitality.',
  addressBn: 'পাইলট বাড়ি, ডেমুরপাড়া, পুবাইল, জয়দেবপুর-পুবাইল সড়ক, গাজীপুর ৭৮০০',
  addressEn: 'Pilot Bari, Demurpara, Pubail, Joydevpur-Pubail Road, Gazipur 7800, Bangladesh',
  primaryPhone: '01885-007777',
  primaryPhoneFormatted: '+880 1885-007777',
  whatsappNumber: '8801885007777',
  email: 'jolojongol@gmail.com',
  phoneStatusBn: 'ডিরেক্টরি ও অনলাইন তালিকাভুক্ত নম্বর (সরাসরি নিশ্চিতকরণের অনুরোধ করা হচ্ছে)',
  phoneStatusEn: 'Directory-listed contact (Direct management confirmation recommended)',
  operatingHoursBn: 'সময়সূচি: নিশ্চিতকরণের অপেক্ষায় (ভ্রমণের পূর্বে যোগাযোগ করুন)',
  operatingHoursEn: 'Visiting Hours: Pending Confirmation (Contact prior to visit)',
  googleMapsUrl: 'https://maps.google.com/?q=Jol+O+Jongoler+Kabbo+Pubail+Gazipur',
  advisoryNoticeBn: 'প্রস্তাবনা ডেমো: বর্তমান সময়সূচি, প্রবেশ নীতিমালা ও অফিশিয়াল যোগাযোগ পরিচালনা পর্ষদ কর্তৃক যাচাই প্রক্রিয়াধীন।',
  advisoryNoticeEn: 'Proposal Demo: Current schedules, visiting policies, and official hotlines are pending direct management confirmation.',
  rightsNoticeBn: 'সকল আলোকচিত্র অনলাইন ফিচার ও ডিরেক্টরি থেকে প্রস্তাবনার নমুনা হিসেবে সংগৃহীত। বাণিজ্যিক প্রদর্শনের জন্য মূল আলোকচিত্রী/প্রকাশকের অনুমতি প্রযোজ্য।',
  rightsNoticeEn: 'Photographs are curated from published articles and listings as editorial references for proposal preview. Commercial rights require clearance prior to public launch.',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'wetland-wide',
    titleBn: 'শান্ত বিলের দিগন্ত',
    titleEn: 'Serene Wetland Horizon',
    category: 'landscape',
    src: '/assets/images/wetland-wide-view.jpg',
    alt: 'Panoramic wetland view of Jol O Jongoler Kabbo with huts and reflections',
    captionBn: 'পুবাইলের উন্মুক্ত বিল ও ছনের কুটিরের ঐতিহাসিক প্রাকৃতিক রূপ।',
    captionEn: 'Expansive wetland horizon reflecting vernacular thatched pavilions.',
    sourceCredit: 'Adar Bepari (2016)',
    rightsStatus: 'অনুমতি সাপেক্ষ (Reference only — Rights pending clearance)',
  },
  {
    id: 'water-lily-boat',
    titleBn: 'শাপলা বিলে কাঠের নৌকা',
    titleEn: 'Wooden Boat on Lily Waters',
    category: 'activity',
    src: '/assets/images/landscape-water-lily-boat.jpg',
    alt: 'Traditional wooden dinghy boat on water lily pond with green shoreline',
    captionBn: 'ঐতিহাসিক আলোকচিত্রে শাপলা বিলে কাঠের সাধারণ ডিঙি নৌকা।',
    captionEn: 'Historic feature photo of a wooden country boat among water lilies.',
    sourceCredit: 'Adar Bepari (2016)',
    rightsStatus: 'অনুমতি সাপেক্ষ (Reference only — Rights pending clearance)',
  },
  {
    id: 'bamboo-cottages',
    titleBn: 'ছন ও বাঁশের লোকজ স্থাপত্য',
    titleEn: 'Vernacular Bamboo & Thatch',
    category: 'architecture',
    src: '/assets/images/bamboo-cottage-structure.jpg',
    alt: 'Authentic bamboo pavilions with thatch roofing beside the water',
    captionBn: 'বাঁশ, পাটের কাঠি ও ছনের ছাউনিতে নির্মিত পরিবেশবান্ধব লোকজ কুটির।',
    captionEn: 'Vernacular pavilions hand-built with local bamboo, reeds, and thatch.',
    sourceCredit: 'Adar Bepari (2016)',
    rightsStatus: 'অনুমতি সাপেক্ষ (Reference only — Rights pending clearance)',
  },
  {
    id: 'wetland-walkway',
    titleBn: 'বিলের মেঠোপথ ও জলপথ',
    titleEn: 'Wetland Trails & Waterway',
    category: 'landscape',
    src: '/assets/images/wetland-walkway.jpg',
    alt: 'Natural walking trail through wetland flora and waterways',
    captionBn: 'জলজ উদ্ভিদ ও হোগলা বনের ভেতর দিয়ে চলা সংকীর্ণ মেঠোপথ।',
    captionEn: 'Rustic trail winding through native reeds and natural wetland flora.',
    sourceCredit: 'Adar Bepari (2016)',
    rightsStatus: 'অনুমতি সাপেক্ষ (Reference only — Rights pending clearance)',
  },
  {
    id: 'cottage-interior',
    titleBn: 'মুক্ত বাতাসের বিশ্রাম কুটির',
    titleEn: 'Open-Air Day Rest Pavilion',
    category: 'cottage',
    src: '/assets/images/cottage-bedroom.png',
    alt: 'Open-sided rustic bedroom cottage showcasing traditional village craft',
    captionBn: 'চারিদিক খোলা বাঁশের তৈরি বিশ্রামের ঘর (বর্তমান অবস্থা যাচাই সাপেক্ষ)।',
    captionEn: 'Open-sided bamboo rest room (Current availability pending verification).',
    sourceCredit: 'Moumachi Listing (2019)',
    rightsStatus: 'অনুমতি সাপেক্ষ (Listing reference — Rights pending clearance)',
  },
  {
    id: 'cottage-facade',
    titleBn: 'জলাধারের পাশে ছনের কুটির',
    titleEn: 'Waterside Thatched Pavilion',
    category: 'architecture',
    src: '/assets/images/cottage-exterior.png',
    alt: 'Thatched cottage situated directly on the water shoreline',
    captionBn: 'বিলের কোল ঘেঁষে নির্মিত ছনের গ্রামীণ কুটিরের বহির্ভাগ।',
    captionEn: 'Thatched vernacular pavilion overlooking the wetland shoreline.',
    sourceCredit: 'Moumachi Listing (2019)',
    rightsStatus: 'অনুমতি সাপেক্ষ (Listing reference — Rights pending clearance)',
  },
  {
    id: 'lakeside-twilight',
    titleBn: 'জলের বুকে গোধূলির প্রতিবিম্ব',
    titleEn: 'Twilight Over Waters',
    category: 'landscape',
    src: '/assets/images/lakeside-huts.jpg',
    alt: 'Lakeside huts with gentle water reflections at dusk',
    captionBn: 'একুশে টিভির ২০১৭ সালের ফিচার অ্যালবামে প্রকাশিত সন্ধ্যার শান্ত জলাশয়।',
    captionEn: 'Quiet water reflections at dusk featured in 2017 television media.',
    sourceCredit: 'Ekushey TV Feature (2017)',
    rightsStatus: 'অনুমতি সাপেক্ষ (Publisher/Photographer permission required)',
  },
  {
    id: 'group-retreat',
    titleBn: 'বৃক্ষছায়ায় একান্ত আড্ডা',
    titleEn: 'Shaded Woodland Gathering',
    category: 'activity',
    src: '/assets/images/traditional-gathering.jpg',
    alt: 'Visitors gathered peacefully under shade trees at Jol O Jongoler Kabbo',
    captionBn: 'গাছের ছায়ায় দর্শনার্থীদের শান্ত আড্ডা (ঐতিহাসিক ফটো ফিচার)।',
    captionEn: 'Day visitors gathered under native trees (Historical media feature).',
    sourceCredit: 'Ekushey TV Feature (2017)',
    rightsStatus: 'অনুমতি সাপেক্ষ (Identifiable persons visible — Permission required)',
  },
  {
    id: 'cottage-welcome',
    titleBn: 'ঐতিহ্যের আঙিনায় অভ্যর্থনা',
    titleEn: 'Heritage Thatch Entrance',
    category: 'architecture',
    src: '/assets/images/cottage-with-guest.jpg',
    alt: 'Visitor standing at the entrance of a towering thatched cottage',
    captionBn: 'গ্রামীণ ছনের ছাউনির প্রবেশমুখ ও স্থাপত্য অনুপাত (২০১৭ সালের চিত্র)।',
    captionEn: 'Entrance of traditional thatched structure from 2017 media report.',
    sourceCredit: 'Ekushey TV Feature (2017)',
    rightsStatus: 'অনুমতি সাপেক্ষ (Publisher/Photographer permission required)',
  },
  {
    id: 'waterfront-cluster',
    titleBn: 'পুবাইলের গ্রামীণ প্রকৃতি',
    titleEn: 'Pubail Village Sanctuary',
    category: 'landscape',
    src: '/assets/images/waterfront-huts.jpg',
    alt: 'Cluster of rural cottages and wetlands in Gazipur',
    captionBn: 'পুবাইলের জলাভূমির পটভূমিতে গ্রামীণ কুটিরের সমন্বয়।',
    captionEn: 'Cluster of vernacular huts blending into the historic wetland backdrop.',
    sourceCredit: 'Ekushey TV Feature (2017)',
    rightsStatus: 'অনুমতি সাপেক্ষ (Publisher/Photographer permission required)',
  },
];

export const DAY_TIMELINE: DayTimelineItem[] = [
  {
    time: 'প্রস্তাবিত সূচনা',
    titleBn: 'আগমন ও লোকজ অভ্যর্থনা ধারণা',
    titleEn: 'Arrival & Village Welcome Concept',
    descriptionBn: 'ঐতিহাসিক তথ্যানুযায়ী আগত অতিথিদের তাজা লেবুর শরবত ও গ্রাম্য পিঠা পরিবেশনের ঐতিহ্য ছিল। বর্তমান সময়সূচি ও অন্তর্ভুক্তি সরাসরি নিশ্চিতকরণ সাপেক্ষ।',
    descriptionEn: 'Historically featured welcome drinks and seasonal village pitha. Current schedule and offerings are subject to direct confirmation.',
    highlightBn: 'ঐতিহাসিক ঐতিহ্য',
    highlightEn: 'Historic Tradition',
    iconName: 'Coffee',
  },
  {
    time: 'প্রাকৃতিক অবসর',
    titleBn: 'বিলে নৌকা ও জলাভূমি অন্বেষণ',
    titleEn: 'Wetland & Country Boating Concept',
    descriptionBn: 'পুবাইলের বিলে কাঠের ডিঙি নৌকায় ভ্রমণ ছিল অন্যতম প্রধান আকর্ষণ। বর্তমান মৌসুমে নৌকার সক্রিয় প্রাপ্যতা ব্যবস্থাপনার সাথে যাচাই সাপেক্ষ।',
    descriptionEn: 'Wooden dinghy rides were widely noted in visitor reviews. Current seasonal availability requires direct confirmation with management.',
    highlightBn: 'প্রাপ্যতা যাচাই সাপেক্ষ',
    highlightEn: 'Availability Pending Confirmation',
    iconName: 'Compass',
  },
  {
    time: 'মধ্যাহ্ন বিরতি',
    titleBn: 'ঐতিহ্যবাহী গ্রামীণ মধ্যাহ্নভোজ ধারণা',
    titleEn: 'Traditional Village Feast Concept',
    descriptionBn: 'মাটির সানকিতে নানা পদের ভর্তা, তাজা মাছ ও দেশি মাংসের পরিবেশনার জন্য পরিচিত। বর্তমান মেনু ও মূল্য তালিকা নিশ্চিতকরণের অপেক্ষায়।',
    descriptionEn: 'Historically celebrated for a wide array of local bhortas, fish, and desi poultry served in earthen pottery. Current menu is pending confirmation.',
    highlightBn: 'নমুনা মেনু ধারণা',
    highlightEn: 'Sample Menu Concept',
    iconName: 'Utensils',
  },
  {
    time: 'দ্বিপ্রহর',
    titleBn: 'বাঁশের কুটিরে বিশ্রামের ঐতিহ্য',
    titleEn: 'Shaded Veranda Relaxation',
    descriptionBn: 'খোলা বারান্দায় ও বাঁশের মাচায় শীতল বাতাসে বিশ্রামের পরিবেশ। কুটিরের বর্তমান ব্যবহার নীতিমালা সরাসরি জেনে নেওয়ার পরামর্শ দেওয়া হচ্ছে।',
    descriptionEn: 'Open-air verandas and bamboo structures for peaceful rest. Current access policies should be verified directly.',
    highlightBn: 'নীতিমালা নিশ্চিতকরণ সাপেক্ষ',
    highlightEn: 'Policy Subject to Confirmation',
    iconName: 'Sun',
  },
  {
    time: 'সান্ধ্যকাল',
    titleBn: 'গোধূলি চা ও গ্রামীণ স্ন্যাকস',
    titleEn: 'Twilight Tea & Snacks Concept',
    descriptionBn: 'দিনের শেষে মুড়ি-চানাচুর ও মাটির কাপে চা পানের ঐতিহ্যবাহী আয়োজন। সঠিক সমাপ্তি সময়সূচি কর্তৃপক্ষ কর্তৃক নির্ধারিত।',
    descriptionEn: 'Afternoon tea with puffed rice savouries as recorded in travel logs. Exact concluding hours are determined by property management.',
    highlightBn: 'ঐতিহাসিক ধারা',
    highlightEn: 'Historical Pattern',
    iconName: 'Sunset',
  },
  {
    time: 'দিনাবসান',
    titleBn: 'প্রকৃতির নিস্তব্ধতায় প্রত্যাবর্তন',
    titleEn: 'Peaceful Departure',
    descriptionBn: 'রাতের নির্জনতা ও বন্য পরিবেশের সুরক্ষায় সান্ধ্যকালীন প্রত্যাবর্তন।',
    descriptionEn: 'Preserving the rural sanctuary’s night tranquility as visitors conclude their retreat.',
    highlightBn: 'পরিবেশ ভাবনা',
    highlightEn: 'Eco Harmony',
    iconName: 'Moon',
  },
];

export const FOOD_MENU: MenuItem[] = [
  {
    categoryBn: 'ঐতিহ্যবাহী ভর্তার খসড়া তালিকা (নমুনা ধারণা)',
    categoryEn: 'Artisanal Bhorta Selection (Historic Concept)',
    itemsBn: [
      'টাকি মাছের ভাজা ভর্তা (নমুনা পদ)',
      'পোড়া বেগুনের সরিষা ভর্তা (নমুনা পদ)',
      'দেশি আলুর লাল ভর্তা (নমুনা পদ)',
      'কাঁচাকলার মিহি ভর্তা (নমুনা পদ)',
      'কালিজিরার সুগন্ধি ভর্তা (নমুনা পদ)',
      'শিলপাটায় বাটা মসুর ডাল ভর্তা (নমুনা পদ)',
      'চ্যাপা বা শুঁটকি ভর্তা (নমুনা পদ)',
      'কাঁচা টমেটো ও ধনেপাতা ভর্তা (নমুনা পদ)',
    ],
    itemsEn: [
      'Pan-fried Taki Fish Bhorta (Sample item)',
      'Smoked Eggplant with Mustard Oil (Sample item)',
      'Country Spiced Potato Mash (Sample item)',
      'Green Plantain Village Mash (Sample item)',
      'Aromatic Nigella (Kalijira) Bhorta (Sample item)',
      'Stone-ground Red Lentil Paste (Sample item)',
      'Sun-dried Fish Bhorta (Sample item)',
      'Tangy Green Tomato & Cilantro (Sample item)',
    ],
    noteBn: 'পূর্ববর্তী দর্শনার্থী প্রতিবেদন ও নিবন্ধের ভিত্তিতে তালিকাভুক্ত। বর্তমান মেনু ও আইটেম সংখ্যা নিশ্চিতকরণের অপেক্ষায়।',
    noteEn: 'Compiled from published travel articles and visitor reviews. Current daily menu and item count are pending direct confirmation.',
  },
  {
    categoryBn: 'বিলের মাছ ও দেশি মাংস (ঐতিহাসিক বিবরণ)',
    categoryEn: 'River Catch & Desi Poultry (Reported Offerings)',
    itemsBn: [
      'পুবাইলের বিলের তাজা মাছের পাতলা ঝোল (নমুনা)',
      'দেশি মাছের কষা ভুনা (নমুনা)',
      'গ্রাম্য মসলায় দেশি হাঁস অথবা মুরগির মাংস ভুনা (নমুনা)',
      'মাটির চুলার তাজা শাকসবজি (নমুনা)',
    ],
    itemsEn: [
      'Fresh wetland fish in light country broth (Sample)',
      'Desi fish slow-sautéed with whole spices (Sample)',
      'Free-range chicken or duck curry (Sample)',
      'Clay-stove garden greens (Sample)',
    ],
    noteBn: 'রান্নার মাধ্যম ও উপাদান পরিচালকদের মাধ্যমে যাচাই সাপেক্ষ।',
    noteEn: 'Preparation methods and daily protein selections subject to direct verification.',
  },
  {
    categoryBn: 'ভাত, ডাল ও মিষ্টান্ন (নমুনা ধারণা)',
    categoryEn: 'Rice, Lentils & Village Desserts (Concept)',
    itemsBn: [
      'স্থানীয় চালের গরম ভাত (নমুনা)',
      'আস্ত জিরে ফোড়নে ঘন মসুর ডাল (নমুনা)',
      'দুধের চালের পায়েস / মিষ্টি ক্ষীর (নমুনা)',
      'লেবু ও কাঁচা মরিচের গ্রামীণ সালাদ (নমুনা)',
    ],
    itemsEn: [
      'Steaming indigenous boiled rice (Sample)',
      'Thick red lentils with cumin tempering (Sample)',
      'Traditional rice pudding / payesh (Sample)',
      'Village salad with fresh lemon & chili (Sample)',
    ],
    noteBn: 'প্রস্তাবিত ডিজিটাল উপস্থাপনার সুবিধার্থে প্রদর্শিত। নিশ্চিত মেনুর জন্য যোগাযোগ করুন।',
    noteEn: 'Displayed for demonstration purposes. Contact management for confirmed daily menu.',
  },
];

export const RETREAT_RULES = [
  {
    titleBn: 'আগমনের পূর্বে যোগাযোগের সুপারিশ',
    titleEn: 'Contact Before Visiting Recommended',
    descBn: 'খাবার প্রস্তুতি ও সিট প্রাপ্ততা নিশ্চিত করতে আসার আগে ফোনে বা বার্তায় তথ্য যাচাই করে নেওয়ার পরামর্শ দেওয়া হচ্ছে।',
    descEn: 'Contacting ahead via telephone or messaging is recommended to confirm seat and food arrangements.',
  },
  {
    titleBn: 'শব্দহীন নিস্তব্ধ পরিবেশ রক্ষা',
    titleEn: 'Preserving Natural Silence',
    descBn: 'প্রাকৃতিক জলাভূমি ও স্থানীয় পশুপাখির শান্তি বজায় রাখতে উচ্চশব্দ বা সাউন্ডবক্স পরিহার করা উচিত।',
    descEn: 'To protect wetland wildlife and natural tranquility, loud speakers and amplified noise should be avoided.',
  },
  {
    titleBn: 'পরিবেশ ও প্লাস্টিক সচেতনতা',
    titleEn: 'Eco & Waste Consciousness',
    descBn: 'বিলের পানিতে বা মেঠোপথে কোনো অপচনশীল প্লাস্টিক বর্জ্য না ফেলার জন্য আন্তরিক অনুরোধ।',
    descEn: 'Visitors are urged to protect the waterbody and trails by avoiding single-use plastics and littering.',
  },
  {
    titleBn: 'গ্রামীণ শিষ্টাচার ও জলাশয় নিরাপত্তা',
    titleEn: 'Rural Courtesy & Water Safety',
    descBn: 'গ্রাম্য সংস্কৃতিকে সম্মান জানানো এবং শিশুদের জলাশয় ও নৌকার কাছে বিশেষ সতর্কতায় রাখা জরুরি।',
    descEn: 'Respect local rural customs and exercise safety supervision with children near open water.',
  },
];

export const FAQS: FaqItem[] = [
  {
    questionBn: 'জল ও জঙ্গলের কাব্যের বর্তমান বুকিং পদ্ধতি কী?',
    questionEn: 'What is the current booking procedure for Jol O Jongoler Kabbo?',
    answerBn: 'ঐতিহাসিকভাবে দর্শনার্থীরা আসার পূর্বে ফোন বা বার্তার মাধ্যমে যোগাযোগ করতেন। বর্তমানে অফিশিয়াল বুকিং ও পরিচালনা নীতি যাচাই প্রক্রিয়াধীন রয়েছে; দর্শনার্থীদের আগে সরাসরি যোগাযোগ করার পরামর্শ দেওয়া হচ্ছে।',
    answerEn: 'Historically, visitors contacted management prior to arrival. Current official booking and admission guidelines are pending confirmation; direct inquiry is recommended.',
  },
  {
    questionBn: 'সারাদিনের ভ্রমণে কী কী অন্তর্ভুক্ত থাকতে পারে?',
    questionEn: 'What has traditionally been included in a day visit?',
    answerBn: 'পূর্বে প্রকাশিত ভ্রমণ প্রতিবেদন অনুযায়ী সকালের পিঠা ও চা, বিলে ডিঙি নৌকা ভ্রমণ, দুপুরে ঐতিহ্যবাহী ভর্তা-মাছের ভোজ এবং সান্ধ্যকালীন স্ন্যাকস উল্লেখিত রয়েছে। তবে বর্তমান অন্তর্ভুক্তি সরাসরি নিশ্চিতকরণ সাপেক্ষ।',
    answerEn: 'Historical travel reports cited welcome pitha, dinghy boating, traditional midday feast, and twilight tea. Current inclusions must be verified with property management.',
  },
  {
    questionBn: 'রাত্রিযাপনের কোনো সুবিধা বর্তমানে চালু আছে কি?',
    questionEn: 'Is overnight accommodation currently available?',
    answerBn: 'পূর্ববর্তী তথ্যে বাঁশের কুটিরে থাকার কথা জানা গেলেও বর্তমান পরিচালন নীতিমালায় রাত্রিযাপন উন্মুক্ত কিনা তা নিশ্চিত নয়। ঘরগুলো প্রধানত দিনে বিশ্রামের জন্য ব্যবহারের তথ্য পাওয়া যায়।',
    answerEn: 'While past listings referenced cottages, current overnight operating status is unverified. Structures have primarily served for shaded day relaxation.',
  },
  {
    questionBn: 'ঢাকা থেকে যাওয়ার প্রধান সড়ক কোনটি?',
    questionEn: 'What are the main travel routes from Dhaka?',
    answerBn: 'বিমানবন্দর/উত্তরা হয়ে টঙ্গী স্টেশন রোড দিয়ে মিরের বাজার পার হয়ে পুবাইল কলেজ গেট ও ডেমুরপাড়া। অথবা পূর্বাচল ৩০০ ফিট এক্সপ্রেসওয়ে হয়ে কাঞ্চন সংযোগ সড়ক দিয়েও আসা সম্ভব।',
    answerEn: 'From Airport/Uttara via Tongi Station Road to Mirer Bazar and Pubail College Gate. Alternatively, via Purbachal 300ft Expressway toward Kanchan and Pubail.',
  },
  {
    questionBn: 'বর্তমান প্যাকেজ মূল্য কত?',
    questionEn: 'What is the current package price?',
    answerBn: 'ঐতিহাসিক বিভিন্ন সূত্রে বিভিন্ন সময়ে ভিন্ন ভিন্ন মূল্য দেখা গেছে এবং বর্তমানে কোনো নির্ধারিত অফিশিয়াল রেটকার্ড যাচাইকৃত নয়। বর্তমান ট্যারিফ জানতে সরাসরি যোগাযোগ করুন।',
    answerEn: 'Historical sources report varying rates over time, and no current official tariff is verified. Please inquire directly for up-to-date pricing.',
  },
];
