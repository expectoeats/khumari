// ─── DEMO DATA for Admin Panel ───────────────────────────────────────────────
// Replace these with real MongoDB calls once the connection string is configured.

export type ReservationStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type MenuCategory = "starters" | "mains" | "desserts" | "drinks";
export type UserRole = "admin" | "manager" | "receptionist";
export type EnquiryStatus = "unread" | "read" | "resolved";
export type GalleryCategory = "food" | "ambience" | "events" | "team";
export type EventStatus = "published" | "draft" | "disabled";

// ─── RESERVATIONS ────────────────────────────────────────────────────────────
export interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  table: string;
  status: ReservationStatus;
  notes?: string;
  createdAt: string;
}

export const DEMO_RESERVATIONS: Reservation[] = [
  { id: "r1", name: "Priya Sharma", phone: "9876543210", email: "priya@example.com", date: "2026-08-18", time: "19:00", guests: 4, table: "T-3", status: "confirmed", notes: "Anniversary dinner", createdAt: "2026-08-15" },
  { id: "r2", name: "Arjun Mehta", phone: "9123456789", email: "arjun@example.com", date: "2026-08-18", time: "20:00", guests: 2, table: "T-7", status: "pending", createdAt: "2026-08-16" },
  { id: "r3", name: "Sunita Kapoor", phone: "9988776655", email: "sunita@example.com", date: "2026-08-17", time: "13:00", guests: 6, table: "T-1", status: "completed", createdAt: "2026-08-14" },
  { id: "r4", name: "Rahul Verma", phone: "9765432101", email: "rahul@example.com", date: "2026-08-17", time: "21:00", guests: 3, table: "T-5", status: "cancelled", notes: "Customer requested cancellation", createdAt: "2026-08-13" },
  { id: "r5", name: "Ananya Singh", phone: "9654321098", email: "ananya@example.com", date: "2026-08-19", time: "19:30", guests: 5, table: "T-2", status: "confirmed", createdAt: "2026-08-15" },
  { id: "r6", name: "Vikram Patel", phone: "9543210987", email: "vikram@example.com", date: "2026-08-19", time: "20:30", guests: 2, table: "T-8", status: "pending", createdAt: "2026-08-17" },
  { id: "r7", name: "Neha Gupta", phone: "9432109876", email: "neha@example.com", date: "2026-08-20", time: "19:00", guests: 4, table: "T-4", status: "confirmed", notes: "Birthday celebration", createdAt: "2026-08-16" },
  { id: "r8", name: "Amit Kumar", phone: "9321098765", email: "amit@example.com", date: "2026-08-20", time: "21:30", guests: 8, table: "T-6", status: "pending", createdAt: "2026-08-17" },
  { id: "r9", name: "Kavya Reddy", phone: "9210987654", email: "kavya@example.com", date: "2026-08-21", time: "18:30", guests: 2, table: "T-9", status: "confirmed", createdAt: "2026-08-16" },
  { id: "r10", name: "Rohan Joshi", phone: "9109876543", email: "rohan@example.com", date: "2026-08-21", time: "20:00", guests: 3, table: "T-10", status: "pending", createdAt: "2026-08-17" },
];

// ─── MENU ITEMS ──────────────────────────────────────────────────────────────
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  available: boolean;
  featured: boolean;
  imageUrl: string;
  createdAt: string;
}

export const DEMO_MENU_ITEMS: MenuItem[] = [
  { id: "m1", name: "Tandoori Mushroom", description: "Marinated mushrooms grilled in clay oven with spices", price: 280, category: "starters", available: true, featured: true, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400", createdAt: "2026-01-01" },
  { id: "m2", name: "Chicken Tikka", description: "Boneless chicken marinated in yogurt and spices", price: 350, category: "starters", available: true, featured: true, imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400", createdAt: "2026-01-01" },
  { id: "m3", name: "Paneer Tikka", description: "Cottage cheese cubes marinated and grilled", price: 320, category: "starters", available: true, featured: false, imageUrl: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400", createdAt: "2026-01-01" },
  { id: "m4", name: "Dal Makhani", description: "Slow-cooked black lentils with cream and butter", price: 290, category: "mains", available: true, featured: true, imageUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400", createdAt: "2026-01-01" },
  { id: "m5", name: "Butter Chicken", description: "Tender chicken in rich tomato-cream sauce", price: 420, category: "mains", available: true, featured: true, imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400", createdAt: "2026-01-01" },
  { id: "m6", name: "Rogan Josh", description: "Slow-braised lamb in aromatic Kashmiri spices", price: 480, category: "mains", available: false, featured: false, imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400", createdAt: "2026-01-01" },
  { id: "m7", name: "Biryani Khumari", description: "Signature aged basmati rice with saffron and slow-cooked meat", price: 520, category: "mains", available: true, featured: true, imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400", createdAt: "2026-01-01" },
  { id: "m8", name: "Gulab Jamun", description: "Soft milk dumplings soaked in rose syrup", price: 160, category: "desserts", available: true, featured: false, imageUrl: "https://images.unsplash.com/photo-1601303516534-bf4e2b9ff04f?w=400", createdAt: "2026-01-01" },
  { id: "m9", name: "Kulfi Falooda", description: "Traditional ice cream with vermicelli and rose water", price: 200, category: "desserts", available: true, featured: true, imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400", createdAt: "2026-01-01" },
  { id: "m10", name: "Mango Lassi", description: "Chilled yogurt drink blended with fresh mango", price: 120, category: "drinks", available: true, featured: false, imageUrl: "https://images.unsplash.com/photo-1571805529673-0f56b922b359?w=400", createdAt: "2026-01-01" },
  { id: "m11", name: "Khumari Special Mocktail", description: "House blend of pomegranate, mint, and lime", price: 180, category: "drinks", available: true, featured: true, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400", createdAt: "2026-01-01" },
  { id: "m12", name: "Masala Chai", description: "Spiced Indian tea with ginger and cardamom", price: 80, category: "drinks", available: true, featured: false, imageUrl: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400", createdAt: "2026-01-01" },
];

// ─── GALLERY ─────────────────────────────────────────────────────────────────
export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: GalleryCategory;
  featured: boolean;
  uploadedAt: string;
}

export const DEMO_GALLERY: GalleryImage[] = [
  { id: "g1", url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600", caption: "Elegant dining experience", category: "ambience", featured: true, uploadedAt: "2026-07-01" },
  { id: "g2", url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600", caption: "The main dining hall", category: "ambience", featured: true, uploadedAt: "2026-07-02" },
  { id: "g3", url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600", caption: "Signature Khumari dishes", category: "food", featured: false, uploadedAt: "2026-07-05" },
  { id: "g4", url: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600", caption: "Chef's special preparation", category: "food", featured: true, uploadedAt: "2026-07-08" },
  { id: "g5", url: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600", caption: "Private event setup", category: "events", featured: false, uploadedAt: "2026-07-10" },
  { id: "g6", url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600", caption: "Weekend brunch event", category: "events", featured: false, uploadedAt: "2026-07-12" },
  { id: "g7", url: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=600", caption: "Our culinary team", category: "team", featured: false, uploadedAt: "2026-07-15" },
  { id: "g8", url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600", caption: "Bar and lounge area", category: "ambience", featured: false, uploadedAt: "2026-07-18" },
];

// ─── EVENTS ──────────────────────────────────────────────────────────────────
export interface Event {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  time: string;
  bannerUrl: string;
  status: EventStatus;
  offer?: string;
  createdAt: string;
}

export const DEMO_EVENTS: Event[] = [
  { id: "e1", title: "Eid Special Feast", description: "Celebrate Eid with our grand feast featuring special Mughlai delicacies and live ghazal performance.", startDate: "2026-08-25", endDate: "2026-08-27", time: "18:00", bannerUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800", status: "published", offer: "10% off on bookings of 6+", createdAt: "2026-08-01" },
  { id: "e2", title: "Sunday Brunch Buffet", description: "Unlimited Sunday brunch with over 40 dishes, live stations, and mocktails.", startDate: "2026-08-18", endDate: "2026-09-28", time: "11:00", bannerUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800", status: "published", offer: "Kids under 5 eat free", createdAt: "2026-08-05" },
  { id: "e3", title: "Chef's Tasting Menu Night", description: "A curated 7-course tasting menu by Head Chef with wine pairing options.", startDate: "2026-09-05", endDate: "2026-09-05", time: "19:30", bannerUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800", status: "draft", createdAt: "2026-08-10" },
  { id: "e4", title: "Independence Day Special", description: "Tricolor themed menu with patriotic desserts and special mocktails.", startDate: "2026-08-15", endDate: "2026-08-15", time: "12:00", bannerUrl: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800", status: "disabled", createdAt: "2026-07-25" },
];

// ─── ENQUIRIES ───────────────────────────────────────────────────────────────
export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  notes?: string;
  createdAt: string;
}

export const DEMO_ENQUIRIES: Enquiry[] = [
  { id: "q1", name: "Meera Iyer", email: "meera@example.com", phone: "9887766554", subject: "Private Event Booking", message: "I would like to book a private hall for my daughter's birthday party for 50 guests on September 10th. Please share the package details.", status: "unread", createdAt: "2026-08-17" },
  { id: "q2", name: "Suresh Bhatia", email: "suresh@example.com", subject: "Catering Inquiry", message: "We need catering services for a corporate event for 100 persons on August 30th. Can you share your corporate catering menu?", status: "read", notes: "Called back, sent menu via email", createdAt: "2026-08-16" },
  { id: "q3", name: "Pooja Nair", email: "pooja@example.com", phone: "9776655443", subject: "Feedback on recent visit", message: "We visited last Saturday and had a wonderful experience. The butter chicken was outstanding! The staff was very attentive.", status: "resolved", notes: "Replied with thank you and discount voucher", createdAt: "2026-08-15" },
  { id: "q4", name: "Arun Krishnamurthy", email: "arun@example.com", subject: "Vegan Menu Query", message: "Do you have a dedicated vegan menu? I have several vegan friends coming and would like to know what options are available.", status: "unread", createdAt: "2026-08-17" },
  { id: "q5", name: "Ritu Aggarwal", email: "ritu@example.com", phone: "9665544332", subject: "Wedding Reception Inquiry", message: "We are looking for a venue for our wedding reception for approximately 150 guests in December. Would like to schedule a site visit.", status: "read", createdAt: "2026-08-14" },
];

// ─── STAFF USERS ─────────────────────────────────────────────────────────────
export interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
  joinedAt: string;
  lastLogin?: string;
}

export const DEMO_USERS: StaffUser[] = [
  { id: "u1", name: "Adarsh Kumar", email: "admin@khumari.com", role: "admin", active: true, joinedAt: "2026-01-01", lastLogin: "2026-08-17" },
  { id: "u2", name: "Divya Sharma", email: "manager@khumari.com", role: "manager", active: true, joinedAt: "2026-02-15", lastLogin: "2026-08-17" },
  { id: "u3", name: "Kiran Patel", email: "receptionist@khumari.com", role: "receptionist", active: true, joinedAt: "2026-03-01", lastLogin: "2026-08-16" },
  { id: "u4", name: "Sana Khan", email: "sana@khumari.com", role: "receptionist", active: false, joinedAt: "2026-04-10", lastLogin: "2026-07-30" },
];

// ─── DASHBOARD STATS ─────────────────────────────────────────────────────────
export const DEMO_STATS = {
  totalBookings: 248,
  todayReservations: 12,
  activeTables: 8,
  totalTables: 15,
  monthlyRevenue: 284500,
  revenueGrowth: 12.4,
  bookingGrowth: 8.2,
};

// ─── CHART DATA ──────────────────────────────────────────────────────────────
export const DEMO_MONTHLY_BOOKINGS = [
  { month: "Mar", bookings: 145, revenue: 182000 },
  { month: "Apr", bookings: 162, revenue: 198000 },
  { month: "May", bookings: 178, revenue: 214000 },
  { month: "Jun", bookings: 195, revenue: 238000 },
  { month: "Jul", bookings: 210, revenue: 261000 },
  { month: "Aug", bookings: 248, revenue: 284500 },
];

export const DEMO_PEAK_HOURS = [
  { hour: "12 PM", bookings: 18 },
  { hour: "1 PM", bookings: 32 },
  { hour: "2 PM", bookings: 24 },
  { hour: "3 PM", bookings: 8 },
  { hour: "4 PM", bookings: 6 },
  { hour: "5 PM", bookings: 10 },
  { hour: "6 PM", bookings: 28 },
  { hour: "7 PM", bookings: 45 },
  { hour: "8 PM", bookings: 52 },
  { hour: "9 PM", bookings: 38 },
  { hour: "10 PM", bookings: 22 },
];

export const DEMO_POPULAR_ITEMS = [
  { name: "Biryani Khumari", orders: 142, revenue: 73840 },
  { name: "Butter Chicken", orders: 118, revenue: 49560 },
  { name: "Chicken Tikka", orders: 98, revenue: 34300 },
  { name: "Dal Makhani", orders: 87, revenue: 25230 },
  { name: "Kulfi Falooda", orders: 76, revenue: 15200 },
];

export const DEMO_CATEGORY_SPLIT = [
  { name: "Mains", value: 45, color: "#e5cfbd" },
  { name: "Starters", value: 28, color: "#b8924f" },
  { name: "Drinks", value: 15, color: "#8b7355" },
  { name: "Desserts", value: 12, color: "#6b5740" },
];

// ─── SITE CONTENT ────────────────────────────────────────────────────────────
export const DEMO_CONTENT = {
  heroTitle: "We serve the good taste of food",
  heroSubtitle: "Welcome to Khumari Restaurant",
  aboutTitle: "Our Story",
  aboutText: "Khumari is a premium dining destination in Indirapuram, offering an exquisite blend of Mughlai, North Indian, and Continental cuisines in an atmosphere of timeless elegance. Our chefs bring decades of experience crafting dishes that tell the story of India's rich culinary heritage.",
  openingHours: {
    weekdays: "12:00 PM – 11:00 PM",
    weekends: "11:00 AM – 11:30 PM",
  },
  contactPhone: "+91 85888 55457",
  contactEmail: "info@khumari.com",
  contactAddress: "Plot 12, Sector 4, Indirapuram, Ghaziabad, UP – 201014",
  socialLinks: {
    instagram: "https://instagram.com/khumari",
    facebook: "https://facebook.com/khumari",
    twitter: "https://twitter.com/khumari",
  },
};

// ─── SETTINGS ────────────────────────────────────────────────────────────────
export const DEMO_SETTINGS = {
  restaurantName: "Khumari",
  tagline: "Terrace Bar & Lounge",
  logoUrl: "",
  faviconUrl: "",
  bookingSlotDuration: 90, // minutes
  maxGuestsPerSlot: 12,
  openTime: "12:00",
  closeTime: "23:00",
  currency: "INR",
  currencySymbol: "₹",
};

