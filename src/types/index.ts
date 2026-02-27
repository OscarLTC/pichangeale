// User & Auth
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'owner' | 'admin' | 'receptionist' | 'viewer';
  venue_id: string;
}

export interface AuthUser {
  email: string;
  name: string;
}

// Venue
export interface Venue {
  id: string;
  name: string;
  address: string;
  district: string;
  latitude: number;
  longitude: number;
  phone: string;
  whatsapp: string;
  instagram: string;
  owner_id: string;
  created_at: string;
}

// Field (Cancha)
export interface Field {
  id: string;
  venue_id: string;
  name: string;
  type: 'futbol5' | 'futbol6' | 'futbol7' | 'futbol11' | 'otro';
  capacity: number;
  base_price: number;
  image_url?: string;
  is_active: boolean;
  created_at: string;
}

// Customer
export interface Customer {
  id: string;
  venue_id: string;
  name: string;
  phone: string;
  email?: string;
  total_bookings: number;
  created_at: string;
}

// Booking
export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'checked_in'
  | 'no_show'
  | 'cancelled'
  | 'completed';

export interface Booking {
  id: string;
  venue_id: string;
  field_id: string;
  customer_id: string;
  customer_name: string;
  customer_phone: string;
  start_time: string; // ISO 8601
  duration: 30 | 60 | 90; // minutos
  status: BookingStatus;
  amount: number;
  payment_method: 'cash' | 'yape' | 'plin' | 'card';
  notes?: string;
  cancellation_reason?: string;
  created_at: string;
}

// Pricing Rule
export interface PricingRule {
  id: string;
  venue_id: string;
  name: string;
  days: number[]; // 0=Lunes, 1=Martes, ..., 6=Domingo
  start_hour: string; // HH:MM
  end_hour: string; // HH:MM
  price_30: number;
  price_60: number;
  price_90: number;
  created_at: string;
}

// Business Settings
export interface BusinessSettings {
  id: string;
  venue_id: string;
  tolerance_minutes: number;
  cleaning_buffer_minutes: number;
  requires_deposit: boolean;
  deposit_percentage: number;
  cancellation_policy: string;
  opening_hours: OpeningHours;
  created_at: string;
}

export interface OpeningHours {
  [day: string]: {
    is_closed: boolean;
    open: string; // HH:MM
    close: string; // HH:MM
  };
}

// Blocked Slot
export interface BlockedSlot {
  id: string;
  venue_id: string;
  field_id: string;
  start_time: string;
  end_time: string;
  reason: 'maintenance' | 'tournament' | 'other';
  notes?: string;
  created_at: string;
}
