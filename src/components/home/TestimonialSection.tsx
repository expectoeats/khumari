import { Star } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

export default function TestimonialSection() {
  return (
    <section className="bg-surface section-padding">
      <FadeIn className="container-custom text-center">
        <span className="font-sans text-7xl leading-none text-accent/25 select-none">&ldquo;</span>
        <blockquote className="mx-auto -mt-2 max-w-3xl font-sans text-xl leading-[1.7] text-foreground/90 md:text-2xl lg:text-[1.75rem]">
          Amazing service, food is super tasty and staff is so cooperative.
          Beautiful terrace ambience with amazing vibes throughout the evening.
        </blockquote>
        <div className="mt-6 flex justify-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={15} className="fill-accent text-accent" />
          ))}
        </div>
        <p className="mt-5 text-xs font-semibold tracking-[0.2em] text-foreground/80 uppercase">
          Krish Gupta
        </p>
        <p className="mt-1 text-xs text-muted">Local Guide</p>
      </FadeIn>
    </section>
  );
}
