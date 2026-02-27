import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Booking, Field } from '@/types';
import {
  mockBookings,
  mockFields,
  mockVenues,
  mockPricingRules,
  mockCustomers,
  mockBusinessSettings,
} from './mock-data';

interface AppState {
  // Auth
  user: User | null;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;

  // Bookings
  bookings: Booking[];
  getBookingsByDate: (date: string) => Booking[];
  getBookingsByField: (fieldId: string) => Booking[];
  updateBookingStatus: (
    bookingId: string,
    status: Booking['status']
  ) => void;
  addBooking: (booking: Booking) => void;
  updateBooking: (booking: Booking) => void;
  deleteBooking: (bookingId: string) => void;
  shiftBookings: (fieldId: string, minutes: number) => void;

  // UI State
  selectedVenue: string;
  setSelectedVenue: (venueId: string) => void;
  selectedDate: string;
  setSelectedDate: (date: string) => void;

  // Data
  venues: typeof mockVenues;
  fields: typeof mockFields;
  pricingRules: typeof mockPricingRules;
  customers: typeof mockCustomers;
  businessSettings: typeof mockBusinessSettings;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      setUser: (user) => set({ user }),
      login: (email: string, password: string) => {
        // Mock login - aceptar admin@pichangealo.pe / 123456
        if (email === 'admin@pichangealo.pe' && password === '123456') {
          const mockUser: User = {
            id: 'admin-1',
            email,
            name: 'Admin Pichangealo',
            role: 'admin',
            venue_id: 'venue-1',
          };
          set({ user: mockUser });
          return true;
        }
        return false;
      },
      logout: () => set({ user: null }),

      // Bookings
      bookings: mockBookings,
      getBookingsByDate: (date: string) => {
        const state = get();
        return state.bookings.filter(
          (booking) => booking.start_time.split('T')[0] === date
        );
      },
      getBookingsByField: (fieldId: string) => {
        const state = get();
        return state.bookings.filter((booking) => booking.field_id === fieldId);
      },
      updateBookingStatus: (bookingId: string, status: Booking['status']) => {
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === bookingId ? { ...b, status } : b
          ),
        }));
      },
      addBooking: (booking: Booking) => {
        set((state) => ({
          bookings: [...state.bookings, booking],
        }));
      },
      updateBooking: (booking: Booking) => {
        set((state) => ({
          bookings: state.bookings.map((b) => (b.id === booking.id ? booking : b)),
        }));
      },
      deleteBooking: (bookingId: string) => {
        set((state) => ({
          bookings: state.bookings.filter((b) => b.id !== bookingId),
        }));
      },
      shiftBookings: (fieldId: string, minutes: number) => {
        set((state) => ({
          bookings: state.bookings.map((b) => {
            if (b.field_id === fieldId) {
              const [date, time] = b.start_time.split('T');
              const [hours, mins, secs] = time.split(':').map(Number);
              const totalMins = hours * 60 + mins + minutes;
              const newHours = Math.floor(totalMins / 60);
              const newMins = totalMins % 60;
              const newTime = `${String(newHours).padStart(2, '0')}:${String(newMins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
              return {
                ...b,
                start_time: `${date}T${newTime}`,
              };
            }
            return b;
          }),
        }));
      },

      // UI State
      selectedVenue: 'venue-1',
      setSelectedVenue: (venueId: string) => set({ selectedVenue: venueId }),
      selectedDate: new Date().toISOString().split('T')[0],
      setSelectedDate: (date: string) => set({ selectedDate: date }),

      // Data
      venues: mockVenues,
      fields: mockFields,
      pricingRules: mockPricingRules,
      customers: mockCustomers,
      businessSettings: mockBusinessSettings,
    }),
    {
      name: 'pichangealo-store',
    }
  )
);
