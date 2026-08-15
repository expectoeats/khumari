export const SITE = {
  name: "Khumari",
  tagline: "Terrace Bar & Lounge",
  fullName: "Khumari - Terrace Bar & Lounge",
  hindiName: "खुमारी - टैरेस बार & लाउंज",
  address:
    "3rd Floor, Eros Market Place, Niti Khand 3, Indirapuram, Ghaziabad, Uttar Pradesh",
  phone: "085888 55451",
  email: "reservation@khumarilounge.in",
  website: "https://khumarilounge.in",
  priceRange: "₹600 – ₹1,800",
  rating: 4.6,
  reviews: 78,
  description:
    "Experience vibrant terrace ambience, aesthetic interiors, and super delicious food at Khumari Terrace Bar & Lounge — Indirapuram's favourite spot for cocktails, celebrations, and unforgettable evenings.",
  shortDescription:
    "A vibrant terrace bar & lounge with aesthetic interiors, soothing ambience, and delicious food & cocktails.",
} as const;

export const HOURS = [
  { day: "Monday – Thursday", time: "12:00 PM – 1:00 AM" },
  { day: "Friday – Saturday", time: "12:00 PM – 1:00 AM" },
  { day: "Sunday", time: "12:00 PM – 1:00 AM" },
] as const;

export const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "MENU", href: "/menu" },
  {
    label: "PAGES",
    href: "#",
    children: [
      { label: "Gallery", href: "/gallery" },
      { label: "Events", href: "/events" },
      { label: "Our Chefs", href: "/our-chefs" },
      { label: "FAQ", href: "/faq" },
      { label: "Coming Soon", href: "/coming-soon" },
    ],
  },
  { label: "RESERVATION", href: "/reservation" },
  { label: "CONTACT", href: "/contact" },
] as const;

export const FOOTER_LINKS = {
  about: [
    { label: "About Us", href: "/about" },
    { label: "Service", href: "/about" },
    { label: "Our Chefs", href: "/our-chefs" },
    { label: "FAQ", href: "/faq" },
    { label: "Reservation", href: "/reservation" },
  ],
  menu: [
    { label: "All Menu", href: "/menu" },
    { label: "Starter", href: "/menu#starter" },
    { label: "Main Courses", href: "/menu#main-course" },
    { label: "Dessert", href: "/menu#dessert" },
    { label: "Drinks", href: "/menu#drinks" },
  ],
} as const;
