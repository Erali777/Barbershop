
import React from 'react';
import { AppView, Language } from '../types';
import { Scissors, Calendar, Users, Info, Sparkles, MapPin, Camera } from 'lucide-react';
import { UI_STRINGS } from '../constants';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView, lang, setLang }) => {
  const navItems: { label: AppView; key: string; icon: React.ReactNode }[] = [
    { label: 'Home', key: 'nav_home', icon: <Info size={20} /> },
    { label: 'Services', key: 'nav_services', icon: <Scissors size={20} /> },
    { label: 'Barbers', key: 'nav_barbers', icon: <Users size={20} /> },
    { label: 'StyleAdvisor', key: 'nav_advisor', icon: <Sparkles size={20} /> },
    { label: 'Visualizer', key: 'nav_visualizer', icon: <Camera size={20} /> },
    { label: 'Booking', key: 'nav_booking', icon: <Calendar size={20} /> },
    { label: 'Location', key: 'nav_location', icon: <MapPin size={20} /> },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
    { code: 'es', label: 'ES' },
    { code: 'fr', label: 'FR' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#161d1b] border-t border-white/10 z-50 md:top-0 md:bottom-auto md:h-20">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        <div 
          className="hidden md:flex items-center gap-2 cursor-pointer group"
          onClick={() => setView('Home')}
        >
          <div className="w-10 h-10 bg-[#c0a080] rounded-lg flex items-center justify-center text-[#0f1412] font-bold text-xl">
            IE
          </div>
          <span className="text-xl font-serif font-bold tracking-tight group-hover:text-[#c0a080] transition-colors">
            IRON & EMBER
          </span>
        </div>

        <div className="flex justify-around items-center w-full md:w-auto md:gap-4 overflow-x-auto no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setView(item.label)}
              className={`flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-2 rounded-lg transition-all min-w-fit ${
                currentView === item.label
                  ? 'text-[#c0a080] bg-[#c0a080]/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon}
              <span className="text-[10px] md:text-sm font-medium whitespace-nowrap">
                {UI_STRINGS[item.key][lang]}
              </span>
            </button>
          ))}

          <div className="h-8 w-[1px] bg-white/10 mx-2 hidden md:block"></div>

          <div className="flex items-center gap-1 px-2">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`text-[10px] md:text-xs font-bold px-1.5 py-1 rounded transition-colors ${
                  lang === l.code ? 'bg-[#c0a080] text-[#0f1412]' : 'text-gray-500 hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
