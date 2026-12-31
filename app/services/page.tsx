import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="What we do"
        subtitle="Everything from six-month cleanings to implants and smile makeovers, handled by one team in our Sacramento office."
        image={IMAGES.office.imaging}
      />

      <section className="bg-white section-y">
        <div className="container-page grid gap-16 md:gap-24">
          {SERVICES.map((service, i) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group grid items-center gap-6 md:grid-cols-2 md:gap-14"
            >
              <div className={`relative h-64 overflow-hidden rounded-3xl bg-teal-light sm:h-80 md:h-[26rem] ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={PHOTOS[i].card} alt="" fill className="object-cover" sizes="(min-width: 768px) 560px, 100vw" />
              </div>
              <div>
                <h2 className="title-lg group-hover:text-teal-field">{service.name}</h2>
                <p className="mt-3 text-xl font-semibold text-navy">{service.tagline}</p>
                <p className="mt-3 max-w-[46ch] text-lg">{service.description}</p>
                <span className="text-link mt-4 group-hover:text-teal-field">
                  How it works<span className="sr-only">: {service.name}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner
        heading="Not sure which one you need?"
        subtext="Tell us what is going on and we will suggest where to start. You do not have to commit to anything on the phone."
      />
    </>
  );
}
