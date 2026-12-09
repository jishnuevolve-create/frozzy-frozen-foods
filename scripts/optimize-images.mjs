// Converts the source photos in raw/ into optimised WebP files in src/assets.
// Run with: npm run images   (only needed when you add or replace a photo)
//
// To use a real product photo: put a JPG/PNG in raw/products/<product-id>.jpg
// and run `npm run images`. It overrides the stock photo for that product.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const raw = (...p) => path.join(root, "raw", ...p);
const out = (...p) => path.join(root, "src", "assets", ...p);

// Unsplash photo ids (free licence, https://unsplash.com/license).
// raw/stock holds the product-type photos; raw/photos and raw/p2 the site scenes.
const P1 = "photos";
const P2 = "p2";
const S = "stock";
// One photo per product type (the `photo` key in src/data/products.ts).
const productSources = {
  fries: [P1, "1762303441992-ab59156602a4"],
  smiles: [S, "1589311671025-647c03293eaa"],
  nuggets: [S, "1562967916-eb82221dfb92"],
  popcorn: [S, "1767469576675-0c02a8d66f4c"],
  strips: [P1, "1647724394693-2c93af726785"],
  lollipop: [S, "1696950171387-dc808171711e"],
  wings: [S, "1608039755401-742074f0548d"],
  patty: [S, "1659345737306-7022e0687e0d"],
  vegpatty: [S, "1586190848861-99aa4a171e90"],
  springroll: [S, "1768701544400-dfa8ca509d10"],
  momos: [S, "1694923450868-b432a8ee52aa"],
  samosa: [S, "1601050690597-df0568f70950"],
  vegfinger: [S, "1626011852881-4609127619a8"],
  cheeseball: [S, "1742811893131-6a694b66aded"],
  hotdog: [S, "1638368593249-7cadb261e8b3"],
  sausage: [S, "1585325701165-351af916e581"],
  kebab: [S, "1599487488170-d11ec9c172f0"],
  peas: [S, "1592394533824-9440e5d68530"],
  wholechicken: [S, "1587593810167-a84920ea0781"],
  breast: [S, "1633096013004-e2cb4023b560"],
  chickencut: [S, "1604503468506-a8da13d82791"],
  shawarma: [S, "1530469912745-a215c6b256ea"],
  cheeseslice: [P2, "1683314573422-649a3c6ad784"],
  cheddar: [S, "1589881133595-a3c085cb731d"],
  mozzarella: [S, "1594007654729-407eedc4be65"],
  diced: [S, "1769458313937-b5ad8f84942e"],
  butter: [S, "1719148162837-63d2f256231f"],
  creamcheese: [S, "1707079266703-b67f36a881f1"],
  paneer: [S, "1631452180519-c014fe946bc7"],
  pulp: [S, "1622597467821-df79dcb4f94d"],
  mango: [S, "1623065422902-30a2d299bbe4"],
  syrup: [P2, "1654074518423-750767f571a9"],
  bluesyrup: [S, "1682629906883-76eaa5e03693"],
  mojito: [S, "1546171753-97d7676e4602"],
  strawberry: [S, "1579954115545-a95591f28bfc"],
  coffee: [S, "1761673930163-8d3d6d73cd7a"],
  frappe: [S, "1718267050202-9b1b6bfb8545"],
  mayo: [S, "1562114808-b4b33cf60f4f"],
  ketchup: [P2, "1472476443507-c7a5948772fc"],
  chillisauce: [S, "1615810227931-4d9f62fd02aa"],
  bbq: [S, "1766589221562-e16eeacca795"],
  mustard: [S, "1532641140-28932037521b"],
  cheesedip: [P2, "1612773843298-44dcdd45d865"],
  pizzasauce: [S, "1752627559682-9b7f0f0ded4e"],
  schezwan: [S, "1617692855027-33b14f061079"],
  olives: [P1, "1596099477998-880bc06e09f9"],
  greenolives: [P2, "1622341357129-c460d41da93d"],
  jalapeno: [P1, "1770353361865-608a07f03ef8"],
  pickles: [S, "1650072395437-223b4906207d"],
  pasta: [P1, "1646953568310-8def6eb5a317"],
  spaghetti: [S, "1551892374-ecf8754cf8b0"],
  macaroni: [S, "1667499989723-c4ab9549d63c"],
  noodles: [S, "1789990662414-f607ba6405f3"],
  breadcrumbs: [P2, "1750680229991-726754d4d58b"],
  oil: [P2, "1474979266404-7eaacbcd87c5"],
  tomato: [S, "1752627559682-9b7f0f0ded4e"],
  gingergarlic: [S, "1630623093145-f606591c2546"],
  tortilla: [S, "1562059390-a761a084768e"],
  tahini: [S, "1562114808-b4b33cf60f4f"],
  pepperpaste: [S, "1615810227931-4d9f62fd02aa"],
  hazelnut: [P1, "1693858326799-3299d7317f69"],
  pistachio: [S, "1551238875-13b9d38454db"],
  chocolate: [S, "1575377427642-087cf684f29d"],
  cornflakes: [S, "1506368197720-c242fdaa44dc"],
  spices: [S, "1606914469633-bd39206ea739"],
  herbs: [S, "1771128264855-1c032332cbc8"],
  flakes: [S, "1678019964614-a6515d5efd44"],
  marinade: [S, "1610057099431-d73a1c9d2f2f"],
  chai: [S, "1761483281417-778013dc0177"],
};

const sceneSources = {
  "hero-main": [P1, "1768204039907-77a974159ef0", 1100, 1300],
  "hero-fries": [P1, "1630384060421-cb20d0e0649d", 560, 560],
  "about-pantry": [P1, "1592178036182-5400889dfc74", 1100, 1300],
  "about-spices": [P2, "1506368249639-73a05d6f6488", 560, 560],
  "banner": [P1, "1623653387945-2fd25214f8fc", 1920, 1080],
};

fs.mkdirSync(out("products"), { recursive: true });
fs.mkdirSync(out("images"), { recursive: true });
fs.mkdirSync(out("instagram"), { recursive: true });

const webp = { quality: 74, effort: 6 };

for (const [id, [dir, file]] of Object.entries(productSources)) {
  const override = ["jpg", "jpeg", "png", "webp"].map((e) => raw("products", `${id}.${e}`)).find(fs.existsSync);
  const src = override ?? raw(dir, `${file}.jpg`);
  for (const w of [480, 800]) {
    await sharp(src).resize(w, Math.round((w * 3) / 4), { fit: "cover", position: "attention" }).webp(webp).toFile(out("products", `${id}-${w}.webp`));
  }
}

for (const [name, [dir, file, w, h]] of Object.entries(sceneSources)) {
  const src = raw(dir, `${file}.jpg`);
  await sharp(src).resize(w, h, { fit: "cover", position: "attention" }).webp(webp).toFile(out("images", `${name}.webp`));
  const sw = Math.round(w / 2);
  await sharp(src).resize(sw, Math.round(h / 2), { fit: "cover", position: "attention" }).webp(webp).toFile(out("images", `${name}-sm.webp`));
}

for (const f of fs.readdirSync(raw("ig")).filter((f) => f.endsWith(".jpg"))) {
  await sharp(raw("ig", f)).resize(560, 700, { fit: "cover" }).webp({ quality: 80 }).toFile(out("instagram", f.replace(".jpg", ".webp")));
}

// Open Graph share image

console.log("Images optimised.");
