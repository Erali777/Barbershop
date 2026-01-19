
import React, { useState } from 'react';
import { SERVICES, BARBERS } from '../constants';
import { Calendar as CalendarIcon, Clock, User, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Language } from '../types';

// Added lang to props interface to fix TypeScript errors in App.tsx
interface BookingProps {
  initialServiceId?: string;
  lang: Language;
}

const Booking: React.FC<BookingProps> = ({ initialServiceId, lang }) => {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    serviceId: initialServiceId || '',
    barberId: '',
    date: '',
    time: '',
    name: '',
    email: ''
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const selectedService = SERVICES.find(s => s.id === booking.serviceId);
  const selectedBarber = BARBERS.find(b => b.id === booking.barberId);

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold mb-6">Select a Service</h3>
            <div className="grid gap-3">
              {SERVICES.map(s => (
                <button
                  key={s.id}
                  onClick={() => { setBooking({ ...booking, serviceId: s.id }); nextStep(); }}
                  className={`flex justify-between items-center p-4 rounded-xl border text-left transition-all ${
                    booking.serviceId === s.id ? 'bg-[#c0a080] border-[#c0a080] text-[#0f1412]' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <div>
                    {/* Fixed error: Accessing localized property based on lang */}
                    <div className="font-bold">{s.name[lang]}</div>
                    <div className="text-xs opacity-60">{s.duration} min</div>
                  </div>
                  <div className="font-bold">${s.price}</div>
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold mb-6">Choose Your Barber</h3>
            <div className="grid gap-4">
              {BARBERS.map(b => (
                <button
                  key={b.id}
                  onClick={() => { setBooking({ ...booking, barberId: b.id }); nextStep(); }}
                  className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
                    booking.barberId === b.id ? 'bg-[#c0a080] border-[#c0a080] text-[#0f1412]' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <img src={b.image} alt={b.name} className="w-16 h-16 rounded-full object-cover" />
                  <div>
                    <div className="font-bold">{b.name}</div>
                    {/* Fixed error: Accessing localized property based on lang */}
                    <div className="text-xs opacity-60">{b.role[lang]}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        const times = ['10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:30 PM', '4:45 PM'];
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold mb-6">Time & Contact</h3>
            <div className="grid gap-4">
              <input 
                type="date" 
                className="w-full bg-[#0f1412] border border-white/10 p-4 rounded-xl text-white"
                onChange={(e) => setBooking({ ...booking, date: e.target.value })}
              />
              <div className="grid grid-cols-3 gap-2">
                {times.map(t => (
                  <button
                    key={t}
                    onClick={() => setBooking({ ...booking, time: t })}
                    className={`p-2 text-sm rounded-lg border transition-all ${
                      booking.time === t ? 'bg-[#c0a080] text-[#0f1412] border-[#c0a080]' : 'border-white/10'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <input 
                type="text" 
                placeholder="Full Name"
                className="w-full bg-[#0f1412] border border-white/10 p-4 rounded-xl text-white"
                onChange={(e) => setBooking({ ...booking, name: e.target.value })}
              />
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full bg-[#0f1412] border border-white/10 p-4 rounded-xl text-white"
                onChange={(e) => setBooking({ ...booking, email: e.target.value })}
              />
              <button 
                disabled={!booking.date || !booking.time || !booking.name || !booking.email}
                onClick={nextStep}
                className="w-full py-4 bg-[#c0a080] text-[#0f1412] rounded-xl font-bold disabled:opacity-50"
              >
                Confirm Appointment
              </button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="text-center py-10 space-y-6">
            <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} />
            </div>
            <h3 className="text-3xl font-serif font-bold">Booking Confirmed!</h3>
            <p className="text-gray-400">See you at Iron & Ember on {booking.date} at {booking.time}. A confirmation email has been sent to {booking.email}.</p>
            <div className="bg-[#0f1412] p-6 rounded-2xl text-left border border-white/5 max-w-sm mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <img src={selectedBarber?.image} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="text-sm text-gray-400">Barber</div>
                  <div className="font-bold">{selectedBarber?.name}</div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Service</span>
                  {/* Fixed error: Accessing localized property based on lang */}
                  <span className="font-medium">{selectedService?.name[lang]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Duration</span>
                  <span className="font-medium">{selectedService?.duration} min</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/5">
                  <span className="text-gray-400">Total</span>
                  <span className="text-[#c0a080] font-bold text-lg">${selectedService?.price}</span>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="py-20 px-4 max-w-2xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        {step > 1 && step < 4 && (
          <button onClick={prevStep} className="text-gray-400 hover:text-white flex items-center gap-1">
            <ChevronLeft size={20} /> Back
          </button>
        )}
        {step < 4 && (
          <div className="flex gap-2 ml-auto">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-1.5 w-8 rounded-full ${step >= i ? 'bg-[#c0a080]' : 'bg-white/10'}`} />
            ))}
          </div>
        )}
      </div>
      <div className="bg-[#161d1b] border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl">
        {renderStep()}
      </div>
    </div>
  );
};

export default Booking;
