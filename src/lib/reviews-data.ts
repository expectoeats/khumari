export type Review = {
  name: string;
  badge?: "Local Guide";
  reviewsCount?: number;
  photosCount?: number;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  time: string;
};

export const REVIEWS: Review[] = [
  {
    name: "Kashish Chopra",
    badge: "Local Guide",
    reviewsCount: 14,
    photosCount: 100,
    rating: 5,
    text:
      "Visited Khumari Restobar during their Pre-Holi celebration and absolutely loved the overall vibe of the place. The location is amazing and the ambience is vibrant, lively, and perfect for hosting festive events or parties. The décor and the interiors are stunning.",
    time: "5 months ago",
  },
  {
    name: "Krish Gupta",
    badge: "Local Guide",
    reviewsCount: 17,
    photosCount: 36,
    rating: 5,
    text:
      "Beautiful terrace ambience with amazing vibes throughout the evening. Every dish we ordered was absolutely delicious — especially the chicken momos, fish fingers, pasta, and sizzler.",
    time: "2 months ago",
  },
  {
    name: "Arti Singh",
    badge: "Local Guide",
    reviewsCount: 640,
    photosCount: 9118,
    rating: 5,
    text:
      "This is located on the 3rd Floor of Eros Market place. It's quite huge and beautifully done. The terrace seating is really nice and offers a great ambience for evening outings.",
    time: "3 months ago",
  },
  {
    name: "sakshi maheshwari",
    badge: "Local Guide",
    reviewsCount: 51,
    photosCount: 197,
    rating: 5,
    text:
      "If you're looking for a food place in Noida with great music and amazing vibes, this rooftop spot is definitely worth visiting! The atmosphere is lively yet comfortable — perfect for chilling with friends or family.",
    time: "3 months ago",
  },
  {
    name: "gungun 8929",
    reviewsCount: 3,
    photosCount: 3,
    rating: 5,
    text:
      "Absolutely loved this café! The ambiance feels so luxurious yet cozy, perfect for a chill hangout. The food was deliciously presented. Great service and beautiful vibes overall. Highly recommended!",
    time: "3 months ago",
  },
  {
    name: "Lucky Baghel",
    reviewsCount: 3,
    rating: 5,
    text:
      "Khumari Terrace Bar & Lounge offers a stylish rooftop ambience with great music, comfortable seating, and a lively atmosphere. The terrace setup creates a perfect vibe for evening outings, parties, and casual dinners with friends.",
    time: "2 months ago",
  },
  {
    name: "Garima Sharma",
    reviewsCount: 4,
    rating: 5,
    text:
      "Had an amazing experience at Khumari Bar & Lounge! The ambience is beautiful with a perfect blend of elegance and lively vibes, making it a great place to unwind or celebrate with friends.",
    time: "2 weeks ago",
  },
  {
    name: "Khushi juuneja",
    reviewsCount: 6,
    photosCount: 12,
    rating: 5,
    text:
      "The vibe and ambience of the place was very nice. Food was also delicious. Staff is very polite. It's quite spacious. It's rare to find places like these in Ghaziabad. It's a must visit.",
    time: "3 months ago",
  },
  {
    name: "Ishika Sharma",
    reviewsCount: 7,
    photosCount: 6,
    rating: 5,
    text:
      "Had an amazing experience at Khumari! The food, drinks, and overall ambiance were absolutely fantastic. We tried the pizza, sizzler, and a variety of cocktails, and everything was perfectly prepared and full of flavor.",
    time: "2 months ago",
  },
  {
    name: "Nisha Yadav",
    reviewsCount: 3,
    photosCount: 7,
    rating: 5,
    text:
      "This place has such a great vibe and ambience, the food and drinks are so presentable and yummy. Prince is the person who served us so nicely.",
    time: "3 months ago",
  },
  {
    name: "Chetna Thakur",
    reviewsCount: 2,
    photosCount: 5,
    rating: 5,
    text:
      "Amazing experience at Khumari! The place has a beautiful, peaceful vibe with stunning views, making it the perfect spot to unwind.",
    time: "2 months ago",
  },
  {
    name: "Ankit Sarna",
    reviewsCount: 8,
    rating: 5,
    text:
      "Had a wonderful experience at Khumari! The ambiance was amazing, the food was delicious, and the overall service was excellent. A special thanks to Prince for his outstanding hospitality and attentive service. He was very polite and helpful.",
    time: "2 months ago",
  },
  {
    name: "Babita aryaofficial",
    reviewsCount: 8,
    rating: 5,
    text:
      "I visited Khumari Terrace & Bar for their Pre-Holi celebration and it was truly an amazing experience! Great music, vibrant decor, and fantastic food.",
    time: "5 months ago",
  },
  {
    name: "Atul Chaurasia",
    reviewsCount: 3,
    photosCount: 1,
    rating: 5,
    text:
      "Khumari Terrace offers an incredible vibe! The Virgin Mojito was perfectly refreshing with a bright, crisp mint flavor. Their veg pizza was a standout, featuring a deliciously crunchy crust and fresh, flavorful toppings.",
    time: "2 months ago",
  },
  {
    name: "Jaideep Taneja",
    reviewsCount: 1,
    photosCount: 4,
    rating: 5,
    text:
      "It was a pleasure experience, must visit Bar & lounge. Ambience, food, service all was top notch.",
    time: "2 months ago",
  },
  {
    name: "Saumya Sumu",
    badge: "Local Guide",
    reviewsCount: 5,
    photosCount: 1,
    rating: 5,
    text:
      "Went for their pre-Holi celebration and it was an absolute blast. The ambience was vibrant and beautifully done, the servers were polite and well-spoken, and the overall service felt warm and attentive. The food hit the right notes, and the drinks were absolute fire.",
    time: "5 months ago",
  },
  {
    name: "Akansha Kapoor",
    reviewsCount: 10,
    rating: 5,
    text:
      "Khumari Cafe is such a vibe! Aesthetic interiors, soothing ambience, and super delicious food. Every corner is Instagram-worthy. Staff was warm and welcoming too. Perfect spot for coffee dates & chill scenes.",
    time: "3 months ago",
  },
  {
    name: "saumya kaushik",
    reviewsCount: 11,
    photosCount: 5,
    rating: 3,
    text:
      "Before visiting, I checked prices on Zomato and had a clear idea of what I wanted to order. However, at the restaurant, the staff refused to provide the menu initially and made me wait several minutes while the manager shuffled through PDFs.",
    time: "3 months ago",
  },
  {
    name: "PAYAL SINGH",
    badge: "Local Guide",
    reviewsCount: 9,
    photosCount: 29,
    rating: 5,
    text:
      "Recently visited this newly opened restaurant and had a great experience. The ambience is beautiful, clean, and very welcoming. The food was fresh, delicious, and well-presented. The staff was polite and provided excellent service.",
    time: "2 months ago",
  },
  {
    name: "Karishma Singh",
    reviewsCount: 2,
    rating: 5,
    text:
      "It was a great IPL finale weekend. Pure crazy vibes by DJ, Good ambience, Great Food and Great hospitality. Thankyou for having us!",
    time: "2 months ago",
  },
  {
    name: "Neema Kumari",
    reviewsCount: 1,
    rating: 5,
    text:
      "Had a wonderful experience at Khumari Restaurant! The food was absolutely delicious, full of rich flavors, and beautifully presented. The ambience was warm and inviting, making it a perfect place to relax and enjoy a meal.",
    time: "3 months ago",
  },
  {
    name: "palak arora",
    reviewsCount: 5,
    rating: 5,
    text:
      "Visited Khumari in Indirapuram. Place is amazing. I specially love cocktails. I love the vibe. Prince, the person providing us service, is so helpful and gave us the best service.",
    time: "2 months ago",
  },
  {
    name: "Anshika Bhardwaj",
    badge: "Local Guide",
    reviewsCount: 12,
    photosCount: 31,
    rating: 2,
    text:
      "The ambience is good but the service is too bad. The waiters are not at all active in serving the order. They ruined my night with their bad service. Train your staff to do a better job.",
    time: "3 months ago",
  },
  {
    name: "Niru Chapai",
    reviewsCount: 1,
    rating: 5,
    text:
      "It was an amazing party! The food was delicious, the hospitality was excellent, and we really enjoyed ourselves. Thank you, KHUMARi Team!",
    time: "3 months ago",
  },
  {
    name: "Priya Rathore Official",
    reviewsCount: 9,
    photosCount: 4,
    rating: 5,
    text:
      "It was good experience at Khumari. Atmosphere and vibes are too Awesome! The staff was very responsive and polite. The food taste was exceptionally great.",
    time: "5 months ago",
  },
  {
    name: "Khushi Jain",
    reviewsCount: 2,
    rating: 5,
    text:
      "Such an amazing place for outing and staff was very polite. Prince served us and gave us our best experience. Must visit place.",
    time: "2 months ago",
  },
  {
    name: "anjali bisht",
    reviewsCount: 7,
    rating: 5,
    text:
      "Great food, excellent service, and a wonderful ambiance. Highly recommended!",
    time: "a month ago",
  },
  {
    name: "Kanishka",
    badge: "Local Guide",
    reviewsCount: 20,
    photosCount: 2,
    rating: 5,
    text:
      "I love this place, they serve really good cocktails and food. A good hangout spot for weekends.",
    time: "3 months ago",
  },
  {
    name: "Nimisha Arora",
    badge: "Local Guide",
    reviewsCount: 60,
    photosCount: 137,
    rating: 5,
    text:
      "Amazing experience, loved the ambience and food and top notch services. Ganesh Joshi you were great!",
    time: "a month ago",
  },
  {
    name: "kashish kumari",
    reviewsCount: 1,
    rating: 5,
    text:
      "It was truly a calm night with food & beverages at Khumari. Staff was well behaved & helpful.",
    time: "3 months ago",
  },
];
