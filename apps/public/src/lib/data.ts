// ===========================
// DATA — Ghanaian restaurant: Mama Gee and Sons Eatery
// Located in Osu, Accra, Ghana
// ===========================

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  featured?: boolean;
  dietary?: string[];
};

export const categories = ["All", "Starters", "Mains", "Desserts", "Drinks"];

// Branded placeholder shown when a menu item has no image in the database.
export const menuImageFallback = "/images/ghanaian-feast-hero.png";

export const dishes: Dish[] = [
  // ── Starters ──
  {
    id: "1",
    name: "Kelewele Bites",
    description: "Spiced fried plantain cubes, ginger, cloves, cayenne, tamarind dip",
    price: 35,
    category: "Starters",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    dietary: ["VG", "GF"],
  },
  {
    id: "2",
    name: "Nkruma Soup Shot",
    description: "Silky okra & palm nut velouté, smoked herrings oil, crispy shallots",
    price: 45,
    category: "Starters",
    image: "https://images.pexels.com/photos/4057736/pexels-photo-4057736.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dietary: ["GF"],
  },
  {
    id: "3",
    name: "Yam & Avocado Tartare",
    description: "Roasted yam, ripe avocado, garden egg salsa, kpakposhito pepper",
    price: 50,
    category: "Starters",
    image: "https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dietary: ["VG", "GF"],
  },

  // ── Mains ──
  {
    id: "4",
    name: "Signature Jollof",
    description: "Smoky firewood jollof rice, caramelised onions, grilled tilapia, salad",
    price: 120,
    category: "Mains",
    image: "https://images.pexels.com/photos/6605204/pexels-photo-6605204.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    dietary: ["GF"],
  },
  {
    id: "5",
    name: "Kontomire Braised Lamb",
    description: "Slow-braised lamb shank, cocoyam leaf stew, fufu, spiced palm butter",
    price: 165,
    category: "Mains",
    image: "https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    dietary: ["GF"],
  },
  {
    id: "6",
    name: "Grilled Tilapia Chichinga",
    description: "Whole charcoal tilapia, suya spice crust, banku, green pepper sauce",
    price: 140,
    category: "Mains",
    image: "https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dietary: ["GF"],
  },
  {
    id: "7",
    name: "Garden Egg Egusi",
    description: "Melon seed stew, roasted garden egg, wild mushrooms, steamed plantain",
    price: 95,
    category: "Mains",
    image: "https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dietary: ["VG", "GF"],
  },

  // ── Desserts ──
  {
    id: "8",
    name: "Coconut Bofrot Pudding",
    description: "Warm doughnut pudding, coconut cream, dark Ghanaian chocolate",
    price: 60,
    category: "Desserts",
    image: "https://images.pexels.com/photos/21562981/pexels-photo-21562981.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    dietary: ["V"],
  },
  {
    id: "9",
    name: "Roasted Plantain Tarte",
    description: "Caramelised ripe plantain, groundnut praline, vanilla pod cream",
    price: 55,
    category: "Desserts",
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dietary: ["V"],
  },

  // ── Drinks ──
  {
    id: "10",
    name: "Sobolo Spritz",
    description: "Hibiscus flower, fresh ginger, lime, sparkling water — zero alcohol",
    price: 40,
    category: "Drinks",
    image: "https://images.pexels.com/photos/34989205/pexels-photo-34989205.jpeg?auto=compress&cs=tinysrgb&w=1200",
    dietary: ["0%", "VG"],
  },
  {
    id: "11",
    name: "Dawadawa Old Fashioned",
    description: "Aged Ghanaian rum, fermented locust bean bitters, orange, smoked ice",
    price: 75,
    category: "Drinks",
    image: "https://images.pexels.com/photos/2802527/pexels-photo-2802527.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export const restaurant = {
  phone: "+233 30 295 0147",
  email: "akwaaba@mamageeandsons.com",
  address: "14 Oxford Street, Osu, Accra, Ghana",
  hours: [
    "Tue–Thu  12:00 PM — 10 PM",
    "Fri–Sat   12:00 PM — 11 PM",
    "Sunday    1 PM — 9 PM",
    "Monday    Closed",
  ],
};
