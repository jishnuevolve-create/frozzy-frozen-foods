import { ArrowRight } from "lucide-react";
import photo from "../assets/images/about-main.webp";
import photoSm from "../assets/images/about-main-sm.webp";
import { CATEGORIES, ITEM_COUNT, PRODUCTS } from "../data/products";
import { Seal } from "./Logo";
import { Reveal, scrollToId } from "./ui";

const FACTS = [
  ["In Taliparamba", "since 2025"],
  ["Products", String(PRODUCTS.length)],
  ["Pack, brand and flavour options", String(ITEM_COUNT)],
  ["Categories", String(CATEGORIES.length - 1)],
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-sage py-24 sm:py-32">
      <div className="container-site">
        <Reveal className="relative">
          <img
            src={photo}
            srcSet={`${photoSm} 800w, ${photo} 1600w`}
            sizes="(min-width: 1344px) 1250px, 94vw"
            width={1600}
            height={1200}
            loading="lazy"
            alt="Crispy chicken, crinkle fries, a burger and chicken bites laid out on a blue table"
            className="aspect-[4/3] w-full rounded-card object-cover shadow-lift sm:aspect-[2/1]"
          />
          <Seal className="absolute -bottom-10 right-5 w-24 drop-shadow-xl sm:-bottom-14 sm:right-12 sm:w-36" fill="#004D3D" ink="#FDF5E6" />
        </Reveal>

        <div className="mt-20 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <Reveal>
            <h2 className="h-section max-w-[16ch]">Your everyday frozen food partner</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead">
              At FROZZY Frozen Foods, we make discovering and ordering frozen food simple and convenient. From everyday
              favourites to exciting food choices, we bring a carefully presented selection of products to your doorstep.
            </p>
            <p className="lead mt-4">
              Our store in Taliparamba stocks frozen snacks, cheese, sauces and pantry staples, for family kitchens as
              well as cafés, bakeries and restaurants buying in bulk.
            </p>
            <dl className="mt-9 border-t border-forest/15">
              {FACTS.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 border-b border-forest/15 py-3.5">
                  <dt className="text-charcoal/75">{label}</dt>
                  <dd className="font-display text-xl font-semibold text-forest-deep">{value}</dd>
                </div>
              ))}
            </dl>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("products");
              }}
              className="btn-primary mt-9"
            >
              Discover Our Collection <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
