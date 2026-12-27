import ice from "../assets/images/ice.webp";
import { Reveal } from "./ui";

const FEATURES = [
  {
    title: "Quality food selection",
    text: "Frozen snacks, cheese, sauces and pantry staples from brands like Habit, Schreiber, Monin and Nutalia.",
  },
  {
    title: "Wholesale and retail",
    text: "Buy a single pack for home or stock up in bulk for your café, bakery or restaurant.",
  },
  {
    title: "Ordering on WhatsApp",
    text: "No sign-up and no checkout. Send us a message with what you need and we'll reply with price and availability.",
  },
  {
    title: "A local store that answers",
    text: "Ask us about a product, a pack size or something you can't find. We're right here in Taliparamba.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-frozzy" className="relative isolate overflow-hidden bg-forest-deep py-24 text-cream sm:py-32">
      <img src={ice} alt="" width={1400} height={1050} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25 mix-blend-luminosity" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep via-forest-deep/85 to-forest-deep/40" />
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <h2 className="h-section !text-cream">Why kitchens choose FROZZY</h2>
          <p className="mt-6 max-w-xl text-[1.08rem] leading-relaxed text-cream/75">
            A neighbourhood frozen food store that keeps ordering simple, whether you need one pack or a hundred.
          </p>
        </Reveal>
        <ul className="mt-14 grid gap-x-16 sm:mt-20 md:grid-cols-2">
          {FEATURES.map((f, i) => (
            <li key={f.title} className="border-t border-white/20 py-8 sm:py-10">
              <Reveal delay={(i % 2) * 0.08}>
                <h3 className="text-[1.6rem] leading-tight !text-cream sm:text-[2rem]">{f.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-cream/75">{f.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
