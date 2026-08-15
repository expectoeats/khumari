"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";

export default function ReservationCTA() {
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      setIsLightMode(
        document.documentElement.getAttribute("data-theme") === "light"
      );
    };
    checkTheme();
    const mo = new MutationObserver(checkTheme);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => mo.disconnect();
  }, []);

  return (
    <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden">
      <Image
        src={IMAGES.reservation}
        alt="Make a reservation"
        fill
        className="object-cover"
        style={{ opacity: isLightMode ? 0.6 : 0.45 }}
      />
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: isLightMode
            ? "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.50) 100%)"
            : "linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.60) 50%, rgba(0,0,0,0.72) 100%)",
        }}
      />
      {/* Top edge fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 fade-top" />

      <div className="relative z-10 container-custom px-4 text-center md:px-8">
        <FadeIn>
          <h2 className="font-serif text-3xl leading-[1.2] text-white md:text-4xl lg:text-5xl">
            Visit {SITE.name} Restaurant,
            <br />
            Make Your Reservation Today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/65">
            Reserve your table at Indirapuram&apos;s favourite terrace bar &amp; lounge.
            Perfect for parties, celebrations, and memorable evenings.
          </p>
          <div className="mt-8">
            <Button href="/reservation" size="lg">
              Make a Reservation
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
