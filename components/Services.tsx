
import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { Clock, ChevronRight } from 'lucide-react';
import { Language } from '../types';

interface ServicesProps {
  onBook: (id: string) => void;
  lang: Language;
}

const Services: React.FC<ServicesProps> = ({ onBook, lang }) => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Hair' | 'Beard' | 'Combo'>('All');

  const filteredServices = activeCategory === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  const catLabels: Record<string, any> = {
    All: { en: 'All', ru: 'Все', es: 'Todos', fr: 'Tout' },
    Hair: { en: 'Hair', ru: 'Волосы', es: 'Cabello', fr: 'Cheveux' },
    Beard: { en: 'Beard', ru: 'Борода', es: 'Barba', fr: 'Barbe' },
    Combo: { en: 'Combo', ru: 'Комбо', es: 'Combo', fr: 'Combo' }
  };

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
          {lang === 'en' ? 'Our Craft' : lang === 'ru' ? 'Наше искусство' : lang === 'es' ? 'Nuestro Oficio' : 'Notre Métier'}
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {['All', 'Hair', 'Beard', 'Combo'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as any)}
            className={`px-6 py-2 rounded-full border transition-all ${
              activeCategory === cat 
                ? 'bg-[#c0a080] border-[#c0a080] text-[#0f1412]' 
                : 'border-white/10 text-gray-400 hover:border-white/30'
            }`}
          >
            {catLabels[cat][lang]}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredServices.map((service) => (
          <div 
            key={service.id}
            className="group relative bg-[#161d1b] border border-white/5 rounded-2xl p-6 hover:bg-[#1a2321] transition-all cursor-pointer"
            onClick={() => onBook(service.id)}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold font-serif group-hover:text-[#c0a080] transition-colors">
                {service.name[lang]}
              </h3>
              <div className="text-[#c0a080] font-bold text-lg">${service.price}</div>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              {service.description[lang]}
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-500 font-medium uppercase tracking-wider">
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {service.duration} MIN
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
