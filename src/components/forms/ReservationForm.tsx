"use client";

import Button from "@/components/ui/Button";

const inputClass =
  "w-full border border-border bg-surface/80 px-5 py-4 text-sm text-foreground placeholder:text-muted/60 focus:border-accent/60 transition-colors duration-200 outline-none";

export default function ReservationForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="mx-auto max-w-3xl space-y-4"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <input type="text" placeholder="Name" className={inputClass} />
        <input type="email" placeholder="Email Address" className={inputClass} />
        <input type="tel" placeholder="Contact Number" className={inputClass} />
        <input type="number" placeholder="Number of Guests" min={1} className={inputClass} />
        <input type="date" placeholder="Date" className={inputClass} />
        <input type="time" placeholder="Time" className={inputClass} />
      </div>
      <textarea
        placeholder="Any Special Request?"
        rows={5}
        className={`${inputClass} resize-y`}
      />
      <div className="text-center pt-2">
        <Button type="submit" size="lg">
          Submit
        </Button>
      </div>
    </form>
  );
}
