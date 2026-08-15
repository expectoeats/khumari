import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { HOME_MENU_ITEMS } from "@/lib/menu-data";
import MenuItemRow from "@/components/ui/MenuItemRow";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";

export default function MenuSection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn direction="left">
            <div className="relative aspect-square overflow-hidden">
              <Image src={IMAGES.starter} alt="Special menus" fill className="object-cover" />
            </div>
          </FadeIn>
          <FadeIn delay={150} direction="right">
            <div>
              <p className="mb-2 text-[10px] tracking-[0.32em] text-accent/90 uppercase font-medium">Our Menus</p>
              <h2 className="font-sans text-3xl text-foreground md:text-4xl">
                Special Menus From Our Chefs
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                From spicy chicken wings and creamy pasta to refreshing cocktails
                and decadent desserts — discover flavours crafted for every mood
                at Khumari.
              </p>
            </div>
          </FadeIn>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <FadeIn delay={100}>
            <div>
              <h3 className="mb-6 text-[10px] font-semibold tracking-[0.32em] text-accent/90 uppercase">
                Today&apos;s Lunch
              </h3>
              {HOME_MENU_ITEMS.lunch.map((item) => (
                <MenuItemRow key={item.name} {...item} />
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={250}>
            <div>
              <h3 className="mb-6 text-[10px] font-semibold tracking-[0.32em] text-accent/90 uppercase">
                Today&apos;s Dinner
              </h3>
              {HOME_MENU_ITEMS.dinner.map((item) => (
                <MenuItemRow key={item.name} {...item} />
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn className="mt-12 text-center" delay={300}>
          <Button href="/menu" size="lg">
            Full Menu
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
