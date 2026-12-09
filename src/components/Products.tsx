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

const PAGE = 12;
const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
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

export default function Products() {
  const [active, setActive] = useState<Category["id"]>("all");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<Product | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const reduce = useReducedMotion();
  const list = useMemo(() => {
    const words = norm(query).split(/\s+/).filter(Boolean);
    return PRODUCTS.filter(
      (p) => (active === "all" || p.category === active) && words.every((w) => haystack.get(p.id)!.includes(w)),
    );
  }, [active, query]);
  useEffect(() => setShown(PAGE), [active, query]);
  const visible = list.slice(0, shown);

  return (
    <section id="products" className="relative bg-mist pb-24 sm:pb-32">
      <ScallopEdge color="#FFF7E8" />
      <div className="container-site pt-16 sm:pt-24">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Our Collection</p>
            <h2 className="mt-5 text-[2.4rem] leading-[1.08] sm:text-5xl">Explore Our Frozen Food Collection</h2>
            <p className="mt-4 text-[1.05rem] text-charcoal/70">
              {PRODUCTS.length} products and {ITEM_COUNT} options across frozen snacks, chicken, dairy, syrups, sauces,
              pantry and spices.
            </p>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-charcoal/60">
            Tap a product to choose the brand, flavour and pack size, then tap{" "}
            <span className="font-semibold text-forest">Order Now</span>. WhatsApp opens with your message ready to send.
          </p>
        </Reveal>

        <div className="mt-10 max-w-md">
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or brands, e.g. mayo, Monin, fries"
            className="block min-h-[48px] w-full rounded-full border border-forest/15 bg-cream px-5 text-[1rem] text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15"
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter products by category"
          className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {CATEGORIES.map((c) => {
            const count = c.id === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c.id).length;
            const selected = active === c.id;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(c.id)}
                className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors ${
                  selected
                    ? "border-forest bg-forest text-cream"
                    : "border-forest/15 bg-cream text-emerald-ink hover:border-forest/40"
                }`}
              >
                {c.label}
                <span className={`text-xs ${selected ? "text-gold" : "text-charcoal/40"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <motion.ul layout={!reduce} className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => (
              <motion.li
                key={p.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} onOpen={() => setOpen(p)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {list.length === 0 && (
          <p className="mt-10 text-center text-charcoal/65">
            No products match “{query}”. Try another word, or ask us on WhatsApp.
          </p>
        )}

        {list.length > shown && (
          <div className="mt-10 flex flex-col items-center gap-2">
            <button type="button" onClick={() => setShown((n) => n + PAGE * 2)} className="btn-ghost px-7">
              Show more products
            </button>
            <p className="text-sm text-charcoal/55">
              Showing {visible.length} of {list.length}
            </p>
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
