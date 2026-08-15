import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ReservationCTA from "@/components/ui/ReservationCTA";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export const metadata = {
  title: `Our Chefs | ${SITE.fullName}`,
};

const chefs = [
  {
    name: "Chef Rajesh Kumar",
    title: "Culinary Director",
    image: IMAGES.mainCourse,
    description:
      "With over 15 years of experience in North Indian and continental cuisine, Chef Rajesh brings bold flavours and creative plating to every Khumari dish.",
    phone: SITE.phone,
    email: SITE.email,
    reverse: false,
  },
  {
    name: "Chef Priya Sharma",
    title: "Head Pastry Chef",
    image: IMAGES.dessert,
    description:
      "Specializing in desserts and fusion cuisine, Chef Priya crafts the sweet endings and innovative starters that keep our guests coming back.",
    phone: SITE.phone,
    email: SITE.email,
    reverse: true,
  },
  {
    name: "Chef Amit Verma",
    title: "Grill & Bar Specialist",
    image: IMAGES.drinks,
    description:
      "From sizzlers to signature cocktails, Chef Amit ensures every plate and pour meets Khumari's high standards of taste and presentation.",
    phone: SITE.phone,
    email: SITE.email,
    reverse: false,
  },
];

export default function OurChefsPage() {
  return (
    <>
      <PageHero title="Our Chefs" image={IMAGES.pageHero} />
      <section className="section-padding">
        <div className="container-custom mb-16 text-center">
          <p className="mb-2 text-[10px] tracking-[0.32em] text-accent/90 uppercase font-medium">Our Chefs</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Meet Our Professional Chefs</h2>
        </div>
        <div className="container-custom space-y-20">
          {chefs.map((chef) => (
            <div
              key={chef.name}
              className={`grid items-center gap-10 lg:grid-cols-2 ${chef.reverse ? "lg:[direction:rtl]" : ""}`}
            >
              <div className={`relative aspect-[3/4] max-w-md overflow-hidden ${chef.reverse ? "lg:[direction:ltr] lg:justify-self-end" : ""}`}>
                <Image src={chef.image} alt={chef.name} fill className="object-cover" />
              </div>
              <div className={chef.reverse ? "lg:[direction:ltr]" : ""}>
                <h3 className="font-serif text-3xl text-foreground">{chef.name}</h3>
                <p className="mt-1.5 text-sm text-accent">{chef.title}</p>
                <p className="mt-6 text-sm leading-relaxed text-muted">{chef.description}</p>
                <div className="mt-6 flex flex-col gap-2.5 text-sm text-muted">
                  <span className="flex items-center gap-2">
                    <Phone size={14} className="text-accent" /> {chef.phone}
                  </span>
                  <span className="flex items-center gap-2">
                    <Mail size={14} className="text-accent" /> {chef.email}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
