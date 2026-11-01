# জল ও জঙ্গলের কাব্য (Jol O Jongoler Kabbo / Pilot Bari) — Official Website Demo

This repository contains the interactive, executive-ready website demo for **জল ও জঙ্গলের কাব্য (Jol O Jongoler Kabbo / Pilot Bari)**, located in Demurpara, Pubail, Gazipur, Bangladesh.

Because Jol O Jongoler Kabbo currently has no active official website, this project is built completely from scratch as an editorial digital flagship and presentation-grade proposal for resort ownership and management.

---

## 🌿 Key Design & Architectural Accomplishments

### 1. "Rustic Organic Editorial" Design Direction
- **Tactile Rural Bengal Palette:** Unbleached organic paper backgrounds (`#FAF7F2`), warm linen cards (`#F2EDE4`), deep wetland moss greens (`#1E3A2B`), sunbaked terracotta clay (`#8C4A2F`), and woven reed straw (`#D8C8A6`).
- **Zero Generic AI Aesthetics:** No neon gradients, no frosted glassmorphism cards, no floating abstract shapes, no fabricated review widgets.
- **Bilingual Typographic Harmony:**
  - *Bengali Headings:* **Noto Serif Bengali** (উন্নত সাহিত্যিক বাংলা সেরিফ).
  - *Bengali Body & UI:* **Hind Siliguri** (পরিচ্ছন্ন ও সহজে পাঠযোগ্য).
  - *English Headings:* **Cormorant Garamond** (ক্লাসিকাল আভিজাত্য).
  - *English Body & UI:* **Plus Jakarta Sans** (জ্যামিতিক আধুনিকতা).
  - Instant one-click language toggle across all content.

### 2. 100% Authentic Online Photography (Zero Stock Photos)
All 10 property images are downloaded directly from verified online media features of the actual retreat:
1. `wetland-wide-view.jpg` — Panoramic establishing shot of the vast Pubail wetland and water reflections.
2. `landscape-water-lily-boat.jpg` — Wooden country dinghy boat in a water lily pond.
3. `bamboo-cottage-structure.jpg` — Authentic bamboo and thatch vernacular architecture.
4. `wetland-walkway.jpg` — Earthen and bamboo trails through native reeds.
5. `cottage-bedroom.png` — Open-sided bamboo pavilion bedroom with cross-ventilation.
6. `cottage-exterior.png` — Thatched cottage nestled by the wetland shoreline.
7. `cottage-with-guest.jpg` — High thatched entrance showing human scale.
8. `lakeside-huts.jpg` — Evening water reflections and tranquil village horizon.
9. `waterfront-huts.jpg` — Cluster of rural huts in Gazipur's historic wetlands.
10. `traditional-gathering.jpg` — Visitors gathered beneath the shaded canopy of mature trees.

### 3. Transparent Reservation Concierge & Honest Data
- **Prior Reservation Mandatory:** Prominently featured across the top advisory banner, hero highlights, and enquiry forms to prevent unannounced walk-ins.
- **No Fabricated Payment Gateways:** Real-time credit card processing or illusory automated booking databases are explicitly avoided. Instead, the interactive Day-Out Calculator computes guest requirements (date, adults, children, cottage requests, dietary notes) and generates a structured WhatsApp inquiry directly to the verified management hotline: `+880 1885-007777`.
- **Honest Tariffs:** Package inclusions are detailed transparently (Morning Pitha + Country Boating + 20+ item Bengali Village Feast + Afternoon Tea) with a clear note that final seasonal rates are confirmed directly by management.
- **Accurate Location & Directions:** Verified address (*Pilot Bari, Demurpara, Pubail, Gazipur 7800*) with driving guidance from Dhaka Airport / Uttara (via Tongi) and Kuril (via 300 Feet Expressway).

---

## 📂 Core Architecture

- `src/data/resortData.ts` — Central verified data layer for menu courses, daily schedule, gallery items, contacts, and FAQs.
- `src/context/LanguageContext.tsx` & `src/context/useLanguage.ts` — Bilingual language provider and reactive translation hook (`t()`).
- `src/components/Navbar.tsx` — Sticky luxury header with bilingual brandmark, navigation links, and direct WhatsApp CTA.
- `src/components/TopAdvisoryBar.tsx` — Essential prior reservation mandate banner with hotline link and language switcher.
- `src/components/GalleryLightbox.tsx` — Full-screen accessible photo lightbox with keyboard navigation (`Esc`, `ArrowLeft`, `ArrowRight`).
- `src/components/DayOutCalculator.tsx` — Interactive reservation enquiry calculator generating formatted WhatsApp payloads.
- `src/components/LocationDirectionsModal.tsx` — Detailed route modal with step-by-step driving instructions and Google Maps link.
- `src/components/WhatsAppConcierge.tsx` — Floating concierge widget connecting visitors directly to `01885-007777`.
- `src/components/Footer.tsx` — Architectural 4-column footer with verified credentials, etiquette, and proposal disclaimer.
- `src/views/HomeView.tsx` — The Sanctuary overview, philosophy, 3 pillars, and masonry photo grid.
- `src/views/ExperiencesView.tsx` — Complete daily timeline (09:30 AM to 06:00 PM), 3-course village feast breakdown, and day-rest cottages.
- `src/views/PlanVisitView.tsx` — Booking engine, property dossier, and interactive FAQ accordion.

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

### 3. Verify Code Quality & Build
```bash
npm run lint    # Oxlint check (0 errors, 0 warnings)
npm run build   # TypeScript & Vite production build
```

---

## 📋 Research Artifacts Preserved in Project Root
- [`jol_o_jongoler_kabbo_research_verification_matrix.csv`](./jol_o_jongoler_kabbo_research_verification_matrix.csv)
- [`jol_o_jongoler_kabbo_media_source_manifest.csv`](./jol_o_jongoler_kabbo_media_source_manifest.csv)
