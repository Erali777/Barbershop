
import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { UI_STRINGS } from '../constants';

interface HeroProps {
  onBookClick: () => void;
  lang: Language;
}

const Hero: React.FC<HeroProps> = ({ onBookClick, lang }) => {
  return (
    <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-10000 hover:scale-110"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=2070")' }}
      >
        {/* Adjusted overlay opacity to make the background photo brighter */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f1412]/40 via-[#0f1412]/20 to-[#0f1412]/80"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c0a080]/30 text-white text-sm font-semibold mb-6 border border-[#c0a080]/40 backdrop-blur-md">
          <MapPin size={14} className="text-[#c0a080]" />
          {lang === 'en' ? 'Located on 17th Ave SW, Calgary' : lang === 'ru' ? '17-я авеню, Калгари' : lang === 'es' ? '17th Ave SW, Calgary' : '17e Ave SW, Calgary'}
        </div>
        
        <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6 tracking-tight drop-shadow-lg">
          {UI_STRINGS.hero_title_1[lang]} <br />
          <span className="text-[#c0a080]">{UI_STRINGS.hero_title_2[lang]}</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white mb-10 max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-md">
          {UI_STRINGS.hero_subtitle[lang]}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onBookClick}
            className="w-full sm:w-auto px-8 py-4 bg-[#c0a080] text-[#0f1412] rounded-full font-bold text-lg hover:bg-[#d4b595] transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#c0a080]/30"
          >
            {UI_STRINGS.book_now[lang]}
            <ArrowRight size={20} />
          </button>
          <button 
            className="w-full sm:w-auto px-8 py-4 bg-white/10 border border-white/20 text-white backdrop-blur-sm rounded-full font-bold text-lg hover:bg-white/20 transition-all shadow-lg"
          >
            {UI_STRINGS.view_gallery[lang]}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
