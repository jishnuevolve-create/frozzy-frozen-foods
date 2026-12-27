import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import hero from "../assets/images/hero.webp";
import heroSm from "../assets/images/hero-sm.webp";
import { CATEGORIES } from "../data/products";
import { createWhatsAppLink, MESSAGES } from "../utils/whatsapp";
import Frost from "./Frost";
import { WhatsAppIcon, openCategory, scrollToId } from "./ui";

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="home" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-deep text-cream">
      <div className="hero-mask absolute inset-x-0 top-0 -z-10 h-[58svh] lg:left-[30%] lg:h-full">
        <img
          src={hero}
          srcSet={`${heroSm} 850w, ${hero} 1700w`}
          sizes="(min-width: 1024px) 70vw, 100vw"
          width={1700}
          height={1700}
          alt="Golden crumb-coated cutlets in a dark pan with herbs and grilled lemon"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <Frost className="absolute inset-0 h-full w-full" />
      </div>
      {/* keeps the menu readable over the photo */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-forest-ink/80 to-transparent" />

      <div className="container-site flex flex-1 flex-col justify-end pb-10 pt-[44svh] lg:justify-center lg:pb-12 lg:pt-28">
        <motion.h1
          className="max-w-[11ch] text-[3.5rem] font-bold leading-[0.9] !text-cream sm:text-[5.5rem] lg:text-[clamp(5rem,8.2vw,8.25rem)]"
          {...rise(0.1)}
        >
          Freezer cold. <span className="text-gold">Golden hot.</span>
        </motion.h1>
        <motion.p className="mt-6 max-w-md text-[1.08rem] leading-relaxed text-cream/80" {...rise(0.25)}>
          Frozen snacks, chicken, cheese, sauces and syrups from our store in Taliparamba, for home kitchens and for
          businesses. Order in one WhatsApp message.
        </motion.p>
        <motion.div className="mt-8 flex flex-col gap-3 sm:flex-row" {...rise(0.35)}>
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
        </motion.div>
      </div>

      <motion.nav aria-label="Product categories" className="border-t border-white/15 bg-forest-ink/50 backdrop-blur-md" {...rise(0.5)}>
        <ul className="container-site no-scrollbar flex gap-7 overflow-x-auto lg:justify-between">
          {CATEGORIES.map((c) =>
            c.id === "all" ? null : (
              <li key={c.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => openCategory(c.id)}
                  className="min-h-[58px] text-[0.95rem] font-medium text-cream/80 transition-colors hover:text-gold"
                >
                  {c.label}
                </button>
              </li>
            ),
          )}
        </ul>
      </motion.nav>
    </section>
  );
}
