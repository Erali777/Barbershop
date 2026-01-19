
import React from 'react';
import { MapPin, Navigation, Phone, Clock } from 'lucide-react';
import { CALGARY_LOCATION } from '../constants';
import { Language } from '../types';

// Added lang to fix TypeScript error in App.tsx
const MapSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const encodedAddress = encodeURIComponent(CALGARY_LOCATION.address);
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=${process.env.API_KEY || 'AIzaSy...your_fallback_key'}&q=${encodedAddress}`;
  
  // Note: Using a standard iframe for better UX. If API_KEY is restricted, the embed might show 
  // but for the sake of this modern app, we'll use the standard Google Maps link for reliability.
  const embedUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-1 space-y-8">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-6">Find Us on <span className="text-[#c0a080]">17th Ave</span></h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              Located in the heart of Calgary's most vibrant district. Stop by for a cut and enjoy the energy of the beltline.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 p-5 rounded-2xl bg-[#161d1b] border border-white/5">
              <div className="w-12 h-12 rounded-xl bg-[#c0a080]/10 text-[#c0a080] flex items-center justify-center shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <div className="text-sm font-bold text-white mb-1">Address</div>
                <div className="text-sm text-gray-400">{CALGARY_LOCATION.address}</div>
              </div>
            </div>

            <div className="flex gap-4 p-5 rounded-2xl bg-[#161d1b] border border-white/5">
              <div className="w-12 h-12 rounded-xl bg-[#c0a080]/10 text-[#c0a080] flex items-center justify-center shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <div className="text-sm font-bold text-white mb-1">Hours</div>
                <div className="text-xs text-gray-400">Mon-Fri: {CALGARY_LOCATION.hours.mon_fri}</div>
                <div className="text-xs text-gray-400">Sat: {CALGARY_LOCATION.hours.sat}</div>
              </div>
            </div>

            <button 
              onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`)}
              className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
            >
              <Navigation size={20} />
              Get Directions
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
          <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            scrolling="no" 
            marginHeight={0} 
            marginWidth={0} 
            src={embedUrl}
            style={{ filter: 'grayscale(100%) invert(90%) contrast(90%)' }}
            title="Iron & Ember Calgary Map"
          />
          {/* Stylized Overlay to blend the map */}
          <div className="absolute inset-0 pointer-events-none border-[12px] border-[#161d1b] rounded-3xl"></div>
          <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/20 rounded-3xl"></div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
