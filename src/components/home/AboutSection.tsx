"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { HOURS } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";

export default function AboutSection() {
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

  // ── LIGHT MODE: clean, elegant layout without dark image overlay ───
  if (isLight) {
    return (
      <section id="about" className="bg-background section-padding">
        <div className="container-custom">
          {/* Top accent line */}
          <div className="mb-12 border-t border-border pt-12">
            <p className="mb-3 text-[10px] tracking-[0.32em] text-accent uppercase font-medium">
              Discover
            </p>
            <h2 className="font-serif text-4xl text-foreground md:text-5xl">About Us</h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
            {/* Left: image */}
            <div className="relative aspect-[4/3] overflow-hidden lg:col-span-1">
              <Image
                src={IMAGES.about}
                alt="About Khumari"
                fill
                className="object-cover"
              />
            </div>

            {/* Center: description */}
            <div className="lg:col-span-1">
              <p className="text-sm leading-relaxed text-muted md:text-base">
                Located on the 3rd floor of Eros Market Place in Indirapuram,
                Khumari Terrace Bar &amp; Lounge offers a vibrant terrace ambience
                with aesthetic interiors and soothing vibes. From chicken momos
                and fish fingers to sizzlers and cocktails — every dish is crafted
                to delight.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                Whether it&apos;s a pre-Holi celebration, a casual evening with
                friends, or a special date night, Khumari is the perfect spot
                for unforgettable experiences. Rated 4.6 stars by our guests.
              </p>
              <div className="mt-8">
                <Button href="/menu" variant="outline">
                  View Menu
                </Button>
              </div>
            </div>

            {/* Right: hours */}
            <div className="lg:col-span-1">
              <h3 className="mb-6 font-serif text-2xl text-foreground">Opening Hours</h3>
              <ul className="space-y-4">
                {HOURS.map((item) => (
                  <li
                    key={item.day}
                    className="flex justify-between border-b border-border pb-3 text-sm"
                  >
                    <span className="text-muted">{item.day}</span>
                    <span className="text-foreground/90 font-medium">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ── DARK MODE: full-bleed image background with overlays ──────────
  return (
    <section id="about" className="relative bg-background">
      <div className="relative min-h-[620px] md:min-h-[720px]">
        <Image
          src={IMAGES.about}
          alt="About Khumari"
          fill
          className="object-cover"
        />
        {/* Single flat overlay — no gradients */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(0,0,0,0.68)" }}
        />
        {/* Top fade — creates visual separation from hero section */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-36"
          style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.90) 0%, transparent 100%)",
          }}
        />

        <div className="relative z-10 container-custom section-padding lg:text-left text-center">
          <div className="grid items-center gap-10 lg:grid-cols-3 lg:gap-16">
            <FadeIn delay={100}>
              <div>
                <p className="mb-2 text-[10px] tracking-[0.32em] text-accent uppercase font-medium">
                  Discover
                </p>
                <h2 className="font-serif text-4xl text-white md:text-5xl">About Us</h2>
              </div>
            </FadeIn>

            <FadeIn delay={250}>
              <div>
                <p className="text-sm leading-relaxed text-white/85 md:text-base">
                  Located on the 3rd floor of Eros Market Place in Indirapuram,
                  Khumari Terrace Bar &amp; Lounge offers a vibrant terrace ambience
                  with aesthetic interiors and soothing vibes. From chicken momos
                  and fish fingers to sizzlers and cocktails — every dish is crafted
                  to delight.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/85 md:text-base">
                  Whether it&apos;s a pre-Holi celebration, a casual evening with
                  friends, or a special date night, Khumari is the perfect spot
                  for unforgettable experiences. Rated 4.6 stars by our guests.
                </p>
                <div className="mt-8">
                  <Button href="/menu" variant="outline">
                    View Menu
                  </Button>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={400}>
              <div>
                <h3 className="mb-6 font-serif text-2xl text-white">Opening Hours</h3>
                <ul className="space-y-4">
                  {HOURS.map((item) => (
                    <li
                      key={item.day}
                      className="flex justify-between border-b border-white/20 pb-3 text-sm"
                    >
                      <span className="text-white/75">{item.day}</span>
                      <span className="text-white font-medium">{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
