"use client";

import { useState } from "react";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import ReservationCTA from "@/components/ui/ReservationCTA";
import { IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";

const filters = ["ALL", "FOOD", "DRINK", "RESTAURANT"] as const;

const galleryItems = [
  { src: IMAGES.starter, category: "FOOD", alt: "Starters" },
  { src: IMAGES.mainCourse, category: "FOOD", alt: "Main Course" },
  { src: IMAGES.dessert, category: "FOOD", alt: "Dessert" },
  { src: IMAGES.drinks, category: "DRINK", alt: "Drinks" },
  { src: IMAGES.promo, category: "RESTAURANT", alt: "Restaurant" },
  { src: IMAGES.hero, category: "RESTAURANT", alt: "Terrace" },
  { src: IMAGES.about, category: "RESTAURANT", alt: "Ambience" },
  { src: IMAGES.reservation, category: "RESTAURANT", alt: "Interior" },
  { src: IMAGES.starter, category: "FOOD", alt: "Appetizers" },
  { src: IMAGES.mainCourse, category: "FOOD", alt: "Chicken Wings" },
  { src: IMAGES.drinks, category: "DRINK", alt: "Cocktails" },
  { src: IMAGES.dessert, category: "FOOD", alt: "Sweet Treats" },
];

export default function GalleryPage() {
  const [active, setActive] = useState<(typeof filters)[number]>("ALL");

  const filtered =
    active === "ALL"
      ? galleryItems
      : galleryItems.filter((item) => item.category === active);

  return (
    <>
      <PageHero title="Gallery" image={IMAGES.hero} />
      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-10 flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActive(filter)}
                className={cn(
                  "rounded-full px-6 py-2 text-[10px] tracking-[0.2em] transition-all duration-200",
                  active === filter
                    ? "bg-accent text-background font-semibold"
                    : "text-muted hover:text-accent border border-transparent hover:border-accent/30"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-1 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((item, i) => (
              <div key={i} className="relative aspect-square overflow-hidden">
                <Image src={item.src} alt={item.alt} fill className="object-cover transition-transform hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
