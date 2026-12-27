import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowDown, Pause, Play } from "lucide-react";
import snacks from "../assets/images/hero.webp";
import snacksSm from "../assets/images/hero-sm.webp";
import chicken from "../assets/images/hero-chicken.webp";
import chickenSm from "../assets/images/hero-chicken-sm.webp";
import dairy from "../assets/images/hero-dairy.webp";
import dairySm from "../assets/images/hero-dairy-sm.webp";
import drinks from "../assets/images/hero-drinks.webp";
import drinksSm from "../assets/images/hero-drinks-sm.webp";
import sauces from "../assets/images/hero-sauces.webp";
import saucesSm from "../assets/images/hero-sauces-sm.webp";
import pantry from "../assets/images/hero-pantry.webp";
import pantrySm from "../assets/images/hero-pantry-sm.webp";
import spices from "../assets/images/hero-spices.webp";
import spicesSm from "../assets/images/hero-spices-sm.webp";
import { CATEGORIES, type CategoryId } from "../data/products";
import { createWhatsAppLink, MESSAGES } from "../utils/whatsapp";
import { WhatsAppIcon, openCategory, scrollToId } from "./ui";

/** How long each photo stays, in milliseconds. */
const SLIDE_MS = 6000;

/** One photo per category, in the same order as the links under the hero. */
const SLIDES: { id: CategoryId; src: string; sm: string; width: number; alt: string }[] = [
  { id: "snacks", src: snacks, sm: snacksSm, width: 1700, alt: "Golden crumb-coated cutlets in a pan with herbs and grilled lemon" },
  { id: "chicken", src: chicken, sm: chickenSm, width: 1500, alt: "Crispy chicken strip being dipped into a creamy sauce" },
  { id: "dairy", src: dairy, sm: dairySm, width: 1500, alt: "Slice of pizza lifted with long strings of melted cheese" },
  { id: "drinks", src: drinks, sm: drinksSm, width: 1500, alt: "Iced lime and mint drink on a wooden board" },
  { id: "sauces", src: sauces, sm: saucesSm, width: 1500, alt: "Red sauce poured over fried chicken wings" },
  { id: "pantry", src: pantry, sm: pantrySm, width: 1500, alt: "Bowl of hummus topped with chickpeas and olive oil" },
  { id: "spices", src: spices, sm: spicesSm, width: 1500, alt: "Heaped bowls of colourful ground spices" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(1); // photos are added one ahead, so the page stays light
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const bar = useRef<HTMLUListElement>(null);
  const playing = started && !paused && !reduce;

  // Begin once the page has loaded, so the extra photos never slow the first one.
  useEffect(() => {
    const start = () => setStarted(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const next = (active + 1) % SLIDES.length;
    setMounted((m) => Math.max(m, active + 2));
    let retry = 0;
    const go = () => {
      const img = images.current[next];
      if (img?.complete && img.naturalWidth) setActive(next);
      else retry = window.setTimeout(go, 400); // slow connection: keep the current photo
    };
    const timer = window.setTimeout(go, SLIDE_MS);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(retry);
    };
  }, [active, playing]);

  // On phones the links scroll sideways; keep the current one in view.
  useEffect(() => {
    const ul = bar.current;
    const li = ul?.children[active] as HTMLElement | undefined;
    if (ul && li && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: li.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  return (
    <section id="home" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-deep text-cream">
      <div className="hero-mask absolute inset-x-0 top-0 -z-10 h-[58svh] overflow-hidden lg:left-[30%] lg:h-full">
        {SLIDES.slice(0, mounted).map((s, i) => (
          <img
            key={s.id}
            ref={(el) => {
              images.current[i] = el;
            }}
            src={s.src}
            srcSet={`${s.sm} ${s.width / 2}w, ${s.src} ${s.width}w`}
            sizes="(min-width: 1024px) 70vw, 100vw"
            width={s.width}
            height={s.width}
            alt={s.alt}
            aria-hidden={i !== active}
            fetchPriority={i === 0 ? "high" : "low"}
            className={`hero-slide ${i === active ? "is-active" : ""} ${started && !reduce ? "is-moving" : ""}`}
          />
        ))}
      </div>
      {/* keeps the menu readable over the photos */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-forest-ink/90 to-transparent" />

      <div className="container-site flex flex-1 flex-col justify-end pb-10 pt-[40svh] lg:justify-center lg:pb-12 lg:pt-28">
        <h1 className="font-serif text-[clamp(2.9rem,14.4vw,3.6rem)] font-normal leading-[0.98] tracking-[-0.01em] !text-cream sm:text-[5.25rem] lg:text-[clamp(4.75rem,7.4vw,7.5rem)]">
          <span className="block whitespace-nowrap">Freezer cold.</span>{" "}
          <span className="block whitespace-nowrap text-gold">Golden hot.</span>
        </h1>
        <p className="mt-6 max-w-md text-[1.08rem] leading-relaxed text-cream/85">
          Frozen snacks, chicken, cheese, sauces and syrups from our store in Taliparamba, for home kitchens and for
          businesses. Order in one WhatsApp message.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("products");
            }}
            className="btn-cream"
          >
            Explore Our Products <ArrowDown className="h-4 w-4" />
          </a>
          <a href={createWhatsAppLink(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="btn-glass">
            <WhatsAppIcon className="h-[18px] w-[18px]" /> Order on WhatsApp
          </a>
        </div>
      </div>

      <nav aria-label="Product categories" className="border-t border-cream/15 bg-forest-ink/60 backdrop-blur-md">
        <div className="container-site flex items-center gap-5">
          <ul ref={bar} className="no-scrollbar relative flex min-w-0 flex-1 gap-7 overflow-x-auto lg:justify-between">
            {SLIDES.map((s, i) => (
              <li key={s.id} className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => openCategory(s.id)}
                  className={`min-h-[60px] text-[0.95rem] font-medium transition-colors duration-700 hover:text-gold ${
                    i === active ? "text-cream" : "text-cream/65"
                  }`}
                >
                  {CATEGORIES.find((c) => c.id === s.id)?.label}
                </button>
                {i === active && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-gold ${playing ? "hero-progress" : ""}`}
                    style={{ animationDuration: `${SLIDE_MS}ms` }}
                  />
                )}
              </li>
            ))}
          </ul>
          {!reduce && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play background photos" : "Pause background photos"}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/25 text-cream/80 transition-colors hover:border-cream/60 hover:text-cream"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          )}
        </div>
      </nav>
    </section>
  );
}
