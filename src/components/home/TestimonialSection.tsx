"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { REVIEWS, type Review } from "@/lib/reviews-data";
import { cn } from "@/lib/utils";

function Stars({ rating }: { rating: Review["rating"] }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={18}
          className={cn(
            "shrink-0 transition-colors",
            i < rating
              ? "fill-accent text-accent"
              : "fill-transparent text-accent/30",
          )}
        />
      ))}
    </div>
  );
}

const SLIDE_MS = 6500;

export default function TestimonialSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = REVIEWS.length;

  const goTo = (next: number) => {
    const safe = (next + total) % total;
    setIndex(safe);
    setAnimationKey((k) => k + 1);
  };

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % total);
      setAnimationKey((k) => k + 1);
    }, SLIDE_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, total]);

  const r = REVIEWS[index];

  return (
    <section
      className="relative overflow-hidden section-padding"
      style={{ backgroundColor: "var(--surface)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <FadeIn className="container-custom relative z-10">
        <div className="relative mx-auto max-w-5xl py-10">
          {/* ════ DECORATIVE QUOTE MARK (TOP CENTER) ════ */}
          <div className="flex justify-center mb-10">
            <span
              aria-hidden="true"
              className="testimonial-quote-mark select-none leading-none"
              style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: "48px",
                color: "var(--accent)",
                fontWeight: 400,
              }}
            >
              &ldquo;
            </span>
          </div>

          {/* ════ CLIPPED TRACK: only ONE slide visible at a time ════ */}
          <div className="relative overflow-hidden">
            <div
              key={animationKey}
              className="testimonial-slide-enter text-center"
            >
              {/* ─── REVIEW TEXT (center) ─── */}
              <blockquote
                className="mx-auto max-w-3xl leading-[1.7] text-[#e5cfbd] md:leading-[1.85]"
                style={{
                  fontFamily: '"Montserrat", sans-serif',
                  fontSize: "clamp(1.05rem, 1.8vw, 1.45rem)",
                }}
              >
                {r.text}
              </blockquote>

              {/* ─── SPACER ─── */}
              <div className="mt-12 md:mt-14" />

              {/* ─── STARS (below text, centered) ─── */}
              <div className="flex justify-center">
                <Stars rating={r.rating} />
              </div>

              {/* ─── NAME (accent, centered) ─── */}
              <div
                className="mt-6"
                style={{
                  fontFamily: '"Playfair Display", serif',
                  color: "var(--accent)",
                  fontSize: "22px",
                  fontWeight: 500,
                  lineHeight: "1.3em",
                }}
              >
                {r.name}
              </div>

              {/* ─── LABEL (muted, below name) ─── */}
              <div
                className="mt-2 text-sm text-muted"
                style={{ fontFamily: '"Montserrat", sans-serif' }}
              >
                {r.badge ? r.badge : "Happy Guest"}
                {typeof r.reviewsCount === "number" && (
                  <span className="opacity-70">
                    {" "}
                    · {r.reviewsCount} reviews
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
