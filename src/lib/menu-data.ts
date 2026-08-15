export type MenuItem = {
  name: string;
  description: string;
  price: string;
};

export const RECOMMENDED_ITEMS: MenuItem[] = [
  {
    name: "Chicken Momos",
    description: "Steamed dumplings with spicy chutney",
    price: "₹249",
  },
  {
    name: "Fish Fingers",
    description: "Crispy golden fish with tartar sauce",
    price: "₹349",
  },
  {
    name: "Grilled Chicken Sizzler",
    description: "Sizzling platter with veggies & rice",
    price: "₹499",
  },
  {
    name: "Creamy Pasta",
    description: "Rich Alfredo with herbs & parmesan",
    price: "₹399",
  },
  {
    name: "Spicy Chicken Wings",
    description: "Traditional Asian recipe, dark glaze",
    price: "₹329",
  },
  {
    name: "Paneer Tikka",
    description: "Marinated cottage cheese, tandoor cooked",
    price: "₹299",
  },
];

export const MENU_CATEGORIES = {
  starter: {
    title: "STARTER",
    items: [
      { name: "Chicken Momos", description: "Steamed with spicy chutney", price: "₹249" },
      { name: "Fish Fingers", description: "Crispy golden with tartar", price: "₹349" },
      { name: "Paneer Tikka", description: "Tandoor marinated cottage cheese", price: "₹299" },
      { name: "Spring Rolls", description: "Crispy veggie rolls", price: "₹199" },
    ],
  },
  mainCourse: {
    title: "MAIN COURSE",
    items: [
      { name: "Grilled Chicken Sizzler", description: "With veggies & rice", price: "₹499" },
      { name: "Creamy Pasta", description: "Alfredo with herbs", price: "₹399" },
      { name: "Butter Chicken", description: "Rich tomato gravy", price: "₹449" },
      { name: "Veg Biryani", description: "Aromatic basmati rice", price: "₹349" },
    ],
  },
  dessert: {
    title: "DESSERT",
    items: [
      { name: "Chocolate Brownie", description: "Warm with ice cream", price: "₹199" },
      { name: "Gulab Jamun", description: "Classic Indian sweet", price: "₹149" },
      { name: "Cheesecake", description: "New York style slice", price: "₹249" },
      { name: "Ice Cream Sundae", description: "Mixed flavours", price: "₹179" },
    ],
  },
  drinks: {
    title: "DRINKS",
    items: [
      { name: "Classic Mojito", description: "Fresh mint & lime", price: "₹299" },
      { name: "Whisky Sour", description: "Smooth & tangy", price: "₹399" },
      { name: "Virgin Colada", description: "Tropical non-alcoholic", price: "₹199" },
      { name: "Fresh Lime Soda", description: "Sweet or salted", price: "₹99" },
    ],
  },
} as const;

export const HOME_MENU_ITEMS = {
  lunch: [
    { name: "Chicken Sizzler", description: "Grilled with vegetables", price: "₹499" },
    { name: "Veg Pasta", description: "Creamy Alfredo sauce", price: "₹349" },
    { name: "Fish & Chips", description: "Crispy battered fish", price: "₹399" },
  ],
  dinner: [
    { name: "Butter Chicken", description: "Rich tomato gravy", price: "₹449" },
    { name: "Paneer Lababdar", description: "Creamy tomato curry", price: "₹379" },
    { name: "Grilled Steak", description: "With herb butter", price: "₹599" },
  ],
} as const;
