
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Barbers from './components/Barbers';
import Booking from './components/Booking';
import StyleAdvisor from './components/StyleAdvisor';
import Visualizer from './components/Visualizer';
import MapSection from './components/MapSection';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { AppView, Language } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('Home');
  const [lang, setLang] = useState<Language>('en');
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  const handleBookService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setCurrentView('Booking');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'Home':
        return (
          <>
            <Hero onBookClick={() => setCurrentView('Booking')} lang={lang} />
            <div className="bg-gradient-to-b from-[#0f1412] to-[#161d1b]">
              <Services onBook={handleBookService} lang={lang} />
            </div>
            <Barbers lang={lang} />
            <MapSection lang={lang} />
          </>
        );
      case 'Services':
        return <Services onBook={handleBookService} lang={lang} />;
      case 'Barbers':
        return <Barbers lang={lang} />;
      case 'Booking':
        return <Booking initialServiceId={selectedServiceId} lang={lang} />;
      case 'StyleAdvisor':
        return <StyleAdvisor lang={lang} />;
      case 'Visualizer':
        return <Visualizer lang={lang} />;
      case 'Location':
        return <MapSection lang={lang} />;
      default:
        return <Hero onBookClick={() => setCurrentView('Booking')} lang={lang} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col pt-0 md:pt-20">
      <Navigation 
        currentView={currentView} 
        setView={(v) => {
          setCurrentView(v);
          if (v !== 'Booking') setSelectedServiceId(undefined);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} 
        lang={lang}
        setLang={setLang}
      />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer lang={lang} />
      
      <Chatbot lang={lang} />
    </div>
  );
};

export default App;
