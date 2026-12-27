import type { ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import retail from "../assets/images/retail.webp";
import wholesale from "../assets/images/wholesale.webp";
import { createWhatsAppLink, MESSAGES } from "../utils/whatsapp";
import { Reveal, WhatsAppIcon, scrollToId } from "./ui";

const RETAIL = ["Explore available products", "Ask about pricing", "Order conveniently through WhatsApp"];
const WHOLESALE = ["Enquire about bulk orders", "Request product information", "Discuss availability"];

function Panel({ photo, alt, title, items, children }: { photo: string; alt: string; title: string; items: string[]; children: ReactNode }) {
  return (
    <div className="group relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden rounded-card p-7 text-cream sm:min-h-[42rem] sm:p-10">
      <img
        src={photo}
        alt={alt}
        width={1100}
        height={1300}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-ink via-forest-ink/75 via-45% to-forest-ink/5" />
      <h3 className="text-[2.1rem] leading-none !text-cream sm:text-[2.75rem]">{title}</h3>
      <ul className="mt-5 space-y-2 text-cream/85">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className="mt-8">{children}</div>
    </div>
  );
}

export default function WholesaleRetail() {
  return (
    <section id="wholesale-retail" className="bg-cream py-24 sm:py-32">
      <div className="container-site">
        <Reveal className="grid items-end gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <h2 className="h-section max-w-[14ch]">Frozen food solutions for every need</h2>
          <p className="lead">
            Whether you're shopping for your home or purchasing for your business, connect with FROZZY to explore our
            available products.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Panel photo={retail} alt="Family sharing nuggets and dips at home" title="For your home" items={RETAIL}>
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId("products");
                }}
                className="btn bg-white text-forest hover:bg-sage"
              >
                Shop Retail <ArrowUp className="h-4 w-4" />
              </a>
            </Panel>
          </Reveal>
          <Reveal delay={0.1}>
            <Panel photo={wholesale} alt="Chef working in a restaurant kitchen" title="For your business" items={WHOLESALE}>
              <a href={createWhatsAppLink(MESSAGES.wholesale)} target="_blank" rel="noopener noreferrer" className="btn-cream">
                <WhatsAppIcon className="h-[18px] w-[18px]" /> Wholesale Enquiry
              </a>
            </Panel>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
