import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import ReservationCTA from "@/components/ui/ReservationCTA";
import MenuItemRow from "@/components/ui/MenuItemRow";
import Button from "@/components/ui/Button";
import { SITE } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { RECOMMENDED_ITEMS, MENU_CATEGORIES } from "@/lib/menu-data";

export const metadata = {
  title: `Our Menu | ${SITE.fullName}`,
};

export default function MenuPage() {
  return (
    <>
      <PageHero title="Our Menu" image={IMAGES.menuHero} />

      {/* Weekly Special */}
      <section className="section-padding">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden">
            <Image src={IMAGES.mainCourse} alt="Weekly special" fill className="object-cover" />
          </div>
          <div>
            <p className="mb-2 text-[10px] tracking-[0.32em] text-accent/90 uppercase font-medium">This Week Special</p>
            <h2 className="font-sans text-3xl text-foreground md:text-4xl">Grilled Chicken Sizzler With Spices</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Our signature sizzler — tender grilled chicken served on a hot plate
              with fresh vegetables, aromatic spices, and a side of rice. A guest
              favourite at Khumari Terrace Bar & Lounge.
            </p>
            <div className="mt-8">
              <Button href="/reservation" size="sm">Read More</Button>
            </div>
          </div>
        </div>
      </section>

      {/* We Recommend */}
      <section className="bg-surface section-padding">
        <div className="container-custom">
          <h2 className="mb-12 text-center font-sans text-3xl text-foreground md:text-4xl">We Recommend</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {RECOMMENDED_ITEMS.map((item) => (
              <div key={item.name}>
                <div className="relative mb-4 aspect-[4/3] overflow-hidden">
                  <Image
                    src={IMAGES.mainCourse}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <MenuItemRow {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider Image */}
      <div className="relative h-[300px]">
        <Image src={IMAGES.starter} alt="Menu divider" fill className="object-cover" />
        <div className="overlay-dark absolute inset-0" />
      </div>

      {/* Categories */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="mb-12 text-center font-sans text-3xl text-foreground md:text-4xl">Other Exciting Menu</h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(MENU_CATEGORIES).map(([key, category]) => (
              <div key={key} id={key === "mainCourse" ? "main-course" : key}>
                <h3 className="mb-6 text-[10px] font-semibold tracking-[0.32em] text-accent/90 uppercase">
                  {category.title}
                </h3>
                {category.items.map((item) => (
                  <MenuItemRow key={item.name} {...item} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReservationCTA />
    </>
  );
}
