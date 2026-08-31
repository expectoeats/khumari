import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import ReservationForm from "@/components/forms/ReservationForm";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export const metadata = {
  title: `Reservation | ${SITE.fullName}`,
};

const GOLD = "#E4C590";

const policyItems = [
  {
    title: "Dress Code",
    description: "Smart Casual / Party Wear. We recommend polished, evening-ready looks for the terrace experience.",
  },
  {
    title: "Grace Period",
    description: "Your table is held for 15 minutes past the reserved time. We appreciate your timely arrival.",
  },
  {
    title: "Large Groups",
    description: `For parties larger than 10 guests, please contact our VIP Host directly at ${SITE.phone}.`,
  },
];

const socialShots = [
  "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80",
];

type Props = { searchParams: Promise<{ type?: string }> };

export default async function ReservationPage({ searchParams }: Props) {
  const { type } = await searchParams;

  return (
    <main className="reservation-page min-h-screen bg-background text-foreground">
      <PageHero title="Reservation" image={IMAGES.reservation} />

      <section className="relative overflow-hidden bg-surface">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[500px]">
            <Image
              src={IMAGES.reservation}
              alt=""
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="flex flex-col justify-center px-4 py-16 md:px-8 lg:px-16 lg:py-0">
            <p className="mb-4 text-[10px] uppercase tracking-[0.5em] text-accent">The Experience</p>
            <h2 className="font-serif text-4xl leading-[1.1] text-foreground md:text-5xl">
              Dine beneath
              <br />
              <span style={{ color: GOLD }}>open skies</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              Perched above Indirapuram, Khumari blends aesthetic interiors, curated cocktails, and live rhythms into
              one unforgettable terrace. Every visit feels like occasion.
            </p>
            <div className="mt-10 space-y-5">
              {[
                { label: "Terrace", desc: "Open-air rooftop with city views" },
                { label: "Mixology", desc: "Handcrafted cocktails & live DJ sets" },
                { label: "Catering", desc: "Private events & celebrations" },
              ].map((item, i) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="mt-0.5 shrink-0 text-[10px] tracking-[0.3em] text-accent">0{i + 1}</span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="reservation-form" className="reservation-booking-section py-20 md:py-28">
        <div className="container-custom px-4 md:px-8">
          <div className="mb-14 text-center">
            <p className="mb-4 text-[10px] uppercase tracking-[0.5em] text-accent">Table Booking</p>
            <h2 className="font-serif text-4xl text-foreground md:text-5xl">Reserve Your Experience</h2>
            {type && (
              <p className="mt-3 text-sm" style={{ color: GOLD }}>
                Enquiry for: <span className="font-medium capitalize">{type.replace(/-/g, " ")}</span>
              </p>
            )}
          </div>

          <div className="mx-auto max-w-2xl">
            <ReservationForm defaultOccasion={type} />
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="container-custom mx-auto max-w-3xl px-4 md:px-8">
          <div className="mb-10 text-center">
            <p className="mb-2 text-[10px] uppercase tracking-[0.5em] text-accent">Know Before You Go</p>
            <h3 className="font-serif text-3xl text-foreground">Reservation Policy</h3>
          </div>
          <div className="space-y-1">
            {policyItems.map((item, i) => (
              <details
                key={item.title}
                open={i === 0}
                className="group rounded-xl border border-border px-6 py-5"
                style={{ background: "var(--form-card-bg)" }}
              >
                <summary className="cursor-pointer list-none text-sm font-medium text-muted marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-foreground">{item.title}</span>
                    <span className="text-xl transition-transform duration-200 group-open:rotate-45" style={{ color: GOLD }}>
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="container-custom px-4 md:px-8">
          <div className="mb-8 text-center">
            <p className="mb-2 text-[10px] uppercase tracking-[0.5em] text-accent">Instagram</p>
            <h3 className="font-serif text-3xl text-foreground">
              Follow{" "}
              <a
                href="https://www.instagram.com/khumariterraceandbar/?hl=en"
                target="_blank"
                rel="noreferrer"
                className="underline-offset-4 hover:underline"
                style={{ color: GOLD }}
              >
                @khumari.lounge
              </a>
            </h3>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {socialShots.slice(0, 6).map((shot, index) => (
              <a
                key={shot}
                href="https://www.instagram.com/khumariterraceandbar/?hl=en"
                target="_blank"
                rel="noreferrer"
                className="group relative block aspect-square overflow-hidden"
              >
                <Image
                  src={shot}
                  alt={`Khumari ${index + 1}`}
                  fill
                  loading="eager"
                  sizes="(min-width: 1280px) 16vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
