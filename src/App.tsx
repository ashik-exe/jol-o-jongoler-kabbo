import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { TopAdvisoryBar } from './components/TopAdvisoryBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GalleryLightbox } from './components/GalleryLightbox';
import { LocationDirectionsModal } from './components/LocationDirectionsModal';
import { WhatsAppConcierge } from './components/WhatsAppConcierge';
import { HomeView } from './views/HomeView';
import { ExperiencesView } from './views/ExperiencesView';
import { PlanVisitView } from './views/PlanVisitView';

export const AppContent: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<'home' | 'experiences' | 'plan-visit'>('home');
  const [isDirectionsModalOpen, setIsDirectionsModalOpen] = useState(false);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);

  const openGalleryModalWithIndex = (index: number) => {
    setGalleryStartIndex(index);
    setIsGalleryModalOpen(true);
  };

  const openDirectionsModal = () => {
    setIsDirectionsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-parchment-50 text-bark-900 font-sansEng">
      {/* 1. Top Advisory Bar */}
      <TopAdvisoryBar />

      {/* 2. Sticky Responsive Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        openDirectionsModal={openDirectionsModal}
        openGalleryModal={() => openGalleryModalWithIndex(0)}
      />

      {/* 3. Main Views */}
      <main className="flex-1 pb-16">
        {currentTab === 'home' && (
          <HomeView
            setCurrentTab={setCurrentTab}
            openGalleryModalWithIndex={openGalleryModalWithIndex}
            openDirectionsModal={openDirectionsModal}
          />
        )}

        {currentTab === 'experiences' && (
          <ExperiencesView
            setCurrentTab={setCurrentTab}
            openGalleryModalWithIndex={openGalleryModalWithIndex}
          />
        )}

        {currentTab === 'plan-visit' && (
          <PlanVisitView openDirectionsModal={openDirectionsModal} />
        )}
      </main>

      {/* 4. Architectural Footer */}
      <Footer
        setCurrentTab={setCurrentTab}
        openDirectionsModal={openDirectionsModal}
        openGalleryModal={() => openGalleryModalWithIndex(0)}
      />

      {/* 5. Modals & Widgets */}
      <GalleryLightbox
        isOpen={isGalleryModalOpen}
        initialIndex={galleryStartIndex}
        onClose={() => setIsGalleryModalOpen(false)}
      />

      <LocationDirectionsModal
        isOpen={isDirectionsModalOpen}
        onClose={() => setIsDirectionsModalOpen(false)}
      />

      <WhatsAppConcierge />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
