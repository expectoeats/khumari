"use client";

import Button from "@/components/ui/Button";

const inputClass =
  "w-full border border-border bg-surface/80 px-5 py-4 text-sm text-foreground placeholder:text-muted/60 focus:border-accent/60 transition-colors duration-200 outline-none";

export default function ContactForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="mx-auto max-w-3xl space-y-4"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <input type="text" placeholder="Name" className={inputClass} />
        <input type="email" placeholder="Email Address" className={inputClass} />
      </div>
      <input type="text" placeholder="Subject" className={inputClass} />
      <textarea
        placeholder="Message"
        rows={6}
        className={`${inputClass} resize-y`}
      />
      <Button type="submit" size="md">
        Send Message
      </Button>
    </form>
  );
}
