
export type Language = 'en' | 'ru' | 'es' | 'fr';

export interface LocalizedString {
  en: string;
  ru: string;
  es: string;
  fr: string;
}

export interface Service {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  price: number;
  duration: number;
  category: 'Hair' | 'Beard' | 'Combo';
}

export interface Barber {
  id: string;
  name: string;
  role: LocalizedString;
  bio: LocalizedString;
  image: string;
  specialties: LocalizedString[];
}

export interface Booking {
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
  customerName: string;
  customerEmail: string;
}

export type AppView = 'Home' | 'Services' | 'Barbers' | 'Booking' | 'StyleAdvisor' | 'Location' | 'Visualizer';
