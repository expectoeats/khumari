"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDark, setIsDark] = useState<boolean | null>(null);
  const [textVisible, setTextVisible] = useState(false);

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

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % IMAGES.heroSlides.length);
    }, 6000);

    // Trigger text animation only in dark mode after mount
    const textTimer = setTimeout(() => setTextVisible(true), 50);

    return () => {
      mo.disconnect();
      clearInterval(timer);
      clearTimeout(textTimer);
    };
  }, []);

  // Text animation style — only in dark mode
  const textStyle = (delayMs: number): React.CSSProperties => {
    if (isDark !== true) return {}; // light mode: no animation, fully visible instantly
    return {
      opacity: textVisible ? 1 : 0,
      transform: textVisible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 1.4s ease-out ${delayMs}ms, transform 1.4s ease-out ${delayMs}ms`,
    };
  };

  const isLightMode = isDark === false;

  return (
    <section className="relative flex h-dvh min-h-[600px] flex-col overflow-hidden">
      {IMAGES.heroSlides.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={`Khumari hero ${index + 1}`}
          fill
          priority={index === 0}
          sizes="100vw"
          className={cn(
            "object-cover transition-opacity duration-[2500ms] ease-in-out",
            activeIndex === index ? "opacity-100" : "opacity-0"
          )}
        />
      ))}

      {/* Single flat semi-transparent overlay — no gradients */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ background: "rgba(0,0,0,0.28)" }}
      />
      {/* Bottom fade — matches About section top opacity for seamless transition */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-52"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.90) 0%, transparent 100%)",
        }}
      />

      {/* Centre content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 text-center">
        <p
          className="mb-5 text-[13px] tracking-[0.38em] text-accent/90 uppercase font-medium"
          style={textStyle(0)}
        >
          Welcome to {SITE.name} Restaurant
        </p>
        <h1
          className="font-serif text-3xl leading-[1.12] text-white drop-shadow-lg md:text-6xl lg:text-[6rem]"
          style={textStyle(250)}
        >
          We serve the good
          <br />
          taste of food
        </h1>
      </div>

      {/* Scroll arrow — pinned to bottom edge of hero */}
      <div className="relative z-10 flex justify-center pb-8">
        <a
          href="#about"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white/80 transition-all duration-300 hover:border-accent hover:text-accent hover:scale-110"
          style={textStyle(500)}
          aria-label="Scroll down"
        >
          <ChevronDown size={20} />
        </a>
      </div>
    </section>
  );
}
