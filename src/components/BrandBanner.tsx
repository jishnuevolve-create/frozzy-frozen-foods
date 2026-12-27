import { ArrowUp } from "lucide-react";
import banner from "../assets/images/banner.webp";
import bannerSm from "../assets/images/banner-sm.webp";
import { Reveal, scrollToId } from "./ui";

export default function BrandBanner() {
  return (
    <section aria-labelledby="banner-heading" className="relative isolate overflow-hidden bg-forest-ink">
      <img
        src={banner}
        srcSet={`${bannerSm} 960w, ${banner} 1920w`}
        sizes="100vw"
        width={1920}
        height={1080}
        loading="lazy"
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-ink via-forest-ink/75 to-forest-ink/10" />
      <div className="container-site flex min-h-[32rem] flex-col justify-center py-24 sm:min-h-[40rem]">
        <Reveal className="max-w-3xl">
          <h2 id="banner-heading" className="text-[2.9rem] leading-[0.95] !text-cream sm:text-[4.75rem]">
            Make every meal a little more convenient
          </h2>
          <a
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              scrollToId("products");
            }}
            className="btn-cream mt-10"
          >
            Explore Our Collection <ArrowUp className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
