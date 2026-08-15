"use client";

import Button from "@/components/ui/Button";

const inputClass =
  "w-full border border-white/20 bg-black/30 px-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:border-accent/60 transition-colors duration-200 outline-none backdrop-blur-sm";

export default function InlineReservationForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="mx-auto max-w-4xl space-y-5"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input type="email" placeholder="Email Address" className={inputClass} />
        <input type="number" placeholder="Number of Guests" min={1} className={inputClass} />
        <input type="date" className={inputClass} />
        <input type="time" className={inputClass} />
      </div>
      <div className="text-center">
        <Button type="submit" size="lg">
          Book a Table
        </Button>
      </div>
    </form>
  );
}
