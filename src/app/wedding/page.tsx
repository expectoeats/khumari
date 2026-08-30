import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ReservationCTA from "@/components/ui/ReservationCTA";
import FadeIn from "@/components/ui/FadeIn";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { Check, Phone } from "lucide-react";

export const metadata = {
  title: `Wedding & Celebrations | ${SITE.fullName}`,
  description:
    "Host your dream wedding reception, cocktail party, or pre-wedding celebration at Khumari Terrace Bar & Lounge, Indirapuram's premier rooftop venue.",
};

const packages = [
  {
    title: "Cocktail Party",
    tagline: "An evening of elegance & cocktails",
    image: IMAGES.drinks,
    description:
      "Raise a toast to life's finest moments. Our curated cocktail packages blend handcrafted drinks, premium spirits, and a stunning terrace backdrop to create an unforgettable cocktail celebration. Perfect for pre-wedding get-togethers, corporate socials, and birthday bashes.",
    includes: [
      "Dedicated bar setup with signature cocktails & mocktails",
      "Customised welcome drinks for guests",
      "Canapes & finger-food platters",
      "Ambient lighting & décor",
      "Dedicated event coordinator",
      "Capacity: up to 120 guests",
    ],
    cta: "Plan a Cocktail Party",
    reservationType: "cocktail-party",
  },
  {
    title: "Pre-Wedding Celebration",
    tagline: "Celebrate the journey before the big day",
    image: IMAGES.reservation,
    description:
      "From engagement parties and sangeet nights to bachelorette dinners and mehendi evenings — Khumari's terrace provides the perfect rooftop stage for every pre-wedding celebration. Breathtaking views, personalised décor, and bespoke menus tailored to your love story.",
    includes: [
      "Private terrace or semi-private area",
      "Customised floral & thematic décor",
      "Special pre-wedding menu (veg & non-veg)",
      "Live DJ / music options",
      "Photo-worthy backdrops & setups",
      "Capacity: up to 200 guests",
    ],
    cta: "Plan a Pre-Wedding Event",
    reservationType: "pre-wedding",
  },
  {
    title: "Wedding Reception",
    tagline: "Your happily-ever-after, beautifully hosted",
    image: IMAGES.about,
    description:
      "Celebrate the union of two souls at Khumari's grand terrace. Our experienced events team ensures every detail — from a lavish buffet spread and signature cocktail bar to décor and entertainment — is handled with care, so you can focus on cherishing the moment.",
    includes: [
      "Exclusive venue buyout options",
      "Luxury buffet with live counters",
      "Premium bar with cocktail & mocktail menu",
      "Event photographer coordination support",
      "Personalised wedding cake coordination",
      "Capacity: up to 300 guests",
    ],
    cta: "Plan Your Reception",
    reservationType: "wedding-reception",
  },
];

const faqs = [
  {
    q: "How early should I book for a wedding or event?",
    a: "We recommend booking at least 4–8 weeks in advance to secure your preferred date, especially for weekends.",
  },
  {
    q: "Can I bring my own decorator?",
    a: "Yes, you may bring an external decorator. Our team will coordinate with them to ensure smooth setup.",
  },
  {
    q: "Is outside catering allowed?",
    a: "We offer an exclusive in-house menu. Outside catering is not permitted, but our culinary team will work with you to create a bespoke menu.",
  },
  {
    q: "Do you offer a site visit?",
    a: "Absolutely. Please call or WhatsApp us to schedule a complimentary site visit.",
  },
];

export default function WeddingPage() {
  return (
    <>
      <PageHero
        title="Wedding & Celebrations"
        image={IMAGES.pageHero}
        subtitle="Indirapuram's most loved rooftop venue for cocktail parties, pre-wedding celebrations & wedding receptions"
      />

      {/* Intro */}
      <section className="section-padding">
        <div className="container-custom max-w-3xl text-center">
          <FadeIn>
            <p className="text-[11px] tracking-[0.22em] text-accent uppercase mb-3">
              Your Special Day
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground leading-snug">
              Celebrate Every Milestone at Khumari
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Whether it's a romantic pre-wedding dinner, a vibrant cocktail
              evening, or an elegant reception — Khumari's terrace lounge
              transforms your vision into a cherished memory. With a panoramic
              open-air setting, personalised menus, and a dedicated events
              team, we take care of every detail.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Packages */}
      <section className="section-padding border-t border-border">
        <div className="container-custom space-y-20">
          {packages.map((pkg, i) => (
            <FadeIn key={pkg.title}>
              <div
                className={`grid gap-10 items-center lg:grid-cols-2 ${
                  i % 2 !== 0 ? "lg:[direction:rtl]" : ""
                }`}
              >
                {/* Image */}
                <div
                  className={`relative aspect-[4/3] overflow-hidden ${
                    i % 2 !== 0 ? "lg:[direction:ltr]" : ""
                  }`}
                >
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className={i % 2 !== 0 ? "lg:[direction:ltr]" : ""}>
                  <p className="text-[10px] tracking-[0.22em] text-accent uppercase mb-2">
                    {pkg.tagline}
                  </p>
                  <h3 className="font-serif text-2xl md:text-3xl text-foreground">
                    {pkg.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {pkg.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                        <Check size={14} className="mt-0.5 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href={`/reservation?type=${pkg.reservationType}`}
                      className="inline-flex h-11 items-center gap-2 border border-accent px-6 text-[12px] tracking-[0.18em] uppercase text-accent transition-colors hover:bg-accent hover:text-background"
                    >
                      {pkg.cta}
                    </Link>
                    <a
                      href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                        `Hi, I'm interested in booking a ${pkg.title} at Khumari. Please share more details.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 px-6 text-[12px] tracking-[0.18em] uppercase text-muted transition-colors hover:text-accent"
                    >
                      <Phone size={13} /> WhatsApp Us
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding border-t border-border">
        <div className="container-custom max-w-2xl">
          <FadeIn>
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.q} className="border-b border-border pb-6">
                  <h4 className="text-sm font-medium text-foreground/90">{faq.q}</h4>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <ReservationCTA />
    </>
  );
}
