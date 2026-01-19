
import React from 'react';
import { BARBERS } from '../constants';
import { Instagram, Scissors } from 'lucide-react';
import { Language } from '../types';

const Barbers: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
          {lang === 'en' ? 'Meet the Artisans' : lang === 'ru' ? 'Наши мастера' : lang === 'es' ? 'Conoce a los Artesanos' : 'Rencontrez les Artisans'}
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        {BARBERS.map((barber) => (
          <div key={barber.id} className="group">
            <div className="relative overflow-hidden rounded-3xl mb-6 bg-gray-900 aspect-[4/5]">
              <img src={barber.image} alt={barber.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-1 group-hover:text-[#c0a080] transition-colors">{barber.name}</h3>
            <div className="text-[#c0a080] text-sm font-medium mb-3 uppercase tracking-wider">{barber.role[lang]}</div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">{barber.bio[lang]}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Barbers;
