"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import ReservationCTA from "@/components/ui/ReservationCTA";
import MenuItemRow from "@/components/ui/MenuItemRow";
import Button from "@/components/ui/Button";
import { IMAGES } from "@/lib/images";
import { RECOMMENDED_ITEMS, MENU_CATEGORIES } from "@/lib/menu-data";
import { getMenuItems } from "@/lib/admin-store";

type MenuCardItem = { name: string; description: string; price: string };
type CategoryMap = Record<string, { title: string; items: MenuCardItem[] }>;

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuCardItem[]>([...RECOMMENDED_ITEMS]);
  const [categoryMap, setCategoryMap] = useState<CategoryMap>({
    starter: { title: MENU_CATEGORIES.starter.title, items: [...MENU_CATEGORIES.starter.items] },
    mainCourse: { title: MENU_CATEGORIES.mainCourse.title, items: [...MENU_CATEGORIES.mainCourse.items] },
    dessert: { title: MENU_CATEGORIES.dessert.title, items: [...MENU_CATEGORIES.dessert.items] },
    drinks: { title: MENU_CATEGORIES.drinks.title, items: [...MENU_CATEGORIES.drinks.items] },
  });

  useEffect(() => {
    const savedItems = getMenuItems();
    if (savedItems.length > 0) {
      const featured = savedItems.filter((item) => item.available && item.featured).slice(0, 3);
      const categoryGroups: CategoryMap = {
        starter: {
          title: "STARTER",
          items: savedItems.filter((item) => item.category === "starters" && item.available).map((item) => ({ name: item.name, description: item.description, price: `₹${item.price}` })),
        },
        mainCourse: {
          title: "MAIN COURSE",
          items: savedItems.filter((item) => item.category === "mains" && item.available).map((item) => ({ name: item.name, description: item.description, price: `₹${item.price}` })),
        },
        dessert: {
          title: "DESSERT",
          items: savedItems.filter((item) => item.category === "desserts" && item.available).map((item) => ({ name: item.name, description: item.description, price: `₹${item.price}` })),
        },
        drinks: {
          title: "DRINKS",
          items: savedItems.filter((item) => item.category === "drinks" && item.available).map((item) => ({ name: item.name, description: item.description, price: `₹${item.price}` })),
        },
      };

      setMenuItems(
        featured.length > 0
          ? featured.map((item) => ({ name: item.name, description: item.description, price: `₹${item.price}` }))
          : [...RECOMMENDED_ITEMS]
      );

      setCategoryMap(categoryGroups);
    }
  }, []);

  return (
    <>
      <PageHero title="Our Menu" image={IMAGES.menuHero} />

      <section className="section-padding">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden">
            <Image src={IMAGES.mainCourse} alt="Weekly special" fill className="object-cover" />
          </div>
          <div>
            <p className="mb-2 text-[10px] tracking-[0.32em] text-accent/90 uppercase font-medium">This Week Special</p>
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">Grilled Chicken Sizzler With Spices</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Our signature sizzler — tender grilled chicken served on a hot plate with fresh vegetables, aromatic spices, and a side of rice.
            </p>
            <div className="mt-8">
              <Button href="/reservation" size="sm">Read More</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface section-padding">
        <div className="container-custom">
          <h2 className="mb-12 text-center font-serif text-3xl text-foreground md:text-4xl">We Recommend</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((item) => (
              <div key={item.name}>
                <div className="relative mb-4 aspect-[4/3] overflow-hidden">
                  <Image src={IMAGES.mainCourse} alt={item.name} fill className="object-cover transition-transform duration-500 hover:scale-105" />
                </div>
                <MenuItemRow {...item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative h-[300px]">
        <Image src={IMAGES.starter} alt="Menu divider" fill className="object-cover" />
        <div className="overlay-dark absolute inset-0" />
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <h2 className="mb-12 text-center font-serif text-3xl text-foreground md:text-4xl">Other Exciting Menu</h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(categoryMap).map(([key, category]) => (
              <div key={key} id={key === "mainCourse" ? "main-course" : key}>
                <h3 className="menu-category-label mb-6">{category.title}</h3>
                {category.items.length > 0 ? category.items.map((item) => <MenuItemRow key={item.name} {...item} />) : (
                  <div className="text-sm text-muted">No items currently available.</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReservationCTA />
    </>
  );
}
