"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";

const galleryImages = [
  { src: IMAGES.starter,    alt: "Starters",     label: "Starter",      sub: "Appetisers & Bites",    href: "/menu#starter" },
  { src: IMAGES.mainCourse, alt: "Main Course",   label: "Main Courses", sub: "Sizzlers & Mains",      href: "/menu#main-course" },
  { src: IMAGES.dessert,    alt: "Desserts",      label: "Desserts",     sub: "Sweet Finishes",        href: "/menu#dessert" },
  { src: IMAGES.drinks,     alt: "Drinks",        label: "Drinks",       sub: "Cocktails & Mocktails", href: "/menu#drinks" },
];

export default function GalleryStrip() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="flex overflow-hidden">
      {galleryImages.map((img, index) => (
        <Link
          key={img.alt}
          href={img.href}
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
          className={cn(
            "group relative block overflow-hidden transition-all duration-500 ease-in-out",
            // Height
            "h-[220px] md:h-[280px]",
            // Width: hovered expands, others shrink
            hovered === null
              ? "w-1/4"
              : hovered === index
              ? "w-[40%]"
              : "w-[20%]"
          )}
          style={{ flexShrink: 0 }}
        >
          {/* Image */}
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className={cn(
              "object-cover transition-all duration-500 ease-in-out",
              hovered === index ? "scale-105" : "scale-100",
              // dim non-hovered when something is hovered
              hovered !== null && hovered !== index ? "brightness-50" : "brightness-100"
            )}
          />

          {/* Always-present subtle dark bottom gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-opacity duration-500" />

          {/* Hover overlay — dark tint over whole image */}
          <div
            className={cn(
              "absolute inset-0 bg-black/50 transition-opacity duration-500",
              hovered === index ? "opacity-100" : "opacity-0"
            )}
          />

          {/* Label — slides up on hover */}
          <div
            className={cn(
              "absolute bottom-0 left-0 right-0 p-5 transition-all duration-500 ease-in-out",
              hovered === index
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            )}
          >
            <p className="font-serif text-2xl text-accent leading-tight md:text-3xl">
              {img.label}
            </p>
            <p className="mt-1 text-xs text-white/70 tracking-wide">{img.sub}</p>
          </div>
        </Link>
      ))}
    </section>
  );
}
