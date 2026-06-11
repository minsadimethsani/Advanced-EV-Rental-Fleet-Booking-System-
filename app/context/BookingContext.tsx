'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type BookingContextType = {
  isBookingOpen: boolean;
  openBooking: (vehicleId?: string) => void;
  closeBooking: () => void;
  selectedVehicleId?: string;
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>();

  const openBooking = (vehicleId?: string) => {
    if (vehicleId) setSelectedVehicleId(vehicleId);
    setIsBookingOpen(true);
  };

  const closeBooking = () => {
    setIsBookingOpen(false);
    setSelectedVehicleId(undefined);
  };

  return (
    <BookingContext.Provider value={{ isBookingOpen, openBooking, closeBooking, selectedVehicleId }}>
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
