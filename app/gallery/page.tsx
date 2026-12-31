import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { SERVICES } from "@/lib/constants";
import { getServiceContent } from "@/lib/service-content";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Take a look around Brightside Dental in Sacramento, CA. See our office, meet the team, and view before-and-after examples for each service.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Look around"
        subtitle="Photos of our office and team, plus before-and-after examples for each service."
        image={IMAGES.office.treatmentRoom}
      />

      <section className="bg-white section-y">
        <div className="container-page">
          <GalleryGrid />
        </div>
      </section>

      <section className="on-dark bg-navy text-white section-y">
        <div className="container-page">
          <h2 className="title-lg !text-white">Drag to see the difference</h2>
          <p className="mt-4 max-w-[52ch] text-lg">Representative cases for each service, not our patients.</p>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-6 [&>*]:min-w-0">
            {SERVICES.map((service, i) => {
              const content = getServiceContent(service.slug);
              if (!content || !IMAGES.beforeAfter[service.slug]) return null;
              return (
                <div key={service.slug} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
                  <h3 className="mb-4 text-2xl !text-white">
                    <Link href={`/services/${service.slug}`} className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-[6px]">
                      {service.name}
                    </Link>
                  </h3>
                  <BeforeAfter
                    beforeLabel={content.beforeLabel}
                    afterLabel={content.afterLabel}
                    photos={IMAGES.beforeAfter[service.slug]}
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Come by and meet us"
        subtext="Book a first visit and see the office in person."
      />
    </>
  );
}
