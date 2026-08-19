import ReservationForm from "@/components/forms/ReservationForm";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

const highlights = [
  {
    icon: "✦",
    title: "Outdoor Terrace Lounge",
    description:
      "Panoramic skyline views with cozy cabana seating for intimate evenings.",
  },
  {
    icon: "◌",
    title: "Gourmet & Craft Cocktails",
    description:
      "Curated signatures, chef specials, and elevated pairings for every mood.",
  },
  {
    icon: "♫",
    title: "Live Acoustic & DJ Nights",
    description:
      "Premium weekend energy with music, lounge vibes, and unforgettable nights.",
  },
];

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
    description: "For parties larger than 10 guests, please contact our VIP Host directly at +91-8588855451.",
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

export const metadata = {
  title: `Reservation | ${SITE.fullName}`,
};

export default function ReservationPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMAGES.reservation}
            alt="Terrace lounge reservation backdrop"
            className="h-full w-full object-cover opacity-70"
          />
        </div>
        <div className="overlay-dark absolute inset-0" />

        <div className="container-custom relative z-10 flex min-h-[80vh] items-center">
          <div className="max-w-2xl py-20 md:py-28">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.44em] text-accent">
              Premium terrace experience
            </p>
            <h1 className="font-serif text-5xl leading-none text-white md:text-7xl">
              Experience High-Altitude Dining & Nightlife
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/80 md:text-lg">
              Reserve your spot for curated mixology, live music, and unforgettable terrace vibes.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#reservation-form"
                className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors duration-300 hover:bg-accent-hover"
              >
                Reserve Your Table
              </a>
              <span className="text-xs uppercase tracking-[0.24em] text-white/65">
                Open daily · 12:00 PM – 1:00 AM
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pb-8">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-[28px] border border-border/80 bg-surface/60 p-7 shadow-[0_30px_80px_rgba(0,0,0,0.2)] backdrop-blur-sm"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-xl text-accent">
                  {item.icon}
                </div>
                <h3 className="font-serif text-2xl text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reservation-form" className="section-padding pt-0">
        <div className="container-custom">
          <ReservationForm />
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl rounded-[30px] border border-border/80 bg-surface/50 p-6 md:p-8">
            <div className="mb-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.36em] text-accent">
                Guest Information
              </p>
              <h3 className="mt-3 font-serif text-3xl md:text-4xl">Reservation Guidelines & Policy</h3>
            </div>

            <div className="space-y-3">
              {policyItems.map((item, index) => (
                <details
                  key={item.title}
                  open={index === 0}
                  className="group rounded-2xl border border-border/80 bg-background/50 px-5 py-4"
                >
                  <summary className="cursor-pointer list-none text-base font-medium text-foreground marker:hidden">
                    <span className="flex items-center justify-between gap-4">
                      <span>{item.title}</span>
                      <span className="text-xl text-accent transition-transform duration-200 group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.36em] text-accent">
              Instagram
            </p>
            <h3 className="mt-3 font-serif text-3xl text-foreground md:text-5xl">
              Follow us @
              <a
                href="https://www.instagram.com/khumariterraceandbar/?hl=en"
                target="_blank"
                rel="noreferrer"
                className="text-accent underline-offset-4 hover:underline"
              >
                khumari.lounge
              </a>{" "}
              for lounge moments, events & weekend line-ups.
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-muted">
              This section is linked to the official Instagram profile; for exact post-level assets, the original media can be swapped in directly from the brand feed.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {socialShots.map((shot, index) => (
              <a
                key={`${shot}-${index}`}
                href="https://www.instagram.com/khumariterraceandbar/?hl=en"
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-[22px] border border-border/80 bg-surface/60"
              >
                <img
                  src={shot}
                  alt={`Khumari lounge moment ${index + 1}`}
                  className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
