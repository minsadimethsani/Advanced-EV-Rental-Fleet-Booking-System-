'use client';

import { ArrowRight } from "lucide-react";
import { useBooking } from "@/app/context/BookingContext";

interface ReserveButtonProps {
  className?: string;
  children?: React.ReactNode;
}

export default function ReserveButton({ className, children }: ReserveButtonProps) {
  const { openBooking } = useBooking();
  return (
    <button
      onClick={() => openBooking()}
      className={className || "inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:shadow-lg hover:shadow-emerald-500/30 active:scale-95"}
    >
      {children || (
        <>
          Reserve Now
          <ArrowRight className="w-5 h-5" />
        </>
      )}
    </button>
  );
}
