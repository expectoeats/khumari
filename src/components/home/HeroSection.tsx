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
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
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

      {/* Overlay — controlled by CSS for dark, inline for light */}
      <div className="overlay-dark absolute inset-0 z-[1]" />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: isLightMode
            ? "radial-gradient(ellipse at center, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.48) 100%)"
            : "radial-gradient(ellipse at center, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.42) 100%)",
        }}
      />
      

      <div className="relative z-10 px-4 text-center">
        <p
          className="mb-5 text-[13px] tracking-[0.38em] text-accent/90 uppercase font-medium"
          style={textStyle(0)}
        >
          Welcome to {SITE.name} Restaurant
        </p>
        <h1
          className="font-sans text-5xl leading-[1.12] text-white drop-shadow-lg md:text-6xl lg:text-[6.5rem]"
          style={textStyle(250)}
        >
          We serve the good
          <br />
          taste of food
        </h1>
        <a
          href="#about"
          className="mt-12 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white/80 transition-all duration-300 hover:border-accent hover:text-accent hover:scale-110"
          style={textStyle(500)}
          aria-label="Scroll down"
        >
          <ChevronDown size={20} />
        </a>
      </div>
    </section>
  );
}
