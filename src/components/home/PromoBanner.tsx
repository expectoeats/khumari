"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { IMAGES } from "@/lib/images";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";

export default function PromoBanner() {
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.getAttribute("data-theme") !== "light");
    };
    checkTheme();
    const mo = new MutationObserver(checkTheme);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => mo.disconnect();
  }, []);

  const isLight = isDark === false;

  return (
    <section className="relative flex min-h-[220px] lg:text-left text-center items-center overflow-hidden md:min-h-[300px]">
      <Image
        src={IMAGES.promo}
        alt="10% off promotion"
        fill
        className="object-cover fixed inset-0 z-0"
        style={{ opacity: isLight ? 0.70 : 0.5 }}
      />
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? "linear-gradient(to right, rgba(0,0,0,0.85) 10%, rgba(10,0,0,0.32) 90%, rgba(10,0,10,.32) 0%)"
            : "linear-gradient(to right, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.45) 0%)",
        }}
      />
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 " />

      <div className="relative z-10 container-custom  lg:text-left text-center  flex w-full flex-col items-center justify-between gap-6 px-4 md:flex-row md:items-center md:px-8">
        <FadeIn direction="left">
          <div className="text-[#e5cfbd]">
            <h2 className="font-serif text-[25px] lg:text-5xl">
              Get A Flat 10% Off On Your Food
            </h2>
            <p className="mt-2 text-sm ">
              Visit Khumari Terrace Bar &amp; Lounge and enjoy exclusive savings.
            </p>
          </div>
        </FadeIn>
        <FadeIn delay={200} direction="right" >
          <Button href="/reservation" className="lg:text-left text-center " size="lg">
            Reserve Now
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
