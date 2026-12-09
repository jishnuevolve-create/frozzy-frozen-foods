import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CATEGORIES, PRODUCTS, productImage, type Category, type Product } from "../data/products";
import { createWhatsAppLink, MESSAGES } from "../utils/whatsapp";
import { Reveal, ScallopEdge, WhatsAppIcon } from "./ui";

const categoryLabel = (id: Product["category"]) => CATEGORIES.find((c) => c.id === id)?.label ?? "";

function ProductCard({ product }: { product: Product }) {
  const img = productImage(product.photo);
  const title = product.brand ? `${product.brand} ${product.name}` : product.name;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-cream shadow-card ring-1 ring-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-sage">
        {img.large && (
          <img
            src={img.large}
            srcSet={`${img.small} 480w, ${img.large} 800w`}
            sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 92vw"
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            alt={`${title}, representative photo`}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
          />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-forest backdrop-blur">
          {categoryLabel(product.category)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {product.brand && (
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#9a7b3c]">{product.brand}</p>
        )}
        <h3 className="mt-1 text-[1.3rem] leading-tight">{product.name}</h3>
        <p className="mt-2 text-[0.93rem] leading-relaxed text-charcoal/70">{product.description}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div className="text-sm">
            {product.size && <p className="font-semibold text-emerald-ink">{product.size}</p>}
            <p className={product.price ? "font-display text-xl text-forest" : "text-charcoal/55"}>
              {product.price ?? "Ask for price"}
            </p>
          </div>
          <a
            href={createWhatsAppLink(MESSAGES.product(title, product.size))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !min-h-[44px] shrink-0 !px-4 text-sm"
            aria-label={`Order ${title} on WhatsApp`}
          >
            <WhatsAppIcon className="h-4 w-4" />
            Order Now
          </a>
        </div>
      </div>
    </article>
  );
}

const PAGE = 12;
const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
const haystack = new Map(PRODUCTS.map((p) => [p.id, norm(`${p.brand ?? ""} ${p.name} ${p.size ?? ""} ${categoryLabel(p.category)}`)]));

export default function Products() {
  const [active, setActive] = useState<Category["id"]>("all");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);
  const reduce = useReducedMotion();
  const list = useMemo(() => {
    const words = norm(query).split(/s+/).filter(Boolean);
    return PRODUCTS.filter(
      (p) =>
        (active === "all" || p.category === active) &&
        words.every((w) => haystack.get(p.id)!.includes(w)),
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
              {PRODUCTS.length} products across frozen snacks, chicken, dairy, syrups, sauces, pantry and spices.
            </p>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-charcoal/60">
            Tap <span className="font-semibold text-forest">Order Now</span> on any product. WhatsApp opens with
            your message ready to send.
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
                <ProductCard product={p} />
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
            <button
              type="button"
              onClick={() => setShown((n) => n + PAGE * 2)}
              className="btn-ghost px-7"
            >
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
    </section>
  );
}
