/**
 * PRODUCT CATALOGUE — the items FROZZY sells (from the client's ITEM LIST).
 *
 * Each PRODUCT is one card. Its `variants` are the options a customer picks
 * in the product panel: brand, flavour/type and pack size. Use v(brand, type, size)
 * for each variant ("" when not applicable). An optional 4th argument sets a
 * different photo for that variant (e.g. a mango photo for the mango flavour).
 *
 * Prices are not published yet; add them in PRICES below by variant key
 * (brand + product + option + size, e.g. "veeba-veeba-mayonnaise-magic-mayo-1-kg": "₹250").
 *
 * Photos are free stock images from Unsplash (https://unsplash.com/license),
 * one per product type (the photo keys). They are listed in
 * scripts/optimize-images.mjs → productSources. Run `npm run images` after changes.
 */

export type CategoryId = "snacks" | "chicken" | "dairy" | "drinks" | "sauces" | "pantry" | "spices";

export interface Category {
  id: CategoryId | "all";
  label: string;
}

export interface Variant {
  brand?: string;
  /** flavour, cut or type, e.g. "Mango", "6 mm", "Salted" */
  type?: string;
  size?: string;
  /** photo key overriding the product photo for this option */
  photo?: string;
  price?: string;
  key: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  photo: string;
  /** what the "type" option is called: Flavour, Cut, Type… */
  typeLabel: string;
  variants: Variant[];
}

export const CATEGORIES: Category[] = [
  { id: "all", label: "All" },
  { id: "snacks", label: "Frozen Snacks" },
  { id: "chicken", label: "Frozen Chicken" },
  { id: "dairy", label: "Dairy & Cheese" },
  { id: "drinks", label: "Juices & Syrups" },
  { id: "sauces", label: "Sauces & Mayo" },
  { id: "pantry", label: "Pantry & Spreads" },
  { id: "spices", label: "Spices & Seasoning" },
];

/** Short description shown on every card that uses this photo type. */
const DESCRIPTIONS: Record<string, string> = {
  fries: "Frozen fries, ready to fry or air fry.",
  smiles: "Fun potato bites, crisp outside and soft inside.",
  nuggets: "Breaded chicken bites, cook straight from frozen.",
  popcorn: "Bite-size crispy chicken pops.",
  strips: "Crumb-coated chicken strips and tenders.",
  lollipop: "Ready-to-cook chicken lollipops.",
  wings: "Frozen chicken wings for frying, grilling or baking.",
  patty: "Burger patties for quick, consistent burgers.",
  vegpatty: "Vegetarian burger patties.",
  springroll: "Crispy spring rolls, ready to fry.",
  momos: "Steam or fry, ready in minutes.",
  samosa: "Ready pastry sheets for samosas and rolls.",
  vegfinger: "Breaded veg fingers for quick snacks.",
  cheeseball: "Crispy, cheesy snack balls.",
  hotdog: "Chicken hot dogs for buns and snacks.",
  sausage: "Chicken sausages for breakfast and grills.",
  kebab: "Ready-to-cook seekh kebabs.",
  peas: "Frozen green peas.",
  wholechicken: "Cleaned frozen whole chicken.",
  breast: "Frozen boneless chicken breast.",
  chickencut: "Frozen chicken, cut and ready to cook.",
  shawarma: "Frozen shawarma chicken for wraps and plates.",
  cheeseslice: "Processed cheese slices for burgers and sandwiches.",
  cheddar: "Cheddar cheese block.",
  mozzarella: "Mozzarella for pizzas, pastas and bakes.",
  diced: "Diced mozzarella, easy to portion.",
  butter: "Butter for cooking, baking and spreading.",
  creamcheese: "Smooth cream cheese for spreads and desserts.",
  paneer: "Frozen paneer.",
  pulp: "Frozen fruit crush for juices, shakes and desserts.",
  mango: "Mango crush for shakes, juices and desserts.",
  syrup: "Flavoured syrup for mocktails, sodas and shakes.",
  bluesyrup: "Mocktail syrup with bold colour and flavour.",
  mojito: "Mint and lime syrup for mojitos and coolers.",
  strawberry: "Fruit syrup for shakes, sodas and desserts.",
  coffee: "Café syrup for coffees, frappés and shakes.",
  frappe: "Frappé base for café-style cold drinks.",
  mayo: "Creamy mayo and dressings for burgers, wraps and dips.",
  ketchup: "Tomato ketchup and sauce.",
  chillisauce: "Chilli sauce with a spicy kick.",
  bbq: "Smoky BBQ sauce for wings, burgers and grills.",
  mustard: "Mustard sauce for sandwiches and dips.",
  cheesedip: "Cheesy dip and spread.",
  pizzasauce: "Ready sauce for pizza and pasta.",
  schezwan: "Bold Indo-Chinese style sauce.",
  olives: "Olives for pizzas, salads and wraps.",
  greenolives: "Green olives for pizzas, salads and wraps.",
  jalapeno: "Sliced jalapeños for pizzas and nachos.",
  pickles: "Gherkins for burgers and salads.",
  pasta: "Dry pasta.",
  spaghetti: "Dry spaghetti.",
  macaroni: "Macaroni pasta.",
  noodles: "Hakka noodles for stir fries.",
  breadcrumbs: "Breadcrumbs for crispy coatings.",
  oil: "Olive pomace oil for cooking.",
  tomato: "Tomato purée for sauces and gravies.",
  gingergarlic: "Ready ginger garlic paste.",
  tortilla: "Soft tortilla wraps.",
  tahini: "Sesame paste for hummus and dips.",
  pepperpaste: "Hot pepper paste.",
  hazelnut: "Hazelnut paste for desserts and shakes.",
  pistachio: "Pistachio paste and spread for desserts.",
  chocolate: "Chocolate compound for baking and desserts.",
  cornflakes: "Cornflakes for breakfast and coatings.",
  spices: "Spice mix and powder.",
  herbs: "Dried herbs for pizza, pasta and grills.",
  flakes: "Chilli flakes.",
  marinade: "Marinade and base for tandoori and grills.",
  rawlollipop: "Frozen chicken lollipop, ready to marinate and cook.",
  davinci: "Flavoured syrup for mocktails, sodas and coffees.",
  monin: "Flavoured syrup for mocktails, sodas and coffees.",
  barisco: "Flavoured syrup for mocktails, sodas and shakes.",
  maraca: "Fruit crush for juices, shakes and desserts.",
  foodritemayo: "Creamy mayo for salads, burgers and wraps.",
  dressing: "Creamy dressings for salads, burgers and wraps.",
  sweetchilli: "Sweet and spicy dip for snacks and rolls.",
  sriracha: "Hot chilli sauce for noodles, wraps and dips.",
  chipotle: "Smoky chipotle sauce for wraps, burgers and grills.",
  momochutney: "Spicy chutney for momos and snacks.",
  oregano: "Dried oregano for pizza, pasta and grills.",
  spicemix: "Seasoning mixes and breading for fried and grilled food.",
  chai: "Tea premix for quick, consistent chai.",
};

type V = Omit<Variant, "key" | "price">;
const v = (brand: string, type: string, size: string, photo?: string): V => ({
  brand: brand || undefined,
  type: type || undefined,
  size: size || undefined,
  photo,
});
const flavours = (brand: string, size: string, list: (string | [string, string])[]) =>
  list.map((x) => (Array.isArray(x) ? v(brand, x[0], size, x[1]) : v(brand, x, size)));

interface Def {
  name: string;
  category: CategoryId;
  photo: string;
  typeLabel?: string;
  variants: V[];
}

const DEFS: Def[] = [
  // ── Frozen snacks ─────────────────────────────────────────────
  { name: "French Fries", category: "snacks", photo: "fries", typeLabel: "Cut", variants: [
    v("Ohh! Potato", "6 mm", "2.5 kg"), v("Ohh! Potato", "9 mm", "2.5 kg"),
    v("Just Crave", "6 mm", "2.5 kg"), v("Just Crave", "9 mm", "2.5 kg"),
  ] },
  { name: "Potato Smiles", category: "snacks", photo: "smiles", variants: [v("McCain", "", "1.5 kg")] },
  { name: "Chicken Nuggets", category: "snacks", photo: "nuggets", variants: [
    v("Leveza", "", "1 kg"), v("Zippy", "", "1 kg"), v("Meatza", "", "1 kg"), v("CP", "", "1 kg"),
  ] },
  { name: "Chicken Pops & Bites", category: "snacks", photo: "popcorn", variants: [
    v("Leveza", "Chick Pop", "1 kg"), v("Zippy", "Chicken Poppers", "1 kg"),
    v("Meatza", "Chicken Bites", "500 g"), v("Meatza", "Zing Chicken Bites", "1 kg"),
  ] },
  { name: "Chicken Strips & Tenders", category: "snacks", photo: "strips", variants: [
    v("Zippy", "Breaded Strips", "1 kg"), v("Meatza", "Zing BBL Strips", "1 kg"), v("CP", "Crispy Chicken Tender", "1 kg"),
  ] },
  { name: "Breaded Chicken Lollipop", category: "snacks", photo: "lollipop", variants: [v("Zippy", "", "1 kg"), v("CP", "", "1 kg")] },
  { name: "Chicken Burger Patty", category: "snacks", photo: "patty", variants: [
    v("Leveza", "Burger Patty", "1 kg"), v("Meatza", "Chicken Burger Patty", "1 kg"),
    v("Meatza", "Grilled Chicken Burger Patty", "1 kg"), v("CP", "Burger Patty Coated", "1 kg"),
    v("CP", "Chicken Value Burger Patty", "1 kg"),
  ] },
  { name: "Veg Burger Patty", category: "snacks", photo: "vegpatty", variants: [v("Pyramid", "", "1 kg")] },
  { name: "Veg Finger", category: "snacks", photo: "vegfinger", variants: [v("Pyramid", "", "1 kg")] },
  { name: "Momos", category: "snacks", photo: "momos", variants: [
    v("Momosmith", "Classic Momo", "25 pcs"), v("Zippy", "Chicken Momos", ""), v("Zippy", "Veg Momo", ""),
  ] },
  { name: "Spring Rolls", category: "snacks", photo: "springroll", variants: [
    v("CP", "Chicken Spring Roll", "1 kg"), v("CP", "Premium Veg Spring Roll", "1 kg"),
  ] },
  { name: "Cheese Ball", category: "snacks", photo: "cheeseball", variants: [v("Zippy", "", "1 kg"), v("Meatza", "", "1 kg")] },
  { name: "Chicken Hot Dog", category: "snacks", photo: "hotdog", variants: [v("Zippy", "", "1 kg")] },
  { name: "Chicken Value Sausage", category: "snacks", photo: "sausage", variants: [v("Meatza", "", "1 kg")] },
  { name: "Seekh Kebab", category: "snacks", photo: "kebab", variants: [v("Meatza", "", "1 kg")] },
  { name: "Samosa Sheet", category: "snacks", photo: "samosa", variants: [v("Jusak", "", "50 sheets"), v("Energetic", "", "50 sheets")] },
  { name: "Frozen Green Peas", category: "snacks", photo: "peas", variants: [v("Paras", "", "1 kg")] },

  // ── Frozen chicken ────────────────────────────────────────────
  { name: "Frozen Whole Chicken", category: "chicken", photo: "wholechicken", variants: [v("", "", "1.1 kg"), v("", "", "1.2 kg")] },
  { name: "Chicken Breast Boneless", category: "chicken", photo: "breast", variants: [v("Meatza", "", "2 kg"), v("Standard", "", "2 kg")] },
  { name: "Frozen Shawarma Chicken", category: "chicken", photo: "shawarma", variants: [v("", "", "2 kg")] },
  { name: "Frozen Chicken Wings", category: "chicken", photo: "wings", variants: [v("", "", "2 kg")] },
  { name: "Frozen Chicken Lollipop", category: "chicken", photo: "rawlollipop", variants: [v("", "", "2 kg")] },
  { name: "9 Cut Frozen Chicken", category: "chicken", photo: "chickencut", variants: [v("", "", "")] },

  // ── Dairy & cheese ────────────────────────────────────────────
  { name: "Cheese Slices", category: "dairy", photo: "cheeseslice", variants: [
    v("Schreiber", "White", "51 slices"), v("Schreiber", "Yellow", "51 slices"),
  ] },
  { name: "Cheddar Cheese", category: "dairy", photo: "cheddar", variants: [v("Président", "", "765 g")] },
  { name: "Mozzarella Cheese", category: "dairy", photo: "mozzarella", variants: [
    v("Paras", "Regular", "1 kg"), v("Paras", "Regular", "2 kg"), v("Schreiber", "Regular", "2 kg"),
    v("Go", "Diced", "2 kg", "diced"),
  ] },
  { name: "Butter", category: "dairy", photo: "butter", variants: [
    v("Président", "Salted", "500 g"), v("Président", "Unsalted", "500 g"), v("Président", "Unsalted", "200 g"),
    v("Amul", "Unsalted", "100 g"), v("Paras", "Cooking Butter", "500 g"),
  ] },
  { name: "Cream Cheese", category: "dairy", photo: "creamcheese", variants: [v("Delecta", "", "1 kg")] },
  { name: "Frozen Paneer", category: "dairy", photo: "paneer", variants: [v("Paras", "", "1 kg")] },

  // ── Syrups & crushes ──────────────────────────────────────────
  { name: "Fruit Crush", category: "drinks", photo: "pulp", typeLabel: "Flavour", variants: flavours("Juz Crush", "1.5 kg", [
    "Chikku", ["Mango", "mango"], "Avocado", "Custard Apple", ["Strawberry", "strawberry"], "Tender Coconut",
  ]) },
  { name: "Crush & Syrup", category: "drinks", photo: "syrup", typeLabel: "Flavour", variants: [
    ...flavours("Mala's", "750 ml", ["Blackcurrant", "Blueberry", ["Butterscotch", "coffee"], "Green Apple"]),
    v("Mala's", "Green Apple", "5 L"),
    ...flavours("Mala's", "750 ml", [["Guava", "pulp"], "Kiwi", "Litchi", ["Mango", "mango"]]),
    v("Mala's", "Mango", "5 L", "mango"),
    ...flavours("Mala's", "750 ml", [["Orange", "pulp"], ["Pineapple", "pulp"]]),
    v("Mala's", "Pineapple", "5 L", "pulp"),
    ...flavours("Mala's", "750 ml", [["Rose Syrup", "strawberry"], ["Strawberry", "strawberry"], ["Watermelon", "strawberry"]]),
  ] },
  { name: "DaVinci Syrup", category: "drinks", photo: "davinci", typeLabel: "Flavour", variants: flavours("DaVinci", "750 ml", [
    ["Blue Ocean", "bluesyrup"], "Blueberry", ["Caramel", "coffee"], "Green Apple", ["Hazelnut", "coffee"], "Lavender",
    ["Lemon Tea", "mojito"], "Peach Garden",
  ]) },
  { name: "Monin Syrup", category: "drinks", photo: "monin", typeLabel: "Flavour", variants: flavours("Monin", "1 L", [
    ["Blue Curaçao", "bluesyrup"], ["Caramel", "coffee"], "Elderflower", "Green Apple", ["Grenadine", "strawberry"],
    ["Hazelnut", "coffee"], ["Mojito Mint", "mojito"], ["Strawberry", "strawberry"], ["Vanilla", "coffee"],
    ["Watermelon", "strawberry"],
  ]) },
  { name: "Barisco Syrup", category: "drinks", photo: "barisco", typeLabel: "Flavour", variants: flavours("Veeba", "755 ml", [
    "Green Apple", ["Mojito Mint", "mojito"], ["Blue Curaçao", "bluesyrup"], ["Watermelon", "strawberry"],
  ]) },
  { name: "Manama Syrup", category: "drinks", photo: "mojito", typeLabel: "Flavour", variants: flavours("Manama", "750 ml", [
    ["Blue Curaçao", "bluesyrup"], "Mint", "Mojito Lime & Mint",
  ]) },
  { name: "Maraca Crush", category: "drinks", photo: "maraca", typeLabel: "Flavour", variants: [
    v("Maraca", "Grape", "750 ml", "syrup"), v("Maraca", "Mango", "750 ml", "mango"),
    v("Maraca", "Passion Fruit", "500 ml"), v("Maraca", "Passion Fruit", "1 L"), v("Maraca", "Passion Fruit", "6 kg"),
    v("Maraca", "Pineapple", "750 ml", "pulp"), v("Maraca", "Strawberry", "750 ml", "strawberry"),
  ] },
  { name: "Frappé Powder", category: "drinks", photo: "frappe", typeLabel: "Flavour", variants: [
    v("DaVinci", "Classic", "1.5 kg"), v("Monin", "Vanilla", "1 L"),
  ] },
  { name: "Irani Chaya Premix", category: "drinks", photo: "chai", variants: [v("VKL", "", "1 kg")] },

  // ── Sauces & mayo ─────────────────────────────────────────────
  { name: "Veeba Mayonnaise", category: "sauces", photo: "mayo", variants: [
    v("Veeba", "Eggless Mayo Tasty Pixel", "1 kg"), v("Veeba", "Eggless Mayo Chef's Choice", "1 kg"),
    v("Veeba", "Eggless Premium Mayo", "1 kg"), v("Veeba", "Magic Mayo", "1 kg"),
  ] },
  { name: "Foodrite Mayonnaise", category: "sauces", photo: "foodritemayo", variants: [
    v("Foodrite", "Salad Mayo", "1 kg"), v("Foodrite", "Veg Mayonnaise", "1 kg"), v("Foodrite", "Chipotle Mayo", "1 kg"),
  ] },
  { name: "Dressings", category: "sauces", photo: "dressing", variants: [
    v("Veeba", "Thousand Island", "1 kg"), v("Veeba", "White Cheese Dressing", "1 kg"),
  ] },
  { name: "Cheese Dips & Spreads", category: "sauces", photo: "cheesedip", variants: [
    v("Veeba", "Cheese & Jalapeño", "1 kg"), v("Veeba", "Cheesy Spread", "1 kg"),
  ] },
  { name: "Tomato Ketchup & Sauce", category: "sauces", photo: "ketchup", variants: [
    v("Veeba", "Ketchup Sachet", "8 g"), v("Veeba", "Ketchup Tasty Pixel", "1.2 kg"),
    v("Foodrite", "Ketchup Sachet", "8 g"), v("Foodrite", "Tomato Sauce", "1 kg"), v("Foodrite", "Tomato Sauce", "5 kg"),
    v("Habit", "Tomato Ketchup", "950 g"),
  ] },
  { name: "Chilli Sauce", category: "sauces", photo: "chillisauce", variants: [
    v("Foodrite", "Green Chilli Sachet", "8 g"), v("Foodrite", "Green Chilli", "5 kg"), v("Foodrite", "Red Chilli", "5 kg"),
  ] },
  { name: "Sweet Chilli Sauce", category: "sauces", photo: "sweetchilli", variants: [
    v("Veeba", "Thai Style", "1 kg"), v("Meaoranom", "Sweet Chilli", "980 g"),
  ] },
  { name: "Sriracha Chilli Sauce", category: "sauces", photo: "sriracha", variants: [v("Panich", "", "570 g")] },
  { name: "Pizza & Pasta Sauce", category: "sauces", photo: "pizzasauce", variants: [v("Veeba", "", "1 kg"), v("Foodrite", "", "1 kg")] },
  { name: "BBQ Sauce", category: "sauces", photo: "bbq", variants: [v("Veeba", "", "1 kg")] },
  { name: "Chipotle Sauce", category: "sauces", photo: "chipotle", variants: [v("Veeba", "", "1 kg")] },
  { name: "Schezwan Dip & Stir Fry", category: "sauces", photo: "schezwan", variants: [v("Veeba", "", "1 kg")] },
  { name: "Spicy Momo Chutney", category: "sauces", photo: "momochutney", variants: [v("Veeba", "", "1 kg")] },
  { name: "Mustard Sauce", category: "sauces", photo: "mustard", variants: [
    v("Veeba", "Honey Mustard", "1 kg"), v("Habit", "Mustard Kasundi", "1 kg"),
  ] },

  // ── Pantry & spreads ──────────────────────────────────────────
  { name: "Black Olives", category: "pantry", photo: "olives", variants: [
    v("Habit", "Pitted", "430 g"), v("Habit", "Sliced", "430 g"), v("Habit", "Sliced", "3 kg"), v("First Choice", "Sliced", "3 kg"),
  ] },
  { name: "Green Olives", category: "pantry", photo: "greenolives", variants: [v("Habit", "Sliced", "430 g"), v("Habit", "Pitted", "430 g")] },
  { name: "Jalapeño Sliced", category: "pantry", photo: "jalapeno", variants: [v("Habit", "", "680 g"), v("Habit", "", "2.9 kg")] },
  { name: "Gherkins Whole", category: "pantry", photo: "pickles", variants: [v("Golden Crown", "", "670 g"), v("Habit", "", "680 g")] },
  { name: "Pasta", category: "pantry", photo: "pasta", variants: [
    v("Habit", "Penne", "500 g"), v("Habit", "Spaghetti", "500 g", "spaghetti"), v("Habit", "Macaroni", "500 g", "macaroni"),
  ] },
  { name: "Hakka Noodles", category: "pantry", photo: "noodles", variants: [v("Golden Crown", "", "1 kg")] },
  { name: "Breadcrumbs", category: "pantry", photo: "breadcrumbs", variants: [v("Habit", "", "1 kg")] },
  { name: "Olive Pomace Oil", category: "pantry", photo: "oil", variants: [v("Sano", "", "1 L")] },
  { name: "Tomato Purée", category: "pantry", photo: "tomato", variants: [v("Habit", "", "825 g")] },
  { name: "Ginger Garlic Paste", category: "pantry", photo: "gingergarlic", variants: [v("Golden Crown", "", "1 kg"), v("Foodrite", "", "1 kg")] },
  { name: "Tortilla Wrap", category: "pantry", photo: "tortilla", variants: [v("Fresh To Go", "", "8.5 inch"), v("Fresh To Go", "", "10 inch")] },
  { name: "Tahini", category: "pantry", photo: "tahini", variants: [v("First Choice", "", "1 kg")] },
  { name: "Hot Pepper Paste", category: "pantry", photo: "pepperpaste", variants: [v("First Choice", "", "500 g")] },
  { name: "Nutalia Hazelnut Paste", category: "pantry", photo: "hazelnut", variants: [v("Micks", "", "1 kg")] },
  { name: "Pistachio Paste & Spread", category: "pantry", photo: "pistachio", variants: [
    v("Micks", "Pistachio Paste", "1 kg"), v("Liso", "Pistachio Spread", "1 kg"),
  ] },
  { name: "Milk Compound", category: "pantry", photo: "chocolate", variants: [v("Micks", "", "500 g")] },
  { name: "Cornflakes", category: "pantry", photo: "cornflakes", variants: [v("Bakers", "", "1 kg")] },

  // ── Spices & seasoning ────────────────────────────────────────
  { name: "Chilli Flakes", category: "spices", photo: "flakes", variants: [
    v("Big Bell", "", "1 kg"), v("Habit", "", "1 kg"), v("Naturesmith", "", "1 kg"),
    v("Veeba", "", "8 g sachet"), v("Naturesmith", "", "Sachet"),
  ] },
  { name: "Oregano", category: "spices", photo: "oregano", variants: [v("Big Bell", "", "1 kg"), v("Naturesmith", "", "Sachet")] },
  { name: "Dried Herbs", category: "spices", photo: "herbs", variants: [
    v("Naturesmith", "Basil", "125 g"), v("Naturesmith", "Dry Rosemary", ""), v("Naturesmith", "Thyme", "1 kg"),
    v("Naturesmith", "Choice Zaatar Powder", "1 kg"),
  ] },
  { name: "Spice Powders", category: "spices", photo: "spices", variants: [
    v("Naturesmith", "Arabian 7 Spice", "400 g"), v("Naturesmith", "Garlic Powder", "400 g"),
    v("Naturesmith", "Onion Powder", "400 g"), v("Naturesmith", "Paprika Powder", "400 g"),
    v("Naturesmith", "Sweet Paprika", "400 g"), v("Naturesmith", "Shawarma Spice", "500 g"),
  ] },
  { name: "Marinades", category: "spices", photo: "marinade", variants: [
    v("VKL", "Extra Hot & Spicy Marinade", "1 kg"), v("VKL", "Piri Piri Marinade", "1 kg"), v("VKL", "Tandoori Tikka Base", "500 g"),
  ] },
  { name: "Spice Mixes & Breading", category: "spices", photo: "spicemix", variants: [
    v("VKL", "Aromatic Mix", "500 g"), v("VKL", "Cajun Spice Mix", "400 g"), v("VKL", "Piri Piri Sprinkler", "250 g", "flakes"),
    v("VKL", "Mild Breading", "1 kg", "breadcrumbs"),
  ] },
];

/** Add confirmed prices here by option key, e.g. "veeba-veeba-mayonnaise-magic-mayo-1-kg": "₹250". */
const PRICES: Record<string, string> = {};

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const seen = new Set<string>();
const unique = (base: string) => {
  let id = base;
  while (seen.has(id)) id += "-x";
  seen.add(id);
  return id;
};

export const PRODUCTS: Product[] = DEFS.map((d) => ({
  id: unique(slug(d.name)),
  name: d.name,
  category: d.category,
  photo: d.photo,
  description: DESCRIPTIONS[d.photo] ?? "",
  typeLabel: d.typeLabel ?? "Type",
  variants: d.variants.map((x) => {
    const key = unique(slug([x.brand, d.name, x.type, x.size].filter(Boolean).join(" ")));
    return { ...x, key, price: PRICES[key] };
  }),
}));

/** Total number of individual items (all options of all products). */
export const ITEM_COUNT = PRODUCTS.reduce((n, p) => n + p.variants.length, 0);

/** Distinct values of one option across a product's variants, in list order. */
export const optionValues = (p: Product, axis: "brand" | "type" | "size") =>
  [...new Set(p.variants.map((x) => x[axis]).filter((x): x is string => Boolean(x)))];

const files = import.meta.glob("../assets/products/*.webp", { eager: true, import: "default" }) as Record<
  string,
  string
>;

/** Image URLs for a photo type (one shared photo per product type). */
export const productImage = (photo: string) => {
  const find = (w: number) => Object.entries(files).find(([path]) => path.endsWith(`/${photo}-${w}.webp`))?.[1];
  return { small: find(480), large: find(900) };
};
