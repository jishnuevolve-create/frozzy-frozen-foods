import { MapPin } from "lucide-react";
import { NAV_ITEMS, SITE } from "../config/site";
import { CATEGORIES } from "../data/products";
import { createWhatsAppLink, MESSAGES } from "../utils/whatsapp";
import { Seal } from "./Logo";
import { InstagramIcon, WhatsAppIcon, openCategory, scrollToId } from "./ui";

export default function Footer() {
  const year = new Date().getFullYear();
  const link = (id: string) => ({
    href: `#${id}`,
    onClick: (e: { preventDefault: () => void }) => {
      e.preventDefault();
      scrollToId(id);
    },
  });

  return (
    <footer className="relative bg-navy-ink text-white/80">
      <div className="container-site grid gap-12 pb-10 pt-16 sm:pt-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Seal className="w-28" fill="#FFFFFF" ink="#041226" />
          <p className="mt-6 max-w-xs leading-relaxed">
            Frozen foods, cheese, sauces and pantry essentials for homes and businesses in Taliparamba, Kannur.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-display text-lg font-semibold text-white">Explore</p>
          <ul className="mt-5 space-y-2.5">
            {NAV_ITEMS.map((n) => (
              <li key={n.id}>
                <a {...link(n.id)} className="transition-colors hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-lg font-semibold text-white">Products</p>
          <ul className="mt-5 space-y-2.5">
            {CATEGORIES.map((c) =>
              c.id === "all" ? null : (
                <li key={c.id}>
                  <button type="button" onClick={() => openCategory(c.id)} className="text-left transition-colors hover:text-white">
                    {c.label}
                  </button>
                </li>
              ),
            )}
            <li>
              <a href={createWhatsAppLink(MESSAGES.wholesale)} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                Wholesale enquiry
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-lg font-semibold text-white">Get in touch</p>
          <ul className="mt-5 space-y-4">
            <li>
              <a href={createWhatsAppLink(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
                <WhatsAppIcon className="h-5 w-5 text-crumb" /> {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
                <InstagramIcon className="h-5 w-5 text-crumb" /> {SITE.instagramHandle}
              </a>
            </li>
            <li>
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-white">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-crumb" /> {SITE.address}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-site flex flex-col gap-2 border-t border-white/10 py-6 pb-24 text-sm text-white/70 sm:flex-row sm:justify-between sm:pb-6">
        <p>© {year} FROZZY Frozen Foods. All rights reserved.</p>
        <p>{SITE.location}</p>
      </div>
    </footer>
  );
}
