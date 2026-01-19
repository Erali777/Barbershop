
import React from 'react';
import { CALGARY_LOCATION } from '../constants';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Language } from '../types';

// Added lang to fix TypeScript error in App.tsx
const Footer: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <footer className="bg-[#0c100f] border-t border-white/5 pt-20 pb-28 md:pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-[#c0a080] rounded-lg flex items-center justify-center text-[#0f1412] font-bold text-xl">
                IE
              </div>
              <span className="text-xl font-serif font-bold tracking-tight">
                IRON & EMBER
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Calgary's destination for the modern gentleman. We blend traditional barbering techniques with contemporary aesthetics to give you the perfect look.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-[#c0a080] transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-[#c0a080] transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-[#c0a080] transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Contact Us</h4>
            <div className="space-y-4 text-sm text-gray-500">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-[#c0a080] shrink-0" />
                <span>{CALGARY_LOCATION.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-[#c0a080] shrink-0" />
                <span>{CALGARY_LOCATION.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-[#c0a080] shrink-0" />
                <span>hello@ironandember.ca</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Hours of Operation</h4>
            <div className="space-y-3 text-sm text-gray-500">
              <div className="flex justify-between">
                <span>Mon - Fri:</span>
                <span className="text-white">{CALGARY_LOCATION.hours.mon_fri}</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday:</span>
                <span className="text-white">{CALGARY_LOCATION.hours.sat}</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-gray-600 font-bold">{CALGARY_LOCATION.hours.sun}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-4">Join our inner circle for grooming tips and exclusive Calgary event invites.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full bg-[#161d1b] border border-white/5 p-3 pr-12 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#c0a080]"
              />
              <button className="absolute right-2 top-2 p-1.5 bg-[#c0a080] text-[#0f1412] rounded transition-all hover:bg-[#d4b595]">
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© 2024 Iron & Ember Barbershop Calgary. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Booking Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
