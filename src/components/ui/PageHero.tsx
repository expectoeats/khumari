import Image from "next/image";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  image: string;
  subtitle?: string;
  className?: string;
};

export default function PageHero({ title, image, subtitle, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative flex h-[46vh] min-h-[280px] flex-col items-center justify-center overflow-hidden",
        className
      )}
    >
      <Image
        src={image}
        alt={title}
        fill
        priority
        className="object-cover"
        style={{ opacity: 0.55 }}
      />
      {/* Dark overlay — always ensures title readability over image */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.50) 0%, rgba(0,0,0,0.65) 65%, rgba(0,0,0,0.80) 100%)",
        }}
      />
      {/* Bottom fade — uses CSS var to blend into current theme bg */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28" />

      <h1 className="relative z-10 font-serif text-4xl tracking-wide text-white drop-shadow-lg md:text-5xl lg:text-6xl">
        {title}
      </h1>
      {subtitle && (
        <p className="relative z-10 mt-4 max-w-xl px-4 text-center text-sm text-white/70 drop-shadow md:text-base">
          {subtitle}
        </p>
      )}
    </section>
  );
}
