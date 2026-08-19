"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { HOME_MENU_ITEMS } from "@/lib/menu-data";
import { getMenuItems } from "@/lib/admin-store";
import MenuItemRow from "@/components/ui/MenuItemRow";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";

type MenuCardItem = { name: string; description: string; price: string };

export default function MenuSection() {
  const [menuItems, setMenuItems] = useState<{ lunch: MenuCardItem[]; dinner: MenuCardItem[] }>({
    lunch: [...HOME_MENU_ITEMS.lunch],
    dinner: [...HOME_MENU_ITEMS.dinner],
  });

  useEffect(() => {
    const items = getMenuItems();
    if (items.length > 0) {
      const lunch = items.filter((item) => item.available).slice(0, 3);
      const dinner = items.filter((item) => item.available).slice(3, 6);
      setMenuItems({
        lunch: lunch.map((item) => ({
          name: item.name,
          description: item.description,
          price: `₹${item.price}`,
        })),
        dinner: dinner.map((item) => ({
          name: item.name,
          description: item.description,
          price: `₹${item.price}`,
        })),
      });
    }
  }, []);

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
              <p className="mb-2 text-[14px] tracking-[0.32em] text-accent/90 uppercase font-medium">Our Menus</p>
              <h2 className="font-serif text-3xl lg:text-5xl text-foreground md:text-4xl">
                Special Menus From Our Chefs
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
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
              <h3 className="menu-category-label mb-6">Today&apos;s Lunch</h3>
              {menuItems.lunch.map((item) => (
                <MenuItemRow key={item.name} {...item} />
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={250}>
            <div>
              <h3 className="menu-category-label mb-6">Today&apos;s Dinner</h3>
              {menuItems.dinner.map((item) => (
                <MenuItemRow key={item.name} {...item} />
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn className="mt-12 text-center" delay={300}>
          <Button href="/menu" size="lg">Full Menu</Button>
        </FadeIn>
      </div>
    </section>
  );
}
