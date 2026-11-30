export const BUSINESS = {
  name: "Gadgetpro Technology",
  phoneDisplay: "083 703 9219",
  phoneIntl: "27837039219",
  address: ["76 Main Road, Muizenberg", "Cape Town, 7945"],
  landmark: "Inside the Shell garage shop",
  rating: 4.9,
  reviews: 17,
  reviewsUrl: "https://share.google/1trbzDMRZdIKssAUX",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gadgetpro+Technology+76+Main+Rd+Muizenberg",
  logo: "https://arstplscqznfxkbfeoae.supabase.co/storage/v1/object/public/store-assets/831ef2f3-9f49-41ed-bbc9-24de2e951c57/logos/1782569003851.jpg",
};

export const waLink = (text?: string) =>
  `https://wa.me/${BUSINESS.phoneIntl}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const rand = (v: number) => "R" + v.toLocaleString("en-ZA");

// [open, close] in 24h, index 0 = Sunday
export const HOURS: Record<number, [number, number]> = {
  0: [8, 17], 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [8, 17],
};
export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export type Category = "controller" | "console" | "cable" | "game";
export const CATEGORY_LABEL: Record<Category, string> = {
  controller: "Controller parts",
  console: "Console parts",
  cable: "Cables & chargers",
  game: "Pre-owned games",
};

export type Product = {
  id: string; name: string; price: number; cat: Category;
  tag?: "Drift-proof" | "Used" | "Cut to size"; img?: string; unit?: "m";
};

const IMG = "https://arstplscqznfxkbfeoae.supabase.co/storage/v1/object/public/store-assets/831ef2f3-9f49-41ed-bbc9-24de2e951c57/products/";
const p = (id: string, name: string, price: number, cat: Category, img?: string, extra: Partial<Product> = {}): Product =>
  ({ id, name, price, cat, img: img ? `${IMG}${img}.webp` : undefined, ...extra });

export const PRODUCTS: Product[] = [
  p("ps5-hall", "PS5 Controller Hall Effect Analogs (x2)", 650, "controller", "1782634802045-gouo59zkx5j", { tag: "Drift-proof" }),
  p("ps5-tmr", "PS5 DualSense Jingfu TMR Electromagnetic Joystick (x2)", 450, "controller", "1783185287725-6zsoaardplo", { tag: "Drift-proof" }),
  p("ps5-cap", "PS5 Analog Cap Replacement", 80, "controller", "1782634259078-sr5quuqwna8"),
  p("ps4-alps", "PS4 Replacement ALPS 10K Analog Stick", 50, "controller", "1782632968349-5in8lb0ytki"),
  p("xb1-cap", "Xbox One Controller Analog Cap (Generic)", 50, "controller", "1783184654218-z6afcfrap7"),
  p("xb1-batt", "Xbox One Battery Pack 4-in-1", 250, "controller", "1782634684883-07w795zaw1rn"),
  p("ps5-hdmi", "PS5 HDMI Replacement Port", 250, "console", "1782632570214-wzzelun6nnh"),
  p("ps4s-hdmi", "PS4 Slim HDMI Port", 250, "console", "1782634997979-d0nhq3x31ko"),
  p("ps4-hdmi", "PS4 Replacement HDMI Port", 200, "console", "1782632683476-87rv4ltuz4s"),
  p("xb1s-fan", "Xbox One S Fan (Used)", 550, "console", "1783185041788-ucnt6jwbqdd", { tag: "Used" }),
  p("xb1s-case", "Xbox One S Top Case (Used)", 200, "console", "1783185524799-as6mtgj2rof", { tag: "Used" }),
  p("hdmi-5m", "5 m HDMI Cable M/M", 350, "cable", "1782634610051-l5vn6oy996"),
  p("hp-chg", "HP Laptop Charger Replacement", 250, "cable", "1782634529739-tpt5zary83d"),
  p("cat5", "Cat5 Network Cable, cut to length", 5, "cable", undefined, { tag: "Cut to size", unit: "m" }),
  p("g-fifa21", "Xbox One FIFA 21", 120, "game", "1783505819878-ime97qfidgo"),
  p("g-fifa20", "Xbox One FIFA 20", 120, "game", "1783505460378-8dbk39g9ghd"),
  p("g-fifa17", "Xbox One FIFA 17", 120, "game", "1783505118616-8k2rittaq84"),
  p("g-ac4", "Xbox 360 Assassin's Creed IV Black Flag + Rogue", 50, "game", "1783503752638-2rexd2m7j9q"),
  p("g-kinect", "Xbox 360 Kinect Sports", 50, "game", "1783504798732-igty9jx7j1l"),
  p("g-mc", "Xbox 360 Minecraft", 50, "game", "1783504158765-amupgr8btlg"),
  p("g-svr", "Xbox 360 SmackDown vs Raw 2011", 50, "game", "1783503300482-zwozawzuj8c"),
  p("g-fifa12", "Xbox 360 FIFA 12", 50, "game", "1783502789179-o11k7o2jwv"),
  p("g-fifa10", "Xbox 360 FIFA 10", 50, "game", "1783502373739-0ukl28ucgxy"),
];

export const DEVICES = ["PS5 console", "PS5 controller", "PS4 console", "PS4 controller", "PS3", "Xbox One console", "Xbox One controller", "Xbox 360", "Laptop", "Something else"];
export const FAULTS = ["Stick drift", "No picture / HDMI", "Won't switch on", "Software or update error", "Overheating / loud fan", "Buttons or triggers", "Charging or battery", "Something else"];

/** Free stock photos (Unsplash License). Swap for real shop photos when available. */
const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
export const STOCK = {
  hero: U("1612287230202-1ff1d85d1bdf", 1800),         // controller under neon light — Javier Martínez
  stickDrift: U("1592840496694-26d035b52b48", 800),    // black PS4 controller — Michal Ilenda
  hdmi: U("1640955785023-1854685dae05", 800),          // tweezers placing chip on board — Vishnu Mohanan
  power: U("1562877773-a37120131ec4", 800),            // console with multimeter — Clint Patterson
  software: U("1486572788966-cfd3df1f5b42", 800),      // gaming in front of TV — Glenn Carstens-Peters
  heat: U("1517077304055-6e89abbf09b0", 800),          // motherboard close-up — Chris Ried
  cables: U("1570155308259-f4480a5c3696", 800),        // charger — Clint Patterson
  upgrade: U("1509198397868-475647b2a1e5", 1000),      // DualShock in palm — Nikita Kachanovsky
  bench: U("1775519686045-cfd36ca0accc", 1200),        // hands working on electronics — Eric Stoynov
  play: U("1493711662062-fa541adb3fc8", 1000),         // two people playing PS4 — JESHOOTS.COM
  xbox: U("1585620385456-4759f9b5c7d9", 800),          // Xbox One controller — Jose Gil
};
