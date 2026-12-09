/**
 * PRODUCT CATALOGUE — the items FROZZY sells (from the client's ITEM LIST).
 *
 * Edit the ROWS table below to add, remove or change a product:
 *   [name, pack size, brand, category, photo]
 * Leave pack size or brand as "" when there isn't one.
 * Prices are not published yet; to show one, add it in PRICES below by product id.
 *
 * Photos are free stock images from Unsplash (https://unsplash.com/license),
 * one per product type (the `photo` key). They are listed in
 * scripts/optimize-images.mjs → photoSources. Run `npm run images` after changes.
 */

export type CategoryId = "snacks" | "chicken" | "dairy" | "drinks" | "sauces" | "pantry" | "spices";

export interface Category {
  id: CategoryId | "all";
  label: string;
}

export interface Product {
  id: string;
  name: string;
  brand?: string;
  category: CategoryId;
  description: string;
  size?: string;
  price?: string;
  photo: string;
}

export const CATEGORIES: Category[] = [
  { id: "all", label: "All" },
  { id: "snacks", label: "Frozen Snacks" },
  { id: "chicken", label: "Frozen Chicken" },
  { id: "dairy", label: "Dairy & Cheese" },
  { id: "drinks", label: "Syrups & Crushes" },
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
  chai: "Tea premix for quick, consistent chai.",
};

type Row = [name: string, size: string, brand: string, category: CategoryId, photo: string];

const ROWS: Row[] = [
  // Leveza
  ["Chick Pop", "1 kg", "Leveza", "snacks", "popcorn"],
  ["Burger Patty", "1 kg", "Leveza", "snacks", "patty"],
  ["Nuggets", "1 kg", "Leveza", "snacks", "nuggets"],
  // Big Bell
  ["Chilli Flakes", "1 kg", "Big Bell", "spices", "flakes"],
  ["Oregano", "1 kg", "Big Bell", "spices", "herbs"],
  // Schreiber
  ["White Cheese Slice", "51 slices", "Schreiber", "dairy", "cheeseslice"],
  ["Yellow Cheese Slice", "51 slices", "Schreiber", "dairy", "cheeseslice"],
  // Président / Amul
  ["Cheddar Cheese", "765 g", "Président", "dairy", "cheddar"],
  ["Salted Butter", "500 g", "Président", "dairy", "butter"],
  ["Unsalted Butter", "500 g", "Président", "dairy", "butter"],
  ["Unsalted Butter", "200 g", "Président", "dairy", "butter"],
  ["Unsalted Butter", "100 g", "Amul", "dairy", "butter"],
  // Fries
  ["French Fries 6 mm", "2.5 kg", "Ohh! Potato", "snacks", "fries"],
  ["French Fries 9 mm", "2.5 kg", "Ohh! Potato", "snacks", "fries"],
  ["French Fries 6 mm", "2.5 kg", "Just Crave", "snacks", "fries"],
  ["French Fries 9 mm", "2.5 kg", "Just Crave", "snacks", "fries"],
  ["Potato Smiles", "1.5 kg", "McCain", "snacks", "smiles"],
  ["Classic Momo", "25 pcs", "Momosmith", "snacks", "momos"],
  // Mozzarella
  ["Mozzarella Cheese", "1 kg", "Paras", "dairy", "mozzarella"],
  ["Mozzarella Cheese", "2 kg", "Schreiber", "dairy", "mozzarella"],
  ["Diced Mozzarella Cheese", "2 kg", "Go", "dairy", "diced"],
  // Samosa sheets
  ["Samosa Sheet", "50 sheets", "Jusak", "snacks", "samosa"],
  ["Samosa Sheet", "50 sheets", "Energetic", "snacks", "samosa"],
  // Juz Crush fruit crush
  ["Chikku Crush", "1.5 kg", "Juz Crush", "drinks", "pulp"],
  ["Mango Crush", "1.5 kg", "Juz Crush", "drinks", "mango"],
  ["Avocado Crush", "1.5 kg", "Juz Crush", "drinks", "pulp"],
  ["Custard Apple Crush", "1.5 kg", "Juz Crush", "drinks", "pulp"],
  ["Strawberry Crush", "1.5 kg", "Juz Crush", "drinks", "strawberry"],
  ["Tender Coconut Crush", "1.5 kg", "Juz Crush", "drinks", "pulp"],
  // Pyramid / Delecta / Golden Crown
  ["Veg Burger Patty", "1 kg", "Pyramid", "snacks", "vegpatty"],
  ["Veg Finger", "1 kg", "Pyramid", "snacks", "vegfinger"],
  ["Cream Cheese", "1 kg", "Delecta", "dairy", "creamcheese"],
  ["Gherkins Whole", "670 g", "Golden Crown", "pantry", "pickles"],
  ["Ginger Garlic Paste", "1 kg", "Golden Crown", "pantry", "gingergarlic"],
  ["Hakka Noodles", "1 kg", "Golden Crown", "pantry", "noodles"],
  // Mala's
  ["Blackcurrant Crush", "750 ml", "Mala's", "drinks", "syrup"],
  ["Blueberry Crush", "750 ml", "Mala's", "drinks", "syrup"],
  ["Butterscotch Crush", "750 ml", "Mala's", "drinks", "coffee"],
  ["Green Apple Crush", "750 ml", "Mala's", "drinks", "syrup"],
  ["Green Apple Crush", "5 L", "Mala's", "drinks", "syrup"],
  ["Guava Crush", "750 ml", "Mala's", "drinks", "pulp"],
  ["Kiwi Crush", "750 ml", "Mala's", "drinks", "syrup"],
  ["Litchi Crush", "750 ml", "Mala's", "drinks", "syrup"],
  ["Mango Crush", "750 ml", "Mala's", "drinks", "mango"],
  ["Mango Crush", "5 L", "Mala's", "drinks", "mango"],
  ["Orange Crush", "750 ml", "Mala's", "drinks", "pulp"],
  ["Pineapple Crush", "750 ml", "Mala's", "drinks", "pulp"],
  ["Pineapple Crush", "5 L", "Mala's", "drinks", "pulp"],
  ["Rose Syrup", "750 ml", "Mala's", "drinks", "strawberry"],
  ["Strawberry Crush", "750 ml", "Mala's", "drinks", "strawberry"],
  ["Watermelon Crush", "750 ml", "Mala's", "drinks", "strawberry"],
  // DaVinci
  ["Blue Ocean Syrup", "750 ml", "DaVinci", "drinks", "bluesyrup"],
  ["Blueberry Syrup", "750 ml", "DaVinci", "drinks", "syrup"],
  ["Caramel Syrup", "750 ml", "DaVinci", "drinks", "coffee"],
  ["Green Apple Syrup", "750 ml", "DaVinci", "drinks", "syrup"],
  ["Hazelnut Syrup", "750 ml", "DaVinci", "drinks", "coffee"],
  ["Lavender Syrup", "750 ml", "DaVinci", "drinks", "syrup"],
  ["Lemon Tea Syrup", "750 ml", "DaVinci", "drinks", "mojito"],
  ["Peach Garden Syrup", "750 ml", "DaVinci", "drinks", "syrup"],
  ["Frappé Powder", "1.5 kg", "DaVinci", "drinks", "frappe"],
  // Monin
  ["Blue Curaçao Syrup", "1 L", "Monin", "drinks", "bluesyrup"],
  ["Caramel Syrup", "1 L", "Monin", "drinks", "coffee"],
  ["Elderflower Syrup", "1 L", "Monin", "drinks", "syrup"],
  ["Green Apple Syrup", "1 L", "Monin", "drinks", "syrup"],
  ["Grenadine Syrup", "1 L", "Monin", "drinks", "strawberry"],
  ["Hazelnut Syrup", "1 L", "Monin", "drinks", "coffee"],
  ["Mojito Mint Syrup", "1 L", "Monin", "drinks", "mojito"],
  ["Strawberry Syrup", "1 L", "Monin", "drinks", "strawberry"],
  ["Vanilla Syrup", "1 L", "Monin", "drinks", "coffee"],
  ["Vanilla Frappé Powder", "1 L", "Monin", "drinks", "frappe"],
  ["Watermelon Syrup", "1 L", "Monin", "drinks", "strawberry"],
  // Manama
  ["Blue Curaçao Syrup", "750 ml", "Manama", "drinks", "bluesyrup"],
  ["Mint Syrup", "750 ml", "Manama", "drinks", "mojito"],
  ["Mojito Lime & Mint Syrup", "750 ml", "Manama", "drinks", "mojito"],
  // Maraca
  ["Grape Crush", "750 ml", "Maraca", "drinks", "syrup"],
  ["Mango Crush", "750 ml", "Maraca", "drinks", "mango"],
  ["Passion Fruit", "1 L", "Maraca", "drinks", "pulp"],
  ["Passion Fruit", "500 ml", "Maraca", "drinks", "pulp"],
  ["Passion Fruit", "6 kg", "Maraca", "drinks", "pulp"],
  ["Pineapple Crush", "750 ml", "Maraca", "drinks", "pulp"],
  ["Strawberry Crush", "750 ml", "Maraca", "drinks", "strawberry"],
  // Veeba
  ["Barisco Green Apple Syrup", "755 ml", "Veeba", "drinks", "syrup"],
  ["Barisco Mojito Mint Syrup", "755 ml", "Veeba", "drinks", "mojito"],
  ["Barisco Blue Curaçao Syrup", "755 ml", "Veeba", "drinks", "bluesyrup"],
  ["Barisco Watermelon Syrup", "755 ml", "Veeba", "drinks", "strawberry"],
  ["BBQ Sauce", "1 kg", "Veeba", "sauces", "bbq"],
  ["Cheese & Jalapeño Dip", "1 kg", "Veeba", "sauces", "cheesedip"],
  ["Cheesy Spread", "1 kg", "Veeba", "sauces", "cheesedip"],
  ["Chilli Flakes Sachet", "8 g", "Veeba", "spices", "flakes"],
  ["Chipotle Sauce", "1 kg", "Veeba", "sauces", "bbq"],
  ["Eggless Mayo Tasty Pixel", "1 kg", "Veeba", "sauces", "mayo"],
  ["Eggless Mayo Chef's Choice", "1 kg", "Veeba", "sauces", "mayo"],
  ["Eggless Premium Mayo", "1 kg", "Veeba", "sauces", "mayo"],
  ["Honey Mustard", "1 kg", "Veeba", "sauces", "mustard"],
  ["Magic Mayo", "1 kg", "Veeba", "sauces", "mayo"],
  ["Pasta & Pizza Sauce", "1 kg", "Veeba", "sauces", "pizzasauce"],
  ["Schezwan Dip & Stir Fry", "1 kg", "Veeba", "sauces", "schezwan"],
  ["Spicy Momo Chutney", "1 kg", "Veeba", "sauces", "chillisauce"],
  ["Thai Style Sweet Chilli", "1 kg", "Veeba", "sauces", "chillisauce"],
  ["Thousand Island Dressing", "1 kg", "Veeba", "sauces", "mayo"],
  ["Tomato Ketchup Sachet", "8 g", "Veeba", "sauces", "ketchup"],
  ["Tomato Ketchup Tasty Pixel", "1.2 kg", "Veeba", "sauces", "ketchup"],
  ["White Cheese Dressing", "1 kg", "Veeba", "sauces", "mayo"],
  // Zippy
  ["Breaded Strips", "1 kg", "Zippy", "snacks", "strips"],
  ["Breaded Lollipop", "1 kg", "Zippy", "snacks", "lollipop"],
  ["Cheese Ball", "1 kg", "Zippy", "snacks", "cheeseball"],
  ["Chicken Hot Dog", "1 kg", "Zippy", "snacks", "hotdog"],
  ["Chicken Momos", "", "Zippy", "snacks", "momos"],
  ["Chicken Poppers", "1 kg", "Zippy", "snacks", "popcorn"],
  ["Nuggets", "1 kg", "Zippy", "snacks", "nuggets"],
  ["Veg Momo", "", "Zippy", "snacks", "momos"],
  // Meatza
  ["Chicken Bites", "500 g", "Meatza", "snacks", "popcorn"],
  ["Chicken Breast Boneless", "2 kg", "Meatza", "chicken", "breast"],
  ["Cheese Ball", "1 kg", "Meatza", "snacks", "cheeseball"],
  ["Chicken Burger Patty", "1 kg", "Meatza", "snacks", "patty"],
  ["Chicken Nuggets", "1 kg", "Meatza", "snacks", "nuggets"],
  ["Chicken Value Sausage", "1 kg", "Meatza", "snacks", "sausage"],
  ["Grilled Chicken Burger Patty", "1 kg", "Meatza", "snacks", "patty"],
  ["Seekh Kebab", "1 kg", "Meatza", "snacks", "kebab"],
  ["Zing BBL Strips", "1 kg", "Meatza", "snacks", "strips"],
  ["Zing Chicken Bites", "1 kg", "Meatza", "snacks", "popcorn"],
  // CP
  ["Breaded Chicken Lollipop", "1 kg", "CP", "snacks", "lollipop"],
  ["Burger Patty Coated", "1 kg", "CP", "snacks", "patty"],
  ["Chicken Spring Roll", "1 kg", "CP", "snacks", "springroll"],
  ["Crispy Chicken Tender", "1 kg", "CP", "snacks", "strips"],
  ["Chicken Value Burger Patty", "1 kg", "CP", "snacks", "patty"],
  ["Premium Veg Spring Roll", "1 kg", "CP", "snacks", "springroll"],
  ["Chicken Nuggets", "1 kg", "CP", "snacks", "nuggets"],
  // Foodrite
  ["Chipotle Mayo", "1 kg", "Foodrite", "sauces", "mayo"],
  ["Ginger Garlic Paste", "1 kg", "Foodrite", "pantry", "gingergarlic"],
  ["Green Chilli Sauce Sachet", "8 g", "Foodrite", "sauces", "chillisauce"],
  ["Green Chilli Sauce", "5 kg", "Foodrite", "sauces", "chillisauce"],
  ["Pizza & Pasta Sauce", "1 kg", "Foodrite", "sauces", "pizzasauce"],
  ["Red Chilli Sauce", "5 kg", "Foodrite", "sauces", "chillisauce"],
  ["Salad Mayo", "1 kg", "Foodrite", "sauces", "mayo"],
  ["Tomato Ketchup Sachet", "8 g", "Foodrite", "sauces", "ketchup"],
  ["Tomato Sauce", "1 kg", "Foodrite", "sauces", "ketchup"],
  ["Tomato Sauce", "5 kg", "Foodrite", "sauces", "ketchup"],
  ["Veg Mayonnaise", "1 kg", "Foodrite", "sauces", "mayo"],
  // Habit
  ["Black Olives Pitted", "430 g", "Habit", "pantry", "olives"],
  ["Black Olives Sliced", "430 g", "Habit", "pantry", "olives"],
  ["Black Olives Sliced", "3 kg", "Habit", "pantry", "olives"],
  ["Breadcrumbs", "1 kg", "Habit", "pantry", "breadcrumbs"],
  ["Chilli Flakes", "1 kg", "Habit", "spices", "flakes"],
  ["Gherkins Whole", "680 g", "Habit", "pantry", "pickles"],
  ["Green Olives Sliced", "430 g", "Habit", "pantry", "greenolives"],
  ["Jalapeño Sliced", "2.9 kg", "Habit", "pantry", "jalapeno"],
  ["Jalapeño Sliced", "680 g", "Habit", "pantry", "jalapeno"],
  ["Mustard Kasundi Sauce", "1 kg", "Habit", "sauces", "mustard"],
  ["Green Olives Pitted", "430 g", "Habit", "pantry", "greenolives"],
  ["Macaroni Pasta", "500 g", "Habit", "pantry", "macaroni"],
  ["Penne Pasta", "500 g", "Habit", "pantry", "pasta"],
  ["Spaghetti Pasta", "500 g", "Habit", "pantry", "spaghetti"],
  ["Tomato Ketchup", "950 g", "Habit", "sauces", "ketchup"],
  ["Tomato Purée", "825 g", "Habit", "pantry", "tomato"],
  // Sano
  ["Olive Pomace Oil", "1 L", "Sano", "pantry", "oil"],
  // VKL
  ["Aromatic Mix", "500 g", "VKL", "spices", "spices"],
  ["Cajun Spice Mix", "400 g", "VKL", "spices", "spices"],
  ["Extra Hot & Spicy Marinade", "1 kg", "VKL", "spices", "marinade"],
  ["Irani Chaya Premix", "1 kg", "VKL", "drinks", "chai"],
  ["Mild Breading", "1 kg", "VKL", "spices", "breadcrumbs"],
  ["Piri Piri Marinade", "1 kg", "VKL", "spices", "marinade"],
  ["Piri Piri Sprinkler", "250 g", "VKL", "spices", "flakes"],
  ["Tandoori Tikka Base", "500 g", "VKL", "spices", "marinade"],
  // Naturesmith
  ["Basil", "125 g", "Naturesmith", "spices", "herbs"],
  ["Choice Zaatar Powder", "1 kg", "Naturesmith", "spices", "herbs"],
  ["Arabian 7 Spice Powder", "400 g", "Naturesmith", "spices", "spices"],
  ["Chilli Flakes Sachet", "", "Naturesmith", "spices", "flakes"],
  ["Dry Rosemary", "", "Naturesmith", "spices", "herbs"],
  ["Garlic Powder", "400 g", "Naturesmith", "spices", "spices"],
  ["Onion Powder", "400 g", "Naturesmith", "spices", "spices"],
  ["Oregano Sachet", "", "Naturesmith", "spices", "herbs"],
  ["Paprika Powder", "400 g", "Naturesmith", "spices", "spices"],
  ["Shawarma Spice", "500 g", "Naturesmith", "spices", "spices"],
  ["Sweet Paprika", "400 g", "Naturesmith", "spices", "spices"],
  ["Thyme", "1 kg", "Naturesmith", "spices", "herbs"],
  ["Chilli Flakes", "1 kg", "Naturesmith", "spices", "flakes"],
  // Paras
  ["Cooking Butter", "500 g", "Paras", "dairy", "butter"],
  ["Frozen Paneer", "1 kg", "Paras", "dairy", "paneer"],
  ["Frozen Green Peas", "1 kg", "Paras", "snacks", "peas"],
  ["Mozzarella Cheese", "2 kg", "Paras", "dairy", "mozzarella"],
  // Others
  ["Tortilla Wrap 8.5 inch", "", "Fresh To Go", "pantry", "tortilla"],
  ["Tortilla Wrap 10 inch", "", "Fresh To Go", "pantry", "tortilla"],
  ["Sweet Chilli Sauce", "980 g", "Meaoranom", "sauces", "chillisauce"],
  ["Sriracha Chilli Sauce", "570 g", "Panich", "sauces", "chillisauce"],
  ["Hot Pepper Paste", "500 g", "First Choice", "pantry", "pepperpaste"],
  ["Sliced Black Olives", "3 kg", "First Choice", "pantry", "olives"],
  ["Tahini", "1 kg", "First Choice", "pantry", "tahini"],
  ["Milk Compound", "500 g", "Micks", "pantry", "chocolate"],
  ["Nutalia Hazelnut Paste", "1 kg", "Micks", "pantry", "hazelnut"],
  ["Pistachio Paste", "1 kg", "Micks", "pantry", "pistachio"],
  ["Pistachio Spread", "1 kg", "Liso", "pantry", "pistachio"],
  ["Cornflakes", "1 kg", "Bakers", "pantry", "cornflakes"],
  // Frozen chicken
  ["Frozen Whole Chicken", "1.1 kg", "", "chicken", "wholechicken"],
  ["Frozen Whole Chicken", "1.2 kg", "", "chicken", "wholechicken"],
  ["Frozen Breast Boneless", "2 kg", "", "chicken", "breast"],
  ["Frozen Shawarma Chicken", "2 kg", "", "chicken", "shawarma"],
  ["Frozen Chicken Wings", "2 kg", "", "chicken", "wings"],
  ["Frozen Chicken Lollipop", "2 kg", "", "chicken", "lollipop"],
  ["9 Cut Frozen Chicken", "", "", "chicken", "chickencut"],
];

/** Add confirmed prices here by product id, e.g. "leveza-chick-pop-1-kg": "₹450". */
const PRICES: Record<string, string> = {};

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const seen = new Set<string>();
export const PRODUCTS: Product[] = ROWS.map(([name, size, brand, category, photo]) => {
  let id = slug([brand, name, size].filter(Boolean).join(" "));
  while (seen.has(id)) id += "-x";
  seen.add(id);
  return {
    id,
    name,
    brand: brand || undefined,
    size: size || undefined,
    category,
    photo,
    description: DESCRIPTIONS[photo] ?? "",
    price: PRICES[id],
  };
});

const files = import.meta.glob("../assets/products/*.webp", { eager: true, import: "default" }) as Record<
  string,
  string
>;

/** Image URLs for a photo type (one shared photo per product type). */
export const productImage = (photo: string) => {
  const find = (w: number) => Object.entries(files).find(([path]) => path.endsWith(`/${photo}-${w}.webp`))?.[1];
  return { small: find(480), large: find(800) };
};
