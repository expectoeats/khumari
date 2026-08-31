export const SITE = {
  name: "Khumari",
  tagline: "Terrace Bar & Lounge",
  fullName: "Khumari - Terrace Bar & Lounge",
  hindiName: "खुमारी - टैरेस बार & लाउंज",
  address:
    "3rd Floor, J9WG+R23 Eros Market Place, Niti Khand 3, Indirapuram, Ghaziabad, Uttar Pradesh 201010",
  phone: "+91 85888 55457",
  whatsapp: "918588855457", // E.164 without + for wa.me links
  googleMapsUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.764!2d77.3752269!3d28.6468219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5b9a25c29e5%3A0xf1c8f0dc43f2e98!2sKhumari%2C%203rd%20Floor%2C%20J9WG%2BR23%20Eros%20Market%20Place%2C%20Niti%20Khand%203%2C%20Indirapuram%2C%20Ghaziabad%2C%20Uttar%20Pradesh%20201010!5e0!3m2!1sen!2sin!4v1693000000000!5m2!1sen!2sin",
  googleMapsLink:
    "https://www.google.com/maps/search/Khumari+3rd+Floor+J9WG%2BR23+Eros+Market+Place+Niti+Khand+3+Indirapuram+Ghaziabad+Uttar+Pradesh+201010/@28.6468219,77.3752269,17z",
  email: "reservation@khumarilounge.in",
  website: "https://khumarilounge.in",
  swiggy: "https://www.swiggy.com/",   // update with actual restaurant link
  zomato: "https://www.zomato.com/",  // update with actual restaurant link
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
      { label: "Wedding & Celebrations", href: "/wedding" },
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
    { label: "Wedding & Celebrations", href: "/wedding" },
  ],
  menu: [
    { label: "All Menu", href: "/menu" },
    { label: "Starter", href: "/menu#starter" },
    { label: "Main Courses", href: "/menu#main-course" },
    { label: "Dessert", href: "/menu#dessert" },
    { label: "Drinks", href: "/menu#drinks" },
  ],
} as const;
