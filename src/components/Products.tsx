import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CATEGORIES,
  ITEM_COUNT,
  PRODUCTS,
  optionValues,
  productImage,
  type Category,
  type Product,
  type Variant,
} from "../data/products";
import { createWhatsAppLink, MESSAGES } from "../utils/whatsapp";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_EVENT, Reveal, WhatsAppIcon } from "./ui";

type Axis = "brand" | "type" | "size";

const categoryLabel = (id: Product["category"]) => CATEGORIES.find((c) => c.id === id)?.label ?? "";

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

/** "3 brands · 6 flavours · 2 sizes" */
function optionSummary(p: Product) {
  const parts: string[] = [];
  const brands = optionValues(p, "brand").length;
  const types = optionValues(p, "type").length;
  const sizes = optionValues(p, "size").length;
  if (brands > 1) parts.push(plural(brands, "brand"));
  if (types > 1) parts.push(plural(types, p.typeLabel.toLowerCase()));
  if (sizes > 1) parts.push(plural(sizes, "size"));
  return parts.join(" · ");
}

/** Text used in the WhatsApp message for one option. */
const variantTitle = (p: Product, x: Variant) =>
  [x.brand && x.brand !== "Standard" ? x.brand : "", p.name, x.type ? `– ${x.type}` : ""].filter(Boolean).join(" ");

function OrderButton({ product, variant, className = "" }: { product: Product; variant: Variant; className?: string }) {
  const title = variantTitle(product, variant);
  return (
    <a
      href={createWhatsAppLink(MESSAGES.product(title, variant.size))}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-primary ${className}`}
      aria-label={`Order ${title}${variant.size ? `, ${variant.size}` : ""} on WhatsApp`}
    >
      <WhatsAppIcon className="h-4 w-4" />
      Order on WhatsApp
    </a>
  );
}

function Photo({ photo, alt, sizes }: { photo: string; alt: string; sizes: string }) {
  const img = productImage(photo);
  if (!img.large) return null;
  return (
    <img
      src={img.large}
      srcSet={`${img.small} 480w, ${img.large} 900w`}
      sizes={sizes}
      width={900}
      height={900}
      loading="lazy"
      decoding="async"
      alt={alt}
      className="h-full w-full object-cover"
    />
  );
}

function ProductCard({ product, onOpen }: { product: Product; onOpen: () => void }) {
  const single = product.variants.length === 1 ? product.variants[0] : null;
  const brands = optionValues(product, "brand").filter((b) => b !== "Standard");
  const details = single
    ? [brands[0], single.size].filter(Boolean).join(" · ")
    : [brands.length === 1 ? brands[0] : "", optionSummary(product)].filter(Boolean).join(" · ");
  return (
    <article className="group flex h-full flex-col">
      <button
        type="button"
        onClick={onOpen}
        className="relative block aspect-square overflow-hidden rounded-card bg-sage text-left shadow-card transition-shadow duration-500 group-hover:shadow-lift"
        aria-label={`See details for ${product.name}`}
      >
        <div className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]">
          <Photo
            photo={product.photo}
            alt={`${product.name}, representative photo`}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
          />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[0.78rem] font-semibold text-forest backdrop-blur">
          {categoryLabel(product.category)}
        </span>
      </button>

      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-[1.45rem] leading-tight">{product.name}</h3>
        <p className="mt-1.5 leading-relaxed text-charcoal/75">{product.description}</p>
        {details && <p className="mt-2 text-[0.93rem] font-semibold text-moss">{details}</p>}
        {single?.price && <p className="mt-2 font-display text-xl font-semibold text-forest">{single.price}</p>}

        <div className="mt-auto flex gap-2 pt-5">
          {single ? (
            <OrderButton product={product} variant={single} className="flex-1" />
          ) : (
            <>
              <button type="button" onClick={onOpen} className="btn-primary flex-1">
                Choose from {product.variants.length} options
              </button>
              <a
                href={createWhatsAppLink(MESSAGES.product(product.name))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ask about ${product.name} on WhatsApp`}
                className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full border border-forest/20 text-forest transition-colors hover:border-[#128C4B] hover:bg-[#128C4B] hover:text-cream"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

const AXES: Axis[] = ["brand", "type", "size"];

function ProductDialog({ product, onClose }: { product: Product; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const current = product.variants[index];
  const axes = AXES.filter((a) => optionValues(product, a).length > 1);
  const labels: Record<Axis, string> = { brand: "Brand", type: product.typeLabel, size: "Pack size" };

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  /** Variants that match every currently selected option except `axis`. */
  const compatible = (axis: Axis) =>
    product.variants.filter((x) => axes.every((a) => a === axis || x[a] === current[a]));

  const choose = (axis: Axis, value: string) => {
    const withValue = product.variants.map((x, i) => [x, i] as const).filter(([x]) => x[axis] === value);
    const score = (x: Variant) => axes.filter((a) => a !== axis && x[a] === current[a]).length;
    const best = withValue.reduce((a, b) => (score(b[0]) > score(a[0]) ? b : a));
    setIndex(best[1]);
  };

  const brandLine = current.brand && current.brand !== "Standard" ? current.brand : "";

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-forest-deep/60 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-dialog-title"
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-card bg-white shadow-lift sm:rounded-card md:flex-row"
        initial={reduce ? false : { y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduce ? { opacity: 0 } : { y: 40, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-2xl leading-none text-forest shadow-card backdrop-blur hover:bg-white"
          aria-label="Close"
        >
          ×
        </button>

        <div className="h-[26vh] shrink-0 bg-sage md:h-auto md:w-[44%]">
          <Photo
            photo={current.photo ?? product.photo}
            alt={`${variantTitle(product, current)}, representative photo`}
            sizes="(min-width: 768px) 340px, 100vw"
          />
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-6 sm:p-8">
          <p className="text-sm font-semibold text-moss">
            {categoryLabel(product.category)}
          </p>
          <h3 id="product-dialog-title" className="mt-2 pr-10 text-[1.8rem] leading-tight">
            {product.name}
          </h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-charcoal/70">{product.description}</p>

          {axes.map((axis) => {
            const ok = new Set(compatible(axis).map((x) => x[axis]));
            return (
              <fieldset key={axis} className="mt-6">
                <legend className="text-sm font-semibold text-forest-deep">
                  {labels[axis]}
                  <span className="ml-2 font-normal text-charcoal/70">{current[axis] ?? "—"}</span>
                </legend>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {optionValues(product, axis).map((value) => {
                    const selected = current[axis] === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => choose(axis, value)}
                        className={`min-h-[40px] rounded-full border px-4 text-sm font-medium transition-colors ${
                          selected
                            ? "border-forest bg-forest text-cream"
                            : ok.has(value)
                              ? "border-forest/20 bg-white text-forest-deep hover:border-forest/50"
                              : "border-dashed border-forest/20 bg-transparent text-charcoal/70 hover:border-forest/40"
                        }`}
                      >
                        {value}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            );
          })}

          <div className="mt-7 rounded-2xl bg-sage p-4 text-sm">
            <p className="font-semibold text-forest-deep">Your choice</p>
            <p className="mt-1 text-charcoal/80">
              {[brandLine, product.name, current.type, current.size].filter(Boolean).join(" · ")}
            </p>
            <p className={`mt-1 ${current.price ? "font-display text-xl text-forest" : "text-charcoal/70"}`}>
              {current.price ?? "Ask for price on WhatsApp"}
            </p>
          </div>

          <OrderButton product={product} variant={current} className="mt-5 w-full" />
          <p className="mt-3 text-center text-xs text-charcoal/70">Photo is for illustration only.</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const haystack = new Map(
  PRODUCTS.map((p) => [
    p.id,
    norm(
      [p.name, categoryLabel(p.category), ...p.variants.flatMap((x) => [x.brand ?? "", x.type ?? "", x.size ?? ""])].join(
        " ",
      ),
    ),
  ]),
);

type CatId = Exclude<Category["id"], "all">;

/** Photo and one-line blurb for each category tile. */
const CATEGORY_INFO: Record<CatId, { photo: string; blurb: string; tile: string }> = {
  snacks: { photo: "vegfinger", blurb: "Fries, nuggets, momos, patties, spring rolls and more.", tile: "lg:col-span-7" },
  chicken: { photo: "wings", blurb: "Whole chicken, boneless breast, wings and shawarma cuts.", tile: "lg:col-span-5" },
  dairy: { photo: "mozzarella", blurb: "Mozzarella, cheese slices, cheddar, butter and paneer.", tile: "lg:col-span-4" },
  drinks: { photo: "monin", blurb: "Fruit crushes, mocktail and café syrups, frappé and chai.", tile: "lg:col-span-4" },
  sauces: { photo: "sriracha", blurb: "Mayo, ketchup, chilli, BBQ, pizza sauce and dips.", tile: "lg:col-span-4" },
  pantry: { photo: "greenolives", blurb: "Olives, jalapeños, pasta, noodles, oil and spreads.", tile: "lg:col-span-5" },
  spices: { photo: "spices", blurb: "Chilli flakes, herbs, spice powders and marinades.", tile: "lg:col-span-4" },
};

const CATS = CATEGORIES.filter((c): c is Category & { id: CatId } => c.id !== "all");
const inCategory = (id: CatId) => PRODUCTS.filter((p) => p.category === id);
const optionCount = (list: Product[]) => list.reduce((n, p) => n + p.variants.length, 0);

function CategoryTile({ id, label, onOpen }: { id: CatId; label: string; onOpen: () => void }) {
  const info = CATEGORY_INFO[id];
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative isolate flex h-full min-h-[21rem] w-full flex-col justify-end overflow-hidden rounded-card p-6 text-left text-cream lg:min-h-[25rem] lg:p-8"
    >
      <div className="absolute inset-0 -z-20 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]">
        <Photo photo={info.photo} alt="" sizes="(min-width: 1024px) 50vw, (min-width: 640px) 45vw, 92vw" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-ink via-forest-ink/50 via-40% to-transparent" />
      <span className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-forest transition-colors duration-300 group-hover:bg-gold">
        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="text-[2rem] leading-none !text-cream lg:text-[2.4rem]">{label}</h3>
      <p className="mt-3 max-w-sm leading-relaxed text-cream/85">{info.blurb}</p>
      <p className="mt-3 text-[0.93rem] font-semibold text-gold">See {plural(inCategory(id).length, "product")}</p>
    </button>
  );
}

function ProductGrid({ list, onOpen }: { list: Product[]; onOpen: (p: Product) => void }) {
  const reduce = useReducedMotion();
  return (
    <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
      {list.map((p, i) => (
        <motion.li
          key={p.id}
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProductCard product={p} onOpen={() => onOpen(p)} />
        </motion.li>
      ))}
    </ul>
  );
}

export default function Products() {
  const [active, setActive] = useState<CatId | null>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Product | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const topRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const words = norm(query).split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    return PRODUCTS.filter((p) => words.every((w) => haystack.get(p.id)!.includes(w)));
  }, [query]);

  const scrollTop = () => {
    const el = topRef.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 96;
    if (Math.abs(window.scrollY - y) > 40) window.scrollTo({ top: y, behavior: "smooth" });
  };

  // Phone back button returns from a category to the category list.
  useEffect(() => {
    const onPop = (e: PopStateEvent) => setActive((e.state?.frozzyCategory as CatId | undefined) ?? null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const openCategory = (id: CatId) => {
    setQuery("");
    if (active === null) history.pushState({ frozzyCategory: id }, "", "#products");
    else history.replaceState({ frozzyCategory: id }, "", "#products");
    setActive(id);
    requestAnimationFrame(scrollTop);
  };

  // Category links elsewhere on the page (hero, footer) open a category here.
  const openRef = useRef(openCategory);
  openRef.current = openCategory;
  useEffect(() => {
    const onEvent = (e: Event) => openRef.current((e as CustomEvent<CatId>).detail);
    window.addEventListener(CATEGORY_EVENT, onEvent);
    return () => window.removeEventListener(CATEGORY_EVENT, onEvent);
  }, []);

  const showAll = () => {
    if (history.state?.frozzyCategory) history.back();
    else setActive(null);
    requestAnimationFrame(scrollTop);
  };

  const current = CATS.find((c) => c.id === active);

  return (
    <section id="products" className="relative bg-cream py-24 sm:py-32">
      <div className="container-site">
        <Reveal className="grid items-end gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <h2 className="h-section max-w-[13ch]">Explore our frozen food collection</h2>
          <p className="lead">
            {PRODUCTS.length} products and {ITEM_COUNT} options in {CATS.length} categories. Pick a product, choose the
            brand, flavour and pack size, and WhatsApp opens with your message ready to send.
          </p>
        </Reveal>

        <div ref={topRef} className="mt-10 flex max-w-md items-center gap-2">
          <label htmlFor="product-search" className="sr-only">
            Search all products
          </label>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all products, e.g. mayo, Monin, fries"
            className="block min-h-[48px] w-full rounded-full border border-forest/15 bg-white px-5 text-[1rem] text-charcoal placeholder:text-charcoal/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15"
          />
        </div>

        {results ? (
          <div>
            <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-[1.7rem] leading-tight">
                {results.length ? `${plural(results.length, "result")} for “${query.trim()}”` : `No results for “${query.trim()}”`}
              </h3>
              <button type="button" onClick={() => setQuery("")} className="text-sm font-semibold text-forest underline-offset-4 hover:underline">
                Clear search
              </button>
            </div>
            {results.length ? (
              <ProductGrid list={results} onOpen={setOpen} />
            ) : (
              <p className="mt-4 text-charcoal/65">Try another word, browse the categories, or ask us on WhatsApp.</p>
            )}
          </div>
        ) : current ? (
          <div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <button type="button" onClick={showAll} className="btn-ghost !min-h-[42px] !px-4 text-sm">
                  <span aria-hidden="true">←</span> All categories
                </button>
                <h3 className="mt-5 text-[2rem] leading-tight sm:text-[2.4rem]">{current.label}</h3>
                <p className="mt-1 text-charcoal/65">
                  {plural(inCategory(current.id).length, "product")} · {optionCount(inCategory(current.id))} options
                </p>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Switch category"
              className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
            >
              {CATS.map((c) => {
                const selected = c.id === current.id;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => !selected && openCategory(c.id)}
                    className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors ${
                      selected
                        ? "border-forest bg-forest text-cream"
                        : "border-forest/15 bg-white text-forest-deep hover:border-forest/40"
                    }`}
                  >
                    {c.label}
                    <span className={`text-sm ${selected ? "text-gold" : "text-charcoal/70"}`}>{inCategory(c.id).length}</span>
                  </button>
                );
              })}
            </div>

            <ProductGrid key={current.id} list={inCategory(current.id)} onOpen={setOpen} />
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
            {CATS.map((c, i) => (
              <Reveal key={c.id} delay={(i % 3) * 0.06} className={`h-full ${CATEGORY_INFO[c.id].tile}`}>
                <CategoryTile id={c.id} label={c.label} onOpen={() => openCategory(c.id)} />
              </Reveal>
            ))}
            <Reveal delay={0.12} className="h-full lg:col-span-3">
              <a
                  href={createWhatsAppLink(MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full min-h-[15rem] w-full flex-col justify-end rounded-card bg-forest p-6 text-cream transition-colors hover:bg-forest-ink lg:p-8"
                >
                  <WhatsAppIcon className="mb-auto h-9 w-9 text-gold" />
                  <h3 className="mt-8 text-[1.7rem] leading-tight !text-cream">Can’t find something?</h3>
                  <p className="mt-2 leading-relaxed text-cream/75">
                    Ask us on WhatsApp for prices, stock and wholesale orders.
                  </p>
                  <span className="mt-4 font-semibold text-gold">Chat with us</span>
              </a>
            </Reveal>
          </div>
        )}

        <p className="mt-10 text-center text-sm text-charcoal/70">
          Photos show the type of product and are for illustration only (free stock images from Unsplash). Ask us on
          WhatsApp for prices and availability.
        </p>
      </div>

      <AnimatePresence>{open && <ProductDialog key={open.id} product={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
