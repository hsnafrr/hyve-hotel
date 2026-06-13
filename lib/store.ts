import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Booking {
  id: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  guests: number;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  specialRequests: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'checked-in' | 'completed' | 'cancelled';
  createdAt: string;
  services: string[];
}

export interface BookingState {
  // Booking flow state
  currentStep: number;
  checkIn: string;
  checkOut: string;
  roomType: 'standard' | 'deluxe' | 'suite' | 'penthouse';
  guests: number;
  selectedServices: string[];
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests: string;
  
  // Bookings list
  bookings: Booking[];
  
  // Actions
  setCheckIn: (date: string) => void;
  setCheckOut: (date: string) => void;
  setRoomType: (type: 'standard' | 'deluxe' | 'suite' | 'penthouse') => void;
  setGuests: (guests: number) => void;
  toggleService: (service: string) => void;
  setFirstName: (name: string) => void;
  setLastName: (name: string) => void;
  setEmail: (email: string) => void;
  setPhone: (phone: string) => void;
  setSpecialRequests: (requests: string) => void;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetBooking: () => void;
  submitBooking: () => void;
  getBookingByDate: (date: string) => Booking[];
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  cancelBooking: (id: string) => void;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentStep: 1,
      checkIn: '',
      checkOut: '',
      roomType: 'standard',
      guests: 1,
      selectedServices: [],
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      specialRequests: '',
      bookings: [
        {
          id: 'BK001',
          checkIn: '2026-06-15',
          checkOut: '2026-06-17',
          roomType: 'Deluxe Room',
          guests: 2,
          email: 'john@example.com',
          phone: '+1234567890',
          firstName: 'John',
          lastName: 'Doe',
          specialRequests: 'Late checkout requested',
          totalPrice: 450,
          status: 'confirmed',
          createdAt: '2026-06-01',
          services: ['Spa', 'Breakfast'],
        },
        {
          id: 'BK002',
          checkIn: '2026-06-20',
          checkOut: '2026-06-23',
          roomType: 'Suite',
          guests: 3,
          email: 'jane@example.com',
          phone: '+1234567891',
          firstName: 'Jane',
          lastName: 'Smith',
          specialRequests: 'High floor preferred',
          totalPrice: 750,
          status: 'confirmed',
          createdAt: '2026-06-02',
          services: ['Airport Transfer', 'Spa', 'Breakfast'],
        },
      ],

      // Actions
      setCheckIn: (date: string) => set({ checkIn: date }),
      setCheckOut: (date: string) => set({ checkOut: date }),
      setRoomType: (roomType: 'standard' | 'deluxe' | 'suite' | 'penthouse') =>
        set({ roomType }),
      setGuests: (guests: number) => set({ guests }),
      toggleService: (service: string) =>
        set((state) => ({
          selectedServices: state.selectedServices.includes(service)
            ? state.selectedServices.filter((s) => s !== service)
            : [...state.selectedServices, service],
        })),
      setFirstName: (firstName: string) => set({ firstName }),
      setLastName: (lastName: string) => set({ lastName }),
      setEmail: (email: string) => set({ email }),
      setPhone: (phone: string) => set({ phone }),
      setSpecialRequests: (specialRequests: string) => set({ specialRequests }),
      setCurrentStep: (currentStep: number) => set({ currentStep }),
      nextStep: () =>
        set((state) => ({
          currentStep: Math.min(state.currentStep + 1, 6),
        })),
      prevStep: () =>
        set((state) => ({
          currentStep: Math.max(state.currentStep - 1, 1),
        })),
      resetBooking: () =>
        set({
          currentStep: 1,
          checkIn: '',
          checkOut: '',
          roomType: 'standard',
          guests: 1,
          selectedServices: [],
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          specialRequests: '',
        }),
      submitBooking: () => {
        const state = get();
        const newBooking: Booking = {
          id: `BK${String(state.bookings.length + 1).padStart(3, '0')}`,
          checkIn: state.checkIn,
          checkOut: state.checkOut,
          roomType: state.roomType,
          guests: state.guests,
          email: state.email,
          phone: state.phone,
          firstName: state.firstName,
          lastName: state.lastName,
          specialRequests: state.specialRequests,
          totalPrice: calculatePrice(
            state.roomType,
            state.checkIn,
            state.checkOut
          ),
          status: 'pending',
          createdAt: new Date().toISOString().split('T')[0],
          services: state.selectedServices,
        };
        set((state) => ({
          bookings: [...state.bookings, newBooking],
        }));
        get().resetBooking();
      },
      getBookingByDate: (date: string) => {
        const state = get();
        return state.bookings.filter(
          (booking) =>
            (booking.checkIn <= date && date <= booking.checkOut) ||
            booking.checkIn === date ||
            booking.checkOut === date
        );
      },
      updateBookingStatus: (id: string, status: Booking['status']) => {
        set((state) => ({
          bookings: state.bookings.map((booking) =>
            booking.id === id ? { ...booking, status } : booking
          ),
        }));
      },
      cancelBooking: (id: string) => {
        set((state) => ({
          bookings: state.bookings.map((booking) =>
            booking.id === id ? { ...booking, status: 'cancelled' } : booking
          ),
        }));
      },
    }),
    {
      name: 'hyve-booking-store',
    }
  )
);

function calculatePrice(
  roomType: string,
  checkIn: string,
  checkOut: string
): number {
  const prices: Record<string, number> = {
    standard: 150,
    deluxe: 250,
    suite: 400,
    penthouse: 600,
  };

  if (!checkIn || !checkOut) return 0;

  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const nights = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);

  return (prices[roomType] || 150) * Math.max(nights, 1);
}
