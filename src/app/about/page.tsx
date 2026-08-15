import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import ReservationCTA from "@/components/ui/ReservationCTA";
import Button from "@/components/ui/Button";
import { SITE, HOURS } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export const metadata = {
  title: `About Us | ${SITE.fullName}`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" image={IMAGES.about} />
      <section className="section-padding">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={IMAGES.about} alt="About Khumari" fill className="object-cover" />
          </div>
          <div>
            <p className="mb-2 text-[10px] tracking-[0.32em] text-accent/90 uppercase font-medium">Discover</p>
            <h2 className="font-serif text-4xl text-foreground">About {SITE.name}</h2>
            <p className="mt-6 text-sm leading-relaxed text-muted">{SITE.description}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Women-owned and proudly serving Indirapuram, Khumari is known for its
              aesthetic interiors, vibrant terrace vibes, and a menu loved by locals
              and visitors alike. Price range: {SITE.priceRange} per person.
            </p>
            <div className="mt-8">
              <Button href="/menu" variant="outline">View Menu</Button>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-surface section-padding">
        <div className="container-custom max-w-xl mx-auto">
          <h3 className="mb-8 text-center font-serif text-3xl text-foreground">Opening Hours</h3>
          <ul className="space-y-4">
            {HOURS.map((item) => (
              <li key={item.day} className="flex justify-between border-b border-border pb-3 text-sm">
                <span className="text-muted">{item.day}</span>
                <span className="text-foreground/85">{item.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
