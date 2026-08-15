"use client";

import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import ReservationCTA from "@/components/ui/ReservationCTA";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Where is Khumari located?",
    a: `Khumari is on the 3rd floor of Eros Market Place, Niti Khand 3, Indirapuram, Ghaziabad. Look for the terrace entrance — it's worth the climb!`,
  },
  {
    q: "What are your opening hours?",
    a: "We are open daily from 12:00 PM to 1:00 AM, including weekends and holidays.",
  },
  {
    q: "Do you accept reservations?",
    a: "Yes! You can book a table through our website reservation page or call us at " + SITE.phone + ".",
  },
  {
    q: "What is the price range?",
    a: `Our average cost is ${SITE.priceRange} per person, offering great value for food, drinks, and ambience.`,
  },
  {
    q: "Do you offer delivery or pickup?",
    a: "Yes, we offer dine-in, kerbside pickup, and no-contact delivery options.",
  },
  {
    q: "Is the venue suitable for parties and events?",
    a: "Absolutely! Khumari is perfect for festive celebrations, birthday parties, and corporate gatherings with our vibrant terrace setting.",
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero title="F.A.Q" image={IMAGES.pageHero} />
      <section className="section-padding">
        <div className="container-custom mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-border">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span
                  className={cn(
                    "font-serif text-lg transition-colors",
                    open === i ? "text-accent" : "text-foreground/90"
                  )}
                >
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={cn(
                    "shrink-0 text-accent transition-transform duration-300",
                    open === i && "rotate-180"
                  )}
                />
              </button>
              {open === i && (
                <p className="pb-5 text-sm leading-relaxed text-muted">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
