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
import { Reveal, ScallopEdge, WhatsAppIcon } from "./ui";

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
      Order Now
    </a>
  );
}

function Photo({ photo, alt, sizes }: { photo: string; alt: string; sizes: string }) {
  const img = productImage(photo);
  if (!img.large) return null;
  return (
    <img
      src={img.large}
      srcSet={`${img.small} 480w, ${img.large} 800w`}
      sizes={sizes}
      width={800}
      height={600}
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
  const summary = optionSummary(product);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-cream shadow-card ring-1 ring-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <button
        type="button"
        onClick={onOpen}
        className="relative block aspect-[4/3] overflow-hidden bg-sage text-left"
        aria-label={`See options for ${product.name}`}
      >
        <div className="h-full w-full transition duration-700 ease-out group-hover:scale-[1.05]">
          <Photo
            photo={product.photo}
            alt={`${product.name}, representative photo`}
            sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 92vw"
          />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-forest backdrop-blur">
          {categoryLabel(product.category)}
        </span>
        {product.variants.length > 1 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-forest px-3 py-1 text-[0.72rem] font-semibold text-cream">
            {product.variants.length} options
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {brands.length > 0 && (
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#9a7b3c]">
            {brands.length <= 2 ? brands.join(" · ") : plural(brands.length, "brand")}
          </p>
        )}
        <h3 className="mt-1 text-[1.3rem] leading-tight">{product.name}</h3>
        <p className="mt-2 text-[0.93rem] leading-relaxed text-charcoal/70">{product.description}</p>
        {summary && <p className="mt-3 text-sm font-semibold text-emerald-ink">{summary}</p>}

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          {single ? (
            <>
              <div className="text-sm">
                {single.size && <p className="font-semibold text-emerald-ink">{single.size}</p>}
                <p className={single.price ? "font-display text-xl text-forest" : "text-charcoal/55"}>
                  {single.price ?? "Ask for price"}
                </p>
              </div>
              <OrderButton product={product} variant={single} className="!min-h-[44px] shrink-0 !px-4 text-sm" />
            </>
          ) : (
            <>
              <p className="text-sm text-charcoal/55">Ask for price</p>
              <button type="button" onClick={onOpen} className="btn-primary !min-h-[44px] shrink-0 !px-5 text-sm">
                Choose options
              </button>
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
      className="fixed inset-0 z-[60] flex items-end justify-center bg-emerald-ink/60 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-dialog-title"
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[2rem] bg-cream shadow-lift sm:rounded-[2rem] md:flex-row"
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
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-cream/90 text-2xl leading-none text-forest shadow-card backdrop-blur hover:bg-white"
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
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#9a7b3c]">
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
                <legend className="text-sm font-semibold text-emerald-ink">
                  {labels[axis]}
                  <span className="ml-2 font-normal text-charcoal/55">{current[axis] ?? "—"}</span>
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
                              ? "border-forest/20 bg-white text-emerald-ink hover:border-forest/50"
                              : "border-dashed border-forest/20 bg-transparent text-charcoal/45 hover:border-forest/40"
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

          <div className="mt-7 rounded-2xl bg-mist p-4 text-sm">
            <p className="font-semibold text-emerald-ink">Your choice</p>
            <p className="mt-1 text-charcoal/80">
              {[brandLine, product.name, current.type, current.size].filter(Boolean).join(" · ")}
            </p>
            <p className={`mt-1 ${current.price ? "font-display text-xl text-forest" : "text-charcoal/55"}`}>
              {current.price ?? "Ask for price on WhatsApp"}
            </p>
          </div>

          <OrderButton product={product} variant={current} className="mt-5 w-full" />
          <p className="mt-3 text-center text-xs text-charcoal/50">Photo is for illustration only.</p>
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
const CATEGORY_INFO: Record<CatId, { photo: string; blurb: string }> = {
  snacks: { photo: "fries", blurb: "Fries, nuggets, momos, patties, spring rolls and more." },
  chicken: { photo: "shawarma", blurb: "Whole chicken, boneless breast, wings and shawarma cuts." },
  dairy: { photo: "mozzarella", blurb: "Mozzarella, cheese slices, cheddar, butter and paneer." },
  drinks: { photo: "mojito", blurb: "Fruit crushes, mocktail and café syrups, frappé and chai." },
  sauces: { photo: "mayo", blurb: "Mayo, ketchup, chilli, BBQ, pizza sauce and dips." },
  pantry: { photo: "olives", blurb: "Olives, jalapeños, pasta, noodles, oil and spreads." },
  spices: { photo: "spices", blurb: "Chilli flakes, herbs, spice powders and marinades." },
};

const CATS = CATEGORIES.filter((c): c is Category & { id: CatId } => c.id !== "all");
const inCategory = (id: CatId) => PRODUCTS.filter((p) => p.category === id);
const optionCount = (list: Product[]) => list.reduce((n, p) => n + p.variants.length, 0);

function CategoryTile({ id, label, onOpen }: { id: CatId; label: string; onOpen: () => void }) {
  const info = CATEGORY_INFO[id];
  const list = inCategory(id);
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative flex aspect-[4/3] w-full flex-col justify-end overflow-hidden rounded-[1.75rem] text-left shadow-card ring-1 ring-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:aspect-[4/5]"
    >
      <div className="absolute inset-0 transition duration-700 ease-out group-hover:scale-[1.06]">
        <Photo photo={info.photo} alt="" sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 92vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-ink/95 via-emerald-ink/45 to-transparent" />
      <div className="relative p-5 sm:p-6">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-gold">
          {plural(list.length, "product")} · {optionCount(list)} options
        </p>
        <h3 className="mt-1.5 text-[1.65rem] leading-tight text-cream">{label}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-cream/80">{info.blurb}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cream">
          View products
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </button>
  );
}

function ProductGrid({ list, onOpen }: { list: Product[]; onOpen: (p: Product) => void }) {
  const reduce = useReducedMotion();
  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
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

  const showAll = () => {
    if (history.state?.frozzyCategory) history.back();
    else setActive(null);
    requestAnimationFrame(scrollTop);
  };

  const current = CATS.find((c) => c.id === active);

  return (
    <section id="products" className="relative bg-mist pb-24 sm:pb-32">
      <ScallopEdge color="#FFF7E8" />
      <div className="container-site pt-16 sm:pt-24">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Our Collection</p>
            <h2 className="mt-5 text-[2.4rem] leading-[1.08] sm:text-5xl">Explore Our Frozen Food Collection</h2>
            <p className="mt-4 text-[1.05rem] text-charcoal/70">
              {PRODUCTS.length} products and {ITEM_COUNT} options in {CATS.length} categories. Pick a category to see
              everything in it.
            </p>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-charcoal/60">
            Choose a product, pick the brand, flavour and pack size, then tap{" "}
            <span className="font-semibold text-forest">Order Now</span>. WhatsApp opens with your message ready to send.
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
            className="block min-h-[48px] w-full rounded-full border border-forest/15 bg-cream px-5 text-[1rem] text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15"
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
                        : "border-forest/15 bg-cream text-emerald-ink hover:border-forest/40"
                    }`}
                  >
                    {c.label}
                    <span className={`text-xs ${selected ? "text-gold" : "text-charcoal/40"}`}>{inCategory(c.id).length}</span>
                  </button>
                );
              })}
            </div>

            <ProductGrid key={current.id} list={inCategory(current.id)} onOpen={setOpen} />
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {CATS.map((c, i) => (
              <Reveal key={c.id} delay={(i % 4) * 0.06} className="h-full">
                <CategoryTile id={c.id} label={c.label} onOpen={() => openCategory(c.id)} />
              </Reveal>
            ))}
            <Reveal delay={0.18} className="h-full">
              <a
                  href={createWhatsAppLink(MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex aspect-[4/3] h-full w-full flex-col justify-end rounded-[1.75rem] border-2 border-dashed border-forest/25 bg-cream p-6 transition hover:border-forest/60 sm:aspect-auto"
                >
                  <WhatsAppIcon className="h-8 w-8 text-forest" />
                  <h3 className="mt-4 text-[1.5rem] leading-tight">Can’t find something?</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">
                    Ask us on WhatsApp for prices, stock and wholesale orders.
                  </p>
                  <span className="mt-4 text-sm font-semibold text-forest">Chat with us →</span>
              </a>
            </Reveal>
          </div>
        )}

        <p className="mt-10 text-center text-sm text-charcoal/55">
          Photos show the type of product and are for illustration only (free stock images from Unsplash). Ask us on
          WhatsApp for prices and availability.
        </p>
      </div>

      <AnimatePresence>{open && <ProductDialog key={open.id} product={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
