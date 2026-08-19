"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

function getTimeLeft(target: Date) {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function ComingSoonPage() {
  const target = useMemo(() => new Date("2026-12-31T00:00:00"), []);
  const [time, setTime] = useState(getTimeLeft(target));

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(timer);
  }, [target]);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section className="relative flex min-h-[calc(100vh-108px)] items-center justify-center">
      <Image src={IMAGES.about} alt="Coming soon" fill className="object-cover" style={{ opacity: 0.35 }} />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.60) 50%, rgba(0,0,0,0.78) 100%)",
        }}
      />
      <div className="relative z-10 px-4 text-center">
        <div className="mb-10 grid grid-cols-4 gap-4 md:gap-8">
          {units.map((unit) => (
            <div key={unit.label}>
              <p className="font-serif text-4xl text-accent md:text-6xl">
                {String(unit.value).padStart(2, "0")}
              </p>
              <p className="mt-1 text-xs tracking-widest text-white/55 uppercase">{unit.label}</p>
            </div>
          ))}
        </div>
        <h1 className="font-serif text-4xl text-white md:text-6xl">Coming Soon</h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-white/60">
          Something exciting is brewing at {SITE.name}. Stay tuned for our new
          terrace experience and exclusive launch offers.
        </p>
        <div className="mt-8">
          <Button href="/contact" size="lg">Contact Us</Button>
        </div>
      </div>
    </section>
  );
}
