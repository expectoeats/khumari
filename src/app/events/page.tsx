import Image from "next/image";
import { Clock, Tag } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ReservationCTA from "@/components/ui/ReservationCTA";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export const metadata = {
  title: `Events | ${SITE.fullName}`,
};

const events = [
  {
    title: "Pre-Holi Celebration",
    date: "Seasonal Event",
    price: "Free Entry",
    image: IMAGES.hero,
    description:
      "Join us for vibrant Holi celebrations with live music, festive décor, and special menu items at Khumari Terrace.",
  },
  {
    title: "Cocktail Night",
    date: "Every Friday, 7 PM",
    price: "₹599",
    image: IMAGES.drinks,
    description:
      "Enjoy handcrafted cocktails and mocktails with terrace views. Perfect for weekend evenings with friends.",
  },
  {
    title: "Live Music Evening",
    date: "Every Saturday, 8 PM",
    price: "Free",
    image: IMAGES.reservation,
    description:
      "Unwind with live performances, great food, and the best terrace ambience in Indirapuram.",
  },
];

export default function EventsPage() {
  return (
    <>
      <PageHero title="Events" image={IMAGES.pageHero} />
      <section className="section-padding">
        <div className="container-custom grid gap-8 md:grid-cols-3">
          {events.map((event) => (
            <article key={event.title} className="group">
              <div className="relative mb-5 aspect-[4/3] overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-xl text-foreground/90">{event.title}</h3>
              <div className="mt-2.5 flex gap-4 text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <Clock size={11} className="text-accent" />
                  {event.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Tag size={11} className="text-accent" />
                  {event.price}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{event.description}</p>
            </article>
          ))}
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
