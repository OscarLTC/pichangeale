import type {
  Venue,
  Field,
  Customer,
  Booking,
  PricingRule,
  BusinessSettings,
} from '@/types';

// Utilidad para generar UUIDs simples
function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

// Venida
export const mockVenues: Venue[] = [
  {
    id: 'venue-1',
    name: 'Pichangealo Central',
    address: 'Av. Principal 123',
    district: 'Miraflores',
    latitude: -12.1126,
    longitude: -77.0262,
    phone: '+51 1 2345678',
    whatsapp: '+51 987654321',
    instagram: '@pichangealocentral',
    owner_id: 'owner-1',
    created_at: new Date().toISOString(),
  },
  {
    id: 'venue-2',
    name: 'Pichangealo Sur',
    address: 'Av. Secundaria 456',
    district: 'Surco',
    latitude: -12.1456,
    longitude: -77.0456,
    phone: '+51 1 2345679',
    whatsapp: '+51 987654322',
    instagram: '@pichangealosur',
    owner_id: 'owner-1',
    created_at: new Date().toISOString(),
  },
];

// Canchas
export const mockFields: Field[] = [
  {
    id: 'field-1',
    venue_id: 'venue-1',
    name: 'Cancha 1 - Fútbol 5',
    type: 'futbol5',
    capacity: 10,
    base_price: 80,
    image_url: '/placeholder.jpg',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'field-2',
    venue_id: 'venue-1',
    name: 'Cancha 2 - Fútbol 6',
    type: 'futbol6',
    capacity: 12,
    base_price: 100,
    image_url: '/placeholder.jpg',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'field-3',
    venue_id: 'venue-1',
    name: 'Cancha 3 - Fútbol 7',
    type: 'futbol7',
    capacity: 14,
    base_price: 120,
    image_url: '/placeholder.jpg',
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'field-4',
    venue_id: 'venue-1',
    name: 'Cancha 4 - Futsal',
    type: 'futbol5',
    capacity: 10,
    base_price: 75,
    image_url: '/placeholder.jpg',
    is_active: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 'field-5',
    venue_id: 'venue-2',
    name: 'Cancha A - Fútbol 6',
    type: 'futbol6',
    capacity: 12,
    base_price: 90,
    image_url: '/placeholder.jpg',
    is_active: true,
    created_at: new Date().toISOString(),
  },
];

// Clientes
export const mockCustomers: Customer[] = [
  {
    id: 'customer-1',
    venue_id: 'venue-1',
    name: 'Juan Pérez',
    phone: '+51 987654321',
    email: 'juan@example.com',
    total_bookings: 5,
    created_at: new Date().toISOString(),
  },
  {
    id: 'customer-2',
    venue_id: 'venue-1',
    name: 'Carlos López',
    phone: '+51 987654322',
    email: 'carlos@example.com',
    total_bookings: 3,
    created_at: new Date().toISOString(),
  },
  {
    id: 'customer-3',
    venue_id: 'venue-1',
    name: 'Marco García',
    phone: '+51 987654323',
    email: 'marco@example.com',
    total_bookings: 8,
    created_at: new Date().toISOString(),
  },
  {
    id: 'customer-4',
    venue_id: 'venue-1',
    name: 'Luis Rodríguez',
    phone: '+51 987654324',
    email: 'luis@example.com',
    total_bookings: 12,
    created_at: new Date().toISOString(),
  },
  {
    id: 'customer-5',
    venue_id: 'venue-1',
    name: 'Miguel Castillo',
    phone: '+51 987654325',
    email: 'miguel@example.com',
    total_bookings: 2,
    created_at: new Date().toISOString(),
  },
  {
    id: 'customer-6',
    venue_id: 'venue-1',
    name: 'Diego Torres',
    phone: '+51 987654326',
    email: 'diego@example.com',
    total_bookings: 6,
    created_at: new Date().toISOString(),
  },
  {
    id: 'customer-7',
    venue_id: 'venue-1',
    name: 'Alejandro Figueroa',
    phone: '+51 987654327',
    email: 'alejandro@example.com',
    total_bookings: 4,
    created_at: new Date().toISOString(),
  },
  {
    id: 'customer-8',
    venue_id: 'venue-1',
    name: 'Pedro Martínez',
    phone: '+51 987654328',
    email: 'pedro@example.com',
    total_bookings: 7,
    created_at: new Date().toISOString(),
  },
];

// Función para generar reservas del día y semana
function getBookingsForWeek(): Booking[] {
  const today = new Date();
  const bookings: Booking[] = [];

  // Reservas de hoy
  const timeSlots = [
    '08:00',
    '10:00',
    '12:00',
    '14:00',
    '16:00',
    '18:00',
    '20:00',
    '22:00',
  ];

  const statuses: Array<Booking['status']> = [
    'confirmed',
    'pending',
    'checked_in',
    'completed',
  ];
  const durations: Array<Booking['duration']> = [30, 60, 90];
  const paymentMethods: Array<Booking['payment_method']> = [
    'cash',
    'yape',
    'plin',
    'card',
  ];

  // Reservas de hoy y próximos 7 días
  for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
    const date = new Date(today);
    date.setDate(date.getDate() + dayOffset);
    const dateStr = date.toISOString().split('T')[0];

    timeSlots.forEach((time, slotIndex) => {
      if (Math.random() > 0.5) {
        const duration =
          durations[Math.floor(Math.random() * durations.length)];
        const fieldIdx = slotIndex % mockFields.length;
        const customerIdx = (slotIndex + dayOffset) % mockCustomers.length;
        const customer = mockCustomers[customerIdx];
        const field = mockFields[fieldIdx];

        let status = statuses[Math.floor(Math.random() * statuses.length)];
        if (dayOffset === 0 && parseInt(time) < new Date().getHours()) {
          status = 'completed';
        }

        const basePrice = field.base_price;
        const amount =
          duration === 30
            ? basePrice * 0.4
            : duration === 60
              ? basePrice
              : basePrice * 1.5;

        bookings.push({
          id: `booking-${dayOffset}-${slotIndex}`,
          venue_id: 'venue-1',
          field_id: field.id,
          customer_id: customer.id,
          customer_name: customer.name,
          customer_phone: customer.phone,
          start_time: `${dateStr}T${time}:00`,
          duration,
          status,
          amount: Math.round(amount),
          payment_method:
            paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
          notes: Math.random() > 0.8 ? 'Cliente frecuente' : undefined,
          created_at: new Date().toISOString(),
        });
      }
    });
  }

  return bookings;
}

export const mockBookings = getBookingsForWeek();

// Reglas de Tarifas
export const mockPricingRules: PricingRule[] = [
  {
    id: 'pricing-1',
    venue_id: 'venue-1',
    name: 'Hora Punta - Fin de Semana',
    days: [5, 6], // Viernes y Sábado
    start_hour: '18:00',
    end_hour: '23:59',
    price_30: 45,
    price_60: 120,
    price_90: 180,
    created_at: new Date().toISOString(),
  },
  {
    id: 'pricing-2',
    venue_id: 'venue-1',
    name: 'Hora Valle - Mañana',
    days: [0, 1, 2, 3, 4], // Lunes a Viernes
    start_hour: '08:00',
    end_hour: '12:00',
    price_30: 25,
    price_60: 60,
    price_90: 85,
    created_at: new Date().toISOString(),
  },
  {
    id: 'pricing-3',
    venue_id: 'venue-1',
    name: 'Tarde Normal',
    days: [0, 1, 2, 3, 4], // Lunes a Viernes
    start_hour: '14:00',
    end_hour: '18:00',
    price_30: 35,
    price_60: 80,
    price_90: 120,
    created_at: new Date().toISOString(),
  },
  {
    id: 'pricing-4',
    venue_id: 'venue-1',
    name: 'Domingo Especial',
    days: [0], // Domingo
    start_hour: '12:00',
    end_hour: '18:00',
    price_30: 40,
    price_60: 100,
    price_90: 140,
    created_at: new Date().toISOString(),
  },
];

// Configuración de Negocio
export const mockBusinessSettings: BusinessSettings = {
  id: 'settings-1',
  venue_id: 'venue-1',
  tolerance_minutes: 15,
  cleaning_buffer_minutes: 10,
  requires_deposit: true,
  deposit_percentage: 30,
  cancellation_policy:
    'Cancelaciones hasta 24 horas antes: 100% de reembolso. Menos de 24 horas: 50% de reembolso.',
  opening_hours: {
    lunes: { is_closed: false, open: '08:00', close: '23:00' },
    martes: { is_closed: false, open: '08:00', close: '23:00' },
    miercoles: { is_closed: false, open: '08:00', close: '23:00' },
    jueves: { is_closed: false, open: '08:00', close: '23:00' },
    viernes: { is_closed: false, open: '08:00', close: '00:00' },
    sabado: { is_closed: false, open: '07:00', close: '00:00' },
    domingo: { is_closed: false, open: '07:00', close: '23:00' },
  },
  created_at: new Date().toISOString(),
};
