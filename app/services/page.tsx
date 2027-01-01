/* eslint-disable @next/next/no-img-element -- srcset is hand-set so phones get the small file */
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { SERVICES } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Dental Services in Sacramento, CA",
  description:
    "Explore Brightside Dental's services in Sacramento, CA: general and cosmetic dentistry, dental implants, clear aligners, and same-day emergency care for the whole family.",
  alternates: { canonical: "/services" },
};

const PHOTOS = [
  IMAGES.services.general,
  IMAGES.services.cosmetic,
  IMAGES.services.implants,
  IMAGES.services.invisalign,
  IMAGES.services.emergency,
];

const LOOKS = [
  { field: "bg-teal-light", ink: "", button: "outline", extra: "" },
  { field: "bg-navy text-white on-dark", ink: "text-white", button: "ghost", extra: "" },
  { field: "bg-white", ink: "", button: "outline", extra: "" },
  { field: "bg-teal-field text-white on-dark", ink: "text-white", button: "ghost", extra: "" },
  { field: "bg-navy text-white on-dark", ink: "text-white", button: "ghost", extra: "" },
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="What we do"
        subtitle="Everything from six-month cleanings to implants and smile makeovers, handled by one team in our Sacramento office."
        image={IMAGES.office.imaging}
      />

      {SERVICES.map((service, i) => {
        const look = LOOKS[i];
        return (
          <section key={service.slug} className={`file grid lg:grid-cols-[1fr_1.15fr] ${look.field}`}>
            <div className="flex flex-col justify-center px-5 py-12 sm:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-80rem)/2))] lg:pr-14">
              <h2 className={`text-[clamp(2.5rem,5.4vw,5rem)] font-extrabold leading-[0.98] ${look.ink}`}>{service.name}</h2>
              <p className="mt-5 text-xl font-semibold">{service.tagline}</p>
              <p className="mt-3 max-w-[44ch] text-lg">{service.description}</p>
              <p className="mt-8">
                <Button href={`/services/${service.slug}`} size="lg" variant={look.button} className={look.extra}>
                  How it works<span className="sr-only">: {service.name}</span>
                </Button>
              </p>
            </div>
            <div className="drift relative h-72 overflow-hidden sm:h-96 lg:h-auto">
              <img
                src={PHOTOS[i].src}
                srcSet={`${PHOTOS[i].card} 800w, ${PHOTOS[i].src} 1600w`}
                sizes="(min-width: 1024px) 54vw, 100vw"
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </section>
        );
      })}

      <CTABanner
        heading="Not sure which one you need?"
        subtext="Tell us what is going on and we will suggest where to start. You do not have to commit to anything on the phone."
      />
    </>
  );
}
