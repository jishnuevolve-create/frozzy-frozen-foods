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
  smiles: [S, "1585325700319-b10fecb48f7b"],
  nuggets: [S, "1619881590738-a111d176d906"],
  popcorn: [S, "1696265498747-efc4c0dd7b98"],
  strips: [P1, "1647724394693-2c93af726785"],
  lollipop: [S, "1795793110897-d8de9283c96e"],
  wings: [S, "1727280376746-b89107a5b0df"],
  patty: [S, "1645024679624-e8351ac98f01"],
  vegpatty: [S, "1520072959219-c595dc870360"],
  springroll: [S, "1768701544400-dfa8ca509d10"],
  momos: [S, "1694923450868-b432a8ee52aa"],
  samosa: [S, "1601050690597-df0568f70950"],
  vegfinger: [S, "1734774924912-dcbb467f8599"],
  cheeseball: [S, "1742811893131-6a694b66aded"],
  hotdog: [S, "1678033382919-fa907632fdda"],
  sausage: [S, "1585325701165-351af916e581"],
  kebab: [S, "1708782341231-426344114ace"],
  peas: [S, "1592394533824-9440e5d68530"],
  wholechicken: [S, "1587593810167-a84920ea0781"],
  breast: [S, "1633096013004-e2cb4023b560"],
  chickencut: [S, "1624364543842-b0472614eb68"],
  shawarma: [S, "1530469912745-a215c6b256ea"],
  cheeseslice: [S, "1669490882811-703aa7f0d7a0"],
  cheddar: [S, "1589881133595-a3c085cb731d"],
  mozzarella: [S, "1776810250102-7459c4e0edc9"],
  diced: [S, "1584450086321-06632ca7faa7"],
  butter: [S, "1589985270826-4b7bb135bc9d"],
  creamcheese: [S, "1707079266703-b67f36a881f1"],
  paneer: [S, "1589647363585-f4a7d3877b10"],
  pulp: [S, "1622597467821-df79dcb4f94d"],
  mango: [S, "1623065422902-30a2d299bbe4"],
  syrup: [S, "1762631178352-f7ae732b42c4"],
  bluesyrup: [S, "1783705956680-195b93288b17"],
  mojito: [S, "1546171753-97d7676e4602"],
  strawberry: [S, "1579954115545-a95591f28bfc"],
  coffee: [S, "1761673930163-8d3d6d73cd7a"],
  frappe: [S, "1718267050202-9b1b6bfb8545"],
  mayo: [S, "1669994537466-433652ab10fa"],
  ketchup: [P2, "1472476443507-c7a5948772fc"],
  chillisauce: [S, "1612192666307-8dbd0c8a535a"],
  bbq: [S, "1766589221562-e16eeacca795"],
  mustard: [S, "1789470806674-e6bc17839bcb"],
  cheesedip: [S, "1734772257288-d53770c7707f"],
  pizzasauce: [S, "1514516816566-de580c621376"],
  schezwan: [S, "1764312194474-5996b4c1a4ff"],
  olives: [P1, "1596099477998-880bc06e09f9"],
  greenolives: [S, "1706378398576-57a21244ef7a"],
  jalapeno: [S, "1721602200922-e802bf9d8083"],
  pickles: [S, "1650072395437-223b4906207d"],
  pasta: [P1, "1646953568310-8def6eb5a317"],
  spaghetti: [S, "1551892374-ecf8754cf8b0"],
  macaroni: [S, "1667499989723-c4ab9549d63c"],
  noodles: [S, "1789990662414-f607ba6405f3"],
  breadcrumbs: [S, "1772915516745-3da7cb6b7e52"],
  oil: [P2, "1474979266404-7eaacbcd87c5"],
  tomato: [S, "1644882767097-2f1748d80ec9"],
  gingergarlic: [S, "1579705744772-f26014b5e084"],
  tortilla: [S, "1562059390-a761a084768e"],
  tahini: [S, "1786573407437-743e7f7b2b1b"],
  pepperpaste: [S, "1615810227931-4d9f62fd02aa"],
  hazelnut: [P1, "1693858326799-3299d7317f69"],
  pistachio: [S, "1502825751399-28baa9b81efe"],
  chocolate: [S, "1575377427642-087cf684f29d"],
  cornflakes: [S, "1506368197720-c242fdaa44dc"],
  spices: [S, "1606914469633-bd39206ea739"],
  herbs: [S, "1737099099970-448f8740df90"],
  flakes: [S, "1678019964614-a6515d5efd44"],
  marinade: [S, "1610057099431-d73a1c9d2f2f"],
  chai: [S, "1761483281417-778013dc0177"],
  rawlollipop: [S, "1610057099443-64836ddec508"],
  davinci: [S, "1599566097412-69d00510d74a"],
  monin: [S, "1603662953670-14a5344b936d"],
  barisco: [S, "1634398456981-cba685e87367"],
  maraca: [S, "1616077498072-ccba9b178fa5"],
  foodritemayo: [S, "1768203635611-c8542d3d1c6f"],
  dressing: [S, "1649509857226-b6f8ab4e6384"],
  sweetchilli: [S, "1779939855596-8506096e2ebe"],
  sriracha: [S, "1692302756206-3dd7506cb8f0"],
  chipotle: [S, "1595289922288-4aa5de86f5a0"],
  momochutney: [S, "1768046308289-469b32eeec5c"],
  oregano: [S, "1745793434534-77eafc1bbe99"],
  spicemix: [S, "1635355995448-77b02d33621d"],
};

const sceneSources = {
  "hero": [S, "1585325701956-60dd9c8553bc", 1700, 1700, "center", true],
  // one hero photo per category; "hero" above is Frozen Snacks
  "hero-chicken": ["hero", "chicken", 1500, 1500, "attention", false],
  "hero-dairy": ["hero", "dairy", 1500, 1500, "attention", false],
  "hero-drinks": ["hero", "juices", 1500, 1500, "attention", false],
  "hero-sauces": ["hero", "sauces", 1500, 1500, "south", false],
  "hero-pantry": ["hero", "pantry", 1500, 1500, "attention", true],
  "hero-spices": ["hero", "spices", 1500, 1500, "attention", false],
  "about-main": [S, "1670063648721-768ca3e57342", 1600, 1200, "attention", true],
  "retail": [S, "1627662166825-a860471632e4", 1100, 1300],
  "wholesale": [S, "1622021142947-da7dedc7c39a", 1100, 1300],
  "banner": [S, "1764018292116-003fd7d1a0ba", 1920, 1080],
  "ice": [S, "1609672919698-a60a3822d5e9", 1400, 1050, "attention", true],
};

// Moves blue and cyan areas to the logo green, keeping their brightness, so
// scene photos match the brand. Warm colours (the food) are left untouched.
const LOGO_HUE = 167;
async function greenBlues(file) {
  const { data, info } = await sharp(file).rotate().toColourspace("srgb").removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const [gr, gg, gb] = [0, 1, (LOGO_HUE - 120) / 60]; // pure logo hue
  for (let i = 0; i < data.length; i += 3) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    if (!d || max === r) continue;
    const hue = max === g ? 120 + (60 * (b - r)) / d : 240 + (60 * (r - g)) / d;
    if (hue <= LOGO_HUE) continue;
    const w = Math.min(1, (hue - LOGO_HUE) / 12) * Math.min(1, (330 - hue) / 40);
    if (w <= 0) continue;
    const c = d * 0.8;
    const base = Math.max(0, luma(r, g, b) - c * luma(gr, gg, gb));
    const k = Math.min(1, luma(r, g, b) / (c * luma(gr, gg, gb) || 1));
    data[i] += w * (base + c * k * gr - r);
    data[i + 1] += w * (Math.min(255, base + c * k * gg) - g);
    data[i + 2] += w * (Math.min(255, base + c * k * gb) - b);
  }
  return sharp(data, { raw: info }).png({ compressionLevel: 1 }).toBuffer();
}

fs.mkdirSync(out("products"), { recursive: true });
fs.mkdirSync(out("images"), { recursive: true });
fs.mkdirSync(out("instagram"), { recursive: true });

const webp = { quality: 74, effort: 6 };

for (const [id, [dir, file]] of Object.entries(productSources)) {
  const override = ["jpg", "jpeg", "png", "webp"].map((e) => raw("products", `${id}.${e}`)).find(fs.existsSync);
  const src = override ?? raw(dir, `${file}.jpg`);
  for (const w of [480, 900]) {
    await sharp(src).resize(w, w, { fit: "cover", position: "attention" }).webp(webp).toFile(out("products", `${id}-${w}.webp`));
  }
}

for (const [name, [dir, file, w, h, position = "attention", green = false]] of Object.entries(sceneSources)) {
  const src = green ? await greenBlues(raw(dir, `${file}.jpg`)) : raw(dir, `${file}.jpg`);
  await sharp(src).resize(w, h, { fit: "cover", position }).webp({ quality: 64, effort: 6 }).toFile(out("images", `${name}.webp`));
  const sw = Math.round(w / 2);
  await sharp(src).resize(sw, Math.round(h / 2), { fit: "cover", position }).webp({ quality: 64, effort: 6 }).toFile(out("images", `${name}-sm.webp`));
}

for (const f of fs.readdirSync(raw("ig")).filter((f) => f.endsWith(".jpg"))) {
  await sharp(raw("ig", f)).resize(560, 700, { fit: "cover" }).webp({ quality: 80 }).toFile(out("instagram", f.replace(".jpg", ".webp")));
}

// Open Graph share image

console.log("Images optimised.");
