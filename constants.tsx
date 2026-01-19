
import { Service, Barber, LocalizedString } from './types';

export const UI_STRINGS: Record<string, LocalizedString> = {
  hero_title_1: { en: 'Where Grit Meets', ru: 'Где характер встречает', es: 'Donde el Carácter encuentra', fr: 'Où le Caractère rencontre' },
  hero_title_2: { en: 'Modern Refinement', ru: 'Современную изысканность', es: 'Refinamiento Moderno', fr: 'Le Raffinement Moderne' },
  hero_subtitle: { 
    en: "Calgary's premier barbershop for the discerning gentleman. Experience precision cutting, traditional shaves, and an atmosphere built on craft.",
    ru: "Лучший барбершоп Калгари для взыскательных джентльменов. Точные стрижки, традиционное бритье и атмосфера мастерства.",
    es: "La barbería principal de Calgary para el caballero exigente. Experimente cortes de precisión, afeitados tradicionales y una atmósfera basada en el oficio.",
    fr: "Le premier salon de coiffure de Calgary pour le gentleman exigeant. Découvrez des coupes de précision, des rasages traditionnels et une atmosphère bâtie sur l'artisanat."
  },
  book_now: { en: 'Book Your Seat', ru: 'Забронировать место', es: 'Reserva tu lugar', fr: 'Réservez votre place' },
  view_gallery: { en: 'View Gallery', ru: 'Галерея', es: 'Ver Galería', fr: 'Voir la Galerie' },
  nav_home: { en: 'Home', ru: 'Главная', es: 'Inicio', fr: 'Accueil' },
  nav_services: { en: 'Services', ru: 'Услуги', es: 'Servicios', fr: 'Services' },
  nav_barbers: { en: 'Barbers', ru: 'Барберы', es: 'Barberos', fr: 'Barbiers' },
  nav_advisor: { en: 'AI Advisor', ru: 'ИИ Советник', es: 'Asesor IA', fr: 'Conseiller IA' },
  nav_visualizer: { en: 'Visualizer', ru: 'Визуализатор', es: 'Visualizador', fr: 'Visualiseur' },
  nav_booking: { en: 'Booking', ru: 'Запись', es: 'Reserva', fr: 'Réservation' },
  nav_location: { en: 'Location', ru: 'Локация', es: 'Ubicación', fr: 'Emplacement' },
};

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: { en: 'The Iron Cut', ru: 'Стрижка "Iron"', es: 'Corte Hierro', fr: 'Coupe de Fer' },
    description: { 
      en: 'Precision haircut tailored to your head shape and lifestyle. Includes a straight razor neck shave and hot towel finish.',
      ru: 'Точная стрижка, подобранная под форму головы и образ жизни. Включает бритье шеи опасной бритвой и горячее полотенце.',
      es: 'Corte de precisión adaptado a la forma de su cabeza y estilo de vida. Incluye afeitado de cuello con navaja y acabado con toalla caliente.',
      fr: 'Coupe de précision adaptée à la forme de votre tête et à votre style de vie. Comprend un rasage du cou au rasoir droit et une finition à la serviette chaude.'
    },
    price: 45,
    duration: 45,
    category: 'Hair'
  },
  {
    id: 's2',
    name: { en: 'Bow River Fade', ru: 'Боу Ривер Фейд', es: 'Desvanecido Bow River', fr: 'Dégradé Bow River' },
    description: { 
      en: 'Specialized fade work from skin up. Detailed blending and precision lines.',
      ru: 'Специализированный фейд от кожи. Детальная растушевка и четкие линии.',
      es: 'Trabajo de desvanecido especializado desde la piel. Difuminado detallado y líneas de precisión.',
      fr: 'Travail de dégradé spécialisé à partir de la peau. Estompage détaillé et lignes de précision.'
    },
    price: 55,
    duration: 60,
    category: 'Hair'
  },
  {
    id: 's3',
    name: { en: 'Ember Beard Sculpt', ru: 'Моделирование бороды', es: 'Esculpido de Barba', fr: 'Sculpture de Barbe' },
    description: { 
      en: 'Full beard grooming, shaping, and edging with straight razor cleanup.',
      ru: 'Полный уход за бородой, придание формы и окантовка опасной бритвой.',
      es: 'Aseo completo de la barba, forma y bordes con limpieza con navaja.',
      fr: 'Toilettage complet de la barbe, mise en forme et bordure avec nettoyage au rasoir droit.'
    },
    price: 30,
    duration: 30,
    category: 'Beard'
  },
  {
    id: 's4',
    name: { en: 'The Executive', ru: 'Пакет "Исполнительный"', es: 'El Ejecutivo', fr: "L'Exécutif" },
    description: { 
      en: 'The ultimate package: Precision cut, beard sculpt, facial, and scalp massage.',
      ru: 'Максимальный пакет: стрижка, борода, уход за лицом и массаж головы.',
      es: 'El paquete definitivo: corte de precisión, esculpido de barba, facial y masaje de cuero cabelludo.',
      fr: 'Le forfait ultime : coupe de précision, sculpture de barbe, soin du visage et massage du cuir chevelu.'
    },
    price: 95,
    duration: 90,
    category: 'Combo'
  }
];

export const BARBERS: Barber[] = [
  {
    id: 'b1',
    name: 'Caleb Miller',
    role: { en: 'Master Barber', ru: 'Старший барбер', es: 'Maestro Barbero', fr: 'Maître Barbier' },
    bio: { 
      en: 'With 15 years in the game, Caleb specializes in classic shears work.',
      ru: '15 лет в деле, Калеб специализируется на классической работе ножницами.',
      es: 'Con 15 años en el juego, Caleb se especializa en el trabajo clásico de tijeras.',
      fr: 'Avec 15 ans d\'expérience, Caleb est spécialisé dans le travail classique aux ciseaux.'
    },
    image: 'https://picsum.photos/seed/barber1/400/500',
    specialties: [
      { en: 'Classic Cuts', ru: 'Классика', es: 'Cortes Clásicos', fr: 'Coupes Classiques' },
      { en: 'Shears Work', ru: 'Работа ножницами', es: 'Trabajo de Tijeras', fr: 'Travail aux Ciseaux' }
    ]
  },
  {
    id: 'b2',
    name: 'Sarah Jenkins',
    role: { en: 'Senior Stylist', ru: 'Топ-стилист', es: 'Estilista Senior', fr: 'Styliste Senior' },
    bio: { 
      en: 'Calgary native and fade expert. Sarah brings a modern aesthetic.',
      ru: 'Уроженка Калгари и эксперт по фейдам. Сара привносит современную эстетику.',
      es: 'Nativa de Calgary y experta en desvanecidos. Sarah aporta una estética moderna.',
      fr: 'Native de Calgary et experte en dégradés. Sarah apporte une esthétique moderne.'
    },
    image: 'https://picsum.photos/seed/barber2/400/500',
    specialties: [
      { en: 'Skin Fades', ru: 'Скин фейд', es: 'Desvanecidos', fr: 'Dégradés à blanc' },
      { en: 'Modern Styling', ru: 'Стиль', es: 'Estilo Moderno', fr: 'Coiffage Moderne' }
    ]
  }
];

export const CALGARY_LOCATION = {
  address: '123 17th Ave SW, Calgary, AB T2S 0A1',
  phone: '(403) 555-0123',
  hours: {
    mon_fri: '9:00 AM - 8:00 PM',
    sat: '10:00 AM - 6:00 PM',
    sun: 'Closed'
  }
};
