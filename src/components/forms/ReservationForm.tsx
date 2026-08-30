"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-2xl border border-border/80 bg-surface/60 px-4 py-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-accent/70 focus:outline-none transition-colors duration-200";

const seatingOptions = ["Outdoor Terrace", "Indoor Lounge", "Bar Counter"];

const occasionOptions = [
  "Birthday",
  "Anniversary",
  "Corporate Meeting",
  "Date Night",
  "Cocktail Party",
  "Pre-Wedding Celebration",
  "Wedding Reception",
  "Other",
];

// Map URL ?type= values to dropdown option labels
const TYPE_MAP: Record<string, string> = {
  "cocktail-party":        "Cocktail Party",
  "pre-wedding":           "Pre-Wedding Celebration",
  "wedding-reception":     "Wedding Reception",
};

type Props = {
  defaultOccasion?: string; // raw ?type= value from URL
};

export default function ReservationForm({ defaultOccasion }: Props) {
  const [selectedSeating, setSelectedSeating] = useState("Outdoor Terrace");

  // Resolve defaultOccasion from URL param → dropdown label
  const resolvedOccasion =
    (defaultOccasion && TYPE_MAP[defaultOccasion]) ||
    defaultOccasion ||
    "Birthday";

  const [selectedOccasion, setSelectedOccasion] = useState(resolvedOccasion);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="mx-auto max-w-5xl rounded-[32px] border border-border/80 bg-surface/70 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-sm md:p-8"
    >
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-accent">
          Book a table
        </p>
        <h2 className="mt-3 font-serif text-4xl text-foreground md:text-5xl">
          Reserve Your Table
        </h2>
        {/* Show selected occasion banner if pre-filled from wedding page */}
        {defaultOccasion && TYPE_MAP[defaultOccasion] && (
          <p className="mt-2 text-sm text-accent/80">
            Enquiry for:{" "}
            <span className="font-medium text-accent">{TYPE_MAP[defaultOccasion]}</span>
          </p>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-accent">
            Full Name
          </span>
          <input type="text" placeholder="Enter your full name" className={inputClass} />
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-accent">
            Phone Number
          </span>
          <input type="tel" placeholder="Enter contact number" className={inputClass} />
          <div className="mt-3">
            <select className={`${inputClass} py-2.5`} defaultValue="WhatsApp">
              <option value="WhatsApp">Confirmation via WhatsApp</option>
              <option value="Email">Confirmation via Email</option>
            </select>
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-accent">
            Email Address
          </span>
          <input type="email" placeholder="Enter your email" className={inputClass} />
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-accent">
            Date
          </span>
          <input type="date" className={inputClass} />
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-accent">
            Time Slot
          </span>
          <select className={inputClass} defaultValue="">
            <option value="" disabled>Select preferred time</option>
            <option value="6:00 PM">6:00 PM</option>
            <option value="7:00 PM">7:00 PM</option>
            <option value="8:00 PM">8:00 PM</option>
            <option value="9:00 PM">9:00 PM</option>
            <option value="10:00 PM">10:00 PM</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-accent">
            Number of Guests
          </span>
          <select className={inputClass} defaultValue="">
            <option value="" disabled>Select guests</option>
            <option value="2">2 Guests</option>
            <option value="4">4 Guests</option>
            <option value="6">6 Guests</option>
            <option value="8">8 Guests</option>
            <option value="10+">10+ Guests</option>
          </select>
        </label>

        <div className="md:col-span-2">
          <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-accent">
            Seating Preference
          </span>
          <div className="flex flex-wrap gap-2">
            {seatingOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedSeating(option)}
                className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                  selectedSeating === option
                    ? "border-accent bg-accent text-background"
                    : "border-border/80 bg-background/30 text-muted hover:border-accent/60 hover:text-foreground"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <label className="md:col-span-2 block">
          <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-accent">
            Special Occasion / Request
          </span>
          <select
            className={inputClass}
            value={selectedOccasion}
            onChange={(e) => setSelectedOccasion(e.target.value)}
          >
            {occasionOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 sm:flex-row">
        <p className="text-sm text-muted">We'll confirm your table within 10–15 minutes.</p>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors duration-300 hover:bg-accent-hover"
        >
          Confirm Reservation
        </button>
      </div>
    </form>
  );
}
