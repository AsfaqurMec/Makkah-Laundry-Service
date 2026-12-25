"use client";

import { createContext, useCallback, useContext, useState } from "react";
import type { BookingSelection } from "@/types";
import { BookingModal } from "@/components/ui/BookingModal";

interface BookingContextValue {
  openBooking: (selection?: BookingSelection) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selection, setSelection] = useState<BookingSelection>({});
  const [sessionId, setSessionId] = useState(0);

  const openBooking = useCallback((next?: BookingSelection) => {
    setSelection(next ?? {});
    setSessionId((prev) => prev + 1);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}
      <BookingModal
        key={sessionId}
        isOpen={isOpen}
        onClose={closeBooking}
        selection={selection}
      />
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
