"use client";

import { Check, X, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  reservationData: {
    date: string;
    time: string;
    guests: number;
    seating: string;
    mealType: string;
    occasion?: string;
  };
}

function formatDate(value: string) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function SuccessModal({ isOpen, onClose, reservationData }: SuccessModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarW > 0) document.body.style.paddingRight = `${scrollbarW}px`;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  const details: Array<{ label: string; value: string }> = [
    { label: "Date", value: formatDate(reservationData.date) },
    { label: "Time", value: reservationData.time ? `${reservationData.time} · ${reservationData.mealType}` : "—" },
    { label: "Guests", value: `${reservationData.guests} ${reservationData.guests === 1 ? "Guest" : "Guests"}` },
    { label: "Seating", value: reservationData.seating ? reservationData.seating.charAt(0).toUpperCase() + reservationData.seating.slice(1) : "—" },
  ];
  if (reservationData.occasion) {
    details.push({ label: "Occasion", value: reservationData.occasion.charAt(0).toUpperCase() + reservationData.occasion.slice(1) });
  }

  const modalNode = (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-confirmed-title"
    >
      {/* Backdrop — soft, not crushing */}
      <div
        className="absolute inset-0 bg-[#080D16]/45 backdrop-blur-[5px] supports-[backdrop-filter]:backdrop-blur-[8px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/10 pointer-events-none" aria-hidden="true" />

      {/* Card — modern, human-crafted */}
      <div className="relative w-full max-w-[440px] overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0F141E] shadow-[0_20px_60px_rgba(0,0,0,0.55),0_1px_0_rgba(255,255,255,0.07)_inset] animate-modal-enter max-h-[92vh] overflow-y-auto">
        {/* top accent — editorial */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#1BB86A]/40 to-transparent" />

        {/* close — minimal */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/60 transition-colors hover:bg-white/[0.09] hover:text-white"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2} />
        </button>

        {/* Icon — breaks the top, green success (human, not AI glow) */}
        <div className="flex flex-col items-center px-7 pt-9 text-center sm:px-8">
          {/* green check — solid, not gradient blob */}
          <div className="relative">
            {/* subtle ring */}
            <div className="absolute -inset-[6px] rounded-full border border-[#1BB86A]/15" aria-hidden="true" />
            <div className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#0B2A1C] border border-[#1BB86A]/30 shadow-[0_2px_16px_rgba(27,184,106,0.18),inset_0_1px_0_rgba(255,255,255,0.06)]">
              <Check className="h-[26px] w-[26px] text-[#1BB86A]" strokeWidth={2.2} />
            </div>
          </div>

          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#1BB86A]">
            Confirmed
          </p>

          <h2
            id="reservation-confirmed-title"
            className="mt-1.5 font-serif text-[27px] font-[600] leading-[0.95] tracking-[-0.022em] text-[#F0EBE3] sm:text-[30px]"
            style={{ fontFamily: '"Cormorant Garamond", "Playfair Display", serif' }}
          >
            Reservation confirmed
          </h2>

          <p className="mt-3 max-w-[30ch] text-[13.6px] leading-[1.7] text-white/56">
            Your table is reserved. We’ve held your preference — just arrive and we’ll take care of the rest.
          </p>
        </div>

        {/* thin divider with center dot — crafted detail */}
        <div className="mt-6 flex items-center gap-3 px-7 sm:px-8">
          <div className="h-px flex-1 bg-white/[0.07]" />
          <div className="h-1 w-1 rounded-full bg-[#1BB86A]/60" />
          <div className="h-px flex-1 bg-white/[0.07]" />
        </div>

        {/* Details — ticket-like but minimal */}
        <div className="px-5 pt-5 sm:px-6">
          <div className="overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#131A26]">
            <div className="divide-y divide-white/[0.06]">
              {details.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 px-4 py-[13px] sm:px-5">
                  <span className="text-[11px] font-medium uppercase tracking-[0.13em] text-white/40">
                    {row.label}
                  </span>
                  <span className="text-right text-[13.8px] font-[550] tracking-[-0.01em] text-[#F0EBE3]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-3.5 text-center text-[12.4px] leading-5 text-white/45">
            A confirmation has been sent to your email and WhatsApp.
          </p>
        </div>

        {/* Action — single, rich (not faded), modern pill */}
        <div className="px-5 pb-6 pt-5 sm:px-6 sm:pb-7">
          <button
            onClick={onClose}
            className="group inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#11915B] px-7 text-[13.5px] font-semibold tracking-[0.06em] text-white shadow-[0_8px_20px_rgba(17,145,91,0.28),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all hover:bg-[#0F8451] active:bg-[#0D7347] active:scale-[0.99]"
          >
            <span>Done</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
          </button>

          <p className="mt-4 text-center text-[10.5px] font-medium uppercase tracking-[0.14em] text-white/25">
            Khumari · Terrace &amp; Bar · Indirapuram
          </p>
        </div>
      </div>
    </div>
  );

  return createPortal(modalNode, document.body);
}
